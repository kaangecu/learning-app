import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { lessons, plays, question } from '../content'
import { clips } from '../content'
import type { Card, TopicId } from '../../content/types'
import { asksFirst, lessonCards } from '../session'
import { Round } from '../play'
import { isRight } from '../quiz'
import { finishLesson, placeIn, progress, savePlace } from '../store'
import { ClipView } from '../ui/Clip'
import { Line } from '../ui/Code'
import { Flow } from '../ui/Flow'
import { Quiz } from '../ui/Quiz'
import { Run } from '../ui/Run'
import { Scene } from '../ui/Scene'
import { InTopic, Like, Words } from '../ui/Words'
import { usedIn } from '../words'

function StepCode({ card, topic }: { card: Extract<Card, { kind: 'code' }>; topic: TopicId }) {
  const [step, setStep] = useState(1)
  const last = card.steps.length
  return (
    <>
      <pre className="code steps" tabIndex={0}><code>{card.lines.filter(([s]) => s <= step).map(([s, t]) => <span key={t + s} className={`ln ${s === step ? 'new' : ''}`}><Line text={t} /></span>)}</code></pre>
      <p className="say" aria-live="polite"><Words text={card.steps[step - 1]} topic={topic} /></p>
      <div className="row"><button className="btn ghost" disabled={step === 1} onClick={() => setStep(step - 1)}>Back</button><span>{step} of {last}</span><button className="btn" onClick={() => setStep(step === last ? 1 : step + 1)}>{step === last ? 'Start over' : 'Add next'}</button></div>
    </>
  )
}

function Explain({ card, topic }: { card: Extract<Card, { kind: 'explain' }>; topic: TopicId }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <p><Words text={card.ask} topic={topic} /></p>
      {!open && <><p className="sub">Say your answer aloud or in your head, then compare.</p><button className="btn" onClick={() => setOpen(true)}>Show one answer</button></>}
      <div aria-live="polite">{open && <p className="say"><Words text={card.answer} skip={usedIn(topic, card.ask)} topic={topic} /></p>}</div>
    </>
  )
}

const sideText = (c: Extract<Card, { kind: 'compare' }>) => c.sides.map((s) => [s.name, s.text, s.example].join('\n'))

export function Body({ card, topic }: { card: Card; topic: TopicId }) {
  switch (card.kind) {
    case 'cover': return <p><Words text={card.text} topic={topic} /></p>
    case 'text': return <>{card.text.map((t, i) => <p key={t}><Words text={t} skip={usedIn(topic, ...card.text.slice(0, i))} topic={topic} /></p>)}</>
    case 'anim': return <><Flow id={card.anim} /><p><Words text={card.text} topic={topic} /></p></>
    case 'compare': return <>{card.sides.map((s, i) => { const skip = usedIn(topic, ...sideText(card).slice(0, i)); return <div className="side" key={s.name}><b><Words text={s.name} skip={skip} topic={topic} /></b><p><Words text={s.text} skip={[...skip, ...usedIn(topic, s.name)]} topic={topic} /></p><p className="eg"><Words text={s.example} skip={[...skip, ...usedIn(topic, s.name, s.text)]} topic={topic} /></p></div> })}<p><Words text={card.text} skip={usedIn(topic, ...sideText(card))} topic={topic} /></p></>
    case 'code': return <StepCode card={card} topic={topic} />
    case 'run': return <><p><Words text={card.text} topic={topic} /></p><Run /></>
    case 'play': return <><p><Words text={card.text} topic={topic} /></p><InTopic value={topic}><Round game={plays.find((x) => x.id === card.play)!.game!} id={card.round} done={() => {}} /></InTopic></>
    case 'explain': return <Explain card={card} topic={topic} />
    case 'recap': return <ul>{card.points.map((x, i) => <li key={x}><Words text={x} skip={usedIn(topic, ...card.points.slice(0, i))} topic={topic} /></li>)}</ul>
  }
}

const Page = ({ card, topic }: { card: Card; topic: TopicId }) => (
  <section className={card.kind === 'cover' ? 'page cover' : 'page'}><h1>{card.title}</h1><Body card={card} topic={topic} />{card.like && <Like text={card.like} />}</section>
)

