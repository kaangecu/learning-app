import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Picks } from '../ui/Picks'
import { play } from '../ui/sound'
import { calm } from '../ui/sparks'
import { Words } from '../ui/Words'
import type { GameProps } from './kit'

interface Person { id: number; name: string; /** Counts up when the row gets a new key. */ v: number }
const names = ['Ann', 'Ben', 'Cleo', 'Dan', 'Eva', 'Finn', 'Gina', 'Hugo']
const start: Person[] = [0, 1, 2].map((id) => ({ id, name: names[id], v: 0 }))

interface Paint { hue: number; name: string; place: number }
/** A normal component with state of its own. Nothing here knows which key it has. */
function Row({ name, place, onMoved }: { name: string; place: number; onMoved: (right: boolean) => void }) {
  const [paint, setPaint] = useState<Paint | null>(null)
  const seen = useRef('')
  useEffect(() => {
    const now = `${name} ${place}`
    const moved = seen.current !== '' && seen.current !== now
    seen.current = now
    if (moved && paint && (paint.name !== name || paint.place !== place)) onMoved(paint.name === name)
  })
  return (
    <li data-painted={!!paint} style={paint ? { background: `hsl(${paint.hue} 65% 50% / .32)`, borderColor: `hsl(${paint.hue} 60% 50%)` } : undefined}>
      <b>{name}</b><span>{paint && (paint.name === name ? `painted for ${paint.name}` : `was painted for ${paint.name}`)}</span>
      <button className="tile" onClick={() => { play.done(place); setPaint({ hue: (place * 97 + 12) % 360, name, place }) }} aria-label={`Paint ${name}`}>Paint</button>
    </li>
  )
}

export function Rows({ win }: GameProps) {
  const [by, setBy] = useState<'place' | 'id'>('place')
  const [list, setList] = useState(start)
  const [round, setRound] = useState(0)
  const [says, setSays] = useState('Paint a row. Then add someone on top.')
  const made = useRef(start.length)
  const box = useRef<HTMLUListElement>(null)
  /** Where each element was, to let it glide. With the place as the key no element moves, only the names in it change. */
  const tops = useRef(new WeakMap<Element, number>())
  useLayoutEffect(() => {
    for (const el of box.current?.children ?? []) {
      const top = (el as HTMLElement).offsetTop
      const old = tops.current.get(el)
      tops.current.set(el, top)
      if (calm() || !el.animate) continue
      if (old === undefined) el.animate([{ transform: 'scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-out' })
      else if (old !== top) el.animate([{ transform: `translateY(${old - top}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2, 1.3, .4, 1)' })
    }
  }, [list, by, round])

  const top = () => {
    const id = made.current++
    play.wait(id)
    setSays('Names and rows have moved. Look at the paint.')
    setList([{ id, name: names[id % names.length], v: 0 }, ...list].slice(0, 5))
  }
  const turn = () => { play.wait(3); setSays('The list is the other way round now. Look at the paint.'); setList([...list].reverse()) }
  const renew = () => {
    const el = box.current?.children[0] as HTMLElement | undefined
    if (el?.dataset.painted === 'true') { play.lost(); setSays('Another key means another component. React dropped the old row with its state and built a new one.'); win('fresh') }
    else setSays('The top row got a new key, but it had no paint to lose. Paint it first.')
    setList(list.map((p, i) => (i ? p : { ...p, v: p.v + 1 })))
  }
  const moved = (right: boolean) => {
    if (right) { play.done(5); setSays('The paint stayed with its person. React moved the whole row, state included.'); win('right') }
    else { play.wrong(); setSays('The paint is on someone else now. For React, row 0 is still row 0, so its state stayed there.'); win('wrong') }
  }

  return (
    <div className="game">
      <Picks label="Key" value={by} options={{ place: 'key={index}', id: 'key={person.id}' }} onPick={(x) => { setBy(x); made.current = start.length; setList(start); setRound(round + 1); setSays('A new list. Paint a row, then move it.') }} />
      <ul className="rows" ref={box}>{list.map((p, i) => <Row key={`${round} ${by === 'id' ? p.id : i} ${p.v}`} name={p.name} place={i} onMoved={moved} />)}</ul>
      <p className="say" aria-live="polite"><Words text={says} /></p>
      <div className="pair"><button className="btn" onClick={top}>Add on top</button><button className="btn" onClick={turn}>Reverse</button></div>
      <button className="btn ghost" onClick={renew}>Give the top row a new key</button>
    </div>
  )
}
