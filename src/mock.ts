/**
 * The mock test, modelled on real exams: no hints, no feedback until the end, answers can be
 * changed, and an empty answer counts as wrong.
 */
import { lessons, question, questions, topicName, topics } from './content'
import type { Exam, ExamPart, Lesson, TopicId } from '../content/types'
import type { Progress } from './engine'
import { isRight, shuffled } from './quiz'
import { myTopics, open, ready } from './session'

export const MOCK = {
  sizes: [10, 20, 40],
  /** AWS gives 130 minutes for 65 longer questions, so 2 minutes each. */
  secondsEach: 90,
  /** AWS Associate and Claude exams need 720 of 1,000 scaled points. */
  passAt: 72,
}

export type Scope = 'all' | TopicId

/** A test under way. It is saved after every tap, so it survives when Android closes the app. */
export interface Run {
  scope: Scope
  ids: string[]
  /** Seed for the order of the options. */
  salt: string
  picks: Record<string, number[]>
  marked: string[]
  at: number
  /** When time is up, in milliseconds, or null without a clock. */
  ends: number | null
}

export const scopeName = (s: Scope) => (s === 'all' ? 'All topics' : topicName(s))

/** The real exam that a topic prepares for, if there is one. */
export const examOf = (scope: Scope): Exam | undefined => topics.find((t) => t.id === scope)?.exam
export const secondsEach = (scope: Scope) => { const e = examOf(scope); return e ? (e.minutes * 60) / e.size : MOCK.secondsEach }

/** Real exams of this kind have only choices, so no code to repair and no steps to sort. */
const choices = ['single', 'multi', 'scenario', 'output']
const inPart = (part: ExamPart, p: Progress) => questions.filter((q) => !!q.after && part.lessons.includes(q.after) && choices.includes(q.kind) && (open(q, p) || !!p.cards[q.id]))

/** What may come up: only questions whose lesson is finished, or that need none. An exam has one group for each of its parts, with lessons from other topics too. */
export const pool = (scope: Scope, p: Progress) =>
  examOf(scope)?.parts.map((part) => inPart(part, p)) ?? myTopics(p).map((t) => t.id).filter((t) => scope === 'all' || t === scope).map((t) => ready(t, p))

/** Takes questions from each group by its weight, as far as they reach, and mixes them. Without weights each group gives the same number. */
export function draw(groups: { id: string }[][], size: number, seed: string, weights?: number[]): string[] {
  const left = groups.map((g) => shuffled(g, seed))
  const taken = groups.map(() => 0)
  // The group that is furthest behind its share comes next.
  const need = (i: number) => (left[i].length ? (weights?.[i] ?? 1) / (2 * taken[i] + 1) : 0)
  const out = new Set<string>()
  while (out.size < size && left.some((g) => g.length)) {
    const next = groups.reduce((best, _, i) => (need(i) > need(best) ? i : best), 0)
    out.add(left[next].pop()!.id)
    taken[next]++
  }
  return shuffled([...out], seed)
}

export const sizesFor = (count: number, scope: Scope = 'all') => {
  const fit = [...MOCK.sizes, ...[examOf(scope)?.size ?? []].flat()].filter((n) => n <= count)
  return fit.length || !count ? fit : [count]
}

export const start = (scope: Scope, size: number, clock: boolean, p: Progress, now: number): Run => {
  const ids = draw(pool(scope, p), size, String(now), examOf(scope)?.parts.map((x) => x.weight))
  return { scope, ids, salt: String(now), picks: {}, marked: [], at: 0, ends: clock ? now + ids.length * secondsEach(scope) * 1000 : null }
}

/** Null when it is not a run, or when a question in it no longer exists. */
export function reviveRun(raw: unknown): Run | null {
  const r = raw as Run | null
  const ok = !!r && Array.isArray(r.ids) && r.ids.length > 0 && Array.isArray(r.marked) && typeof r.salt === 'string' && !!r.picks && typeof r.picks === 'object'
  return ok && r.ids.every((id) => question(id)) ? r : null
}

export const answered = (r: Run) => r.ids.filter((id) => r.picks[id]?.length)

const lessonOf = (id: string): Lesson | undefined =>
  lessons.find((l) => l.id === question(id).after) ?? lessons.find((l) => l.check.includes(id))

export function mark(r: Run) {
  const results = r.ids.map((id) => ({ id, ok: isRight(question(id), r.picks[id] ?? [], r.salt) }))
  const missed = results.filter((x) => !x.ok).map((x) => x.id)
  const count = (ids: string[]) => ids.filter((id) => !missed.includes(id)).length
  const topics = [...new Set(r.ids.map((id) => question(id).topic))].map((t) => {
    const ids = r.ids.filter((id) => question(id).topic === t)
    return { topic: t, right: count(ids), total: ids.length }
  })
  const parts = (examOf(r.scope)?.parts ?? []).map((part) => {
    const ids = r.ids.filter((id) => part.lessons.includes(question(id).after ?? ''))
    return { name: part.name, right: count(ids), total: ids.length }
  })
  const right = count(r.ids)
  const weak = [...new Set(missed.flatMap((id) => lessonOf(id) ?? []))]
  return { results, missed, right, total: r.ids.length, percent: Math.round((right / r.ids.length) * 100), topics, parts, weak }
}

export const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
