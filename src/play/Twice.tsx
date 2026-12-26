import { useState } from 'react'
import { Picks } from '../ui/Picks'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import { useLater, type GameProps } from './kit'

export type KeyMode = 'none' | 'fresh' | 'same'
export interface Bill { tries: number; keys: string[]; charges: number; /** The answer of the latest try arrived. */ answered: boolean }
export const newBill: Bill = { tries: 0, keys: [], charges: 0, answered: false }

export const keyOf = (mode: KeyMode, n: number) => (mode === 'none' ? null : mode === 'fresh' ? `random-${n}` : 'order-77')
/** One try to pay. The service charges unless it has seen the key, and the network loses the first answer. */
export function pay(b: Bill, mode: KeyMode): Bill & { repeat: boolean } {
  const key = keyOf(mode, b.tries + 1)
  const repeat = !!key && b.keys.includes(key)
  return { tries: b.tries + 1, keys: key && !repeat ? [...b.keys, key] : b.keys, charges: b.charges + (repeat ? 0 : 1), answered: b.tries > 0, repeat }
}

const spots = { app: { x: 50, y: 50 }, lost: { x: 160, y: 112 }, bank: { x: 270, y: 50 } }

export function Twice({ win }: GameProps) {
  const [mode, setMode] = useState<KeyMode>('none')
  const [bill, setBill] = useState(newBill)
  const [at, setAt] = useState<keyof typeof spots>('app')
  const [busy, setBusy] = useState(false)
  const [says, setSays] = useState('Tap Pay, and follow the request.')
  const { later } = useLater()

  const reset = (m: KeyMode) => { setMode(m); setBill(newBill); setAt('app'); setSays('A new order. Tap Pay, and follow the request.') }
  const go = () => {
    const next = pay(bill, mode)
    const key = keyOf(mode, next.tries)
    setBusy(true)
    setAt('bank')
    setSays(key ? `The request carries the key ${key}.` : 'The request says: take €10.')
    play.wait(next.tries)
    later(1000, () => {
      setBill({ ...next, answered: false })
      if (next.repeat) { play.wait(6); setSays('The service knows this key. It takes no money and sends the first answer again.') }
      else { play.done(next.charges); setSays(next.charges > 1 ? 'The service takes €10 again. To it, this is new work.' : 'The service takes €10 and answers.') }
      later(1500, () => {
        setAt(next.answered ? 'app' : 'lost')
        later(850, () => {
          setBusy(false)
          setBill(next)
          if (!next.answered) { play.lost(); setSays('The answer got lost. Was the money taken? The app cannot tell.'); return }
          if (next.charges > 1) { play.wrong(); setSays(`The answer is here, but you paid €${next.charges * 10} for one order.`); win(mode === 'fresh' ? 'fresh' : 'double') }
          else { play.end(); setSays('The answer is here, and you paid once.'); win('once') }
        })
      })
    })
  }

  return (
    <div className="game">
      <figure className="flow">
        <svg viewBox="0 0 320 136" role="img" aria-label="A request goes from the app to the payment service, and the answer comes back or gets lost">
          <line x1={spots.app.x} y1={spots.app.y} x2={spots.bank.x} y2={spots.bank.y} />
          {(['app', 'bank'] as const).map((k) => <g key={k} className={`node${at === k ? ' on' : ''}`}><circle cx={spots[k].x} cy={spots[k].y} r="17" /><text x={spots[k].x} y={spots[k].y + 42}>{k === 'app' ? 'Your app' : 'Payments'}</text></g>)}
          <circle className={`dot${at === 'lost' ? ' gone' : ''}`} r="9" style={{ transform: `translate(${spots[at].x}px, ${spots[at].y}px)` }} />
        </svg>
      </figure>
      <div className="slips" role="status" aria-label={`Charged ${bill.charges} times`}>
        <b>Your card</b>
        {bill.charges ? Array.from({ length: bill.charges }, (_, i) => <span key={i} className={i ? 'slip bad' : 'slip'}>− €10</span>) : <span className="off">Nothing charged</span>}
      </div>
      <p className="say" aria-live="polite"><Words text={says} /></p>
      <Picks label="Key" value={mode} disabled={busy} options={{ none: 'No key', fresh: 'New each try', same: 'One per order' }} onPick={reset} />
      {bill.answered && !busy ? <button className="btn" onClick={() => reset(mode)}>New order</button> : <button className="btn" disabled={busy} onClick={go}>{bill.tries && !busy ? 'Try again' : 'Pay €10'}</button>}
    </div>
  )
}
