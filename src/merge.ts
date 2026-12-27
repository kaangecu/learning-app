/**
 * Joins the progress of two devices. `base` is what both had when they last met, so everything done
 * since then on either side counts, and nothing counts twice.
 */
import { LIMITS, type Memory, type Progress } from './engine'

/** The same data gives the same text, whatever the order of its keys. */
const text = (x: unknown): string => JSON.stringify(x, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v)) ?? ''
export const equal = (a: unknown, b: unknown) => text(a) === text(b)

const sum = (base = 0, here = 0, there = 0) => Math.max(0, here + there - base)
const keys = (...all: object[]) => [...new Set(all.flatMap(Object.keys))]

/** Things added here are added, and things taken away here are taken away. */
function list<T>(base: T[], here: T[], there: T[]): T[] {
  const has = (xs: T[]) => { const s = new Set(xs.map(text)); return (x: T) => s.has(text(x)) }
  const [inBase, inHere, inThere] = [has(base), has(here), has(there)]
  return [...there.filter((x) => inHere(x) || !inBase(x)), ...here.filter((x) => !inThere(x) && !inBase(x))]
}

function memory(base: Memory | undefined, here: Memory | undefined, there: Memory | undefined): Memory | undefined {
  if (equal(here, base)) return there
  if (equal(there, base) || !there) return here
  if (!here) return there
  // Answered on both: the latest answer sets the schedule. On the same day a miss does, as it does on one device.
  const last = here.seen !== there.seen ? (here.seen > there.seen ? here : there) : here.last === 'wrong' ? here : there
  return {
    ...last, born: here.born < there.born ? here.born : there.born,
    right: sum(base?.right, here.right, there.right), wrong: sum(base?.wrong, here.wrong, there.wrong),
  }
}

export function merge(base: Progress, here: Progress, there: Progress): Progress {
  const own = <K extends keyof Progress>(k: K): Progress[K] => (equal(here[k], base[k]) ? there[k] : here[k])
  const cards: Progress['cards'] = {}
  for (const id of keys(there.cards, here.cards)) {
    const m = memory(base.cards[id], here.cards[id], there.cards[id])
    if (m) cards[id] = m
  }
  const days: Progress['days'] = {}
  for (const d of keys(there.days, here.days)) {
    const n = sum(base.days[d], here.days[d], there.days[d])
    if (n) days[d] = n
  }
  const felt = [0, 1, 2].map((i) => [0, 1].map((j) => sum(base.sure[i]?.[j], here.sure[i]?.[j], there.sure[i]?.[j])) as [number, number])
  return {
    ...there, ...here, cards, days,
    points: sum(base.points, here.points, there.points),
    repaired: list(base.repaired, here.repaired, there.repaired),
    lessons: list(base.lessons, here.lessons, there.lessons),
    watched: list(base.watched, here.watched, there.watched),
    played: list(base.played, here.played, there.played),
    tests: list(base.tests, here.tests, there.tests).sort((a, b) => (a.day < b.day ? -1 : a.day > b.day ? 1 : 0)).slice(-LIMITS.testsKept),
    sure: felt.some(([, n]) => n) ? felt : [],
    focus: own('focus'), mine: own('mine'),
    backup: here.backup > there.backup ? here.backup : there.backup,
  }
}
