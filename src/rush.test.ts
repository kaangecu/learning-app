import { expect, test } from 'vitest'
import { busy, newShop, reached, RUSH, send, step, waiting, type Shop } from './rush'

function play(s: Shop) {
  let time = 0
  let line = 0
  while (busy(s) && time < 60) {
    s = step(s, 0.02).shop
    line = Math.max(line, waiting(s))
    expect(s.orders.filter((o) => o.place === 'working').length).toBeLessThanOrEqual(s.workers)
    time += 0.02
  }
  return { s, time, line }
}

test('without a queue, a rush loses what no worker can take', () => {
  const { s } = play(send(newShop(false, 2), RUSH.size))
  expect(s.lost).toBeGreaterThan(0)
  expect(s.done + s.lost).toBe(RUSH.size)
})
test('a queue loses nothing, and more workers empty it faster', () => {
  const two = play(send(newShop(true, 2), RUSH.size))
  const five = play(send(newShop(true, 5), RUSH.size))
  expect(two.s).toMatchObject({ done: RUSH.size, lost: 0 })
  expect(two.line).toBeGreaterThan(0)
  expect(five.s).toMatchObject({ done: RUSH.size, lost: 0 })
  expect(five.time).toBeLessThan(two.time)
})
test('goals are reached by what happened', () => {
  expect(reached(newShop(true, 5))).toEqual([])
  expect(reached(play(send(newShop(false, 2), RUSH.size)).s)).toEqual(['lose'])
  expect(reached(play(send(newShop(true, 2), RUSH.size)).s)).toEqual(['safe'])
  expect(reached(play(send(newShop(true, 5), RUSH.size)).s)).toEqual(['safe', 'fast'])
})
test('the screen never fills up', () => {
  let s = newShop(true, 1)
  for (let i = 0; i < 9; i++) s = send(s, RUSH.size)
  expect(s.orders).toHaveLength(RUSH.most)
  expect(new Set(s.orders.map((o) => o.id)).size).toBe(RUSH.most)
})
