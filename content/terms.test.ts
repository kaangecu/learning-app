import { expect, test } from 'vitest'
import { facts, lessons, plays, questions, topics } from './index'
import { split, termsOf, used, usedIn } from '../src/words'
import { terms } from './terms'

test('finds the longest term, plurals and code words', () => {
  expect(used('An SQS queue with a dead-letter queue')).toEqual(['sqs', 'dlq'])
  expect(used('FIFO queues and promise callbacks, as a schema promises')).toEqual(['fifo', 'promise', 'schema'])
  expect(used('useEffect(() => {')).toEqual(['effect'])
  expect(used('modelId stagent tool_use')).toEqual([])
})
test('marks a term once and keeps the text whole', () => {
  const text = 'A tool is a tool, and an agent uses it.'
  const parts = split(text, ['agent'])
  expect(parts.map((p) => (typeof p === 'string' ? p : p.text)).join('')).toBe(text)
  expect(parts.filter((p) => typeof p !== 'string')).toHaveLength(1)
})
test('ids and spellings are unique', () => {
  for (const { id } of topics) {
    const forms = termsOf(id).flatMap((t) => [t.name, ...(t.forms ?? [])].map((f) => f.toLowerCase()))
    expect(forms.filter((f, i) => forms.indexOf(f) !== i), id).toEqual([])
  }
  expect(new Set(terms.map((t) => t.id)).size).toBe(terms.length)
})
test('hidden terms exist', () => {
  for (const q of questions) for (const id of q.spoils ?? []) expect(terms.some((t) => t.id === id), `${q.id} ${id}`).toBe(true)
})
test('every term appears in the content or in another meaning', () => {
  const all = JSON.stringify([questions, facts, lessons, plays]).replaceAll('\\"', '"') + terms.map((t) => t.means).join(' ')
  const plannedOnly = ['rag', 'evals', 'injection']
  const found = used(all)
  expect(termsOf().filter((t) => !found.includes(t.id) && !plannedOnly.includes(t.id)).map((t) => t.id)).toEqual([])
})
test('an everyday topic opens only its own words', () => {
  expect(usedIn('money', 'The state of a queue, with interest')).toEqual(['m-interest'])
  expect(used('Compound interest and a minimal pair')).toEqual([])
  for (const { id } of topics.filter((t) => t.everyday)) {
    const own = <T extends { topic: string }>(list: T[]) => list.filter((x) => x.topic === id)
    const found = usedIn(id, JSON.stringify([own(questions), own(facts), own(lessons)]), ...termsOf(id).map((t) => t.means))
    expect(termsOf(id).filter((t) => !found.includes(t.id)).map((t) => t.id), id).toEqual([])
  }
})
