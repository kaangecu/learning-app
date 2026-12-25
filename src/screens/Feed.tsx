import { useMemo, useRef, useState } from 'react'
import { facts, focuses, questions, topicName } from '../content'
import type { Fact, Question, TopicId } from '../content/types'
import { dayKey, progress } from '../store'
import { Loop } from '../ui/Loop'
import { Quiz, shuffled } from '../ui/Quiz'
import { Scene } from '../ui/Scene'

type Item = { q: Question } | { f: Fact }
const ROUND = 10

/** Missed questions first, then new, then known. The focus decides which topic leads within each group. */
export function buildFeed(seed: string): Item[] {
  const p = progress()
  const order = focuses.find((f) => f.id === p.focus)?.order ?? []
  const rank = (q: Question) => {
    const last = p.answers[q.id]?.last
    return (last === 'wrong' ? 0 : last ? 6 : 3) + order.indexOf(q.topic)
  }
  const qs = shuffled(questions, seed).sort((a, b) => rank(a) - rank(b))
  const fs = shuffled(facts, seed).sort((a, b) => order.indexOf(a.topic) - order.indexOf(b.topic))
  const out: Item[] = []
  while (qs.length || fs.length) {
    if (fs.length) out.push({ f: fs.shift()! })
    out.push(...qs.splice(0, 2).map((q) => ({ q })))
  }
  return out
}

export function Quick({ close }: { close: () => void }) {
  const [seed, setSeed] = useState(() => String(Date.now()))
  const items = useMemo(() => buildFeed(seed), [seed])
  const [upTo, setUpTo] = useState(ROUND)
  const [at, setAt] = useState(0)
  const [right, setRight] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const shown = items.slice(0, upTo)
  const more = () => {
    if (upTo >= items.length) {
      setSeed(String(Date.now()))
      setUpTo(ROUND)
      setRight(0)
      box.current?.scrollTo({ top: 0 })
    } else setUpTo(upTo + ROUND)
  }
  return (
    <main className="player quickin">
      <div className="bar"><button className="x" onClick={close} aria-label="Close Quick in">✕</button><div className="meter"><div style={{ width: `${(Math.min(at + 1, shown.length) / shown.length) * 100}%` }} /></div><span>{Math.min(at + 1, shown.length)}/{shown.length}</span></div>
      <div className="feed" ref={box} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))}>
        {shown.map((it) =>
          'q' in it ? (
            <section key={it.q.id} className="slide"><div className="pad"><p className="from">{topicName(it.q.topic)}</p><Quiz q={it.q} salt={seed} onDone={(ok) => ok && setRight((n) => n + 1)} /></div></section>
          ) : (
            <section key={it.f.id} className="slide pic"><Scene topic={it.f.topic} /><div className="tale"><h1>{it.f.title}</h1>{it.f.anim && <Loop />}<p>{it.f.text}</p><a href={it.f.source.url} target="_blank" rel="noreferrer">{it.f.source.label}</a></div></section>
          ),
        )}
        <section className="slide stop"><div className="pad"><h1>That’s a good stopping point</h1><p>{right} right in this visit. Your streak for today is {progress().days[dayKey()] ? 'safe' : 'still open, one answer is enough'}.</p><button className="btn" onClick={close}>Done for now</button><button className="btn ghost" onClick={more}>{upTo >= items.length ? 'Go round again' : 'Ten more'}</button></div></section>
      </div>
    </main>
  )
}

export function Practice({ topic, close }: { topic: TopicId; close: () => void }) {
  const [seed] = useState(() => String(Date.now()))
  const list = useMemo(() => shuffled(questions.filter((q) => q.topic === topic), seed), [topic, seed])
  const [i, setI] = useState(0)
  const [done, setDone] = useState(false)
  const [right, setRight] = useState(0)
  const q = list[i]
  return (
    <main className="player">
      <div className="bar"><button className="x" onClick={close} aria-label="Close practice">✕</button><div className="meter"><div style={{ width: `${(i / list.length) * 100}%` }} /></div><span>{Math.min(i + 1, list.length)}/{list.length}</span></div>
      <div className="page solo">
        {q ? <Quiz key={q.id} q={q} salt={seed} onDone={(ok) => { setDone(true); if (ok) setRight(right + 1) }} /> : <><div className="art"><Scene topic={topic} y={90} h={400} /></div><h1>{right} of {list.length} right</h1><p>{right === list.length ? 'You know this set. Try another topic or a lesson.' : 'The ones you missed come first in Quick in.'}</p></>}
      </div>
      <div className="foot">{q ? <button className="btn" disabled={!done} onClick={() => { setI(i + 1); setDone(false) }}>{i + 1 === list.length ? 'See the result' : 'Next question'}</button> : <button className="btn" onClick={close}>Back to the library</button>}</div>
    </main>
  )
}
