import { describe, expect, it } from 'vitest'
import { addSure, answer, empty, type Progress } from './engine'
import { equal, merge } from './merge'

const at = (day: string) => new Date(`${day}T18:00:00`)
const say = (p: Progress, id: string, day: string, ok = true) => answer(p, id, ok, false, at(day))[0]
const base = say(say(empty, 'a', '2027-03-01'), 'b', '2027-03-01')

describe('joining two devices', () => {
  it('changes nothing when one side did nothing', () => {
    const more = say(base, 'c', '2027-03-02')
    expect(merge(base, more, base)).toEqual(more)
    expect(merge(base, base, more)).toEqual(more)
    expect(merge(more, more, more)).toEqual(more)
  })
  it('keeps every answer of both, and counts none twice', () => {
    const phone = say(say(base, 'a', '2027-03-02'), 'c', '2027-03-02')
    const tablet = say(base, 'b', '2027-03-02')
    const both = merge(base, phone, tablet)
    expect(Object.keys(both.cards).sort()).toEqual(['a', 'b', 'c'])
    expect(both.days['2027-03-02']).toBe(3)
    expect(both.points).toBe(phone.points + tablet.points - base.points)
    expect(both.points).toBeGreaterThan(phone.points)
    // The tablet fetches the joined copy and has nothing to add.
    expect(merge(tablet, tablet, both)).toEqual(both)
    expect(equal(merge(base, tablet, phone), both), 'the order does not matter').toBe(true)
  })
  it('takes the latest answer for the schedule when a question was answered on both', () => {
    const phone = say(base, 'a', '2027-03-02')
    const tablet = say(base, 'a', '2027-03-04', false)
    const { a } = merge(base, phone, tablet).cards
    expect(a).toMatchObject({ seen: '2027-03-04', last: 'wrong', right: 2, wrong: 1, born: '2027-03-01' })
  })
  it('joins lists, and respects what was taken away', () => {
    const old: Progress = { ...base, watched: ['x', 'y'], lessons: ['l'] }
    const phone: Progress = { ...old, watched: ['y'], lessons: ['l', 'm'], mine: { react: 'new' } }
    const tablet: Progress = { ...old, watched: ['x', 'y', 'z'], lessons: ['l', 'n'], focus: 'work' }
    const both = merge(old, phone, tablet)
    expect(both).toMatchObject({ mine: { react: 'new' }, focus: 'work' })
    expect([both.watched.sort(), both.lessons.sort()]).toEqual([['y', 'z'], ['l', 'm', 'n']])
  })
  it('adds up how sure someone was', () => {
    const old = addSure(base, 2, true)
    expect(merge(old, addSure(old, 2, false), addSure(old, 0, true)).sure).toEqual([[1, 1], [0, 0], [1, 2]])
  })
  it('lets a restored backup replace the copy', () => {
    const now = say(say(base, 'c', '2027-03-02'), 'd', '2027-03-02')
    expect(merge(now, base, now)).toEqual(base)
  })
})
