import { describe, expect, it } from 'vitest'
import { facts, focuses, lessons, plays, questions, topics } from './index'
import { CHECKED, src } from './sources'
import type { Question } from './types'

const known = Object.values(src)
const twice = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i)

/** Mistakes the types cannot catch. An empty list means the question can be answered. */
function problems(q: Question): string[] {
  const out: string[] = []
  const need = (ok: boolean, message: string) => { if (!ok) out.push(message) }
  need(q.prompt.trim() !== '', 'has no prompt')
  need(q.hint.trim() !== '', 'has no hint')
  need(q.why.trim() !== '', 'has no reason')
  need(known.includes(q.source), 'uses a source that is not in sources.ts')
  const { after } = q as { after?: string }
  need(!after || lessons.some((l) => l.id === after), `waits for a lesson that does not exist: ${after}`)
  if ('options' in q) {
    const right = q.options.filter((o) => o.ok).length
    need(q.options.length > 1, 'needs at least two options')
    need(q.kind === 'multi' ? right > 0 : right === 1, `has ${right} right answers`)
    need(q.options.every((o) => o.ok || o.no), 'has a wrong option without an explanation')
    need(!twice(q.options.map((o) => o.text)).length, 'repeats an option')
  }
  if (q.kind === 'bug') {
    const count = q.code.split('\n').length
    need(q.lines.length > 0 && q.lines.every((n) => Number.isInteger(n) && n >= 0 && n < count), 'points at a line outside its code')
  }
  if (q.kind === 'blank') {
    need(q.code.split('____').length === 2, 'needs exactly one ____ gap')
    need(q.tiles.includes(q.answer), 'does not offer its answer as a tile')
    need(!twice(q.tiles).length, 'repeats a tile')
  }
  if (q.kind === 'order') need(q.steps.length > 1 && !twice(q.steps).length, 'needs two or more different steps')
  return out
}

