import { useState } from 'react'
import type { FixRound } from '../../content/types'
import { Code } from '../ui/Code'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import { useDrag } from './kit'

type Problem = FixRound['problems'][number]
/** What a set of parts does to a problem. A part too many is named first, then what is still wrong. */
export function verdict(p: Problem, given: string[], parts: FixRound['parts']): { ok: boolean; text: string } {
  const extra = given.find((id) => !p.needs.includes(id))
  if (extra) { const x = parts.find((a) => a.id === extra)!; return { ok: false, text: `${x.name} does not help here. ${x.is}` } }
  const missing = p.needs.find((id) => !given.includes(id))
  return missing ? { ok: false, text: p.still[missing] } : { ok: true, text: p.done }
}

export function Fix({ round, done }: { round: FixRound; done: () => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  const [given, setGiven] = useState<string[][]>(() => round.problems.map(() => []))
  const [said, setSaid] = useState<({ ok: boolean; text: string } | null)[]>(() => round.problems.map(() => null))
  const part = (id: string) => round.parts.find((x) => x.id === id)!
  const solved = said.filter((x) => x?.ok).length

  const change = (at: number, next: string[]) => {
    setGiven(given.map((g, i) => (i === at ? next : g)))
    setSaid(said.map((s, i) => (i === at ? null : s)))
  }
  const give = (id: string, at: number) => {
    if (said[at]?.ok || given[at].includes(id)) return
    play.wait(at + given[at].length)
    setPicked(null)
    change(at, [...given[at], id])
  }
  const { drag, wasDrag } = useDrag<string>((id, on) => give(id, Number(on)))
  const test = (at: number) => {
    const v = verdict(round.problems[at], given[at], round.parts)
    setSaid(said.map((s, i) => (i === at ? v : s)))
    if (v.ok) { play.done(solved + 2); if (solved + 1 === round.problems.length) done() } else play.wrong()
  }

  return (
    <div className="game fixing">
      <div className="tray">
        <div className="pieces">{round.parts.map((x) => (
          <button key={x.id} className={`piece${picked === x.id ? ' on' : ''}`} aria-pressed={picked === x.id} {...drag(x.id)} onClick={() => { if (!wasDrag()) setPicked(picked === x.id ? null : x.id) }}>{x.name}</button>
        ))}</div>
        <p className="say" aria-live="polite">{picked ? <><b>{part(picked).name}</b>{part(picked).code && <code>{part(picked).code}</code>} <Words text={part(picked).is} /> Now tap a problem.</> : 'Tap a part to read what it does.'}</p>
      </div>
      {round.problems.map((p, i) => {
        const v = said[i]
        return (
          <section key={p.text} className={`problem${v?.ok ? ' solved' : ''}`} data-drop={i} aria-label={`Problem ${i + 1}`}>
            <p>{p.text}</p>
            {p.code && <Code text={p.code} />}
            <div className="given">
              {given[i].map((id) => <button key={id} className="piece in" disabled={v?.ok} aria-label={`Take ${part(id).name} away`} onClick={() => change(i, given[i].filter((x) => x !== id))}>{part(id).name}{!v?.ok && <span aria-hidden="true"> ✕</span>}</button>)}
              {!v?.ok && (picked && !given[i].includes(picked) ? <button className="piece here" onClick={() => give(picked, i)}>Put it here</button> : !given[i].length && <span className="empty">Drop parts here</span>)}
            </div>
            {v ? <p className={`verdict ${v.ok ? 'ok' : 'no'}`} role="status"><b>{v.ok ? '✓ Solved.' : 'Not yet.'}</b> {v.text}</p> : given[i].length > 0 && <button className="btn" onClick={() => test(i)}>Try it out</button>}
          </section>
        )
      })}
    </div>
  )
}
