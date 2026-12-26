// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, test, vi } from 'vitest'
import type { GameData, OwnGame, Play } from '../../content/types'
import { plays } from '../content'
import { tap } from '../test/app'
import { Body, games, Round } from '.'
import { asks, find, passages } from './Near'
import { newStorm, over, served, STORM, tick, type Wait } from './Storm'
import { begin, nextJob, programs, take } from './Tick'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { cleanup(); vi.useRealTimers() })
const wait = (ms = 6000) => act(() => vi.advanceTimersByTime(ms))
const flip = (words: string) => fireEvent.click([...document.querySelectorAll('label')].find((l) => l.textContent!.includes(words))!.querySelector('input')!)
const times = (n: number, f: () => void) => { for (let i = 0; i < n; i++) f() }

/** How a person reaches each goal, in the order in which the lesson asks for them. Rush hour runs on a canvas and is tested in rush.test.ts. */
const ways: Record<Exclude<OwnGame, 'rush'>, Record<string, () => void>> = {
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
  drum: {
    steady: () => times(7, () => { tap('Drum here'); wait(200) }),
    once: () => { times(9, () => { tap('Drum here'); wait(100) }); wait(700) },
    same: () => times(3, () => { tap('Drum here'); wait(700) }),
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

/** The part of the screen that holds this text. */
const near = (words: string, selector: string) => [...document.querySelectorAll(selector)].find((x) => x.textContent!.includes(words))!
type Of<K extends GameData['kind']> = Extract<GameData, { kind: K }>
const pressed = (label: string, root: ParentNode = document) => {
  const el = [...root.querySelectorAll('button')].find((b) => (b.querySelector('b') ?? b).textContent === label)
  if (!el) throw new Error(`Nothing to press for “${label}”`)
  fireEvent.click(el)
}
/** Plays a round the right way, reading the answers from the content. Each game can also be asked for a mistake first. */
const solve = {
  sort: (r: Of<'sort'>['rounds'][number], slip: boolean) => {
    tap('Start sorting')
    const put = (wrong: boolean) => {
      const shown = document.querySelector('.card')!.textContent!.replace(/\s/g, '')
      const card = r.cards.find((c) => (c.code ?? c.text.replaceAll('*', '')).replace(/\s/g, '') === shown)!
      pressed(r.bins[wrong ? (card.bin + 1) % r.bins.length : card.bin].name, document.querySelector('.bins')!)
    }
    if (slip) { put(true); expect(document.querySelector('.missed')!.textContent).toContain('It goes to'); tap('Got it') }
    for (const _ of r.cards) { put(false); wait(300) }
  },
  door: (r: Of<'door'>['rounds'][number], slip: boolean) => {
    const answer = (wrong: boolean) => {
      const shown = document.querySelector('.guest')!.textContent!.replace(/\s/g, '')
      const g = r.guests.find((x) => x.code.replace(/\s/g, '') === shown)!
      tap(g.ok !== wrong ? 'Let in' : 'Keep out')
      expect(document.querySelector('.verdict')!.textContent).toContain(g.why)
      fireEvent.click(near(document.body.textContent!.includes('Finish') ? 'Finish' : 'Next guest', '.btn'))
    }
    if (slip) answer(true)
    for (const _ of r.guests) answer(false)
  },
  wish: (r: Of<'wish'>['rounds'][number], slip: boolean) => {
    tap('Make the wish')
    for (const t of r.tricks) {
      expect(document.body.textContent).toContain(t.did)
      const no = t.add.find((a) => !a.ok)!
      if (slip) { tap(no.text); expect(document.querySelector('.genie')!.textContent).toContain(no.no) }
      tap(t.add.find((a) => a.ok)!.text)
    }
  },
  change: (r: Of<'change'>['rounds'][number], slip: boolean) => {
    const at = (i: number) => fireEvent.click(document.querySelector('.swaps')!.children[i])
    const next = () => fireEvent.click(near(document.body.textContent!.includes('Finish') ? 'Finish' : 'Next order', '.btn'))
    if (slip) {
      const no = r.parts.findIndex((p, i) => p.to && i !== r.wants[0].part)
      at(no)
      expect(document.querySelector('.result')!.textContent).toContain(r.parts[no].gives)
      at(r.wants[0].part)
      next()
    }
    for (const w of slip ? [...r.wants.slice(1), r.wants[0]] : r.wants) { expect(document.querySelector('.order p')!.textContent).toBe(w.text); at(w.part); expect(document.querySelector('.result')!.textContent).toContain('Exactly that'); next() }
  },
  group: (r: Of<'group'>['rounds'][number], slip: boolean) => {
    const box = () => document.querySelector('.sixteen')!
    if (slip) {
      const four = [...r.groups[0].items.slice(0, 3), r.groups[1].items[0]]
      four.forEach((x) => pressed(x, box()))
      tap('Check these')
      expect(document.body.textContent).toContain('three of these belong together')
      four.forEach((x) => pressed(x, box()))
    }
    for (const g of r.groups) { g.items.forEach((x) => pressed(x, box())); tap('Check these'); expect(document.body.textContent).toContain(g.name) }
  },
  fix: (r: Of<'fix'>['rounds'][number], slip: boolean) => {
    const name = (id: string) => r.parts.find((x) => x.id === id)!.name
    for (const p of r.problems) {
      const box = near(p.text, '.problem')
      const give = (id: string) => { pressed(name(id), document.querySelector('.tray')!); tap('Put it here', box) }
      if (slip) {
        give(r.parts.find((x) => !p.needs.includes(x.id))!.id)
        tap('Try it out', box)
        expect(box.textContent).toContain('does not help here')
        fireEvent.click(box.querySelector('.in')!)
      }
      p.needs.forEach((id, i) => {
        give(id)
        tap('Try it out', box)
        const missing = p.needs[i + 1]
        expect(box.textContent).toContain(missing ? p.still[missing] : p.done)
      })
    }
  },
  shape: (r: Of<'shape'>['rounds'][number], slip: boolean) => {
    const one = (wrong: boolean) => {
      const piece = r.pieces.find((x) => x.text === document.querySelector('.card')!.textContent)!
      const hole = (i: number) => pressed(r.holes[i].name, document.querySelector('.holes')!)
      hole(piece.fits[0])
      if (wrong) {
        const no = r.holes.findIndex((_, i) => !piece.fits.includes(i))
        if (no >= 0) { hole(no); expect(document.body.textContent).toContain(piece.why[no]) } else { tap('It fits no other'); expect(document.body.textContent).toContain('more hole') }
      }
      piece.fits.slice(1).forEach(hole)
      tap('It fits no other')
      fireEvent.click(near(document.body.textContent!.includes('Finish') ? 'Finish' : 'Next piece', '.btn'))
    }
    if (slip) one(true)
    for (const _ of r.pieces) one(false)
  },
  brew: (r: Of<'brew'>['rounds'][number], slip: boolean, things: Of<'brew'>['things']) => {
    const name = (id: string) => things.find((x) => x.id === id)!.name
    const add = (id: string) => { const b = [...document.querySelectorAll<HTMLButtonElement>('.shelf .thing')].find((x) => x.textContent!.endsWith(name(id)))!; if (!b.disabled) fireEvent.click(b) }
    const next = () => fireEvent.click(near(document.body.textContent!.includes('Finish') ? 'Finish' : 'Next order', '.btn'))
    if (slip) {
      const [o] = r.orders
      const wrong = r.shelf.find((id) => !o.mix.includes(id))!
      for (let i = 0; i < 3; i++) { add(o.mix[0]); add(wrong); tap('Mix them') }
      expect(document.body.textContent).toContain('That was the last try')
      next()
    }
    for (const o of slip ? [...r.orders.slice(1), r.orders[0]] : r.orders) { o.mix.forEach(add); tap('Mix them'); expect(document.querySelector('.pot')!.textContent).toContain(name(o.makes)); next() }
  },
}
const run = (g: GameData, i: number, slip: boolean) => {
  switch (g.kind) {
    case 'sort': return solve.sort(g.rounds[i], slip)
    case 'door': return solve.door(g.rounds[i], slip)
    case 'wish': return solve.wish(g.rounds[i], slip)
    case 'change': return solve.change(g.rounds[i], slip)
    case 'group': return solve.group(g.rounds[i], slip)
    case 'fix': return solve.fix(g.rounds[i], slip)
    case 'shape': return solve.shape(g.rounds[i], slip)
    case 'brew': return solve.brew(g.rounds[i], slip, g.things)
  }
}
const shared = plays.filter((p): p is Play & { game: GameData } => !!p.game)

describe('every round of a shared game can be won, also after a mistake', () => {
  it.each(shared.flatMap((p) => p.game.rounds.map((r, i) => ({ p, i, name: `${p.id} ${r.id}` }))))('$name', ({ p, i }) => {
    for (const slip of [false, true]) {
      let won = 0
      render(<Round game={p.game} id={p.game.rounds[i].id} done={() => won++} />)
      run(p.game, i, slip)
      expect(won).toBe(1)
      cleanup()
    }
  })
  it('leads from round to round', () => {
    const p = shared[0]
    const won: string[] = []
    render(<Body it={p} win={(g) => won.push(g)} />)
    p.game.rounds.forEach((r, i) => { run(p.game, i, false); if (p.game.rounds[i + 1]) tap(`Next round: ${p.game.rounds[i + 1].name}`); expect(won.at(-1)).toBe(r.id) })
    expect(won).toEqual(p.goals.map((g) => g.id))
  })
})
test('a card can be dragged into its box, and falls back when it is let go elsewhere', () => {
  const p = shared.find((x) => x.game.kind === 'sort')!
  const r = (p.game as Of<'sort'>).rounds[0]
  render(<Round game={p.game} id={r.id} done={() => {}} />)
  tap('Start sorting')
  const card = document.querySelector<HTMLElement>('.card')!
  const right = r.cards.find((c) => c.text.replaceAll('*', '') === card.textContent)!.bin
  let under: Element = document.body
  document.elementsFromPoint = () => [under]
  const move = (to: Element) => {
    fireEvent.pointerDown(card, { clientX: 100, clientY: 100, pointerId: 1 })
    under = to
    fireEvent.pointerMove(card, { clientX: 120, clientY: 300, pointerId: 1 })
    expect(card.style.translate).toBe('20px 200px')
    fireEvent.pointerUp(card, { clientX: 120, clientY: 300, pointerId: 1 })
  }
  move(document.body)
  expect(card.style.translate).toBe('')
  expect(document.body.textContent).toContain('8 cards to go')
  move(document.querySelectorAll('.bin')[right].firstElementChild!)
  wait(300)
  expect(document.body.textContent).toContain('7 cards to go')
})
test('cards stand still until someone asks for more', () => {
  const p = shared.find((x) => x.game.kind === 'sort')!
  render(<Round game={p.game} id={p.game.rounds[0].id} done={() => {}} />)
  tap('Start sorting')
  expect(document.querySelector('.sink')).toBe(null)
  flip('Moving cards')
  fireEvent.animationEnd(document.querySelector('.sink')!, { animationName: 'sink' })
  expect(document.querySelector('.missed')!.textContent).toContain('The time was up')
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
