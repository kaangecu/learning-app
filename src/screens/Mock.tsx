import { useEffect, useRef, useState } from 'react'
import type { View } from '../App'
import { question, topicName } from '../content'
import { myTopics } from '../session'
import { answered, clock, examOf, mark, MOCK, pool, scopeName, secondsEach, sizesFor, start, type Run, type Scope } from '../mock'
import { finishMock, mockRun, progress, saveMock, today } from '../store'
import { Quiz } from '../ui/Quiz'
import { Scene } from '../ui/Scene'

type Done = { run: Run; result: ReturnType<typeof mark>; late: boolean }

function Setup({ begin }: { begin: (r: Run) => void }) {
  const p = progress()
  const [scope, setScope] = useState<Scope>('all')
  const [size, setSize] = useState(MOCK.sizes[0])
  const [timed, setTimed] = useState(true)
  const groups = pool(scope, p)
  const sizes = sizesFor(groups.flat().length, scope)
  const exam = examOf(scope)
  const empty = exam?.parts.filter((_, i) => !groups[i].length).map((x) => x.name.toLowerCase()) ?? []
  const n = sizes.includes(size) ? size : sizes[0]
  const last = p.tests.filter((t) => t.scope === scope).at(-1)
  return (
    <>
      <div className="page solo">
        <h1>Mock test</h1>
        <p>As in a real exam: no hints, and no answers until the end. You can change an answer or leave it for later. An empty one counts as wrong.</p>
        <h2 id="what">What is it about?</h2>
        <div className="picks" role="radiogroup" aria-labelledby="what">
          {(['all', ...myTopics(p).map((t) => t.id)] as Scope[]).map((s) => <button key={s} role="radio" aria-checked={scope === s} onClick={() => setScope(s)}>{scopeName(s)}</button>)}
        </div>
        {n ? (
          <>
            <h2 id="long">How many questions?</h2>
            <div className="picks" role="radiogroup" aria-labelledby="long">
              {sizes.map((s) => <button key={s} role="radio" aria-checked={n === s} onClick={() => setSize(s)}>{s}</button>)}
            </div>
            <label className="sw"><input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} /> With a clock, {Math.round((n * secondsEach(scope)) / 60)} minutes</label>
            {exam && <p className="sub">The real {exam.name} has {exam.size} questions in {exam.minutes} minutes, and each part counts as much as here. {empty.length > 0 && `Not asked yet, because no lesson on it is finished: ${empty.join(', ')}.`}</p>}
          </>
        ) : <p>There are no questions on this topic yet. Finish its first lesson, and they appear here.</p>}
        {last && <p className="sub">Last time: {last.right} of {last.total} right{last.day === today() ? ', today' : ` on ${last.day}`}.</p>}
      </div>
      <div className="foot"><button className="btn" disabled={!n} onClick={() => begin(start(scope, n, timed, p, Date.now()))}>Start the test</button></div>
    </>
  )
}

function Result({ done, look, close, go }: { done: Done; look: () => void; close: () => void; go: (v: View) => void }) {
  const { result: r, late } = done
  return (
    <>
      <div className="page solo">
        <div className="art short"><Scene topic={done.run.scope === 'all' ? 'aws' : done.run.scope} y={90} h={300} /></div>
        <h1>{r.percent}% right</h1>
        <p>{late && 'Time is up. '}{r.right} of {r.total} questions. {r.percent >= MOCK.passAt ? 'That is above' : 'That is below'} the {MOCK.passAt}% line. {r.topics.some((t) => t.topic === 'aws' || t.topic === 'saa' || t.topic === 'agents') && 'AWS and Claude exams ask for 720 of 1,000 points, but they scale them, so take this as a guide.'}</p>
        {r.parts.length > 0 ? r.parts.map((x) => <div key={x.name} className="part"><span>{x.name}</span><div className="meter"><div style={{ width: `${x.total ? (x.right / x.total) * 100 : 0}%` }} /></div><b>{x.total ? `${x.right}/${x.total}` : 'none'}</b></div>)
          : r.topics.length > 1 && r.topics.map((t) => <div key={t.topic} className="part"><span>{topicName(t.topic)}</span><div className="meter"><div style={{ width: `${(t.right / t.total) * 100}%` }} /></div><b>{t.right}/{t.total}</b></div>)}
        {r.missed.length > 0 && <button className="btn" onClick={look}>Look at {r.missed.length === 1 ? 'the mistake' : `the ${r.missed.length} mistakes`}</button>}
        {r.weak.length > 0 && <div><h2>Lessons worth another look</h2>{r.weak.slice(0, 4).map((l) => <button key={l.id} className="item" onClick={() => go({ at: 'lesson', id: l.id })}><b>{l.title}</b><span>{l.minutes} min</span></button>)}</div>}
        {r.missed.some((id) => done.run.picks[id]?.length) && <p className="sub">Questions with a wrong answer come back tomorrow in Quick in.</p>}
      </div>
      <div className="foot"><button className="btn ghost" onClick={close}>Back to the library</button></div>
    </>
  )
}

