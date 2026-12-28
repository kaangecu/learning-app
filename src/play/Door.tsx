import { useState } from 'react'
import type { DoorRound } from '../../content/types'
import { Code } from '../ui/Code'
import { play } from '../ui/sound'
import { mix, useDrag, useLater } from './kit'

const Plain = ({ text }: { text: string }) => <p className="plainly">{text}</p>

export function Door({ round, done }: { round: DoorRound; done: () => void }) {
  const [queue, setQueue] = useState(() => mix(round.guests))
  const [said, setSaid] = useState<{ let: boolean; right: boolean } | null>(null)
  const [inside, setInside] = useState(0)
  const [slips, setSlips] = useState(0)
  const [over, setOver] = useState(false)
  const { later } = useLater()
  const guest = queue[0]

  const say = (yes: boolean) => {
    if (said || !guest) return
    const right = yes === guest.ok
    setSaid({ let: yes, right })
    if (right) { play.done(inside + 2); if (yes) later(350, () => setInside((n) => n + 1)) } else { play.wrong(); setSlips(slips + 1) }
  }
  const { drag } = useDrag<null>((_, on) => say(on === 'in'))
  const next = () => {
    const rest = said!.right ? queue.slice(1) : [...queue.slice(1), guest]
    setQueue(rest); setSaid(null)
    if (!rest.length) { setOver(true); done() }
  }

  if (over) return (
    <div className="game">
      <p className="say" role="status">{slips ? `Everyone is checked. You changed your mind ${slips === 1 ? 'once' : `${slips} times`}.` : 'Everyone is checked, without a single mistake.'}</p>
      <button className="btn ghost" onClick={() => { setQueue(mix(round.guests)); setInside(0); setSlips(0); setOver(false) }}>Open the door again</button>
    </div>
  )
  const Text = round.plain ? Plain : Code
  return (
    <div className="game doors">
      <div className="rule"><b>On the door</b><Text text={round.rule} /><p>{round.says}</p></div>
      <div className={`guest${said ? (guest.ok ? ' enter' : ' away') : ''}`} key={`${queue.length} ${guest.code}`}><div className={round.plain ? 'card' : 'card snip'} {...drag(null)}><Text text={guest.code} /></div></div>
      {said ? (
        <>
          <p className={`verdict ${said.right ? 'ok' : 'no'}`} role="status"><b>{said.right ? '✓ Right.' : `✕ ${guest.ok ? 'This one may come in.' : 'This one stays out.'}`}</b> {guest.why}</p>
          <button className="btn" onClick={next}>{queue.length === 1 && said.right ? 'Finish' : 'Next guest'}</button>
        </>
      ) : (
        <div className="pair">
          <button className="bin no" data-drop="out" onClick={() => say(false)}><i aria-hidden="true">✕</i><b>Keep out</b></button>
          <button className="bin yes" data-drop="in" onClick={() => say(true)}><i aria-hidden="true">✓</i><b>Let in</b></button>
        </div>
      )}
      <p className="count">{queue.length} at the door, {inside} inside</p>
    </div>
  )
}
