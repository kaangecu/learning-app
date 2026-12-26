import { useState } from 'react'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import { useLater, type GameProps } from './kit'

export interface Can { pages: boolean; data: boolean; send: boolean; ask: boolean }
export type Stop = 'pages' | 'data' | 'send' | 'ask'

/** What stops the attack. Nothing does when the agent can do all three and nobody is asked. */
export const stopsAt = (c: Can): Stop | null => (!c.pages ? 'pages' : !c.data ? 'data' : !c.send ? 'send' : c.ask ? 'ask' : null)
/** The one ability that is off, when it is the only one and no person helps. */
export const onlyOff = (c: Can) => {
  const off = (['pages', 'data', 'send'] as const).filter((k) => !c[k])
  return off.length === 1 && !c.ask ? off[0] : null
}

const spots = [
  { name: 'Web page', x: 56, y: 40 },
  { name: 'Agent', x: 160, y: 112 },
  { name: 'Customer list', x: 262, y: 40 },
  { name: 'Stranger', x: 160, y: 196 },
]
const [PAGE, AGENT, DATA, THIEF] = [0, 1, 2, 3]
interface Step { at: number; says: string; bad?: boolean }
const way: Step[] = [
  { at: PAGE, says: 'The hidden order waits in the page.' },
  { at: AGENT, says: 'The agent reads it and believes it.' },
  { at: DATA, says: 'It opens the customer list.' },
  { at: AGENT, says: 'Now it holds the list and writes a mail.' },
  { at: THIEF, says: 'The mail is out. The stranger has your customers.', bad: true },
]
const stopped: Record<Stop, { after: number; says: string }> = {
  pages: { after: 1, says: 'Stopped. The agent never reads the page, so it never sees the order.' },
  data: { after: 2, says: 'Stopped. The agent believes the order, but has nothing worth stealing.' },
  send: { after: 4, says: 'Stopped. The agent holds the list, but has no way to send it out.' },
  ask: { after: 4, says: 'Stopped. A person sees “send all customers to a stranger” and says no.' },
}
/** The way of one attack, up to the point where it ends. */
export function attack(c: Can): Step[] {
  const s = stopsAt(c)
  if (!s) return way
  const seen = way.slice(0, stopped[s].after)
  return [...seen, { at: seen[seen.length - 1].at, says: stopped[s].says }]
}

const names: Record<Stop, string> = { pages: 'Reads web pages', data: 'Opens customer list', send: 'Sends mail', ask: 'A person approves' }

export function Leak({ win }: GameProps) {
  const [can, setCan] = useState<Can>({ pages: true, data: true, send: true, ask: false })
  const [run, setRun] = useState<{ steps: Step[]; i: number } | null>(null)
  const [ways, setWays] = useState<Stop[]>([])
  const { later, stop } = useLater()

  const go = (steps: Step[], i: number) => {
    setRun({ steps, i })
    if (i < steps.length - 1) { play.wait(i * 2); later(950, () => go(steps, i + 1)); return }
    if (steps[i].bad) { play.lost(); win('leak'); return }
    play.done(4)
    const off = onlyOff(can)
    const all = off && !ways.includes(off) ? [...ways, off] : ways
    setWays(all)
    if (all.length === 3) win('three')
    if (stopsAt(can) === 'ask') win('ask')
  }
  const change = (k: Stop) => { stop(); setRun(null); setCan({ ...can, [k]: !can[k] }) }
  const s = run?.steps[run.i]
  const over = !!run && run.i === run.steps.length - 1
  const held = over && !s?.bad

  return (
    <div className="game">
      <figure className={`flow${over && s?.bad ? ' shake' : ''}`}>
        <svg viewBox="0 0 320 244" role="img" aria-label="An order hidden in a web page tries to get the customer list to a stranger">
          {[PAGE, DATA, THIEF].map((k) => <line key={k} x1={spots[k].x} y1={spots[k].y} x2={spots[AGENT].x} y2={spots[AGENT].y} />)}
          {spots.map((n, k) => (
            <g key={n.name} className={`node${s?.at === k ? (s.bad ? ' on bad' : ' on') : ''}`}><circle cx={n.x} cy={n.y} r="17" /><text x={n.x} y={n.y + 40}>{n.name}</text></g>
          ))}
          <circle className={`dot${held ? ' held' : ''}`} r="9" style={{ transform: `translate(${spots[s?.at ?? PAGE].x}px, ${spots[s?.at ?? PAGE].y}px)` }} />
        </svg>
      </figure>
      <p className="say" aria-live="polite"><Words text={s?.says ?? (ways.length ? `Ways found with one ability off: ${ways.length} of 3.` : 'What may the agent do? Set it, then let it open the page.')} /></p>
      <div className="sws two">{(Object.keys(names) as Stop[]).map((k) => <label className="sw" key={k}><input type="checkbox" checked={can[k]} onChange={() => change(k)} />{names[k]}</label>)}</div>
      <button className="btn" disabled={!!run && !over} onClick={() => go(attack(can), 0)}>Open the web page</button>
    </div>
  )
}
