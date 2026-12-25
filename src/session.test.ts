import { expect, test } from 'vitest'
import type { Lesson } from '../content/types'
import { lessonCards } from './session'

const lesson: Lesson = {
  id: 'x', topic: 'react', title: 'X', minutes: 5, checked: '2026-12-25', sources: [], asksFirst: true, check: ['a', 'b'],
  cards: [
    { kind: 'cover', title: 'Cover', text: '' },
    { kind: 'text', title: 'About a', text: [], for: 'a' },
    { kind: 'text', title: 'About b', text: [], for: 'b' },
    { kind: 'recap', title: 'Recap', points: [] },
  ],
}
const titles = (known: string[], all?: boolean) => lessonCards(lesson, known, all).after.map((c) => c.title)

test('a lesson that asks first shows only the cards for what was missed', () => {
  expect(lessonCards(lesson).before.map((c) => c.title)).toEqual(['Cover'])
  expect(titles([])).toEqual(['About a', 'About b', 'Recap'])
  expect(titles(['a'])).toEqual(['About b', 'Recap'])
  expect(titles(['a', 'b'])).toEqual(['Recap'])
  expect(lessonCards(lesson, ['a', 'b']).hidden).toBe(2)
})
test('the hidden cards can be read anyway', () => expect(titles(['a', 'b'], true)).toEqual(['About a', 'About b', 'Recap']))
test('other lessons keep all their cards in front', () => {
  const { before, after } = lessonCards({ ...lesson, asksFirst: undefined }, ['a'])
  expect([before.length, after.length]).toEqual([4, 0])
})
