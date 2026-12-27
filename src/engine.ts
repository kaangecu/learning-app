/**
 * Review rules, kept free of storage and React so they can be tested and later moved to a server.
 * Days are local dates written YYYY-MM-DD.
 */
import { createEmptyCard, fsrs, Rating, type Card, type CardInput } from 'ts-fsrs'

export interface Memory {
  /** Scheduler state, stored as plain JSON. */
  card: CardInput
  /** Day the question was first answered. */
  born: string
  /** Day of the latest answer that changed the schedule. */
  seen: string
  right: number
  wrong: number
  last: 'right' | 'wrong'
  /** True once it was recalled on a later day, and until it is missed again. */
  kept: boolean
}

export interface TestResult { day: string; scope: string; right: number; total: number }

/** How well someone knows a topic, by their own words. */
export type Knows = 'new' | 'some' | 'well'

export interface Progress {
  v: 2
  cards: Record<string, Memory>
  /** Answers per day. */
  days: Record<string, number>
  /** Missed days won back with extra work. */
  repaired: string[]
  points: number
  lessons: string[]
  /** Clips marked as watched. */
  watched: string[]
  /** Interactive lessons played to the end. */
  played: string[]
  /** Results of mock tests, oldest first. */
  tests: TestResult[]
  /** How often a guess, a fairly sure and a certain answer were right: `[right, all]` for each. */
  sure: [number, number][]
  focus: string
  /** The chosen topics, or null for all of them. */
  mine: Record<string, Knows> | null
  /** Day of the last backup, or empty. */
  backup: string
}

export const LIMITS = {
  reviews: 30, // reviews offered per day
  fresh: 4, // new questions offered per day
  back: [5, 10], // reviews on the first and second day after a break
  breakDays: 3, // missed days that count as a break
  repairWindow: 3, // how old a missed day can be and still be won back
  repairCost: 5, // extra answers that win back one day
  backupEvery: 7,
  longestGap: 180,
  testsKept: 50,
}

export const empty: Progress = { v: 2, cards: {}, days: {}, repaired: [], points: 0, lessons: [], watched: [], played: [], tests: [], sure: [], focus: 'ai', mine: null, backup: '' }

const scheduler = fsrs({ enable_short_term: false, maximum_interval: LIMITS.longestGap })

// ---------- days ----------
export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** Midday, so clock changes never move a date. */
const noon = (day: string) => new Date(`${day}T12:00:00`)
export const addDays = (day: string, n: number) => {
  const d = noon(day)
  d.setDate(d.getDate() + n)
  return dayKey(d)
}
export const daysBetween = (a: string, b: string) => Math.round((noon(b).getTime() - noon(a).getTime()) / 864e5)

const active = (p: Progress, day: string) => (p.days[day] ?? 0) > 0
const lastActive = (p: Progress, before: string) =>
  Object.keys(p.days).filter((d) => d < before && p.days[d] > 0).sort().at(-1)

// ---------- reviews ----------
export const dueDay = (m: Memory) => dayKey(new Date(m.card.due))
export const isDue = (m: Memory, today: string) => m.seen < today && dueDay(m) <= today

export interface Outcome {
  points: number
  /** Days since the last scheduled answer, when this one was a real test of memory. */
  after: number
  /** Days until it returns. */
  next: number
  repaired?: string
}

/**
 * The first answer of a day decides the schedule. A correct answer before the due day is practice:
 * it counts for the day but changes nothing. A miss on a later day always counts.
 */
