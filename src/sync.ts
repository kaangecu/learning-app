/**
 * Keeps a copy of the progress online for people with a profile. The device stays in charge:
 * everything works without a connection, and the copy catches up later.
 */
import { useSyncExternalStore } from 'react'
import { empty, revive, type Progress } from './engine'
import { api, askWho, hasServer, whoNow } from './me'
import { equal, merge } from './merge'
import { onChange, progress, take } from './store'

/** What this device and the copy had when they last met. */
interface Met { person: number; rev: number; data: Progress }
/** The last upload. If its answer got lost, the mark in the copy still shows that it arrived. */
interface Sent { person: number; write: string; data: Progress }

const MET = 'learning-met'
const SENT = 'learning-sent'
function read<T extends { person: number; data: Progress }>(key: string, person: number): T | null {
  try {
    const x = JSON.parse(localStorage.getItem(key) ?? 'null') as T | null
    const data = x && x.person === person ? revive(x.data, new Date()) : null
    return x && data ? { ...x, data } : null
  } catch {
    return null
  }
}
function write(key: string, x: Met | Sent | null) {
  try {
    if (x) localStorage.setItem(key, JSON.stringify(x))
    else localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export type Copy = 'new' | 'saved' | 'waiting'
let copy: Copy = 'new'
const listeners = new Set<() => void>()
const say = (next: Copy) => { if (next !== copy) { copy = next; listeners.forEach((l) => l()) } }
export const useCopy = () => useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => copy)

/** Another person used this device before. Their progress is put aside and not mixed with that of the new one. */
function changePerson(id: number) {
  try {
    const last = Number(JSON.parse(localStorage.getItem(MET) ?? 'null')?.person)
    if (!last || last === id) return
    localStorage.setItem(`learning-aside-${last}`, JSON.stringify(progress()))
    write(MET, null)
    write(SENT, null)
    take(empty)
  } catch { /* Nothing was saved before. */ }
}

async function once(person: number): Promise<boolean> {
  let met = read<Met>(MET, person)
  const r = await api('GET', 'progress', undefined, { 'X-Rev': String(met?.rev ?? 0) })
  if (!r?.ok) return false
  const rev = Number(r.headers.get('X-Rev'))
  let there = met && rev === met.rev ? met.data : empty
  if (r.status === 200) {
    const got = revive(await r.json(), new Date())
    // Not readable, for example written by a newer app. Leave it alone.
    if (!got) return false
    there = got
  }
  const sent = read<Sent>(SENT, person)
  if (sent && sent.write === r.headers.get('X-Write')) met = { person, rev, data: sent.data }

  const joined = merge(met?.data ?? empty, progress(), there)
  // Both are saved together and without a pause, so no answer can come in between.
  if (!write(MET, { person, rev, data: there })) return false
  if (!equal(joined, progress())) take(joined)
  write(SENT, null)
  if (equal(joined, there)) return true

  const mark = crypto.randomUUID()
  if (!write(SENT, { person, write: mark, data: joined })) return false
  const put = await api('PUT', 'progress', JSON.stringify(joined), { 'X-Rev': String(rev), 'X-Write': mark })
  if (!put?.ok) return false
  write(MET, { person, rev: Number(put.headers.get('X-Rev')), data: joined })
  write(SENT, null)
  return true
}

let running: Promise<void> | null = null
export function sync(): Promise<void> {
  const who = whoNow()
  if (!hasServer() || who.is !== 'in') return Promise.resolve()
  return (running ??= (async () => {
    changePerson(who.id)
    // The second try is for the case that another device was faster.
    const ok = (await once(who.id)) || (await once(who.id))
    say(ok ? 'saved' : read<Met>(MET, who.id) ? 'waiting' : 'new')
  })().finally(() => { running = null }))
}

export const PAUSE = 15_000
let begun = false
/** Asks once who this is. Then the copy follows some seconds after each change, and on every return to the app. */
export async function begin() {
  if (begun || !hasServer()) return
  begun = true
  let timer: ReturnType<typeof setTimeout> | undefined
  const { is, ...before } = { ...whoNow() }
  if (is === 'in' && read<Met>(MET, (before as { id: number }).id)) say('waiting')
  await askWho()
  await sync()
  onChange(() => { clearTimeout(timer); timer = setTimeout(sync, PAUSE) })
  document.addEventListener('visibilitychange', () => { clearTimeout(timer); void sync() })
  addEventListener('online', () => void sync())
}
/** Deletes what this device knows about the person. */
export function forget() {
  for (const k of Object.keys(localStorage)) if (k.startsWith('learning-')) localStorage.removeItem(k)
}
