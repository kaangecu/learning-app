import type { Term } from '../content/types'
import { terms } from './content'

/** Finds the technical words in a text, so that they can be tapped. */
export const term = (id: string) => terms.find((t) => t.id === id)!

const byForm = new Map(terms.flatMap((t) => [...(t.only ? [] : [t.name]), ...(t.forms ?? [])].map((f) => [f.toLowerCase(), t] as const)))
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Longest first, so “dead-letter queue” wins over “queue”.
const FIND = new RegExp(`(?<![\\w-])(${[...byForm.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?:e?s)?(?!\\w)`, 'gi')

export type Piece = string | { term: Term; text: string }

/** Splits text at its terms. Each term is marked once, and those in `skip` stay plain. */
export function split(text: string, skip: Iterable<string> = []): Piece[] {
  const seen = new Set(skip)
  const out: Piece[] = []
  let at = 0
  for (const m of text.matchAll(FIND)) {
    const t = byForm.get(m[1].toLowerCase())!
    if (seen.has(t.id)) continue
    seen.add(t.id)
    if (m.index > at) out.push(text.slice(at, m.index))
    out.push({ term: t, text: m[0] })
    at = m.index + m[0].length
  }
  if (at < text.length) out.push(text.slice(at))
  return out
}

/** The ids of the terms used in some texts, in order of appearance. */
export const used = (...texts: (string | undefined)[]) => split(texts.filter(Boolean).join('\n')).flatMap((p) => (typeof p === 'string' ? [] : [p.term.id]))
