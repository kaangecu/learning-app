import { useEffect, useRef, useState } from 'react'
import { lessons, question } from '../content'
import { clips } from '../content/clips'
import type { Card } from '../content/types'
import { finishLesson } from '../store'
import { ClipView } from '../ui/Clip'
import { Line } from '../ui/Code'
import { Flow } from '../ui/Flow'
import { Quiz } from '../ui/Quiz'
import { Run } from '../ui/Run'
import { Scene } from '../ui/Scene'
import { Like, Words } from '../ui/Words'
import { used } from '../content/terms'

function StepCode({ card }: { card: Extract<Card, { kind: 'code' }> }) {
  const [step, setStep] = useState(1)
  const last = card.steps.length
  return (
    <>
      <pre className="code steps" tabIndex={0}><code>{card.lines.filter(([s]) => s <= step).map(([s, t]) => <span key={t + s} className={`ln ${s === step ? 'new' : ''}`}><Line text={t} /></span>)}</code></pre>
      <p className="say" aria-live="polite"><Words text={card.steps[step - 1]} /></p>
      <div className="row"><button className="btn ghost" disabled={step === 1} onClick={() => setStep(step - 1)}>Back</button><span>{step} of {last}</span><button className="btn" onClick={() => setStep(step === last ? 1 : step + 1)}>{step === last ? 'Start over' : 'Add next'}</button></div>
    </>
  )
}

const sideText = (c: Extract<Card, { kind: 'compare' }>) => c.sides.map((s) => [s.name, s.text, s.example].join('\n'))

function Body({ card }: { card: Card }) {
  switch (card.kind) {
    case 'cover': return <p><Words text={card.text} /></p>
    case 'text': return <>{card.text.map((t, i) => <p key={t}><Words text={t} skip={used(...card.text.slice(0, i))} /></p>)}</>
    case 'anim': return <><Flow id={card.anim} /><p><Words text={card.text} /></p></>
    case 'compare': return <>{card.sides.map((s, i) => { const skip = used(...sideText(card).slice(0, i)); return <div className="side" key={s.name}><b><Words text={s.name} skip={skip} /></b><p><Words text={s.text} skip={[...skip, ...used(s.name)]} /></p><p className="eg"><Words text={s.example} skip={[...skip, ...used(s.name, s.text)]} /></p></div> })}<p><Words text={card.text} skip={used(...sideText(card))} /></p></>
    case 'code': return <StepCode card={card} />
    case 'run': return <><p><Words text={card.text} /></p><Run /></>
    case 'recap': return <ul>{card.points.map((x, i) => <li key={x}><Words text={x} skip={used(...card.points.slice(0, i))} /></li>)}</ul>
  }
}

export function LessonScreen({ id, close }: { id: string; close: () => void }) {
  const lesson = lessons.find((l) => l.id === id)!
  const box = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [score, setScore] = useState<boolean[]>([])
  const clip = clips.find((c) => c.lesson === id)
  const count = lesson.cards.length + (clip ? 1 : 0) + lesson.check.length + 1
  const move = (d: number) => box.current?.children[at + d]?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'smooth' })

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  })
  useEffect(() => { if (at === count - 1) finishLesson(id) }, [at, count, id])

  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close lesson">✕</button><div className="meter"><div style={{ width: `${((at + 1) / count) * 100}%` }} /></div><span>{at + 1}/{count}</span></div>
      <div className="swipe" ref={box} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {lesson.cards.map((c) => (
          <section key={c.title} className={c.kind === 'cover' ? 'page cover' : 'page'}>
            <h1>{c.title}</h1><Body card={c} />{c.like && <Like text={c.like} />}
          </section>
        ))}
        {clip && <section className="page"><h1>{clip.title}</h1><ClipView clip={clip} /></section>}
        {lesson.check.map((q) => <section className="page" key={q}><Quiz q={question(q)} onDone={(ok) => setScore((s) => [...s, ok])} /></section>)}
        <section className="page end">
          <div className="art"><Scene topic={lesson.topic} y={90} h={400} /></div>
          <h1>Lesson finished</h1>
          <p>{score.length ? `You got ${score.filter(Boolean).length} of ${score.length} answered questions right.` : 'You skipped the questions. Swipe back to try them.'} {score.length ? 'They return tomorrow in Quick in, and that is when points start.' : ''}</p>
          <button className="btn" onClick={close}>Back to the library</button>
          <p className="src">Checked {lesson.checked}. Sources: {lesson.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}</p>
        </section>
      </div>
      <div className="foot"><button className="btn ghost" disabled={at === 0} onClick={() => move(-1)}>Back</button><button className="btn" disabled={at === count - 1} onClick={() => move(1)}>Next</button></div>
    </main>
  )
}