export function answer(p: Progress, id: string, ok: boolean, hinted: boolean, now: Date): [Progress, Outcome] {
  const today = dayKey(now)
  const old = p.cards[id]
  const counts = !old || (old.seen < today && (!ok || isDue(old, today)))
  let m: Memory
  let points = 0
  let after = 0

  if (counts) {
    const at = noon(today)
    const rating = !ok ? Rating.Again : hinted ? Rating.Hard : Rating.Good
    const card: Card = scheduler.next(old?.card ?? createEmptyCard(at), at, rating).card
    // A first answer proves little, so everything new comes back tomorrow.
    if (!old) card.due = noon(addDays(today, 1))
    after = old ? daysBetween(old.seen, today) : 0
    if (ok && old) points = 10 + Math.min(after, 30)
    m = {
      card, born: old?.born ?? today, seen: today, kept: ok && !!old,
      right: (old?.right ?? 0) + +ok, wrong: (old?.wrong ?? 0) + +!ok, last: ok ? 'right' : 'wrong',
    }
  } else {
    m = { ...old, right: old.right + +ok, wrong: old.wrong + +!ok }
  }

  let next: Progress = {
    ...p,
    cards: { ...p.cards, [id]: m },
    days: { ...p.days, [today]: (p.days[today] ?? 0) + 1 },
    points: p.points + points,
  }
  const missed = repairable(next, today)
  let repaired: string | undefined
  // The first answer keeps today. Each further batch wins back one missed day, latest first.
  if (missed.length && (next.days[today] - 1) % LIMITS.repairCost === 0 && next.days[today] > 1) {
    repaired = missed[0]
    next = { ...next, repaired: [...next.repaired, repaired] }
  }
  return [next, { points, after, next: Math.max(1, daysBetween(today, dueDay(m))), repaired }]
}

/**
 * Saves a finished test. Its answers count like any others, with one change: new questions that were
 * right return a few per day, because a long test would otherwise fill the whole next day.
 */
export function finishTest(p: Progress, results: { id: string; ok: boolean }[], score: Omit<TestResult, 'day'>, now: Date): Progress {
  const today = dayKey(now)
  const fresh = results.filter((r) => r.ok && !p.cards[r.id]).map((r) => r.id)
  let next = p
  for (const r of results) [next] = answer(next, r.id, r.ok, false, now)
  const cards = { ...next.cards }
  fresh.forEach((id, i) => {
    const due = noon(addDays(today, 1 + Math.floor(i / LIMITS.fresh)))
    cards[id] = { ...cards[id], card: { ...cards[id].card, due } }
  })
  return { ...next, cards, tests: [...next.tests, { day: today, ...score }].slice(-LIMITS.testsKept) }
}

// ---------- streak ----------
const covered = (p: Progress, day: string) => active(p, day) || p.repaired.includes(day)

export function streak(p: Progress, today: string) {
  let day = covered(p, today) ? today : addDays(today, -1)
  let n = 0
  for (; covered(p, day); day = addDays(day, -1)) n++
  return n
}

/** Missed days that extra work can still win back, latest first. Empty when the whole gap is too old. */
export function repairable(p: Progress, today: string): string[] {
  const gap: string[] = []
  let day = addDays(today, -1)
  while (covered(p, day)) day = addDays(day, -1)
  for (; !covered(p, day); day = addDays(day, -1)) {
    if (daysBetween(day, today) > LIMITS.repairWindow) return []
    gap.push(day)
  }
  return gap
}
export const repairLeft = (p: Progress, today: string) =>
  LIMITS.repairCost - (Math.max(0, (p.days[today] ?? 0) - 1) % LIMITS.repairCost)

// ---------- what to do today ----------
/** 0 on the first day after a break, 1 on the second, otherwise null. */
export function comeback(p: Progress, today: string): 0 | 1 | null {
  const isBreak = (from: string | undefined, to: string) => !!from && daysBetween(from, to) > LIMITS.breakDays
  const prev = lastActive(p, today)
  if (isBreak(prev, today)) return 0
  if (prev && isBreak(lastActive(p, prev), prev)) return 1
  return null
}

export interface Plan { reviews: string[]; fresh: number; waiting: number; back: 0 | 1 | null }

