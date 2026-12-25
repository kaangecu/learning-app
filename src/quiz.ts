/** Order and marking of answers, shared by the quiz on screen and the mock test. */
import type { Choice, Question } from '../content/types'

/** Stable shuffle per seed, so options do not jump between visits to a card. */
export function shuffled<T>(items: T[], seed: string): T[] {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1540483477)
    const j = (h >>> 0) % (i + 1)
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** The options or steps in the order in which they are shown. */
export function shownOptions(q: Question, salt: string): Choice[] {
  if (!('options' in q)) return []
  return q.kind === 'output' ? q.options : shuffled(q.options, q.id + salt)
}
export function shownSteps(q: Question, salt: string): string[] {
  if (q.kind !== 'order') return []
  const s = shuffled(q.steps, q.id + salt)
  return s.every((x, i) => x === q.steps[i]) ? [...s.slice(1), s[0]] : s
}

/** `picked` holds positions on the screen, for `order` in the sequence they were tapped. */
export function isRight(q: Question, picked: number[], salt: string): boolean {
  if (!picked.length) return false
  switch (q.kind) {
    case 'bug': return q.lines.includes(picked[0])
    case 'blank': return q.tiles[picked[0]] === q.answer
    case 'order': {
      const steps = shownSteps(q, salt)
      return picked.length === steps.length && picked.every((p, i) => steps[p] === q.steps[i])
    }
    default: return shownOptions(q, salt).every((o, i) => !!o.ok === picked.includes(i))
  }
}
