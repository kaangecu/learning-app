import { describe, expect, it } from 'vitest'
import { addDays, answer, backupDue, comeback, dayKey, dueDay, empty, level, plan, repairable, revive, streak, strength, type Progress } from './engine'

const on = (day: string) => new Date(`${day}T20:00:00`)
const D = '2027-03-26' // two days before the clocks change in Europe
const day = (n: number) => addDays(D, n)
const say = (p: Progress, n: number, id: string, ok = true, hint = false) => answer(p, id, ok, hint, on(day(n)))
const many = (p: Progress, n: number, count: number, prefix = 'x') => {
  for (let i = 0; i < count; i++) [p] = say(p, n, `${prefix}${i}`)
  return p
}

describe('reviews', () => {
  it('brings a new question back the next day and gives no points for it', () => {
    const [p, out] = say(empty, 0, 'q')
    expect(out).toMatchObject({ points: 0, next: 1 })
    expect(plan(p, day(0)).reviews).toEqual([])
    expect(plan(p, day(1)).reviews).toEqual(['q'])
  })
  it('gives points for remembering later, more after a longer gap, and stretches the gap', () => {
    let [p] = say(empty, 0, 'q')
    let out
    ;[p, out] = say(p, 1, 'q')
    expect(out.points).toBe(11)
    expect(out.next).toBeGreaterThan(1)
    const gap = out.next
    ;[p, out] = say(p, 1 + gap, 'q')
    expect(out.points).toBe(10 + gap)
    expect(out.next).toBeGreaterThan(gap)
  })
  it('ignores repeats on the same day and early correct answers', () => {
    let [p] = say(empty, 0, 'q')
    ;[p] = say(p, 1, 'q')
    const due = dueDay(p.cards.q)
    const [same, a] = say(p, 1, 'q', false)
    expect(dueDay(same.cards.q)).toBe(due)
    expect(a.points).toBe(0)
    const [early, b] = say(p, 2, 'q')
    expect(dueDay(early.cards.q)).toBe(due)
    expect(b.points).toBe(0)
  })
  it('counts an early miss', () => {
    let [p] = say(empty, 0, 'q')
    ;[p] = say(p, 1, 'q')
    ;[p] = say(p, 2, 'q', false)
    expect(p.cards.q.kept).toBe(false)
    expect(dueDay(p.cards.q)).toBe(day(3))
  })
  it('keeps to the daily limits', () => {
    const p = many(empty, 0, 40)
    expect(plan(p, day(0)).fresh).toBe(0)
    const next = plan(p, day(1))
    expect(next.reviews).toHaveLength(30)
    expect(next.waiting).toBe(10)
    expect(next.fresh).toBe(4)
    const [q] = answer(p, next.reviews[0], true, false, on(day(1)))
    expect(plan(q, day(1)).reviews).toHaveLength(29)
  })
})

describe('coming back', () => {
  it('offers five reviews and nothing new, then ten, then normal days', () => {
    let p = many(empty, 0, 20)
    expect(comeback(p, day(3))).toBe(null) // two missed days
    expect(plan(p, day(4))).toMatchObject({ back: 0, fresh: 0, waiting: 15 })
    expect(plan(p, day(4)).reviews).toHaveLength(5)
    ;[p] = answer(p, 'x0', true, false, on(day(4)))
    expect(plan(p, day(4)).reviews).toHaveLength(4)
    expect(plan(p, day(5))).toMatchObject({ back: 1, fresh: 0 })
    expect(plan(p, day(5)).reviews).toHaveLength(10)
    ;[p] = answer(p, 'x1', true, false, on(day(5)))
    expect(plan(p, day(6))).toMatchObject({ back: null, fresh: 4 })
  })
  it('does not treat a first visit as a break', () => expect(comeback(empty, D)).toBe(null))
})

describe('streak', () => {
  it('needs one answer a day and waits for today', () => {
    let [p] = say(empty, 0, 'a')
    ;[p] = say(p, 1, 'a')
    expect(streak(p, day(1))).toBe(2)
    expect(streak(p, day(2))).toBe(2)
    expect(streak(p, day(3))).toBe(0)
  })
  it('wins back a missed day with five more answers', () => {
    let [p] = say(empty, 0, 'a')
    ;[p] = say(p, 1, 'a')
    expect(repairable(p, day(3))).toEqual([day(2)])
    p = many(p, 3, 5)
    expect(streak(p, day(3))).toBe(1)
    const [q, out] = say(p, 3, 'a')
    expect(out.repaired).toBe(day(2))
    expect(streak(q, day(3))).toBe(4)
    expect(repairable(q, day(3))).toEqual([])
  })
  it('wins back two days in a row with ten more', () => {
    let [p] = say(empty, 0, 'a')
    p = many(p, 3, 11)
    expect(p.repaired).toEqual([day(2), day(1)])
    expect(streak(p, day(3))).toBe(4)
  })
  it('gives up on gaps that are too old, and on days before the first', () => {
    const [p] = say(empty, 0, 'a')
    expect(repairable(p, day(5))).toEqual([])
    expect(repairable(empty, D)).toEqual([])
  })
})

describe('strength, level and backup', () => {
  it('counts only what was recalled on a later day', () => {
    let [p] = say(empty, 0, 'a')
    expect(strength(p, ['a', 'b'], day(0))).toBe(0)
    ;[p] = say(p, 1, 'a')
    expect(strength(p, ['a', 'b'], day(1))).toBe(50)
    expect(strength(p, ['a', 'b'], day(40))).toBeLessThan(50)
  })
  it('raises the level at 60 and 180 points', () => expect([0, 59, 60, 180].map(level)).toEqual([1, 1, 2, 3]))
  it('asks for a backup after five questions, then weekly', () => {
    const p = many(empty, 0, 5)
    expect(backupDue(empty, D)).toBe(false)
    expect(backupDue(p, D)).toBe(true)
    expect(backupDue({ ...p, backup: D }, day(6))).toBe(false)
    expect(backupDue({ ...p, backup: D }, day(7))).toBe(true)
  })
  it('survives saving and loading, and refuses other files', () => {
    let p = many(empty, 0, 5)
    const back = revive(JSON.parse(JSON.stringify(p)), on(D))!
    expect(plan(back, day(1))).toEqual(plan(p, day(1)))
    expect(revive({ v: 2, cards: {}, days: {}, repaired: [], lessons: ['l'], points: 5 }, on(D)), 'saved before clips existed').toMatchObject({ lessons: ['l'], points: 5, watched: [], played: [] })
    expect(revive({ ...empty, watched: ['v-loop'] }, on(D))).toMatchObject({ watched: ['v-loop'] })
    expect(revive({ v: 2, cards: { a: {} }, days: {}, repaired: [], lessons: [], points: 0 }, on(D))).toBe(null)
    for (const bad of [null, 'x', {}, [], { v: 9 }]) expect(revive(bad, on(D))).toBe(null)
  })
  it('keeps the progress of the try-out', () => {
    const old = { v: 1, answers: { a: { right: 1, wrong: 0, last: 'right' } }, days: { [D]: 3 }, points: 20, lessons: ['l'], focus: 'work' }
    const p = revive(old, on(D))!
    expect(p).toMatchObject({ v: 2, points: 20, lessons: ['l'], focus: 'work', days: { [D]: 3 } })
    expect(dayKey(new Date(p.cards.a.card.due))).toBe(day(1))
  })
})
