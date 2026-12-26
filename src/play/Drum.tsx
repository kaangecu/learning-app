import { useEffect, useRef, useState } from 'react'
import { play } from '../ui/sound'
import type { GameProps } from './kit'

export const WAIT = 500
/** How much of the past is shown. */
const SPAN = 6000

/** When each helper runs, for taps at these times. Debounce runs after the last tap of a group, throttle at the first and then once per half second. */
export function runs(taps: number[]) {
  const debounce = taps.filter((t, i) => i === taps.length - 1 || taps[i + 1] - t >= WAIT).map((t) => t + WAIT)
  const throttle: number[] = []
  for (const t of taps) if (!throttle.length || t - throttle.at(-1)! >= WAIT) throttle.push(t)
  return { debounce, throttle }
}

const Lane = ({ name, is, at, now, kind }: { name: string; is: string; at: number[]; now: number; kind: string }) => (
  <div className={`lane ${kind}`}><p><b>{name}</b> {is}</p><div>{at.filter((t) => now - t < SPAN && t <= now).map((t) => <i key={t} style={{ left: `${100 - ((now - t) / SPAN) * 100}%` }} />)}</div></div>
)

export function Drum({ win }: GameProps) {
  const [list, setList] = useState<number[]>([])
  /** The same taps for the clock, which must not wait for a render. */
  const taps = useRef<number[]>([])
  const [now, setNow] = useState(() => performance.now())
  const heard = useRef(0)
  const go = useRef(win)
  useEffect(() => { go.current = win })

  useEffect(() => {
    const id = setInterval(() => {
      const t = performance.now()
      setNow(t)
      const { debounce } = runs(taps.current)
      const over = debounce.filter((x) => x <= t).length
      if (over <= heard.current) return
      heard.current = over
      play.done(7)
      // The group of taps that has just ended.
      const all = taps.current
      let n = 1
      while (n < all.length && all[all.length - n] - all[all.length - n - 1] < WAIT) n++
      if (n >= 8) go.current('once')
      const each = all.slice(-3)
      if (each.length === 3 && each[1] - each[0] >= WAIT && each[2] - each[1] >= WAIT) go.current('same')
    }, 40)
    return () => clearInterval(id)
  }, [])

  const tap = () => {
    const t = performance.now()
    const before = runs(taps.current).throttle.length
    taps.current = [...taps.current, t]
    const all = taps.current
    if (runs(all).throttle.length > before) play.wait(2)
    setList(all)
    setNow(t)
    let from = all.length - 1
    while (from > 0 && all[from] - all[from - 1] < WAIT) from--
    const start = all[from]
    if (runs(all).throttle.filter((x) => x >= start).length >= 3) win('steady')
  }
  const { debounce, throttle } = runs(list)
  const past = (x: number[]) => x.filter((t) => t <= now).length
  return (
    <div className="game drumming">
      <Lane kind="tapped" name="Your taps" is={`${list.length}`} at={list} now={now} />
      <Lane kind="deb" name="Debounce" is={`waits for silence. Ran ${past(debounce)}`} at={debounce} now={now} />
      <Lane kind="thr" name="Throttle" is={`once per half second. Ran ${past(throttle)}`} at={throttle} now={now} />
      <button className="btn pad" onPointerDown={tap} onClick={(e) => { if (!e.detail) tap() }}>Drum here</button>
      <button className="link" onClick={() => { taps.current = []; setList([]); heard.current = 0; setNow(performance.now()) }}>Clear the lanes</button>
    </div>
  )
}
