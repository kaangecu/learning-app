/** How the content is divided into files. The build divides it and the app puts it back together. */
import type { Clip, Fact, Focus, Lesson, Play, Question, Term, Topic, Unit } from '../content/types'
import type { Anim, AnimId } from '../content/anims'

export interface Content {
  topics: Topic[]
  focuses: Focus[]
  lessons: Lesson[]
  questions: Question[]
  facts: Fact[]
  terms: Term[]
  clips: Clip[]
  anims: Record<AnimId, Anim>
  plays: Play[]
}
interface Index extends Pick<Content, 'topics' | 'focuses' | 'questions' | 'facts'> {
  /** Lesson ids in the order they are taught. */
  order: string[]
}
export type FileName = `${string}.json`

export function divide(c: Content & { units: Unit[] }): Record<FileName, unknown> {
  const inLesson = new Set(c.units.flatMap((u) => [...u.questions, ...u.facts]).map((x) => x.id))
  // Questions and facts without a lesson file stay in the index.
  const index: Index = {
    order: c.units.map((u) => u.lesson.id), topics: c.topics, focuses: c.focuses,
    questions: c.questions.filter((q) => !inLesson.has(q.id)), facts: c.facts.filter((f) => !inLesson.has(f.id)),
  }
  return {
    'index.json': index, 'words.json': c.terms, 'clips.json': c.clips, 'anims.json': c.anims, 'plays.json': c.plays,
    ...Object.fromEntries(c.units.map((u) => [`lesson-${u.lesson.id}.json`, { lesson: u.lesson, questions: u.questions, facts: u.facts }])),
  }
}

export async function join(read: (name: FileName) => Promise<unknown>): Promise<Content> {
  const shared = Promise.all([read('words.json'), read('clips.json'), read('anims.json'), read('plays.json')])
  const { order, ...index } = (await read('index.json')) as Index
  const units = (await Promise.all(order.map((id) => read(`lesson-${id}.json`)))) as Unit[]
  const [terms, clips, anims, plays] = (await shared) as [Term[], Clip[], Content['anims'], Play[]]
  return {
    ...index, terms, clips, anims, plays,
    lessons: units.map((u) => u.lesson),
    questions: [...index.questions, ...units.flatMap((u) => u.questions)],
    facts: [...index.facts, ...units.flatMap((u) => u.facts)],
  }
}
