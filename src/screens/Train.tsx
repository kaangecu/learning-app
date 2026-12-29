import { useLayoutEffect, useRef, useState } from 'react'
import type { TopicId } from '../../content/types'
import type { View } from '../App'
import { plays } from '../content'
import { myTopics, orderOf, ready } from '../session'
import { mockRun, useProgress } from '../store'
import { PlayItem } from '../ui/Plays'
import { wake } from '../ui/sound'

/** Games of a topic shown at first. */
const FIRST = 4

/** The third tab: the mock test, then questions and games of one topic at a time. */
export function Train({ topic, setTopic, go }: { topic?: TopicId; setTopic: (t: TopicId) => void; go: (v: View) => void }) {
  const p = useProgress()
  const topics = myTopics(p)
  const at = topics.find((t) => t.id === topic)?.id ?? orderOf(p)[0]
  const row = useRef<HTMLDivElement>(null)
  // A topic chosen on another screen may be outside the row.
  useLayoutEffect(() => {
    const on = row.current?.querySelector<HTMLElement>('[aria-checked=true]')
    if (on) row.current!.scrollLeft = on.offsetLeft - 16
  }, [at])
  const tested = p.tests.at(-1)
  return (
    <main className="home tab">
      <h1>Practice</h1>
      <button className="item" onClick={() => go({ at: 'mock' })}><b>Mock test</b><span>{mockRun() ? 'Go on where you left' : tested ? `Last time ${Math.round((tested.right / tested.total) * 100)}%` : 'Like a real exam'}</span></button>
      {topics.length > 1 && <div className="focus" ref={row} role="radiogroup" aria-label="Topic to practice">
        {topics.map((t) => <button key={t.id} role="radio" aria-checked={at === t.id} onClick={() => setTopic(t.id)}>{t.name}</button>)}
      </div>}
      <Of key={at} topic={at} go={go} />
    </main>
  )
}

function Of({ topic, go }: { topic: TopicId; go: (v: View) => void }) {
  const p = useProgress()
  const [all, setAll] = useState(false)
  const count = ready(topic, p).length
  // Games that are still new come first, and the rest is behind a button so that the page stays short.
  const list = plays.filter((x) => x.topic === topic).sort((a, b) => +p.played.includes(a.id) - +p.played.includes(b.id))
  const shown = all || list.length <= FIRST + 1 ? list : list.slice(0, FIRST)
  return (
    <>
      <h2 className="small">Questions</h2>
      {count > 0 ? <>
        <button className="item" onClick={() => go({ at: 'practice', topic })}><b>Calm round<small>At your own pace</small></b><span>{count} questions</span></button>
        <button className="item" onClick={() => { wake(); go({ at: 'round', topic }) }}><b>Lively round<small>Answer with motion and sound</small></b><span>5 questions</span></button>
      </> : <p className="plan">Questions open after the first lesson.</p>}
      {list.length > 0 && <section aria-label="Playground">
        <h2 className="small">Playground</h2>
        {shown.map((x) => <PlayItem key={x.id} it={x} go={go} />)}
        {(all || shown.length < list.length) && <button className="link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${list.length} games`}</button>}
      </section>}
    </>
  )
}
