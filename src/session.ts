import { focuses, facts, lessons, questions, terms, topics } from './content'
import type { Fact, Lesson, Question, Topic, TopicId } from '../content/types'
import { plan, strength, type Progress } from './engine'
import { shuffled } from './quiz'

/** The chosen topics, or all software topics for whoever never chose. Only those with a lesson can be chosen. */
export const myTopics = (p: Progress): Topic[] => {
  const mine = topics.filter((t) => p.mine?.[t.id])
  return mine.length ? mine : topics.filter((t) => !t.everyday)
}
const isMine = (p: Progress) => { const ids = myTopics(p).map((t) => t.id); return (x: { topic: TopicId }) => ids.includes(x.topic) }
export const mineOnly = <T extends { topic: TopicId }>(p: Progress, list: T[]) => list.filter(isMine(p))

/** The chosen topics in the order for Quick in. A focus is a ready-made order, or the id of the topic to put first. */
export function orderOf(p: Progress): TopicId[] {
  const mine = myTopics(p).map((t) => t.id)
  const order = focuses.find((f) => f.id === p.focus)?.order ?? [p.focus as TopicId]
  return [...new Set([...order, ...mine])].filter((t) => mine.includes(t))
}

/** The words of the chosen topics. */
export const myTerms = (p: Progress) => { const mine = myTopics(p); return terms.filter((t) => mine.some((m) => (m.everyday ? m.id : undefined) === t.in)) }

/** Whoever is new to a topic reads first, and whoever knows it well is asked first. Otherwise the lesson decides. */
export const asksFirst = (l: Lesson, p: Progress) => {
  const how = p.mine?.[l.topic]
  return how === 'new' ? false : how === 'well' ? true : !!l.asksFirst
}
/** Whether a question may come up before it was ever answered. */
export function open(q: Question, p: Progress) {
  const how = p.mine?.[q.topic]
  if (how === 'well') return true
  if (how !== 'new') return !q.after || p.lessons.includes(q.after)
  // Nothing may be asked that was not explained yet, so a question without a lesson waits for the first one of its topic.
  const from = q.after ?? lessons.find((l) => l.check.includes(q.id))?.id
  return from ? p.lessons.includes(from) : lessons.some((l) => l.topic === q.topic && p.lessons.includes(l.id))
}

export type Item = { q: Question } | { f: Fact } | { l: Lesson }

/**
 * Today's Quick in: reviews first, then a few new questions, with a fact after every second one.
 * Questions stay grouped by topic, because mixing unrelated topics is not a proven gain.
 */
export function todaysItems(p: Progress, today: string, seed: string) {
  const own = mineOnly(p, questions).filter((q) => p.cards[q.id]).map((q) => [q.id, p.cards[q.id]])
  const { reviews, fresh, back, waiting } = plan({ ...p, cards: Object.fromEntries(own) }, today)
  const order = orderOf(p)
  const rank = (x: { topic: TopicId }) => order.indexOf(x.topic)
  const grouped = <T extends { topic: TopicId }>(xs: T[]) => [...xs].sort((a, b) => rank(a) - rank(b))

  const old = grouped(reviews.flatMap((id) => questions.find((q) => q.id === id) ?? []))
  const unseen = mineOnly(p, questions).filter((q) => !p.cards[q.id] && open(q, p))
  const fresher = grouped(shuffled(unseen, seed)).slice(0, fresh)
  const qs = [...old, ...fresher]
  const next = back === null ? grouped(mineOnly(p, lessons)).find((l) => !p.lessons.includes(l.id)) : undefined

  const tales = back === null ? grouped(shuffled(mineOnly(p, facts), today)) : []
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
export function lessonCards(l: Lesson, known: string[] = [], all = false, asks = !!l.asksFirst) {
  if (!asks) return { before: l.cards, after: [], hidden: 0 }
  const rest = l.cards.filter((c) => c.kind !== 'cover')
  const after = rest.filter((c) => all || !c.for || !known.includes(c.for))
  return { before: l.cards.filter((c) => c.kind === 'cover'), after, hidden: rest.length - after.length }
}

/** Questions of a topic that may be asked: the ones without a lesson, after their lesson, or seen in it. */
export const ready = (topic: string, p: Progress) =>
  questions.filter((q) => q.topic === topic && (open(q, p) || !!p.cards[q.id]))

/** Extra practice: anything already seen. It counts for the day and for winning back a streak. */
export const extraItems = (p: Progress, seed: string): Item[] =>
  shuffled(mineOnly(p, questions).filter((q) => p.cards[q.id]), seed).slice(0, 10).map((q) => ({ q }))

/** The share of a topic that is probably still remembered, in percent. */
export const strengthOf = (topic: TopicId, p: Progress, today: string) => strength(p, questions.filter((q) => q.topic === topic).map((q) => q.id), today)
