import { useState } from 'react'

type Msg = { who: 'user' | 'model' | 'tool' | 'stop'; text: string; bad?: boolean }

/** What the agent does next. Scripted, so it works offline and always shows the same lesson. */
export function next(log: Msg[], broken: boolean, limit: number): Msg[] {
  const turns = log.filter((m) => m.who === 'model').length
  const last = log[log.length - 1]
  if (last.who === 'model') {
    if (last.text.includes('getOrder')) return [{ who: 'tool', text: 'Shipped 3 days ago, parcel P-77' }]
    return broken ? [{ who: 'tool', text: 'Error: carrier service timed out', bad: true }] : [{ who: 'tool', text: 'P-77 held at customs, papers missing' }]
  }
  if (turns >= limit) return [{ who: 'stop', text: `Turn limit of ${limit} reached. The run ends and a person takes over.` }]
  if (turns === 0) return [{ who: 'model', text: 'Use getOrder(4821)' }]
  if (turns === 1 || broken) return [{ who: 'model', text: turns === 1 ? 'Use trackParcel("P-77")' : 'Try trackParcel("P-77") again' }]
  return [{ who: 'model', text: 'It is held at customs because papers are missing.' }, { who: 'stop', text: 'No tool requested, so the loop ends.' }]
}

const start: Msg[] = [{ who: 'user', text: 'Why is order 4821 late?' }]
const names = { user: 'You', model: 'Model', tool: 'Tool result', stop: 'Loop' }

export function Run() {
  const [log, setLog] = useState(start)
  const [broken, setBroken] = useState(false)
  const [limit, setLimit] = useState(4)
  const done = log[log.length - 1].who === 'stop'
  const turns = log.filter((m) => m.who === 'model').length
  return (
    <div className="run">
      <div className="ctl">
        <label className="sw"><input type="checkbox" checked={broken} onChange={(e) => { setBroken(e.target.checked); setLog(start) }} />Break tracking</label>
        <div className="stepper" role="group" aria-label="Turn limit">
          <button onClick={() => { setLimit(Math.max(2, limit - 1)); setLog(start) }} aria-label="Lower the limit">−</button>
          <span>Limit {limit}</span>
          <button onClick={() => { setLimit(Math.min(6, limit + 1)); setLog(start) }} aria-label="Raise the limit">+</button>
        </div>
      </div>
      <ol className="log" ref={(el) => { if (el) el.scrollTop = el.scrollHeight }}>
        {log.map((m, i) => <li key={i} className={`${m.who}${m.bad ? ' bad' : ''}`}><small>{names[m.who]}</small>{m.text}</li>)}
      </ol>
      <div className="row">
        <span>{turns} of {limit} turns used</span>
        <button className="btn" onClick={() => setLog(done ? start : [...log, ...next(log, broken, limit)])}>{done ? 'Run again' : 'Next step'}</button>
      </div>
    </div>
  )
}
