import { useRef, useState } from 'react'
import { topicName } from '../content'
import { clips as every } from '../content'
import { mineOnly } from '../session'
import { shuffled } from '../quiz'
import { progress, useProgress } from '../store'
import { ClipView } from '../ui/Clip'
import { Scene } from '../ui/Scene'

const pick = (seen: boolean) => shuffled(mineOnly(progress(), every).filter((c) => progress().watched.includes(c.id) === seen), String(Date.now()))

/** Clips not yet marked as watched, in a new order each time. The watched ones wait behind the last page. */
export function Watch({ close }: { close: () => void }) {
  const p = useProgress()
  const clips = mineOnly(p, every)
  // Fixed when the screen opens, so marking a clip does not pull it away from under the finger.
  const [run, setRun] = useState(() => ({ n: 0, again: false, list: pick(false) }))
  const [at, setAt] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const pages = run.list.length + 1
  const seen = clips.filter((c) => p.watched.includes(c.id)).length
  const left = clips.length - seen
  const step = (d: number) => box.current?.children[at + d]?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  const start = (again: boolean) => {
    setRun({ n: run.n + 1, again, list: pick(again) })
    setAt(0)
    box.current?.scrollTo({ top: 0 })
  }
  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close Watch">✕</button><div className="meter"><div style={{ width: `${((at + 1) / pages) * 100}%` }} /></div><span>{at + 1}/{pages}</span></div>
      <div className="feed" ref={box} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))}>
        {run.list.map((c) => <section key={run.n + c.id} className="slide"><div className="pad"><p className="from">{topicName(c.topic)}<b>{c.area}{run.again && ', watched before'}</b></p><h1>{c.title}</h1><ClipView clip={c} /></div></section>)}
        <section className="slide stop"><div className="pad">
          <div className="art"><Scene topic="react" y={90} h={400} /></div>
          <h1>{left ? 'That’s the last one for now' : 'You’ve watched them all'}</h1>
          <p>{left ? `${left} of ${clips.length} clips are not marked as watched yet.` : 'New clips show up here when they are added.'}</p>
          <button className="btn" onClick={close}>Back to the library</button>
          {left > 0 && <button className="btn ghost" onClick={() => start(false)}>Show clips not watched yet</button>}
          {seen > 0 && <button className="btn ghost" onClick={() => start(true)}>Watch old ones again</button>}
        </div></section>
      </div>
      <div className="foot"><button className="btn ghost" disabled={at === 0} onClick={() => step(-1)}>Back</button><button className="btn" disabled={at >= pages - 1} onClick={() => step(1)}>Next</button></div>
    </main>
  )
}
