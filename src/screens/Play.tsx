import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { View } from '../App'
import { lessons, plays, question, topicName } from '../content'
import type { Lesson, Question, TopicId } from '../../content/types'
import type { Progress } from '../engine'
import { Body } from '../play'
import { shuffled } from '../quiz'
import { asksFirst, ready as askable } from '../session'
import { finishLesson, finishPlay, progress } from '../store'
import { Quiz } from '../ui/Quiz'
import { play, setSound, sleep, soundOn, wake } from '../ui/sound'
import { burst, fit, fly, paint, type Spark } from '../ui/sparks'
import { InTopic, Like, Words } from '../ui/Words'
import { usedIn } from '../words'
import { Body as CardBody } from './Lesson'

const ROUND = 5

/** A round of one topic. Questions seen before come first, and the others only when they may be asked. */
export const roundOf = (p: Progress, topic: TopicId, seed: string) =>
  shuffled(askable(topic, p), seed).sort((a, b) => +!!p.cards[b.id] - +!!p.cards[a.id]).slice(0, ROUND)

/** A layer above the screen for bursts of colour. It never takes a tap. */
function useSparks() {
  const ref = useRef<HTMLCanvasElement>(null)
  const l = useRef({ sparks: [] as Spark[], frame: 0, last: 0 })
  const tick = (now: number) => {
    const s = l.current
    const dt = Math.min(0.05, (now - s.last) / 1000)
    s.last = now
    s.sparks = fly(s.sparks, dt)
    const f = ref.current && fit(ref.current)
    if (f) paint(f.c, s.sparks)
    s.frame = f && s.sparks.length ? requestAnimationFrame(tick) : 0
  }
  useEffect(() => { const s = l.current; return () => { cancelAnimationFrame(s.frame); s.frame = 0 } }, [])
  const cheer = (n: number) => {
    const s = l.current
    s.sparks.push(...burst(innerWidth / 2, innerHeight * 0.35, n, 520))
    if (s.sparks.length && !s.frame) { s.last = performance.now(); s.frame = requestAnimationFrame(tick) }
  }
  return { layer: <canvas ref={ref} className="sparks" aria-hidden="true" />, cheer }
}

interface Stages {
  list: Question[]
  /** Comes before the questions. */
  first?: (cheer: (n: number) => void, ready: () => void) => ReactNode
  /** The button that leads from what comes first to the questions. */
  begin?: string
  /** A page that explains a question. It comes before the question, or after it for whoever is asked first and was wrong. */
  card?: (q: Question) => ReactNode
  cardAfter?: boolean
  end: (right: number) => ReactNode
  onEnd?: () => void
  close: () => void
}

/** Questions with motion and sound, for the playgrounds and lively lessons. */
function Lively({ list, first, begin = `Next: ${list.length} questions`, card, cardAfter = false, end, onEnd, close }: Stages) {
  /** -1 is what comes first, then one step per question, and the end after the last one. */
  const [at, setAt] = useState(first ? -1 : 0)
  const [seed] = useState(() => String(Date.now()))
  const [marks, setMarks] = useState<boolean[]>([])
  const [sound, set] = useState(soundOn)
  /** All goals are reached, so the way on becomes the main button. */
  const [ready, setReady] = useState(false)
  /** The page that explains the question is open. */
  const [reads, setReads] = useState(!!card && !cardAfter)
  const { layer, cheer } = useSparks()
  useEffect(() => sleep, [])

  const row = marks.length - 1 - marks.lastIndexOf(false)
  const right = marks.filter(Boolean).length
  const q = list[at]
  const done = marks.length > at
  const answered = (ok: boolean) => {
    const inRow = ok ? row + 1 : 0
    setMarks([...marks, ok])
    if (ok) { play.right(inRow); cheer(30 + inRow * 20) } else play.wrong()
  }
  const next = () => {
    if (reads && at >= 0 && !done) return setReads(false)
    if (card && cardAfter && !reads && at >= 0 && !marks[at]) return setReads(true)
    setReads(!!card && !cardAfter)
    setAt(at + 1)
    if (at + 1 === list.length) { play.end(); cheer(40 + right * 30); onEnd?.() }
  }

  return (
    <main className="player plain lively" onClickCapture={wake}>
      <div className="bar"><button className="x" onClick={close} aria-label="Close">✕</button><div className="meter"><div style={{ width: `${((at + 1 - (reads && at >= 0 && !done ? 0.5 : 0)) / (list.length + 1)) * 100}%` }} /></div>
        <label className="sw"><input type="checkbox" checked={sound} onChange={(e) => { setSound(e.target.checked); set(e.target.checked); wake() }} />Sound</label></div>
      <div className="page solo" key={`${at} ${reads}`}>
        {at < 0 ? first?.(cheer, () => setReady(true))
        : q && reads && card ? card(q)
        : q ? <><p className={`streaky${row > 1 ? ' hot' : ''}`} key={row} role="status">{row > 1 ? `${row} in a row` : `Question ${at + 1} of ${list.length}`}</p><div className={done && !marks[at] ? 'shake' : undefined}><Quiz q={q} salt={seed} onDone={answered} /></div></>
        : end(right)}
      </div>
      <div className="foot">{at < 0 ? <button className={ready ? 'btn' : 'btn ghost'} onClick={next}>{begin}</button> : q && reads && !done ? <button className="btn" onClick={next}>Ask me</button> : q ? <button className="btn" disabled={!done} onClick={next}>{at + 1 === list.length ? 'See the result' : 'Next question'}</button> : <button className="btn" onClick={close}>Back to the library</button>}</div>
      {layer}
    </main>
  )
}

