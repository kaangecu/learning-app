import { useState } from 'react'
import type { BrewRound, GameData } from '../../content/types'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import { useDrag } from './kit'

type Things = Extract<GameData, { kind: 'brew' }>['things']
/** Tries per order. After that the answer is shown, and the order comes back at the end. */
const TRIES = 3

export function Brew({ round, things, done }: { round: BrewRound; things: Things; done: () => void }) {
  const [shelf, setShelf] = useState(round.shelf)
  const [orders, setOrders] = useState(round.orders)
  const [pot, setPot] = useState<string[]>([])
  const [left, setLeft] = useState(TRIES)
  const [says, setSays] = useState<string | null>(null)
  /** The order is settled: made, or shown after the last try. */
  const [end, setEnd] = useState<'made' | 'shown' | null>(null)
  const it = (id: string) => things.find((x) => x.id === id)!
  const order = orders[0]

  const add = (id: string) => {
    if (end || !order || pot.includes(id)) return
    if (pot.length === 2) return
    play.wait(pot.length + 1)
    setSays(null)
    setPot([...pot, id])
  }
  const { drag, wasDrag } = useDrag<string>((id) => add(id))
  const brew = () => {
    const wrong = pot.filter((id) => !order.mix.includes(id))
    const settle = (how: 'made' | 'shown') => { setEnd(how); setPot([...order.mix]); if (!shelf.includes(order.makes)) setShelf([...shelf, order.makes]) }
    if (!wrong.length) { play.done(round.orders.length - orders.length + 2); settle('made'); return }
    play.lost()
    if (left === 1) { settle('shown'); return }
    setLeft(left - 1)
    const good = pot.find((id) => order.mix.includes(id))
    setSays(`${good ? `${it(good).name} is right. ` : ''}${wrong.map((id) => `${it(id).name}: ${it(id).is}`).join(' ')} ${wrong.length === 1 ? 'The order does not ask for that.' : 'The order asks for neither.'}`)
    setPot(good ? [good] : [])
  }
  const next = () => {
    const rest = end === 'shown' ? [...orders.slice(1), order] : orders.slice(1)
    setOrders(rest); setPot([]); setLeft(TRIES); setSays(null); setEnd(null)
    if (!rest.length) done()
  }

  if (!order) return (
    <div className="game">
      <p className="say" role="status">All orders are served. On your shelf now:</p>
      <ul className="made">{round.orders.map((o) => <li key={o.makes}><i aria-hidden="true">{it(o.makes).icon}</i><b>{it(o.makes).name}</b> {o.mix.map((id) => it(id).name).join(' + ')}</li>)}</ul>
      <button className="btn ghost" onClick={() => { setOrders(round.orders); setShelf(round.shelf) }}>Start over</button>
    </div>
  )
  return (
    <div className="game brewing">
      <div className="order"><b>Order {round.orders.length - orders.length + 1} of {round.orders.length}</b><p>{order.need}</p></div>
      {!end && <div className="shelf">{shelf.map((id) => <button key={id} className="thing" disabled={pot.includes(id)} {...drag(id)} onClick={() => { if (!wasDrag()) add(id) }}><i aria-hidden="true">{it(id).icon}</i>{it(id).name}</button>)}</div>}
      <div className={`pot${end ? ` ${end}` : ''}`} data-drop="pot">
        {end ? <p className="made" role="status"><i aria-hidden="true">{it(order.makes).icon}</i><b>{it(order.makes).name}</b><span>{order.mix.map((id) => it(id).name).join(' + ')}</span></p>
        : [0, 1].map((n) => pot[n] ? <button key={n} className="thing" aria-label={`Take ${it(pot[n]).name} out`} onClick={() => setPot(pot.filter((_, i) => i !== n))}><i aria-hidden="true">{it(pot[n]).icon}</i>{it(pot[n]).name}</button> : <span key={n} className="slot">{n ? 'and this' : 'This'}</span>)}
      </div>
      <p className="say" aria-live="polite">{end ? <>{end === 'shown' && 'That was the last try, so here is how it goes. The order comes back later. '}<Words text={order.why} /></>
        : says ?? (pot.length ? <><b>{it(pot.at(-1)!).name}</b>: <Words text={it(pot.at(-1)!).is} /></> : 'Which two things does this order need?')}</p>
      {end ? <button className="btn" onClick={next}>{orders.length === 1 && end === 'made' ? 'Finish' : 'Next order'}</button>
      : <button className="btn" disabled={pot.length < 2} onClick={brew}>Mix them, {left === 1 ? 'last try' : `${left} tries left`}</button>}
    </div>
  )
}
