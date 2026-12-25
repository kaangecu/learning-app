import { useSyncExternalStore } from 'react'

/** Everything the app remembers. Kept apart from content so it can sync to a server later. */
export interface Progress {
  v: 1
  answers: Record<string, { right: number; wrong: number; last: string }>
  days: Record<string, number>
  points: number
  lessons: string[]
  focus: string
}

const KEY = 'learning-progress'
const empty: Progress = { v: 1, answers: {}, days: {}, points: 0, lessons: [], focus: 'ai' }

function read(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return saved?.v === 1 ? { ...empty, ...saved } : empty
  } catch {
    return empty
  }
}

let state = read()
const listeners = new Set<() => void>()

function set(next: Partial<Progress>) {
  state = { ...state, ...next }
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

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function recordAnswer(id: string, right: boolean) {
  const a = state.answers[id] ?? { right: 0, wrong: 0, last: '' }
  const day = dayKey()
  set({
    answers: { ...state.answers, [id]: { right: a.right + +right, wrong: a.wrong + +!right, last: right ? 'right' : 'wrong' } },
    days: { ...state.days, [day]: (state.days[day] ?? 0) + 1 },
    points: state.points + (right ? 10 : 2),
  })
}

export function finishLesson(id: string) {
  if (!state.lessons.includes(id)) set({ lessons: [...state.lessons, id], points: state.points + 30 })
}

export const setFocus = (focus: string) => set({ focus })

/** Days in a row with at least one answer. Today not being done yet does not break it. */
export function streak(days: Progress['days']) {
  const d = new Date()
  let n = 0
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1)
  while (days[dayKey(d)]) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}
