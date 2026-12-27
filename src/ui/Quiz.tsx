import { useMemo, useState } from 'react'
import type { Question } from '../../content/types'
import type { Outcome } from '../engine'
import { progress, recordAnswer, recordSure } from '../store'
import { isRight, shownOptions, shownSteps } from '../quiz'
import { usedIn } from '../words'
import { Badge } from './Badge'
import { Code, Line } from './Code'
import { Like, WordChips, Words } from './Words'

const label = {
  single: 'Tap one answer', multi: 'Tap all that apply, then check', output: 'Tap what happens', bug: 'Tap the line with the bug',
  blank: 'Tap a word to fill the gap', order: 'Tap in the right order, then check', scenario: 'Tap what you would do',
}

/** Long questions push it below the edge, where nobody would look for it. */
const inView = (el: HTMLElement | null) => { el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }) }
const SURE = ['A guess', 'Fairly sure', 'Certain']
/** The surprising cases matter most: being certain and wrong, or guessing and being right. */
const felt = (how: number, ok: boolean) =>
  how === 2 ? (ok ? 'You were certain, and you had every reason to be.' : 'You were certain. These are the best mistakes to find, and such corrections often stick well.')
  : how === 0 ? (ok ? 'You only guessed, but you knew more than you thought. Read why, to be sure next time.' : 'You felt that you did not know it. Good judgment, and now you do.')
  : ok ? 'Fairly sure, and right.' : 'Fairly sure, but not quite. Read what is different here.'

const count = (n: number) => (n === 1 ? '1 day' : `${n} days`)
function said(o: Outcome) {
  const back = o.next === 1 ? 'Back tomorrow.' : `Back in ${count(o.next)}.`
  const kept = o.points ? `Remembered after ${count(o.after)}, ${o.points} points. ` : ''
  return kept + back + (o.repaired ? ' You won back a missed day.' : '')
}

interface Props {
  q: Question
  onDone?: (right: boolean, picked: number[]) => void
  salt?: string
  /** In a test the answer lives outside, can be changed, and is not marked. */
  exam?: { picked: number[]; onPick: (picked: number[]) => void }
  /** Shows a question that was answered before, in a test or on an earlier visit to a lesson. */
  given?: number[]
}

export function Quiz({ q, onDone, salt = '', exam, given }: Props) {
  const [own, setOwn] = useState<number[]>(given ?? [])
  const picked = exam?.picked ?? own
  const setPicked = exam?.onPick ?? setOwn
  const [right, setRight] = useState<boolean | null>(given ? isRight(q, given, salt) : null)
  const [hint, setHint] = useState(false)
  const [out, setOut] = useState<Outcome | null>(null)
  const done = right !== null
  /** On some questions the answer waits until the learner has said how sure they are. */
  const asks = !!q.sure && !exam && !given
  const [how, setHow] = useState<number | null>(null)
  // Read once, so that the label does not change the moment the answer is saved.
  const [memory] = useState(() => given ? undefined : progress().cards[q.id])

  const options = useMemo(() => shownOptions(q, salt), [q, salt])
  const steps = useMemo(() => shownSteps(q, salt), [q, salt])

  const finish = (answer: number[]) => {
    const ok = isRight(q, answer, salt)
    setRight(ok)
    setOut(recordAnswer(q.id, ok, hint))
    onDone?.(ok, answer)
    return ok
  }
  const sureOf = (i: number) => { setHow(i); recordSure(i, finish(picked)) }
  const full = q.kind === 'order' ? picked.length === steps.length : picked.length > 0
  const pickOne = (i: number) => { if (!done) { setPicked([i]); if (!exam && !asks) finish([i]) } }
  const toggle = (i: number) => !done && setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])

  const words = usedIn(q.topic, q.prompt, q.code, ...options.map((o) => o.text), ...steps).filter((id) => done || !q.spoils?.includes(id))

  const mark = (i: number, ok: boolean) => (done ? (ok ? 'ok' : picked.includes(i) ? 'no' : 'off') : picked.includes(i) ? 'on' : '')

  return (
    <div className="quiz">
      <Badge level={q.level} know={q.know} memory={memory} />
      {!given && <p className="kind">{exam ? label[q.kind].replace(', then check', '') : label[q.kind]}</p>}
      <h2>{q.prompt}</h2>
      {q.code && q.kind !== 'bug' && q.kind !== 'blank' && <Code text={q.code} />}

      {(q.kind === 'single' || q.kind === 'output' || q.kind === 'scenario') &&
        options.map((o, i) => (
          <button key={o.text} className={`opt one ${mark(i, !!o.ok)}`} aria-pressed={exam && picked.includes(i)} disabled={done} onClick={() => pickOne(i)}>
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
          {!done && !exam && !asks && <button className="btn" disabled={!picked.length} onClick={() => finish(picked)}>Check</button>}
        </>
      )}

      {q.kind === 'bug' && (
        <div className="code tap">
          {q.code.split('\n').map((l, i) => (
            <button key={i} className={`ln ${done || picked.includes(i) ? mark(i, q.lines.includes(i)) : ''}`} aria-pressed={exam && picked.includes(i)} disabled={done || !l.trim()} onClick={() => pickOne(i)}><Line text={l} /></button>
          ))}
        </div>
      )}

      {q.kind === 'blank' && (
        <>
          <Code text={picked.length ? q.code.replace('____', q.tiles[picked[0]]) : q.code} />
          <div className="tiles">{q.tiles.map((t, i) => <button key={t} className={`tile ${mark(i, t === q.answer)}`} aria-pressed={exam && picked.includes(i)} disabled={done} onClick={() => pickOne(i)}>{t}</button>)}</div>
        </>
      )}

      {q.kind === 'order' && (
        <>
          {steps.map((s, i) => {
            const at = picked.indexOf(i)
            const good = done && q.steps[at] === s
            return <button key={s} className={`opt num ${done ? (good ? 'ok' : 'no') : at >= 0 ? 'on' : ''}`} disabled={done} onClick={() => toggle(i)}><b>{at >= 0 ? at + 1 : ''}</b><span>{s}{done && !good && <small>This is step {q.steps.indexOf(s) + 1}.</small>}</span></button>
          })}
          {!done && !exam && !asks && <button className="btn" disabled={picked.length < steps.length} onClick={() => finish(picked)}>Check</button>}
        </>
      )}

      {asks && !done && full && <div className="sure" ref={inView} role="group" aria-label="How sure are you?"><p><b>How sure are you?</b> You can still change your answer.</p>{SURE.map((s, i) => <button key={s} className="tile" onClick={() => sureOf(i)}>{s}</button>)}</div>}

      {!exam && <WordChips ids={words} />}

      {exam ? null : done ? (
        <div className={`why ${right ? 'ok' : 'no'}`} role="status">
          <b>{right ? '✓ Right' : given && !given.length ? '✕ No answer' : '✕ Not quite'}</b> <Words text={q.why} topic={q.topic} />
          <Like text={q.like} />
          <a href={q.source.url} target="_blank" rel="noreferrer">{q.source.label}</a>
          {how !== null && <p className="felt">{felt(how, right)}</p>}
          {out && <p className="next">{said(out)}</p>}
        </div>
      ) : hint ? <p className="hint" role="status">{q.hint}</p> : <button className="link" onClick={() => setHint(true)}>Show a hint</button>}
    </div>
  )
}
