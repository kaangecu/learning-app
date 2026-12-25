import { useMemo, useState } from 'react'
import type { Question } from '../content/types'
import type { Outcome } from '../engine'
import { recordAnswer } from '../store'
import { used } from '../content/terms'
import { Code, Line } from './Code'
import { Like, WordChips, Words } from './Words'

/** Stable shuffle per question, so options do not jump between visits to a card. */
export function shuffled<T>(items: T[], seed: string): T[] {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1540483477)
    const j = (h >>> 0) % (i + 1)
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const label = {
  single: 'Tap one answer', multi: 'Tap all that apply, then check', output: 'Tap what happens', bug: 'Tap the line with the bug',
  blank: 'Tap a word to fill the gap', order: 'Tap in the right order, then check', scenario: 'Tap what you would do',
}

const count = (n: number) => (n === 1 ? '1 day' : `${n} days`)
function said(o: Outcome) {
  const back = o.next === 1 ? 'Back tomorrow.' : `Back in ${count(o.next)}.`
  const kept = o.points ? `Remembered after ${count(o.after)}, ${o.points} points. ` : ''
  return kept + back + (o.repaired ? ' You won back a missed day.' : '')
}

export function Quiz({ q, onDone, salt = '' }: { q: Question; onDone?: (right: boolean) => void; salt?: string }) {
  const [picked, setPicked] = useState<number[]>([])
  const [right, setRight] = useState<boolean | null>(null)
  const [hint, setHint] = useState(false)
  const [out, setOut] = useState<Outcome | null>(null)
  const done = right !== null

  const options = useMemo(() => ('options' in q ? (q.kind === 'output' ? q.options : shuffled(q.options, q.id + salt)) : []), [q, salt])
  const steps = useMemo(() => {
    if (q.kind !== 'order') return []
    const s = shuffled(q.steps, q.id + salt)
    return s.every((x, i) => x === q.steps[i]) ? [...s.slice(1), s[0]] : s
  }, [q, salt])

  const finish = (ok: boolean) => {
    setRight(ok)
    setOut(recordAnswer(q.id, ok, hint))
    onDone?.(ok)
  }
  const pickOne = (i: number, ok: boolean) => { if (!done) { setPicked([i]); finish(ok) } }
  const toggle = (i: number) => !done && setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])

  const words = used(q.prompt, q.code, ...options.map((o) => o.text), ...steps).filter((id) => done || !q.spoils?.includes(id))

  const mark = (i: number, ok: boolean) => (done ? (ok ? 'ok' : picked.includes(i) ? 'no' : 'off') : picked.includes(i) ? 'on' : '')

  return (
    <div className="quiz">
      <p className="kind">{label[q.kind]}</p>
      <h2>{q.prompt}</h2>
      {q.code && q.kind !== 'bug' && q.kind !== 'blank' && <Code text={q.code} />}

      {(q.kind === 'single' || q.kind === 'output' || q.kind === 'scenario') &&
        options.map((o, i) => (
          <button key={o.text} className={`opt one ${mark(i, !!o.ok)}`} disabled={done} onClick={() => pickOne(i, !!o.ok)}>
            {o.text}{done && picked.includes(i) && o.no && <small>{o.no}</small>}
          </button>
        ))}

      {q.kind === 'multi' && (
        <>
          {options.map((o, i) => (
            <button key={o.text} className={`opt box ${mark(i, !!o.ok)}`} aria-pressed={picked.includes(i)} disabled={done} onClick={() => toggle(i)}>
              {o.text}{done && picked.includes(i) && o.no && <small>{o.no}</small>}{done && o.ok && !picked.includes(i) && <small>You missed this one.</small>}
            </button>
          ))}
          {!done && <button className="btn" disabled={!picked.length} onClick={() => finish(options.every((o, i) => !!o.ok === picked.includes(i)))}>Check</button>}
        </>
      )}

      {q.kind === 'bug' && (
        <div className="code tap">
          {q.code.split('\n').map((l, i) => (
            <button key={i} className={`ln ${done || picked.includes(i) ? mark(i, q.lines.includes(i)) : ''}`} disabled={done || !l.trim()} onClick={() => pickOne(i, q.lines.includes(i))}><Line text={l} /></button>
          ))}
        </div>
      )}

      {q.kind === 'blank' && (
        <>
          <Code text={picked.length ? q.code.replace('____', q.tiles[picked[0]]) : q.code} />
          <div className="tiles">{q.tiles.map((t, i) => <button key={t} className={`tile ${mark(i, t === q.answer)}`} disabled={done} onClick={() => pickOne(i, t === q.answer)}>{t}</button>)}</div>
        </>
      )}

      {q.kind === 'order' && (
        <>
          {steps.map((s, i) => {
            const at = picked.indexOf(i)
            const good = done && q.steps[at] === s
            return <button key={s} className={`opt num ${done ? (good ? 'ok' : 'no') : at >= 0 ? 'on' : ''}`} disabled={done} onClick={() => toggle(i)}><b>{at >= 0 ? at + 1 : ''}</b><span>{s}{done && !good && <small>This is step {q.steps.indexOf(s) + 1}.</small>}</span></button>
          })}
          {!done && <button className="btn" disabled={picked.length < steps.length} onClick={() => finish(picked.every((p, i) => steps[p] === q.steps[i]))}>Check</button>}
        </>
      )}

      <WordChips ids={words} />

      {done ? (
        <div className={`why ${right ? 'ok' : 'no'}`} role="status">
          <b>{right ? '✓ Right' : '✕ Not quite'}</b> <Words text={q.why} />
          <Like text={q.like} />
          <a href={q.source.url} target="_blank" rel="noreferrer">{q.source.label}</a>
          {out && <p className="next">{said(out)}</p>}
        </div>
      ) : hint ? <p className="hint" role="status">{q.hint}</p> : <button className="link" onClick={() => setHint(true)}>Show a hint</button>}
    </div>
  )
}
