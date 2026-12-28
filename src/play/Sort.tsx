import { useContext, useState } from 'react'
import type { SortRound } from '../../content/types'
import { Code } from '../ui/Code'
import { play } from '../ui/sound'
import { InTopic, Words } from '../ui/Words'
import { usedIn } from '../words'
import { hue, mix, SHAPES, useDrag, useLater } from './kit'

/** Missed cards return after this many others. */
const AGAIN = 2
type Card = SortRound['cards'][number]

/** The words between stars decide. They are marked only once the card has been missed. */
const Text = ({ text, mark }: { text: string; mark: boolean }) => <>{text.split('*').map((t, i) => (i % 2 && mark ? <mark key={i}>{t}</mark> : t))}</>

export function Sort({ round, done }: { round: SortRound; done: () => void }) {
  const [queue, setQueue] = useState<Card[]>(() => mix(round.cards))
  const [stage, setStage] = useState<'learn' | 'sort' | 'end'>('learn')
  const [miss, setMiss] = useState<{ card: Card; put: number | null } | null>(null)
  const [flown, setFlown] = useState<number | null>(null)
  const [moving, setMoving] = useState(false)
  const [tries, setTries] = useState(0)
  const [mixed, setMixed] = useState<Record<string, number>>({})
  const { later } = useLater()
  const card = queue[0]
  const left = queue.length

  const put = (bin: number | null) => {
    if (stage !== 'sort' || miss || flown !== null) return
    setTries(tries + 1)
    if (bin === card.bin) {
      play.done(round.cards.length - left)
      setFlown(bin)
      later(240, () => {
        setFlown(null)
        setQueue(queue.slice(1))
        if (left === 1) { setStage('end'); done() }
      })
      return
    }
    play.wrong()
    setMiss({ card, put: bin })
    if (bin !== null) { const pair = [bin, card.bin].sort().join(); setMixed({ ...mixed, [pair]: (mixed[pair] ?? 0) + 1 }) }
  }
  const { drag } = useDrag<null>((_, on) => put(Number(on)))
  const again = () => { setMiss(null); const [c, ...rest] = queue; setQueue([...rest.slice(0, AGAIN), c, ...rest.slice(AGAIN)]) }
  const restart = () => { setQueue(mix(round.cards)); setTries(0); setMixed({}); setStage('sort') }

  const box = (i: number) => <><i aria-hidden="true">{SHAPES[i]}</i><b>{round.bins[i].name}</b></>
  const worst = Object.entries(mixed).sort((a, b) => b[1] - a[1])[0]?.[0].split(',').map(Number)
  const topic = useContext(InTopic)
  const names = usedIn(topic, ...round.bins.map((b) => b.name))

  if (stage !== 'sort') return (
    <div className="game sorting">
      {stage === 'end' && <p className="say" role="status">{tries === round.cards.length ? `All ${tries} right at the first try.` : `All sorted, in ${tries} tries.`}{worst && ' These two were the hardest to tell apart:'}</p>}
      <ul className="legend">{round.bins.map((b, i) => (stage === 'learn' || worst?.includes(i)) && <li key={b.name} style={hue(i)}>{box(i)}<span><Words text={b.is} skip={names} /></span></li>)}</ul>
      <button className={stage === 'end' ? 'btn ghost' : 'btn'} onClick={restart}>{stage === 'end' ? 'Sort them again' : 'Start sorting'}</button>
    </div>
  )

  const right = round.bins[card.bin]
  return (
    <div className="game sorting">
      <div className="belt">
        {miss ? (
          <div className="missed" role="status">
            {miss.card.code ? <Code text={miss.card.code} /> : <p className="big"><Text text={miss.card.text} mark /></p>}
            <p>{miss.put === null ? 'The time was up. ' : `Not ${round.bins[miss.put].name}. `}It goes to <b>{right.name}</b>. {miss.card.code ? miss.card.text : right.is}</p>
            <button className="btn" onClick={again}>Got it</button>
          </div>
        ) : (
          <div className={moving ? 'sink' : undefined} key={left} onAnimationEnd={(e) => { if (e.animationName === 'sink') put(null) }}>
            <div className={`card${card.code ? ' snip' : ''}${flown !== null ? ' flown' : ''}`} {...drag(null)}>
              {card.code ? <Code text={card.code} /> : <Text text={card.text} mark={false} />}
            </div>
          </div>
        )}
      </div>
      <p className="count">{left === 1 ? 'The last card' : `${left} cards to go`}</p>
      <div className="bins">{round.bins.map((b, i) => <button key={b.name} data-drop={i} style={hue(i)} className={`bin${flown === i ? ' got' : ''}${miss?.card.bin === i ? ' want' : ''}`} onClick={() => put(i)}>{box(i)}</button>)}</div>
      <label className="sw"><input type="checkbox" checked={moving} onChange={(e) => setMoving(e.target.checked)} />Moving cards, for more of a challenge</label>
    </div>
  )
}