/** A lesson with a short card and a question in turn. */
export function LivelyLesson({ it, close }: { it: Lesson; close: () => void }) {
  const [late] = useState(() => asksFirst(it, progress()))
  const page = (c: Lesson['cards'][number]) => <div className="flash" key={c.title}><h1>{c.title}</h1><CardBody card={c} topic={it.topic} />{c.like && <Like text={c.like} />}</div>
  const cover = it.cards.filter((c) => c.kind === 'cover')
  const recap = it.cards.filter((c) => c.kind === 'recap')
  return (
    <Lively list={it.check.map(question)} close={close} onEnd={() => finishLesson(it.id)} begin="Let’s go" cardAfter={late}
      first={(_, ready) => <Opened ready={ready}>{cover.map(page)}</Opened>}
      card={(q) => it.cards.filter((c) => c.for === q.id).map(page)}
      end={(right) => <><h1 className="boom">{right} of {it.check.length} right</h1>{recap.map(page)}<p className="src">Checked {it.checked}. Sources: {it.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}</p></>} />
  )
}
/** Nothing has to be done on the cover, so the way on is the main button at once. */
function Opened({ ready, children }: { ready: () => void; children: ReactNode }) {
  useEffect(ready) // Setting the same value again changes nothing.
  return children
}

export function Round({ topic, close }: { topic: TopicId; close: () => void }) {
  const [list] = useState(() => roundOf(progress(), topic, String(Date.now())))
  return <Lively list={list} close={close} end={(right) => <><h1 className="boom">{right} of {list.length} right</h1><p>That was a round of {topicName(topic)}. The questions come back in Quick in, and remembering them then earns points.</p></>} />
}

/** The game with the goal to go for next. Goals can be reached in any order. */
function Game({ id, cheer, ready }: { id: string; cheer: (n: number) => void; ready: () => void }) {
  const it = plays.find((x) => x.id === id)!
  const [won, setWon] = useState<string[]>([])
  /** The open round of a shared game. Each of its rounds is a goal. */
  const [round, setRound] = useState(it.goals[0].id)
  const got = useRef(new Set<string>())
  const win = (goal: string) => {
    if (got.current.has(goal)) return
    got.current.add(goal)
    setWon([...got.current])
    play.right(got.current.size)
    cheer(30 + got.current.size * 25)
    if (got.current.size === it.goals.length) ready()
  }
  const goal = it.goals.find((g) => !won.includes(g.id))
  return (
    <>
      <h1>{it.title}</h1>
      <p><Words text={it.intro} /></p>
      {it.game ? <p className="goal short" role="status" key={round}>{won.length === it.goals.length ? 'All rounds are done. Play on, or go to the questions.' : <Words text={it.goals.find((g) => g.id === round)!.text} skip={usedIn(it.topic, it.intro)} />}</p> : <div className="goal" role="status" key={won.length}>
        <b>{goal ? `Goal ${won.length + 1} of ${it.goals.length}` : 'All goals reached'}</b>
        <p>{goal ? <Words text={goal.text} skip={usedIn(it.topic, it.intro)} /> : 'Play on as long as you like, or go to the questions.'}</p>
      </div>}
      <Body it={it} win={win} onRound={setRound} />
    </>
  )
}

export function PlayScreen({ id, close, go }: { id: string; close: () => void; go: (v: View) => void }) {
  const it = plays.find((x) => x.id === id)!
  const lesson = lessons.find((l) => l.id === it.lesson)!
  return (
    <InTopic value={it.topic}><Lively list={it.check.map(question)} close={close} onEnd={() => finishPlay(id)}
      first={(cheer, ready) => <Game id={id} cheer={cheer} ready={ready} />}
      end={(right) => (
        <>
          <h1 className="boom">{right} of {it.check.length} right</h1>
          <ul>{it.learned.map((x, i) => <li key={x}><Words text={x} skip={usedIn(it.topic, ...it.learned.slice(0, i))} /></li>)}</ul>
          <Like text={it.like} />
          <button className="btn ghost" onClick={() => go({ at: 'lesson', id: lesson.id })}>Read the lesson: {lesson.title}</button>
          <p className="src">Source: <a href={it.source.url} target="_blank" rel="noreferrer">{it.source.label}</a></p>
        </>
      )} /></InTopic>
  )
}
