// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, test, vi } from 'vitest'
import type { PlayId } from '../../content/types'
import { plays } from '../content'
import { tap } from '../test/app'
import { games } from '.'
import { asks, find, passages } from './Near'
import { newStorm, over, served, STORM, tick, type Wait } from './Storm'
import { begin, nextJob, programs, take } from './Tick'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { cleanup(); vi.useRealTimers() })
const wait = (ms = 6000) => act(() => vi.advanceTimersByTime(ms))
const flip = (words: string) => fireEvent.click([...document.querySelectorAll('label')].find((l) => l.textContent!.includes(words))!.querySelector('input')!)
const times = (n: number, f: () => void) => { for (let i = 0; i < n; i++) f() }

/** How a person reaches each goal, in the order in which the lesson asks for them. Rush hour runs on a canvas and is tested in rush.test.ts. */
const ways: Record<Exclude<PlayId, 'rush'>, Record<string, () => void>> = {
  leak: {
    leak: () => { tap('Open the web page'); wait() },
    three: () => { for (const x of ['Reads web', 'Opens cust', 'Sends mail']) { flip(x); tap('Open the web page'); wait(); flip(x) } },
    ask: () => { flip('A person'); tap('Open the web page'); wait() },
  },
  desk: {
    full: () => times(7, () => { if (!document.querySelector('.desk.full')) tap('Next turn') }),
    cut: () => { tap('Start again'); flip('Cut long'); times(10, () => tap('Next turn')) },
    sum: () => { tap('Start again'); flip('Cut long'); times(14, () => { if (document.querySelector('.desk.full')) tap('Summarize'); else if (!document.body.textContent!.includes('The job is done')) tap('Next turn') }) },
  },
  near: {
    drag: () => {
      const map = document.querySelector('.map')!
      map.getBoundingClientRect = () => ({ left: 0, top: 0, width: 320, height: 260 }) as DOMRect
      fireEvent.pointerDown(map, { clientX: 160, clientY: 140, pointerId: 1 })
      fireEvent.pointerMove(map, { clientX: 262, clientY: 80, pointerId: 1 })
    },
    miss: () => tap('E-4417'),
    both: () => { tap('Both'); tap('E-4417'); tap('money back') },
  },
  storm: { crash: () => { tap('Start'); wait(12000) }, waves: () => { tap('Longer'); tap('Start'); wait(12000) }, calm: () => { tap('Longer + random'); tap('Start'); wait(12000) } },
  twice: {
    double: () => { tap('Pay €10'); wait(); tap('Try again'); wait() },
    fresh: () => { tap('New each'); tap('Pay €10'); wait(); tap('Try again'); wait() },
    once: () => { tap('One per'); tap('Pay €10'); wait(); tap('Try again'); wait() },
  },
  tick: {
    one: () => { tap('Run the code'); tap('log("C")'); tap('log("B")') },
    two: () => { tap('Next program'); tap('Run the code'); for (const x of 'BDA') tap(`log("${x}")`) },
    three: () => { tap('Next program'); tap('Run the code'); for (const x of 'DABC') tap(`log("${x}")`) },
  },
  ripple: {
    all: () => { tap('App'); wait() }, leaf: () => { tap('Search'); wait() },
    memo: () => { flip('in memo'); tap('App'); wait() }, broken: () => { flip('New object'); tap('App'); wait() },
  },
  rows: {
    wrong: () => { tap('Paint Ann'); tap('Add on top') },
    right: () => { tap('key={person.id}'); tap('Paint Ann'); tap('Add on top') },
    fresh: () => { tap('Reverse'); tap('Reverse'); tap('Paint Dan'); tap('Give the top') },
  },
}

describe('every goal can be reached, and not by accident', () => {
  it.each(Object.keys(ways) as (keyof typeof ways)[])('%s', (id) => {
    const Game = games[id]
    const won = new Set<string>()
    render(<Game win={(g) => won.add(g)} />)
    const goals = plays.find((p) => p.id === id)!.goals.map((g) => g.id)
    expect(Object.keys(ways[id])).toEqual(goals)
    goals.forEach((g, i) => {
      ways[id][g]()
      expect([...won]).toEqual(goals.slice(0, i + 1))
    })
  })
})

test('a wrong tap in the event loop changes nothing', () => {
  const Tick = games.tick
  render(<Tick win={() => {}} />)
  tap('Run the code')
  tap('log("B")')
  expect(document.body.textContent).toContain('all of those go before any timer')
  expect(document.querySelector('.printed')!.textContent).toBe('PrintedAD')
})
test('programs print what a real engine prints', async () => {
  vi.useRealTimers()
  for (const p of programs) {
    let l = begin(p)
    for (let j = nextJob(l); j; j = nextJob(l)) l = take(l, j)
    const real: string[] = []
    new Function('log', p.code)((x: string) => real.push(x))
    await new Promise((r) => setTimeout(r, 20))
    expect(l.out).toEqual(real)
  }
})
test('only waits that are longer and random calm the storm, whatever the luck', () => {
  const play = (wait: Wait, random = Math.random) => { let s = newStorm(); while (!over(s)) s = tick(s, wait, random); return s }
  expect(served(play('now'))).toBe(0)
  expect(served(play('longer'))).toBe(0)
  for (let seed = 1; seed <= 300; seed++) {
    let x = seed
    const s = play('random', () => (x = (x * 48271) % 2147483647) / 2147483647)
    expect(served(s), `seed ${seed}`).toBe(STORM.clients)
  }
})
test('search finds the right passage for both questions only in both ways', () => {
  const first = (mode: Parameters<typeof find>[1]) => asks.map((a) => find(a, mode)[0] === a.right)
  expect(first('meaning')).toEqual([true, false])
  expect(first('word')).toEqual([false, true])
  expect(first('both')).toEqual([true, true])
  expect(new Set(passages.map((p) => p.id)).size).toBe(passages.length)
})
