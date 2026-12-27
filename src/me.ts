/** Who uses this device. The answers come from `worker/people.ts`; the last one is kept for use without a connection. */
import { useSyncExternalStore } from 'react'

export interface Me { id: number; name: string; owner: boolean }
/** `off`: no profiles here. `key`: the owner's key was entered, but this device has no profile yet. */
export type Who = { is: 'off' | 'out' | 'key' } | ({ is: 'in' } & Me)

/** Only the published app has a server to ask. */
export const hasServer = () => import.meta.env.MODE === 'production' || !!import.meta.env.VITE_SERVER

const KEY = 'learning-me'
function read(): Who {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return typeof x?.id === 'number' && typeof x.name === 'string' ? { is: 'in', id: x.id, name: x.name, owner: !!x.owner } : { is: 'off' }
  } catch {
    return { is: 'off' }
  }
}
let who = read()
const listeners = new Set<() => void>()
export const whoNow = () => who
export const useWho = () => useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), whoNow)
function set(next: Who) {
  who = next
  try {
    if (next.is === 'out') localStorage.removeItem(KEY)
    if (next.is === 'in') localStorage.setItem(KEY, JSON.stringify({ id: next.id, name: next.name, owner: next.owner }))
  } catch { /* Private mode: asked again next time. */ }
  listeners.forEach((l) => l())
}

/** Null without a connection. */
export async function api(method: string, path: string, body?: object | string, headers?: Record<string, string>): Promise<Response | null> {
  try {
    return await fetch(`/api/${path}`, { method, headers, cache: 'no-store', body: typeof body === 'object' ? JSON.stringify(body) : body })
  } catch {
    return null
  }
}
export async function askWho(): Promise<Who> {
  if (!hasServer()) return who
  const r = await api('GET', 'me')
  if (r?.status === 200) {
    const x = await r.json()
    set(x.key ? { is: 'key' } : { is: 'in', ...x })
  } else if (r?.status === 204) set({ is: 'off' })
  else if (r?.status === 401) set({ is: 'out' })
  return who
}
export async function rename(name: string) {
  const r = await api('PUT', 'me', { name })
  if (r?.ok && who.is === 'in') set({ ...who, name })
  return !!r?.ok
}

export type Joined = 'ok' | 'wrong' | 'already' | 'offline'
const joined = (r: Response | null): Joined => (r?.ok ? 'ok' : r?.status === 409 ? 'already' : r && r.status < 500 ? 'wrong' : 'offline')
export const join = async (code: string) => joined(await api('POST', 'join', { code }))
/** Makes the owner's profile, or opens it on one more device. */
export const beOwner = async (name: string) => joined(await api('POST', 'owner', { name }))

export const showCode = (code: string) => `${code.slice(0, 4)}-${code.slice(4)}`
/** The code stands after the #, so that it never reaches a server log or a link preview. */
export const inviteLink = (code: string) => `${location.origin}/#join=${showCode(code)}`
export const codeIn = (hash: string) => /^#join=([A-Za-z0-9]{4}-?[A-Za-z0-9]{4})$/.exec(hash)?.[1].toUpperCase()
export const looksLikeCode = (s: string) => /^\s*[A-Za-z0-9]{4}[-\s]?[A-Za-z0-9]{4}\s*$/.test(s)

/** Safari keeps an installed app apart from itself, so there the code belongs into the installed app. */
export const installFirst = () => /iPhone|iPad/.test(navigator.userAgent) && !matchMedia('(display-mode: standalone)').matches
