import { useState } from 'react'
import type { ChangeRound } from '../../content/types'
import { Line } from '../ui/Code'
import { play } from '../ui/sound'

export function Change({ round, done }: { round: ChangeRound; done: () => void }) {
  const [wants, setWants] = useState(round.wants)
  const [on, setOn] = useState<number | null>(null)
  const [slip, setSlip] = useState(false)
  const want = wants[0]
  const hit = want && on === want.part

  const swap = (i: number) => {
    if (!want || hit) return
    if (on === i) { setOn(null); return }
    setOn(i)
    if (i === want.part) play.done(round.wants.length - wants.length + 3)
    else { play.wrong(); setSlip(true) }
  }
  const next = () => {
    const rest = slip ? [...wants.slice(1), want] : wants.slice(1)
    setWants(rest); setOn(null); setSlip(false)
    if (!rest.length) done()
  }
  const Part = round.code ? Line : ({ text }: { text: string }) => <>{text}</>
  return (
    <div className="game changing">
      {want ? <div className="order"><b>{wants.length === 1 ? 'The last order' : `${wants.length} orders to go`}</b><p>{want.text}</p></div> : <p className="say" role="status">All orders are done. Try the other lines as well, if you like.</p>}
      <div className={round.code ? 'code tap swaps' : 'swaps'}>
        {round.parts.map((p, i) => {
          const now = on === i ? p.to! : p.text
          const look = `${round.code ? 'ln' : 'opt'}${on === i ? ` swapped ${hit ? 'yes' : ''}` : ''}`
          return p.to ? <button key={i} className={look} aria-pressed={on === i} disabled={hit} onClick={() => (want ? swap(i) : setOn(on === i ? null : i))}><Part text={now} /></button> : <span key={i} className="ln still"><Part text={p.text} /></span>
        })}
      </div>
      <p className={`say result${on === null ? '' : hit || !want ? ' ok' : ' no'}`} aria-live="polite">{on === null ? round.start : <>{want && <b>{hit ? '✓ Exactly that. ' : 'Something else happens. '}</b>}{round.parts[on].gives}</>}</p>
      {hit && <button className="btn" onClick={next}>{wants.length === 1 && !slip ? 'Finish' : 'Next order'}</button>}
      {!want && <button className="btn ghost" onClick={() => { setWants(round.wants); setOn(null) }}>Play it again</button>}
    </div>
  )
}