export function LessonScreen({ id, close }: { id: string; close: () => void }) {
  const lesson = lessons.find((l) => l.id === id)!
  const box = useRef<HTMLDivElement>(null)
  const [asks] = useState(() => asksFirst(lesson, progress()))
  // Read once: where the lesson was left last time.
  const [start] = useState(() => placeIn(id))
  const [picks, setPicks] = useState(start?.picks ?? {})
  const [all, setAll] = useState(start?.all ?? false)
  const answers = lesson.check.filter((q) => picks[q])
  const right = answers.filter((q) => isRight(question(q), picks[q], ''))
  const { before, after, hidden } = lessonCards(lesson, right, all, asks)
  const clip = clips.find((c) => c.lesson === id)
  const watchPage = clip ? ['clip'] : []
  const pages = [
    ...before.map((c) => c.title), ...(asks ? [] : watchPage), ...lesson.check,
    ...after.map((c) => c.title), ...(asks ? watchPage : []), 'end',
  ]
  const count = pages.length
  const [at, setAt] = useState(() => Math.max(0, pages.indexOf(start?.page ?? '')))
  const move = (d: number) => box.current?.children[at + d]?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'smooth' })

  // Before the first paint, so that the cover does not flash by.
  useLayoutEffect(() => { if (at) box.current?.children[at]?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'instant' }) }, []) // oxlint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  })
  // The browser would stay on the last page when the cards appear before it, so go to the first of them.
  useEffect(() => { if (all) box.current?.children[before.length + lesson.check.length]?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'instant' }) }, [all, before.length, lesson])
  useEffect(() => { if (at === count - 1) finishLesson(id) }, [at, count, id])
  const page = pages[at]
  // A finished lesson, or one that was only looked at, opens at the start again.
  useEffect(() => {
    const begun = at > 0 || Object.keys(picks).length > 0
    savePlace(id, begun && at < count - 1 ? { page, n: at + 1, of: count, picks, all } : null)
  }, [id, page, at, count, picks, all])

  /** Before the questions. A lesson that asks first must not give them away, so there it comes last. */
  const watch = clip && <section className="page"><h1>{clip.title}</h1><ClipView clip={clip} /></section>

  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close lesson">✕</button><div className="meter"><div style={{ width: `${((at + 1) / count) * 100}%` }} /></div><span>{at + 1}/{count}</span></div>
      <div className="swipe" ref={box} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {before.map((c) => <Page key={c.title} card={c} topic={lesson.topic} />)}
        {!asks && watch}
        {lesson.check.map((q) => <section className="page" key={q}><Quiz q={question(q)} given={start?.picks[q]} onDone={(_, picked) => setPicks((s) => ({ ...s, [q]: picked }))} /></section>)}
        {after.map((c) => <Page key={c.title} card={c} topic={lesson.topic} />)}
        {asks && watch}
        <section className="page end">
          <div className="art"><Scene topic={lesson.topic} y={90} h={400} /></div>
          <h1>Lesson finished</h1>
          <p>{answers.length ? `You got ${right.length} of ${answers.length} answered questions right.` : 'You skipped the questions. Swipe back to try them.'} {answers.length ? 'They return tomorrow in Quick in, and that is when points start.' : ''}</p>
          {hidden > 0 && <p>{hidden === 1 ? '1 card was' : `${hidden} cards were`} left out, because you knew the answer.</p>}
          <button className="btn" onClick={close}>Back to the library</button>
          {hidden > 0 && <button className="btn ghost" onClick={() => setAll(true)}>Read {hidden === 1 ? 'it' : 'them'} anyway</button>}
          <p className="src">Checked {lesson.checked}. Sources: {lesson.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}</p>
        </section>
      </div>
      <div className="foot"><button className="btn ghost" disabled={at === 0} onClick={() => move(-1)}>Back</button><button className="btn" disabled={at === count - 1} onClick={() => move(1)}>Next</button></div>
    </main>
  )
}