function Review({ done, back }: { done: Done; back: () => void }) {
  const { run, result: { missed } } = done
  const [i, setI] = useState(0)
  const id = missed[i]
  return (
    <>
      <div className="page solo" key={id}><p className="kind">Mistake {i + 1} of {missed.length}</p><Quiz q={question(id)} salt={run.salt} given={run.picks[id] ?? []} /></div>
      <div className="foot"><button className="btn ghost" onClick={() => (i ? setI(i - 1) : back())}>Back</button><button className="btn" onClick={() => (i + 1 < missed.length ? setI(i + 1) : back())}>{i + 1 < missed.length ? 'Next mistake' : 'Back to the result'}</button></div>
    </>
  )
}

export function Mock({ close, go }: { close: () => void; go: (v: View) => void }) {
  const [run, setRun] = useState(mockRun)
  const [now, setNow] = useState(Date.now)
  const [list, setList] = useState(false)
  const [done, setDone] = useState<Done | null>(null)
  const [looking, setLooking] = useState(false)
  const over = useRef(false)

  const change = (r: Run) => { saveMock(r); setRun(r) }
  const begin = (r: Run) => { over.current = false; setNow(Date.now()); change(r) }
  const finish = (r: Run, late: boolean) => {
    if (over.current) return
    over.current = true
    const result = mark(r)
    finishMock(r, result)
    setDone({ run: r, result, late })
    setRun(null)
    setList(false)
  }
  useEffect(() => {
    if (!run?.ends) return
    const tick = () => { setNow(Date.now()); if (Date.now() >= run.ends!) finish(run, true) }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [run])

  const top = (label: string, share: number, side?: string) => (
    <div className="bar"><button className="x" onClick={close} aria-label="Close mock test">✕</button><div className="meter"><div style={{ width: `${share * 100}%` }} /></div>{side && <span role="timer">{side}</span>}<span>{label}</span></div>
  )
  if (done && looking) return <main className="player plain">{top('Mistakes', 1)}<Review done={done} back={() => setLooking(false)} /></main>
  if (done) return <main className="player plain">{top('Result', 1)}<Result done={done} look={() => setLooking(true)} close={close} go={go} /></main>
  if (!run) return <main className="player plain">{top('', 0)}<Setup begin={begin} /></main>

  const filled = answered(run)
  const side = run.ends ? clock(run.ends - now) : undefined
  const last = run.at === run.ids.length - 1
  const id = run.ids[run.at]
  const later = run.marked.includes(id)
  const left = run.ids.length - filled.length

  if (list) return (
    <main className="player plain">
      {top(`${filled.length}/${run.ids.length}`, filled.length / run.ids.length, side)}
      <div className="page solo">
        <h1>{left ? `${left} still empty` : 'All answered'}</h1>
        <p>Tap a number to go back to it. {run.marked.length > 0 && 'A dot means that you marked it for later.'}</p>
        <div className="grid">{run.ids.map((x, i) => <button key={x} className={filled.includes(x) ? 'filled' : ''} aria-label={`Question ${i + 1}, ${filled.includes(x) ? 'answered' : 'empty'}${run.marked.includes(x) ? ', marked for later' : ''}`} onClick={() => { change({ ...run, at: i }); setList(false) }}>{i + 1}{run.marked.includes(x) && <i />}</button>)}</div>
      </div>
      <div className="foot"><button className="btn ghost" onClick={() => setList(false)}>Back</button><button className="btn" onClick={() => finish(run, false)}>{left ? 'Finish anyway' : 'Finish the test'}</button></div>
    </main>
  )
  return (
    <main className="player plain">
      {top(`${run.at + 1}/${run.ids.length}`, (run.at + 1) / run.ids.length, side)}
      <div className="page solo" key={id}>
        <Quiz q={question(id)} salt={run.salt} exam={{ picked: run.picks[id] ?? [], onPick: (x) => change({ ...run, picks: { ...run.picks, [id]: x } }) }} />
        <div className="pair"><button className="btn ghost" aria-pressed={later} onClick={() => change({ ...run, marked: later ? run.marked.filter((x) => x !== id) : [...run.marked, id] })}>{later ? '● Marked' : 'Mark for later'}</button><button className="btn ghost" onClick={() => setList(true)}>All questions</button></div>
      </div>
      <div className="foot"><button className="btn ghost" disabled={run.at === 0} onClick={() => change({ ...run, at: run.at - 1 })}>Back</button><button className="btn" onClick={() => (last ? setList(true) : change({ ...run, at: run.at + 1 }))}>{last ? 'Check and finish' : 'Next'}</button></div>
    </main>
  )
}
