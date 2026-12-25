import { expect, test } from 'vitest'
import { answer, empty } from './engine'
import { standing } from './ui/Badge'

const on = (day: number) => new Date(2026, 11, day, 12)

test('a question shows its own label until it is answered, then how it went', () => {
  expect(standing('new')).toBe('New concept')
  expect(standing('known')).toBe('Should know')
  const [first] = answer(empty, 'q', true, false, on(1))
  expect(standing('new', first.cards.q)).toBe('Seen before')
  const [kept] = answer(first, 'q', true, false, on(2))
  expect(standing('new', kept.cards.q)).toBe('Remembered before')
  const [missed] = answer(kept, 'q', false, false, on(3))
  expect(standing('known', missed.cards.q)).toBe('Missed last time')
})
