import { useContext, useState } from 'react'
import type { ShapeRound } from '../../content/types'
import { play } from '../ui/sound'
import { InTopic, Words } from '../ui/Words'
import { usedIn } from '../words'
import { hue, mix, useDrag } from './kit'

/** The outline of each hole. */
const OUTLINE = ['M50 6a44 44 0 1 0 .01 0z', 'M50 6 96 92H4z', 'M8 8h84v84H8z', 'M50 2 98 50 50 98 2 50z']

export function Shape({ round, done }: { round: ShapeRound; done: () => void }) {
  const topic = useContext(InTopic)
  const [queue, setQueue] = useState(() => mix(round.pieces))
  const [seen, setSeen] = useState<Record<number, boolean>>({})
  const [last, setLast] = useState<number | null>(null)
  const [slip, setSlip] = useState(false)
  const [says, setSays] = useState('')
  const [over, setOver] = useState(false)
  const piece = queue[0]
  const found = piece ? piece.fits.filter((i) => seen[i]) : []
  const [closed, setClosed] = useState(false)

  const put = (i: number) => {
    if (closed || !piece) return
    setLast(i)
    if (seen[i] !== undefined) return
    const ok = piece.fits.includes(i)
    setSeen({ ...seen, [i]: ok })
    setSays('')
    if (ok) play.done(found.length + 1)
    else { play.wrong(); setSlip(true) }
  }
  const { drag } = useDrag<null>((_, on) => put(Number(on)))
  const enough = () => {
    const missing = piece.fits.length - found.length
    if (missing) { play.wrong(); setSlip(true); setLast(null); setSays(missing === 1 ? 'There is one more hole that it fits.' : `There are ${missing} more holes that it fits.`); return }
    play.done(4)
    setClosed(true)
    setLast(null)
    setSeen(Object.fromEntries(round.holes.map((_, i) => [i, piece.fits.includes(i)])))
    setSays(slip ? 'All found. This one comes back at the end, to see if it stays.' : 'All found, without a slip.')
  }
  const next = () => {
    const rest = slip ? [...queue.slice(1), piece] : queue.slice(1)
    setQueue(rest); setSeen({}); setLast(null); setSlip(false); setClosed(false); setSays('')
    if (!rest.length) { setOver(true); done() }
  }

  if (over) return <div className="game"><p className="say" role="status">All {round.pieces.length} are through.</p><button className="btn ghost" onClick={() => { setQueue(mix(round.pieces)); setOver(false) }}>Play it again</button></div>
  const names = usedIn(topic, ...round.holes.map((h) => h.name))
  return (
    <div className="game shaping">
      <div className="belt low"><div className="card" key={piece.text} {...drag(null)}>{piece.code ? <code>{piece.text}</code> : piece.text}</div></div>
      <div className="holes">{round.holes.map((h, i) => (
        <button key={h.name} data-drop={i} style={hue(i)} aria-pressed={last === i} className={`hole${seen[i] === undefined ? '' : seen[i] ? ' fits' : ' no'}`} onClick={() => put(i)}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path d={OUTLINE[i]} /><text x="50" y="66">{seen[i] === undefined ? '' : seen[i] ? '✓' : '✕'}</text></svg>
          <b>{h.name}</b>
        </button>
      ))}</div>
      <div className="say tall" aria-live="polite">
        {closed ? <><p>{says}</p><ul className="whys">{round.holes.map((h, i) => <li key={h.name} className={piece.fits.includes(i) ? 'ok' : 'no'}><b>{h.name}</b> {piece.why[i]}</li>)}</ul></>
        : says || (last !== null ? <><b>{seen[last] ? 'It fits. ' : 'It does not fit. '}</b>{piece.why[last]}</>
        : <ul className="whys">{round.holes.map((h) => <li key={h.name}><b>{h.name}</b> <Words text={h.is} skip={names} /></li>)}</ul>)}
      </div>
      {closed ? <button className="btn" onClick={next}>{queue.length === 1 && !slip ? 'Finish' : 'Next piece'}</button> : <button className="btn" disabled={!found.length} onClick={enough}>It fits no other hole</button>}
    </div>
  )
}
