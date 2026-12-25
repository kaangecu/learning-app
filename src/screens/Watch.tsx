import { useRef, useState } from 'react'
import { topicName } from '../content'
import { clips } from '../content/clips'
import { ClipView } from '../ui/Clip'
import { shuffled } from '../ui/Quiz'

/** Clips one after the other, in a new order each time it opens. */
export function Watch({ close }: { close: () => void }) {
  const [list] = useState(() => shuffled(clips, String(Date.now())))
  const [at, setAt] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const step = (d: number) => box.current?.children[at + d]?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close Watch">✕</button><div className="meter"><div style={{ width: `${((at + 1) / list.length) * 100}%` }} /></div><span>{at + 1}/{list.length}</span></div>
      <div className="feed" ref={box} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))}>
        {list.map((c) => <section key={c.id} className="slide"><div className="pad"><p className="from">{topicName(c.topic)}</p><h1>{c.title}</h1><ClipView clip={c} /></div></section>)}
      </div>
      <div className="foot"><button className="btn ghost" disabled={at === 0} onClick={() => step(-1)}>Back</button><button className="btn" disabled={at === list.length - 1} onClick={() => step(1)}>Next</button></div>
    </main>
  )
}
