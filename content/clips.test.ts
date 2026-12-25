import { describe, expect, it } from 'vitest'
import { length, seconds } from '../src/clips'
import { clips } from './clips'
import { lessons, topics } from './index'

describe('clips', () => {
  it('uses each id once', () => expect(new Set(clips.map((c) => c.id)).size).toBe(clips.length))
  it('shows at most one clip in a lesson', () => {
    const used = clips.flatMap((c) => c.lesson ?? [])
    expect(new Set(used).size).toBe(used.length)
  })
  it.each(clips)('clip $id can be shown', (c) => {
    expect(c.video).toMatch(/^[\w-]{11}$/)
    expect(topics.some((t) => t.id === c.topic)).toBe(true)
    expect(!c.lesson || lessons.some((l) => l.id === c.lesson && l.topic === c.topic)).toBe(true)
    for (const t of [c.from, c.to ?? '0:00']) expect(t).toMatch(/^(\d+:)?\d{1,2}:\d\d$/)
    if (c.to) expect(seconds(c.to)).toBeGreaterThan(seconds(c.from))
    // Longer than this belongs in two clips.
    expect(length(c)).toBeLessThanOrEqual(7 * 60)
    expect(c.area.trim() && c.about.trim() && c.ask.trim() && c.gist.trim()).toBeTruthy()
  })
})
