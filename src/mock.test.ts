import { expect, test } from 'vitest'
import { lessons, questions, topics } from './content'
import type { Question } from '../content/types'
import { addDays, dayKey, dueDay, empty, finishTest, LIMITS, revive } from './engine'
import { clock, draw, examOf, mark, MOCK, pool, reviveRun, secondsEach, sizesFor, start, type Run } from './mock'
import { isRight, shownOptions, shownSteps } from './quiz'

const salt = '7'
/** The taps that answer a question right. */
const solve = (q: Question): number[] => {
  if (q.kind === 'bug') return [q.lines[0]]
  if (q.kind === 'blank') return [q.tiles.indexOf(q.answer)]
  if (q.kind === 'order') return q.steps.map((s) => shownSteps(q, salt).indexOf(s))
  return shownOptions(q, salt).flatMap((o, i) => (o.ok ? [i] : []))
}
const run = (qs: Question[], picks: Run['picks']): Run => ({ scope: 'all', ids: qs.map((q) => q.id), salt, picks, marked: [], at: 0, ends: null })

test('every question can be answered right, and an empty answer is wrong', () => {
  for (const q of questions) {
    expect(isRight(q, solve(q), salt), q.id).toBe(true)
    expect(isRight(q, [], salt), q.id).toBe(false)
  }
})
test('part of a “select all” or an unfinished order is wrong', () => {
  for (const q of questions) if (q.kind === 'multi' || q.kind === 'order') expect(isRight(q, solve(q).slice(1), salt), q.id).toBe(false)
})
test('asks only about finished lessons', () => {
  expect(pool('agents', empty).flat()).toEqual([])
  expect(pool('agents', { ...empty, lessons: ['agent-loop'] }).flat().length).toBeGreaterThan(5)
})
test('takes the same number from each topic, without repeats', () => {
  const g = (name: string, n: number) => Array.from({ length: n }, (_, i) => ({ id: name + i }))
  const ids = draw([g('a', 30), g('b', 30), g('c', 2)], 12, 'x')
  expect(new Set(ids).size).toBe(12)
  expect(['a', 'b', 'c'].map((t) => ids.filter((id) => id.startsWith(t)).length)).toEqual([5, 5, 2])
  expect(draw([g('a', 3)], 10, 'x')).toHaveLength(3)
})
test('offers sizes that fit', () => {
  expect(sizesFor(25)).toEqual([10, 20])
  expect(sizesFor(4)).toEqual([4])
  expect(sizesFor(0)).toEqual([])
})
test('draws by weight for an exam', () => {
  const g = (name: string, n: number) => Array.from({ length: n }, (_, i) => ({ id: name + i }))
  const ids = draw([g('a', 40), g('b', 40), g('c', 40), g('d', 40)], 65, 'x', [30, 26, 24, 20])
  expect(new Set(ids).size).toBe(65)
  expect(['a', 'b', 'c', 'd'].map((t) => ids.filter((id) => id.startsWith(t)).length)).toEqual([19, 17, 16, 13])
  expect(draw([g('a', 5), []], 10, 'x', [30, 70])).toHaveLength(5)
})
test('an exam names real lessons, each in one part, and its weights make 100', () => {
  for (const { exam } of topics) {
    if (!exam) continue
    const ids = exam.parts.flatMap((x) => x.lessons)
    expect(ids.filter((id) => !lessons.some((l) => l.id === id))).toEqual([])
    expect(new Set(ids).size).toBe(ids.length)
    expect(exam.parts.reduce((n, x) => n + x.weight, 0)).toBe(100)
  }
})
test('an exam also asks about finished lessons of other topics, in the real size and time', () => {
  const p = { ...empty, lessons: ['saa-who', 'aws-twice'] }
  const groups = pool('saa', p)
  expect(groups.map((g) => g.length > 0)).toEqual([true, true, false, false])
  expect(groups.flat().every((q) => ['single', 'multi', 'scenario', 'output'].includes(q.kind))).toBe(true)
  expect(groups[1].every((q) => q.topic === 'aws')).toBe(true)
  expect(sizesFor(80, 'saa')).toEqual([10, 20, 40, 65])
  expect(secondsEach('saa') * 65).toBe(130 * 60)
  const r = start('saa', 10, true, p, 1000)
  const m = mark(r)
  expect(m.parts.map((x) => x.name)).toEqual(examOf('saa')!.parts.map((x) => x.name))
  expect(m.parts.reduce((n, x) => n + x.total, 0)).toBe(10)
})
test('the clock follows the number of questions', () => {
  expect(start('react', 10, true, empty, 1000).ends).toBe(1000 + 10 * MOCK.secondsEach * 1000)
  expect(start('react', 10, false, empty, 1000).ends).toBeNull()
  expect(clock(61_000)).toBe('1:01')
  expect(clock(-5)).toBe('0:00')
})
test('counts right answers per topic and names the lessons to repeat', () => {
  const qs = ['re-batch', 're-st-key', 'aws-sqs'].map((id) => questions.find((q) => q.id === id)!)
  const m = mark(run(qs, { 're-batch': solve(qs[0]) }))
  expect(m).toMatchObject({ right: 1, total: 3, percent: 33, missed: ['re-st-key', 'aws-sqs'] })
  expect(m.topics).toEqual([{ topic: 'react', right: 1, total: 2 }, { topic: 'aws', right: 0, total: 1 }])
  expect(m.weak.map((l) => l.id)).toEqual(['re-state'])
})
test('a saved test comes back, unless a question is gone', () => {
  const r = run(questions.slice(0, 3), {})
  expect(reviveRun(JSON.parse(JSON.stringify(r)))).toEqual(r)
  expect(reviveRun({ ...r, ids: ['no-such-question'] })).toBeNull()
  expect(reviveRun(null)).toBeNull()
})
test('misses return tomorrow, new right answers a few per day, and the score is kept', () => {
  const now = new Date('2027-03-01T20:00:00')
  const day = dayKey(now)
  const results = [...Array(10)].map((_, i) => ({ id: `n${i}`, ok: i > 0 }))
  const p = finishTest(empty, results, { scope: 'all', right: 9, total: 12 }, now)
  const due = Object.values(p.cards).map(dueDay)
  expect(dueDay(p.cards.n0)).toBe(addDays(day, 1))
  expect(due.filter((d) => d === addDays(day, 1))).toHaveLength(LIMITS.fresh + 1)
  expect(due.filter((d) => d === addDays(day, 3))).toHaveLength(1)
  expect(p.days[day]).toBe(10)
  expect(p.tests).toEqual([{ day, scope: 'all', right: 9, total: 12 }])
  expect(revive(JSON.parse(JSON.stringify(p)), now)?.tests).toEqual(p.tests)
  const { tests: _, ...old } = p
  expect(revive(old, now)?.tests).toEqual([])
})