export function plan(p: Progress, today: string): Plan {
  const back = comeback(p, today)
  const done = Object.values(p.cards).filter((m) => m.seen === today)
  const reviewed = done.filter((m) => m.born !== today).length
  const cap = back === null ? LIMITS.reviews : LIMITS.back[back]
  const at = noon(today)
  const due = Object.entries(p.cards)
    .filter(([, m]) => isDue(m, today))
    .map(([id, m]) => ({ id, r: recall(m, at) }))
    // After a break start with what is best remembered. Otherwise save what is slipping most.
    .sort((a, b) => (back === null ? a.r - b.r : b.r - a.r))
    .map((x) => x.id)
  const reviews = due.slice(0, Math.max(0, cap - reviewed))
  const fresh = back === null ? Math.max(0, LIMITS.fresh - done.filter((m) => m.born === today).length) : 0
  return { reviews, fresh, waiting: due.length - reviews.length, back }
}

// ---------- strength and level ----------
/** Estimated chance of recalling this now, from 0 to 1. */
export const recall = (m: Memory, now: Date) => scheduler.get_retrievability(m.card, now, false)

/** Share of a topic you can still recall, counting only what you recalled on a later day. */
export function strength(p: Progress, ids: string[], today: string) {
  const at = noon(today)
  const sum = ids.reduce((n, id) => n + (p.cards[id]?.kept ? recall(p.cards[id], at) : 0), 0)
  return ids.length ? Math.round((sum / ids.length) * 100) : 0
}

/** Level 2 needs 60 points, level 3 needs 180, level 4 needs 360, and so on. */
export const levelStart = (level: number) => 30 * level * (level - 1)
export function level(points: number) {
  let n = 1
  while (points >= levelStart(n + 1)) n++
  return n
}

// ---------- backup ----------
export const backupDue = (p: Progress, today: string) =>
  Object.keys(p.cards).length >= 5 && (!p.backup || daysBetween(p.backup, today) >= LIMITS.backupEvery)

const reviveMine = (x: unknown): Progress['mine'] => {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null
  const list = Object.entries(x).filter(([, how]) => ['new', 'some', 'well'].includes(how))
  return list.length ? Object.fromEntries(list) : null
}
const reviveSure = (x: unknown): Progress['sure'] =>
  Array.isArray(x) && x.every((n) => Array.isArray(n) && n.length === 2 && n.every(Number.isFinite)) ? x as Progress['sure'] : []

/** Adds one answer to the count for how sure it felt: 0 a guess, 1 fairly sure, 2 certain. */
export const addSure = (p: Progress, how: number, ok: boolean): Progress =>
  ({ ...p, sure: [0, 1, 2].map((i) => { const [r, n] = p.sure[i] ?? [0, 0]; return i === how ? [r + +ok, n + 1] : [r, n] }) })

/** Accepts saved progress of any version. Returns null when it is not ours. */
export function revive(raw: unknown, now: Date): Progress | null {
  const x = raw as { v?: number; [k: string]: unknown } | null
  if (!x || typeof x !== 'object') return null
  const isMap = (o: unknown) => !!o && typeof o === 'object' && !Array.isArray(o)
  if (x.v === 2 && isMap(x.cards) && isMap(x.days) && Array.isArray(x.repaired) && Array.isArray(x.lessons) && typeof x.points === 'number') {
    const cards = Object.values(x.cards as Record<string, Memory>)
    if (!cards.every((m) => m?.card && !Number.isNaN(new Date(m.card.due).getTime()) && typeof m.seen === 'string')) return null
    return { ...empty, ...(x as unknown as Progress), watched: Array.isArray(x.watched) ? x.watched : [], played: Array.isArray(x.played) ? x.played : [], tests: Array.isArray(x.tests) ? x.tests : [], sure: reviveSure(x.sure), mine: reviveMine(x.mine) }
  }
  // The try-out saved answers without dates. Treat each as first answered today.
  if (x.v === 1 && isMap(x.answers) && isMap(x.days)) {
    const old = x as unknown as { answers: Record<string, { last: string }>; days: Record<string, number>; points: number; lessons: string[]; focus: string }
    let p: Progress = { ...empty, lessons: old.lessons ?? [], focus: old.focus ?? empty.focus }
    for (const [id, a] of Object.entries(old.answers)) [p] = answer(p, id, a.last === 'right', false, now)
    return { ...p, days: old.days, points: old.points ?? 0, repaired: [] }
  }
  return null
}
