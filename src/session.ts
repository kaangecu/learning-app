import { focuses, facts, lessons, questions } from './content'
import type { Fact, Lesson, Question } from './content/types'
import { plan, type Progress } from './engine'
import { shuffled } from './ui/Quiz'

export type Item = { q: Question } | { f: Fact } | { l: Lesson }

/**
 * Today's Quick in: reviews first, then a few new questions, with a fact after every second one.
 * Questions stay grouped by topic, because mixing unrelated topics is not a proven gain.
 */
export function todaysItems(p: Progress, today: string, seed: string) {
  const { reviews, fresh, back, waiting } = plan(p, today)
  const order = focuses.find((f) => f.id === p.focus)?.order ?? []
  const rank = (x: { topic: string }) => order.indexOf(x.topic as never)
  const grouped = <T extends { topic: string }>(xs: T[]) => [...xs].sort((a, b) => rank(a) - rank(b))

  const old = grouped(reviews.flatMap((id) => questions.find((q) => q.id === id) ?? []))
  const unseen = questions.filter((q) => !p.cards[q.id] && (!q.after || p.lessons.includes(q.after)))
  const fresher = grouped(shuffled(unseen, seed)).slice(0, fresh)
  const qs = [...old, ...fresher]
  const next = back === null ? grouped(lessons).find((l) => !p.lessons.includes(l.id)) : undefined

  const tales = back === null ? grouped(shuffled(facts, today)) : []
  const items: Item[] = []
  qs.forEach((q, i) => {
    items.push({ q })
    const f = i % 2 ? tales.shift() : undefined
    if (f) items.push({ f })
  })
  if (!qs.length) items.push(...tales.splice(0, 4).map((f) => ({ f })))
  if (next) items.push({ l: next })
  return { items, reviews: old.length, fresh: fresher.length, back, waiting }
}

/**
 * The cards around a lesson's questions. A lesson that asks first opens with its cover, and keeps
 * only the cards for questions that were not answered right, unless `all` is wanted.
 */
export function lessonCards(l: Lesson, known: string[] = [], all = false) {
  if (!l.asksFirst) return { before: l.cards, after: [], hidden: 0 }
  const rest = l.cards.filter((c) => c.kind !== 'cover')
  const after = rest.filter((c) => all || !c.for || !known.includes(c.for))
  return { before: l.cards.filter((c) => c.kind === 'cover'), after, hidden: rest.length - after.length }
}

/** Questions of a topic that may be asked: the ones without a lesson, after their lesson, or seen in it. */
export const ready = (topic: string, p: Progress) =>
  questions.filter((q) => q.topic === topic && (!q.after || p.lessons.includes(q.after) || !!p.cards[q.id]))

/** Extra practice: anything already seen. It counts for the day and for winning back a streak. */
export const extraItems = (p: Progress, seed: string): Item[] =>
  shuffled(questions.filter((q) => p.cards[q.id]), seed).slice(0, 10).map((q) => ({ q }))
