import { useState } from 'react'
import type { WishRound } from '../../content/types'
import { play } from '../ui/sound'
import { mix } from './kit'

export function Wish({ round, done }: { round: WishRound; done: () => void }) {
  const [order] = useState(() => round.tricks.map((t) => mix(t.add)))
  /** -1 before the first wish. */
  const [at, setAt] = useState(-1)
  const [tried, setTried] = useState<string[]>([])
  const trick = round.tricks[at]
  const over = at === round.tricks.length
  const added = round.tricks.slice(0, Math.max(0, at)).map((t) => t.add.find((a) => a.ok)!.text)
  const last = trick?.add.find((a) => a.text === tried.at(-1))

  const add = (a: WishRound['tricks'][number]['add'][number]) => {
    if (!a.ok) { play.lost(); setTried([...tried, a.text]); return }
    play.done(at + 2)
    setTried([])
    setAt(at + 1)
    if (at + 1 === round.tricks.length) done()
  }
  return (
    <div className="game wishing">
      <div className="wish"><b>Your wish</b><p>{round.wish}{added.map((t) => <span key={t} className="plus"> {t}</span>)}</p></div>
      <div className="genie" key={`${at} ${tried.length}`}>
        <span className="lamp" aria-hidden="true">🧞</span>
        <p aria-live="polite">{at < 0 ? 'I grant every wish. Exactly as you say it.' : over ? 'Hm. No gap left. Now I have to do what you mean.' : last ? last.no : trick.did}</p>
      </div>
      {at < 0 ? <button className="btn" onClick={() => { play.wait(3); setAt(0) }}>Make the wish</button>
      : over ? <button className="btn ghost" onClick={() => setAt(-1)}>Wish again</button>
      : <><p className="ask2">Which sentence closes the gap?</p>{order[at].map((a) => <button key={a.text} className="opt" disabled={tried.includes(a.text)} onClick={() => add(a)}>{a.text}</button>)}</>}
    </div>
  )
}
