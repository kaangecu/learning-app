import { topicName } from '../content'
import type { Lesson } from '../../content/types'
import type { View } from '../App'
import type { Progress } from '../engine'
import { asksFirst } from '../session'
import { placeIn, useProgress } from '../store'
import { wake } from './sound'

/** The lesson that was left halfway, or else the first one that is not finished. */
export const nextLesson = (list: Lesson[], p: Progress) =>
  list.find((l) => placeIn(l.id) && !p.lessons.includes(l.id)) ?? list.find((l) => !p.lessons.includes(l.id))

/** A lesson as a button. `topic` names its topic, for lists where that is not clear. */
export function LessonItem({ it, go, topic }: { it: Lesson; go: (v: View) => void; topic?: boolean }) {
  const p = useProgress()
  const left = placeIn(it.id)
  const label = left ? `Go on at ${left.n} of ${left.of}`
    : p.lessons.includes(it.id) ? 'Finished'
    : asksFirst(it, p) ? `${it.check.length} questions first, ${it.minutes} min`
    : `${it.lively ? 'Lively lesson' : 'Lesson'}, ${it.minutes} min`
  // The tap that opens the lesson also allows sound, so the first one is not lost.
  const open = () => { if (it.lively) wake(); go({ at: 'lesson', id: it.id }) }
  return <button className="item" onClick={open}><b>{it.title}<small>{topic && `${topicName(it.topic)}. `}{label}</small></b></button>
}