describe('content', () => {
  it('uses each id once', () => {
    for (const list of [topics, lessons, questions, facts, focuses, plays]) expect(twice(list.map((x) => x.id))).toEqual([])
  })
  it.each(questions)('question $id can be answered', (q) => expect(problems(q)).toEqual([]))
  it.each(lessons)('lesson $id is complete', (l) => {
    expect(l.cards.length).toBeGreaterThan(0)
    expect(l.sources.length).toBeGreaterThan(0)
    expect(l.check.length).toBeGreaterThan(0)
    expect(l.check.filter((id) => !questions.some((q) => q.id === id)), 'check questions that do not exist').toEqual([])
    for (const c of l.cards) {
      if (c.kind !== 'code') continue
      const used = [...new Set(c.lines.map(([step]) => step))].sort((a, b) => a - b)
      expect(used, `"${c.title}" needs code for every step`).toEqual(c.steps.map((_, i) => i + 1))
    }
  })
  it.each(lessons.filter((l) => l.asksFirst || l.lively))('lesson $id explains each question it asks', (l) => {
    const cards = l.cards.filter((c) => c.kind !== 'cover' && c.kind !== 'recap')
    expect([...new Set(cards.map((c) => c.for))]).toEqual(l.check)
  })
  it.each(plays)('interactive lesson $id is complete', (x) => {
    expect(twice(x.goals.map((g) => g.id))).toEqual([])
    expect(x.goals.length && x.learned.length && x.check.length).toBeGreaterThan(0)
    expect(x.check.map((id) => questions.find((q) => q.id === id)?.topic)).toEqual(x.check.map(() => x.topic))
    expect(lessons.find((l) => l.id === x.lesson)?.topic).toBe(x.topic)
    expect(known).toContain(x.source)
  })
  it.each(plays.filter((p) => p.game))('the rounds of $id can be won', ({ game, goals }) => {
    const g = game!
    expect(g.rounds.map((r) => r.id)).toEqual(goals.map((x) => x.id))
    const fits = (list: number[], n: number) => expect(list.every((i) => Number.isInteger(i) && i >= 0 && i < n) && list.length > 0).toBe(true)
    if (g.kind === 'sort') for (const r of g.rounds) {
      expect([...new Set(r.cards.map((c) => c.bin))].sort()).toEqual(r.bins.map((_, i) => i))
      expect(twice(r.cards.map((c) => c.code ?? c.text))).toEqual([])
      expect(r.cards.filter((c) => { const n = c.text.split('*').length; return c.code ? n !== 1 : n < 3 || n % 2 === 0 }).map((c) => c.text), 'cards mark the words that decide').toEqual([])
    }
    if (g.kind === 'fix') for (const r of g.rounds) for (const p of r.problems) {
      expect(p.needs.every((id) => r.parts.some((x) => x.id === id))).toBe(true)
      expect(Object.keys(p.still).sort()).toEqual([...p.needs].sort())
    }
    if (g.kind === 'shape') for (const r of g.rounds) for (const p of r.pieces) { fits(p.fits, r.holes.length); expect(p.why).toHaveLength(r.holes.length) }
    if (g.kind === 'door') for (const r of g.rounds) { expect(new Set(r.guests.map((x) => x.ok)).size).toBe(2); expect(twice(r.guests.map((x) => x.code))).toEqual([]) }
    if (g.kind === 'wish') for (const r of g.rounds) for (const t of r.tricks) { expect(t.add.filter((a) => a.ok)).toHaveLength(1); expect(t.add.every((a) => a.ok || a.no)).toBe(true) }
    if (g.kind === 'change') for (const r of g.rounds) {
      expect(r.parts.every((p) => !p.to === !p.gives)).toBe(true)
      expect(r.wants.every((w) => r.parts[w.part]?.to)).toBe(true)
      expect(twice(r.wants.map((w) => String(w.part)))).toEqual([])
      expect(r.parts.filter((p) => p.to).length, 'at least one change must be wrong').toBeGreaterThan(r.wants.length)
    }
    if (g.kind === 'group') for (const r of g.rounds) { expect(r.groups.map((x) => x.items.length)).toEqual([4, 4, 4, 4]); expect(twice(r.groups.flatMap((x) => x.items))).toEqual([]) }
    if (g.kind === 'brew') for (const r of g.rounds) {
      const shelf = new Set(r.shelf)
      for (const o of r.orders) {
        expect(o.mix.every((id) => shelf.has(id)), `“${o.need}” needs something that is not on the shelf yet`).toBe(true)
        shelf.add(o.makes)
      }
      expect([...shelf].filter((id) => !g.things.some((t) => t.id === id))).toEqual([])
      expect(twice(r.orders.map((o) => [...o.mix].sort().join()))).toEqual([])
    }
  })
  it('puts only rounds into lessons that exist, from the same topic', () => {
    for (const l of lessons) for (const c of l.cards) if (c.kind === 'play') {
      const p = plays.find((x) => x.id === c.play)
      expect(p?.topic, c.title).toBe(l.topic)
      expect(p!.game!.rounds.map((r) => r.id), c.title).toContain(c.round)
    }
  })
  it('uses card links only in lessons that ask first or are lively', () => expect(lessons.filter((l) => !l.asksFirst && !l.lively && l.cards.some((c) => c.for)).map((l) => l.id)).toEqual([]))
  it('gives every fact a known source', () => expect(facts.filter((f) => !known.includes(f.source)).map((f) => f.id)).toEqual([]))
  it('orders every software topic in every focus', () => {
    const all = topics.filter((t) => !t.everyday).map((t) => t.id).sort()
    for (const f of focuses) expect([...f.order].sort(), f.id).toEqual(all)
  })
  it('has secure source links and a real last-checked date', () => {
    expect(known.filter((s) => !s.url.startsWith('https://'))).toEqual([])
    expect(new Date(CHECKED).toISOString().slice(0, 10)).toBe(CHECKED)
  })
})
