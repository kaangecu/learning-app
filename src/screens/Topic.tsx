import { useState } from 'react'
import type { Lesson, Topic, TopicId } from '../../content/types'
import type { View } from '../App'
import { lessons, topics } from '../content'
import { strengthOf } from '../session'
import { today, useProgress } from '../store'
import { LessonItem, nextLesson } from '../ui/Lessons'
import { Scene } from '../ui/Scene'
import { Words } from '../ui/Words'
import { top } from './Home'

/** Lessons shown at first, starting with the next one. */
const FIRST = 4

/** Lessons of other topics that count towards an exam. */
const linked = (t: Topic) => (t.exam?.parts ?? []).flatMap((x) => x.lessons).flatMap((id) => lessons.find((l) => l.id === id && l.topic !== t.id) ?? [])
function Linked({ list, go }: { list: Lesson[]; go: (v: View) => void }) {
  const p = useProgress()
  const [open, setOpen] = useState(false)
  const done = list.filter((l) => p.lessons.includes(l.id)).length
  return (
    <>
      <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide the lessons that also count' : `${list.length} lessons from other topics also count, ${done} finished`}</button>
      {open && list.map((l) => <LessonItem key={l.id} it={l} go={go} topic />)}
    </>
  )
}

/** One topic on a page of its own: its lessons, and the way to its questions and games. */
export function TopicScreen({ id, all, setAll, close, go }: { id: TopicId; all: boolean; setAll: (all: boolean) => void; close: () => void; go: (v: View) => void }) {
  const p = useProgress()
  const t = topics.find((x) => x.id === id)!
  const list = lessons.filter((l) => l.topic === id)
  const next = nextLesson(list, p)
  const from = Math.min(next ? list.indexOf(next) : 0, Math.max(0, list.length - FIRST))
  // One more is not worth a button.
  const short = list.length > FIRST + 1
  const shown = all || !short ? list : list.slice(from, from + FIRST)
  const solid = strengthOf(id, p, today())
  return (
    <main className="home tab topic-page">
      <div className="art"><Scene topic={id} y={top[id] ?? 180} h={250} /><button className="x" onClick={close} aria-label="Back">←</button></div>
      <h1>{t.name}</h1>
      <p className="sub">{t.blurb}</p>
      <div className="solid"><div className="meter"><div style={{ width: `${solid}%` }} /></div><b>{solid}%</b><span>strength</span></div>
      <button className="item" onClick={() => go({ at: 'train', topic: id })}><b>Practice this topic<small>Questions and games</small></b></button>
      <h2 className="small">Lessons</h2>
      {shown.map((l) => <LessonItem key={l.id} it={l} go={go} />)}
      {short && <button className="link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer lessons' : `Show all ${list.length} lessons`}</button>}
      {linked(t).length > 0 && <Linked list={linked(t)} go={go} />}
      {t.planned.length > 0 && <p className="plan">Planned: <Words text={t.planned.join(', ')} topic={id} /></p>}
    </main>
  )
}
