import { useState } from 'react'
import type { GroupRound } from '../../content/types'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import { hue, mix, SHAPES } from './kit'

const words = (r: GroupRound) => mix(r.groups.flatMap((g) => g.items))

export function Group({ round, done }: { round: GroupRound; done: () => void }) {
  const [left, setLeft] = useState(() => words(round))
  const [picked, setPicked] = useState<string[]>([])
  const [found, setFound] = useState<number[]>([])
  const [says, setSays] = useState('')
  const [told, setTold] = useState(false)
  const most = (list: string[]) => round.groups.map((g) => list.filter((x) => g.items.includes(x)).length)

  const pick = (x: string) => {
    if (picked.includes(x)) { setPicked(picked.filter((y) => y !== x)); return }
    if (picked.length === 4) return
    play.wait(picked.length)
    setSays('')
    setPicked([...picked, x])
  }
  const check = () => {
    const counts = most(picked)
    const g = counts.indexOf(4)
    if (g < 0) { play.wrong(); setSays(Math.max(...counts) === 3 ? 'So close: three of these belong together.' : Math.max(...counts) === 2 ? 'Two of these belong together, the others do not.' : 'These come from four different groups.'); return }
    play.done(found.length + 2)
    setFound([...found, g]); setLeft(left.filter((x) => !picked.includes(x))); setPicked([]); setTold(false)
    if (found.length === 3) done()
  }
  const hint = round.groups.findIndex((_, i) => !found.includes(i))
  return (
    <div className="game grouping">
      {found.map((i, n) => <div key={i} className="group" style={hue(n)}><b><i aria-hidden="true">{SHAPES[n]}</i> {round.groups[i].name}</b><p className="its">{round.groups[i].items.join(', ')}</p><p><Words text={round.groups[i].why} /></p></div>)}
      {left.length > 0 ? (
        <>
          <div className="sixteen">{left.map((x) => <button key={x} className={`thing word4${picked.includes(x) ? ' on' : ''}`} aria-pressed={picked.includes(x)} onClick={() => pick(x)}>{x}</button>)}</div>
          <p className="say" aria-live="polite">{says || (told ? `One group: ${round.groups[hint].name}.` : picked.length ? `${picked.length} of 4 chosen` : 'Tap four that belong together.')}</p>
          <button className="btn" disabled={picked.length < 4} onClick={check}>Check these four</button>
          {!told && <button className="link" onClick={() => { setTold(true); setSays('') }}>Name one of the groups</button>}
        </>
      ) : <button className="btn ghost" onClick={() => { setLeft(words(round)); setFound([]) }}>Mix them again</button>}
    </div>
  )
}
