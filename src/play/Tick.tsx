import { useState } from 'react'
import { Code } from '../ui/Code'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import type { GameProps } from './kit'

export interface Job { kind: 'promise' | 'timer'; prints: string; adds?: Job[] }
export interface Program { goal: string; code: string; prints: string[]; adds: Job[] }

export const programs: Program[] = [
  {
    goal: 'one', prints: ['A', 'D'], adds: [{ kind: 'timer', prints: 'B' }, { kind: 'promise', prints: 'C' }],
    code: 'log("A");\nsetTimeout(() => log("B"));\nPromise.resolve()\n  .then(() => log("C"));\nlog("D");',
  },
  {
    goal: 'two', prints: ['C'], adds: [{ kind: 'timer', prints: 'A' }, { kind: 'promise', prints: 'B', adds: [{ kind: 'promise', prints: 'D' }] }],
    code: 'setTimeout(() => log("A"));\nPromise.resolve().then(() => {\n  log("B");\n  Promise.resolve()\n    .then(() => log("D"));\n});\nlog("C");',
  },
  {
    goal: 'three', prints: ['E'], adds: [{ kind: 'timer', prints: 'A', adds: [{ kind: 'promise', prints: 'B' }] }, { kind: 'timer', prints: 'C' }, { kind: 'promise', prints: 'D' }],
    code: 'setTimeout(() => {\n  log("A");\n  Promise.resolve()\n    .then(() => log("B"));\n});\nsetTimeout(() => log("C"));\nPromise.resolve()\n  .then(() => log("D"));\nlog("E");',
  },
]

export interface Loop { out: string[]; promise: Job[]; timer: Job[] }
const add = (l: Loop, out: string[], jobs: Job[] = []): Loop => ({
  out: [...l.out, ...out], promise: [...l.promise, ...jobs.filter((j) => j.kind === 'promise')], timer: [...l.timer, ...jobs.filter((j) => j.kind === 'timer')],
})
export const begin = (p: Program) => add({ out: [], promise: [], timer: [] }, p.prints, p.adds)
/** Promise callbacks go first, and only then one timer. */
export const nextJob = (l: Loop): Job | undefined => l.promise[0] ?? l.timer[0]
export const take = (l: Loop, j: Job) => add({ ...l, promise: l.promise.filter((x) => x !== j), timer: l.timer.filter((x) => x !== j) }, [j.prints], j.adds)

export function Tick({ win }: GameProps) {
  const [n, setN] = useState(0)
  const [loop, setLoop] = useState<Loop | null>(null)
  const [no, setNo] = useState<{ job: Job; count: number } | null>(null)
  const program = programs[n]
  const over = !!loop && !nextJob(loop)

  const start = () => { const l = begin(program); setLoop(l); l.out.forEach((_, i) => play.wait(i * 2)) }
  const tap = (j: Job) => {
    if (!loop) return
    if (nextJob(loop) !== j) { setNo({ job: j, count: (no?.count ?? 0) + 1 }); play.wrong(); return }
    const l = take(loop, j)
    setNo(null)
    setLoop(l)
    if (nextJob(l)) play.done(l.out.length)
    else { play.end(); win(program.goal) }
  }
  const says = over ? `Done. It prints ${loop.out.join(' ')}, in every browser and in Node.js.`
    : no ? (no.job.kind === 'timer' && loop?.promise.length ? 'Not yet. A promise callback is still waiting, and all of those go before any timer.' : 'Not yet. In the same line, whoever came first goes first.')
    : loop ? 'The current code has run to its end. What runs next?' : 'First the code itself runs, from top to bottom. It leaves some work for later.'

  return (
    <div className="game">
      <Code text={program.code} />
      <p className="printed" aria-label={`Printed: ${loop?.out.join(' ') || 'nothing yet'}`}><span>Printed</span>{loop?.out.map((x) => <b key={x}>{x}</b>)}</p>
      {!over && loop && (
        <div className="lanes">
          {(['promise', 'timer'] as const).map((k) => (
            <div key={k}><p>{k === 'promise' ? 'Promise callbacks' : 'Timers'}</p>
              {loop[k].map((j) => <button key={j.prints + (no?.job === j ? no.count : '')} className={`tile${no?.job === j ? ' shake' : ''}`} onClick={() => tap(j)}>log("{j.prints}")</button>)}
              {!loop[k].length && <span className="off">Empty</span>}</div>
          ))}
        </div>
      )}
      <p className="say" aria-live="polite"><Words text={says} /></p>
      {!loop && <button className="btn" onClick={start}>Run the code</button>}
      {over && <button className="btn ghost" onClick={() => { setN((n + 1) % programs.length); setLoop(null) }}>{n + 1 < programs.length ? 'Next program' : 'Start over'}</button>}
    </div>
  )
}
