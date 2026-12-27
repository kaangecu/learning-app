import { useRef, useState } from 'react'
import type { View } from '../App'
import { topicName } from '../content'
import type { TopicId } from '../../content/types'
import { repairable, repairLeft } from '../engine'
import { shuffled } from '../quiz'
import { asksFirst, extraItems, orderOf, ready, todaysItems, type Item } from '../session'
import { progress, today, useProgress } from '../store'
import { Backup } from '../ui/Backup'
import { Flow } from '../ui/Flow'
import { Quiz } from '../ui/Quiz'
import { Scene } from '../ui/Scene'
import { Like, Words } from '../ui/Words'

const ROUND = 10
const key = (it: Item) => ('q' in it ? it.q.id : 'f' in it ? it.f.id : it.l.id)

export function Quick({ close, go }: { close: () => void; go: (v: View) => void }) {
  const p = useProgress()
  // Fixed when the session opens, so answering does not reshuffle the cards ahead.
  const [run, setRun] = useState(() => ({ n: 0, seed: String(Date.now()), ...todaysItems(progress(), today(), String(Date.now())) }))
  const [upTo, setUpTo] = useState(ROUND)
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const box = useRef<HTMLDivElement>(null)

  const shown = run.items.slice(0, upTo)
  const left = run.items.length - shown.length
  const missed = repairable(p, today())
  const lead = run.items.map((it) => ('q' in it ? it.q.topic : 'f' in it ? it.f.topic : it.l.topic))[0] ?? orderOf(p)[0]
  const step = (d: number) => box.current?.children[at + d]?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  const extra = () => {
    const seed = String(Date.now())
    setRun({ n: run.n + 1, seed, items: extraItems(p, seed), reviews: 0, fresh: 0, back: run.back, waiting: 0 })
    setUpTo(ROUND)
    box.current?.scrollTo({ top: 0 })
  }
  const canPractise = Object.keys(p.cards).length > 0

  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close Quick in">✕</button><div className="meter"><div style={{ width: `${(Math.min(at + 1, shown.length) / Math.max(1, shown.length)) * 100}%` }} /></div><span>{Math.min(at + 1, shown.length)}/{shown.length}</span></div>
      <div className="feed" ref={box} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))}>
        {shown.map((it) => (
          <section key={run.n + key(it)} className="slide">
            {'q' in it && <div className="pad"><p className="from">{topicName(it.q.topic)}{run.n > 0 && ', extra practice'}</p><Quiz q={it.q} salt={run.seed} onDone={(ok) => setAnswers((a) => [...a, ok])} /></div>}
            {'f' in it && <div className="pad tale"><p className="from">{topicName(it.f.topic)}</p><h1>{it.f.title}</h1>{it.f.anim && <Flow id={it.f.anim} />}<p><Words text={it.f.text} topic={it.f.topic} /></p><Like text={it.f.like} /><a href={it.f.source.url} target="_blank" rel="noreferrer">{it.f.source.label}</a></div>}
            {'l' in it && <div className="pad tale"><p className="from">New lesson</p><h1>{it.l.title}</h1><p>{asksFirst(it.l, p) ? 'You know this area, so it starts with questions. Then you read only about the ones you missed.' : 'This topic starts with a lesson. Its questions join Quick in once you finish it.'}</p><button className="btn" onClick={() => go({ at: 'lesson', id: it.l.id })}>Start, {it.l.minutes} min</button></div>}
          </section>
        ))}
        <section className="slide stop"><div className="pad">
          <div className="art"><Scene topic={lead} y={90} h={400} /></div>
          <h1>{left ? 'That’s a good stopping point' : run.back !== null ? 'Good to have you back' : 'Done for today'}</h1>
          <p>
            {answers.length ? `${answers.filter(Boolean).length} of ${answers.length} right. ` : ''}
            {p.days[today()] ? 'Today counts for your streak.' : 'One answer is enough to count today.'}
            {run.waiting > 0 && ' The other reviews are spread over the next days.'}
          </p>
          {missed.length > 0 && !!p.days[today()] && <p>{repairLeft(p, today()) === 1 ? '1 more answer wins' : `${repairLeft(p, today())} more answers win`} back {missed.length > 1 ? 'one of your missed days' : 'the day you missed'}.</p>}
          <Backup prompt />
          <button className="btn" onClick={close}>Done for now</button>
          {left > 0 ? <button className="btn ghost" onClick={() => setUpTo(upTo + ROUND)}>{left} more</button> : canPractise && <button className="btn ghost" onClick={extra}>Extra practice</button>}
        </div></section>
      </div>
      <div className="foot"><button className="btn ghost" disabled={at === 0} onClick={() => step(-1)}>Back</button><button className="btn" disabled={at >= shown.length} onClick={() => step(1)}>Next</button></div>
    </main>
  )
}

export function Practice({ topic, close }: { topic: TopicId; close: () => void }) {
  const [seed] = useState(() => String(Date.now()))
  const [list] = useState(() => shuffled(ready(topic, progress()), seed).slice(0, ROUND))
  const [i, setI] = useState(0)
  const [done, setDone] = useState(false)
  const [right, setRight] = useState(0)
  const q = list[i]
  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close practice">✕</button><div className="meter"><div style={{ width: `${(i / list.length) * 100}%` }} /></div><span>{Math.min(i + 1, list.length)}/{list.length}</span></div>
      <div className="page solo">
        {q ? <Quiz key={q.id} q={q} salt={seed} onDone={(ok) => { setDone(true); if (ok) setRight(right + 1) }} /> : <><div className="art"><Scene topic={topic} y={90} h={400} /></div><h1>{right} of {list.length} right</h1><p>New questions return tomorrow in Quick in. Remembering them then is what earns points and strength.</p></>}
      </div>
      <div className="foot">{q ? <button className="btn" disabled={!done} onClick={() => { setI(i + 1); setDone(false) }}>{i + 1 === list.length ? 'See the result' : 'Next question'}</button> : <button className="btn" onClick={close}>Back to the library</button>}</div>
    </main>
  )
}
