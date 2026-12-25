import { useEffect, useRef, useState } from 'react'
import { questions } from '../content'
import type { Progress } from '../engine'
import { shuffled } from '../quiz'
import { progress } from '../store'
import { Quiz } from '../ui/Quiz'
import { RushGame } from '../ui/Rush'
import { play, setSound, sleep, soundOn, wake } from '../ui/sound'
import { burst, fit, fly, paint, type Spark } from '../ui/sparks'

const ROUND = 5

/** Questions seen before come first. The rest are ones that need no lesson, or whose lesson is finished. */
export function roundOf(p: Progress, seed: string) {
  const open = questions.filter((q) => p.cards[q.id] || !q.after || p.lessons.includes(q.after))
  return shuffled(open, seed).sort((a, b) => +!!p.cards[b.id] - +!!p.cards[a.id]).slice(0, ROUND)
}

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

export function Lab({ close }: { close: () => void }) {
  /** -1 is the playground, then one step per question, and the end after the last one. */
  const [at, setAt] = useState(-1)
  const [seed] = useState(() => String(Date.now()))
  const [list] = useState(() => roundOf(progress(), seed))
  const [marks, setMarks] = useState<boolean[]>([])
  const [sound, set] = useState(soundOn)
  const { layer, cheer } = useSparks()
  useEffect(() => sleep, [])

  const row = marks.length - 1 - marks.lastIndexOf(false)
  const right = marks.filter(Boolean).length
  const q = list[at]
  const done = marks.length > at
  const answered = (ok: boolean) => {
    wake()
    const inRow = ok ? row + 1 : 0
    setMarks([...marks, ok])
    if (ok) { play.right(inRow); cheer(30 + inRow * 20) } else play.wrong()
  }
  const next = () => {
    wake()
    setAt(at + 1)
    if (at + 1 === list.length) { play.end(); cheer(right * 35) }
  }

  return (
    <main className="player plain lab">
      <div className="bar"><button className="x" onClick={close} aria-label="Close trial area">✕</button><div className="meter"><div style={{ width: `${((at + 1) / (list.length + 1)) * 100}%` }} /></div>
        <label className="sw"><input type="checkbox" checked={sound} onChange={(e) => { setSound(e.target.checked); set(e.target.checked); wake() }} />Sound</label></div>
      <div className="page solo" key={at}>
        {at < 0 ? <><h1>Rush hour</h1><RushGame /></>
        : q ? <><p className={`streaky${row > 1 ? ' hot' : ''}`} key={row} role="status">{row > 1 ? `${row} in a row` : `Question ${at + 1} of ${list.length}`}</p><div className={done && !marks[at] ? 'shake' : undefined}><Quiz q={q} salt={seed} onDone={answered} /></div></>
        : <><h1 className="boom">{right} of {list.length} right</h1><p>This was the trial area. The rest of the app stays calm and silent.</p><p>Did the motion and sound help, or did they get in the way? Say in the project if you want more of it, and where.</p></>}
      </div>
      <div className="foot">{at < 0 ? <button className="btn" onClick={next}>Next: {list.length} lively questions</button> : q ? <button className="btn" disabled={!done} onClick={next}>{at + 1 === list.length ? 'See the result' : 'Next question'}</button> : <button className="btn" onClick={close}>Back to the library</button>}</div>
      {layer}
    </main>
  )
}
