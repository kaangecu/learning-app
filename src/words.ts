import type { Term, TopicId } from '../content/types'
import { terms, topics } from './content'

/** Finds the technical words in a text, so that they can be tapped. */
export const term = (id: string) => terms.find((t) => t.id === id)!

/** The words that open in a text of this topic. The software topics have theirs in common, and every other topic has its own. */
export const termsOf = (topic?: TopicId) => { const own = topics.find((t) => t.id === topic)?.everyday ? topic : undefined; return terms.filter((t) => t.in === own) }

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
function finder(list: Term[]) {
  const byForm = new Map(list.flatMap((t) => [...(t.only ? [] : [t.name]), ...(t.forms ?? [])].map((f) => [f.toLowerCase(), t] as const)))
  // Longest first, so “dead-letter queue” wins over “queue”.
  const find = new RegExp(`(?<![\\w-])(${[...byForm.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?:e?s)?(?!\\w)`, 'gi')
  return { byForm, find }
}
const finders = new Map([undefined, ...topics.map((t) => t.id)].map((id) => [id, finder(termsOf(id))]))

export type Piece = string | { term: Term; text: string }

/** Splits text at its terms. Each term is marked once, and those in `skip` stay plain. */
export function split(text: string, skip: Iterable<string> = [], topic?: TopicId): Piece[] {
  const { byForm, find } = finders.get(topic)!
  const seen = new Set(skip)
  const out: Piece[] = []
  let at = 0
  for (const m of text.matchAll(find)) {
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
export const usedIn = (topic: TopicId | undefined, ...texts: (string | undefined)[]) => split(texts.filter(Boolean).join('\n'), [], topic).flatMap((p) => (typeof p === 'string' ? [] : [p.term.id]))
export const used = (...texts: (string | undefined)[]) => usedIn(undefined, ...texts)
