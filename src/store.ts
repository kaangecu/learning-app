import { useSyncExternalStore } from 'react'
import { addSure, answer, dayKey, empty, finishTest, revive, type Knows, type Outcome, type Progress } from './engine'
import { answered, reviveRun, type Run } from './mock'

const KEY = 'learning-progress'

function read(): Progress {
  try {
    return revive(JSON.parse(localStorage.getItem(KEY) ?? 'null'), new Date()) ?? empty
  } catch {
    return empty
  }
}

let state = read()
const listeners = new Set<() => void>()

function set(next: Progress) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* Private mode: progress lasts until the app closes. */
  }
  listeners.forEach((l) => l())
}

export const useProgress = () =>
  useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => state)
export const progress = () => state
/** Calls back after every change. */
export const onChange = (l: () => void) => { listeners.add(l) }
/** Takes over progress that was joined with another device. */
export const take = (p: Progress) => set(p)
export const today = () => dayKey(new Date())

export function recordAnswer(id: string, ok: boolean, hinted: boolean): Outcome {
  const [next, outcome] = answer(state, id, ok, hinted, new Date())
  set(next)
  return outcome
}
export const recordSure = (how: number, ok: boolean) => set(addSure(state, how, ok))
export function finishLesson(id: string) {
  if (!state.lessons.includes(id)) set({ ...state, lessons: [...state.lessons, id] })
}
export const setWatched = (id: string, on: boolean) =>
  set({ ...state, watched: on ? [...new Set([...state.watched, id])] : state.watched.filter((x) => x !== id) })
export function finishPlay(id: string) {
  if (!state.played.includes(id)) set({ ...state, played: [...state.played, id] })
}
export const setMine = (mine: Record<string, Knows>) => set({ ...state, mine })
export const setFocus = (focus: string) => set({ ...state, focus })

/** The test under way. Kept apart from the progress, so it is not part of a backup. */
const MOCK_KEY = 'learning-mock'
let run: Run | null = null
try {
  run = reviveRun(JSON.parse(localStorage.getItem(MOCK_KEY) ?? 'null'))
} catch { /* Nothing saved. */ }
export const mockRun = () => run
export function saveMock(next: Run | null) {
  run = next
  try {
    if (next) localStorage.setItem(MOCK_KEY, JSON.stringify(next))
    else localStorage.removeItem(MOCK_KEY)
  } catch { /* Private mode: the test lasts until the app closes. */ }
}
/** Where a lesson was left. Kept apart from the progress too, so it is not part of a backup. */
export interface Place {
  /** The page by name and not by number, because new content can move it. */
  page: string
  /** Its number and the number of pages, to show in the library. */
  n: number
  of: number
  /** The answers given so far. */
  picks: Record<string, number[]>
  /** The cards that were left out are shown as well. */
  all: boolean
}
const PLACES_KEY = 'learning-places'
let places: Record<string, Place> = {}
try {
  const raw: unknown = JSON.parse(localStorage.getItem(PLACES_KEY) ?? 'null')
  if (raw && typeof raw === 'object') places = Object.fromEntries(Object.entries(raw).filter(([, x]) => typeof x?.page === 'string' && !!x.picks && typeof x.picks === 'object'))
} catch { /* Nothing saved. */ }
export const placeIn = (lesson: string): Place | undefined => places[lesson]
export function savePlace(lesson: string, place: Place | null) {
  if (!place && !places[lesson]) return
  const { [lesson]: _, ...rest } = places
  places = place ? { ...rest, [lesson]: place } : rest
  try {
    localStorage.setItem(PLACES_KEY, JSON.stringify(places))
  } catch { /* Private mode: the place lasts until the app closes. */ }
}
/** Empty answers lower the score, but say nothing about memory. So only the others are scheduled. */
export function finishMock(r: Run, result: { results: { id: string; ok: boolean }[]; right: number; total: number }) {
  const given = answered(r)
  set(finishTest(state, result.results.filter((x) => given.includes(x.id)), { scope: r.scope, right: result.right, total: result.total }, new Date()))
  saveMock(null)
}

/** The single-file review copy runs in a frame that blocks sharing and downloads. */
export const canBackUp = import.meta.env.MODE !== 'single'

/** Opens Android's share sheet, for example to save to Drive. Downloads the file where sharing is missing. */
export async function saveBackup(): Promise<'saved' | 'cancelled'> {
  // Chrome shares .txt but not .json, so the backup is JSON in a text file.
  const file = new File([JSON.stringify(state)], `learning-backup-${today()}.txt`, { type: 'text/plain' })
  const touch = matchMedia('(pointer: coarse)').matches
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled'
      download(file)
    }
  } else download(file)
  set({ ...state, backup: today() })
  return 'saved'
}
export function download(file: File) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(file)
  a.download = file.name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
}

export async function readBackup(file: File): Promise<Progress | null> {
  try {
    return revive(JSON.parse(await file.text()), new Date())
  } catch {
    return null
  }
}
export const restore = (p: Progress) => set({ ...p, backup: today() })
