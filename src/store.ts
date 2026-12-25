import { useSyncExternalStore } from 'react'
import { answer, dayKey, empty, revive, type Outcome, type Progress } from './engine'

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
export const today = () => dayKey(new Date())

export function recordAnswer(id: string, ok: boolean, hinted: boolean): Outcome {
  const [next, outcome] = answer(state, id, ok, hinted, new Date())
  set(next)
  return outcome
}
export function finishLesson(id: string) {
  if (!state.lessons.includes(id)) set({ ...state, lessons: [...state.lessons, id] })
}
export const setWatched = (id: string, on: boolean) =>
  set({ ...state, watched: on ? [...new Set([...state.watched, id])] : state.watched.filter((x) => x !== id) })
export const setFocus = (focus: string) => set({ ...state, focus })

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
function download(file: File) {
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
