import { useState } from 'react'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import type { GameProps } from './kit'

/** Sizes in thousand tokens. */
export const DESK = { size: 100, turns: 10, start: 6, reply: 2, cut: 4, sum: 5, results: [14, 22, 9, 18, 26, 12, 20, 8, 16, 11] }

type Kind = 'start' | 'result' | 'reply' | 'sum'
interface Block { id: string; kind: Kind; size: number }
export interface DeskState { blocks: Block[]; turn: number; sent: number; full: boolean; /** Used at least once in this run. */ cut: boolean; summed: boolean }

export const newDesk = (): DeskState => ({ blocks: [{ id: 'start', kind: 'start', size: DESK.start }], turn: 0, sent: 0, full: false, cut: false, summed: false })
export const onDesk = (d: DeskState) => d.blocks.reduce((n, b) => n + b.size, 0)
/** One turn sends the whole window, then adds a reply and a tool result. */
export function turn(d: DeskState, cut: boolean): DeskState {
  const size = cut ? Math.min(DESK.cut, DESK.results[d.turn]) : DESK.results[d.turn]
  if (onDesk(d) + DESK.reply + size > DESK.size) return { ...d, full: true }
  const n = d.turn + 1
  return { ...d, turn: n, sent: d.sent + onDesk(d), cut: d.cut || cut, blocks: [...d.blocks, { id: `reply${n}`, kind: 'reply', size: DESK.reply }, { id: `result${n}`, kind: 'result', size }] }
}
/** Everything after the instructions becomes one short summary. Writing it is one more request. */
export const summarize = (d: DeskState): DeskState => ({ ...d, full: false, summed: true, sent: d.sent + onDesk(d), blocks: [d.blocks[0], { id: `sum${d.turn}`, kind: 'sum', size: DESK.sum }] })

const names: Record<Kind, string> = { start: 'Instructions and tools', result: 'Tool result', reply: 'Reply', sum: 'Summary' }

export function Desk({ win }: GameProps) {
  const [d, setD] = useState(newDesk)
  const [cut, setCut] = useState(false)
  const done = d.turn === DESK.turns
  const next = () => {
    const n = turn(d, cut)
    setD(n)
    if (n.full) { play.lost(); win('full'); return }
    if (n.turn < DESK.turns) { play.wait(n.turn); return }
    play.end()
    if (n.cut && !n.summed) win('cut')
    if (n.summed && !n.cut) win('sum')
  }
  const says = d.full ? `Turn ${d.turn + 1} does not fit, so the request is refused. Summarize, or start again and cut results.`
    : done ? `The job is done. In ${DESK.turns} turns you sent ${d.sent},000 tokens in total.${d.cut && d.summed ? ' You used both ways. Try one alone.' : ''}`
    : d.turn === 0 ? 'Each turn sends everything on the desk, then adds a reply and a tool result.'
    : d.blocks.at(-1)?.kind === 'sum' ? 'Much lighter. But the agent now knows only what the summary says.'
    : cut ? `The last result was cut to ${DESK.cut},000 tokens at most.` : `The last tool result has ${d.blocks.at(-1)!.size},000 tokens. It is sent again on every later turn.`
  const used = onDesk(d)
  return (
    <div className="game">
      <div className="deskrow">
        <div key={d.full ? 'full' : 'ok'} className={`desk${d.full ? ' full shake' : ''}`} role="img" aria-label={`${used} of ${DESK.size} thousand tokens used`}>
          {d.blocks.map((b) => <div key={b.id} className={`blk ${b.kind}`} style={{ height: `${b.size}%` }}>{b.size > 7 && `${names[b.kind]}, ${b.size},000`}</div>)}
        </div>
        <dl className="stat">
          <div><dt>Turn</dt><dd>{d.turn} of {DESK.turns}</dd></div>
          <div><dt>In the window</dt><dd>{used},000</dd></div>
          <div><dt>Sent in total</dt><dd>{d.sent ? `${d.sent},000` : 0}</dd></div>
        </dl>
      </div>
      <p className="say" aria-live="polite"><Words text={says} /></p>
      <label className="sw"><input type="checkbox" checked={cut} onChange={(e) => setCut(e.target.checked)} />Cut long results to {DESK.cut},000</label>
      <div className="pair">
        {d.turn > 0 && (done || d.full) ? <button className="btn ghost" onClick={() => setD(newDesk())}>Start again</button> : <button className="btn" onClick={next}>Next turn</button>}
        <button className="btn ghost" disabled={done || d.blocks.length < 3} onClick={() => { play.done(8); setD(summarize(d)) }}>Summarize</button>
      </div>
    </div>
  )
}
