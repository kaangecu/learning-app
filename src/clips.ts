import type { Clip } from '../content/types'

export const seconds = (t: string) => t.split(':').reduce((sum, n) => sum * 60 + Number(n), 0)
export const length = (c: Clip) => (c.to ? seconds(c.to) - seconds(c.from) : 0)
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
