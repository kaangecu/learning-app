import { useEffect, useRef, useState } from 'react'
import { Picks } from '../ui/Picks'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import type { GameProps } from './kit'

export type Wait = 'now' | 'longer' | 'random'
/** Time counts in tenths of a second. */
export const STORM = { clients: 40, down: 20, most: 12, repair: 10, end: 110, first: 4, longest: 32 }

interface Client { at: number; tries: number; served: boolean }
export interface StormState { t: number; clients: Client[]; /** The server is down before this time. */ upAt: number; crashes: number; bars: { n: number; ok: boolean }[] }
export const newStorm = (): StormState => ({ t: 0, clients: Array.from({ length: STORM.clients }, () => ({ at: 0, tries: 0, served: false })), upAt: STORM.down, crashes: 0, bars: [] })

/** How long a client waits after its nth failed try. */
export function pause(wait: Wait, tries: number, random: () => number) {
  if (wait === 'now') return 3
  const max = Math.min(STORM.longest, STORM.first * 2 ** (tries - 1))
  return wait === 'longer' ? max : 1 + Math.floor(random() * max)
}
export const served = (s: StormState) => s.clients.filter((c) => c.served).length
export const over = (s: StormState) => s.t >= STORM.end || served(s) === STORM.clients

export function tick(s: StormState, wait: Wait, random: () => number = Math.random): StormState {
  const calls = s.clients.filter((c) => !c.served && c.at <= s.t).length
  const up = s.t >= s.upAt
  const crash = up && calls > STORM.most
  const ok = up && !crash
  const clients = s.clients.map((c) => {
    if (c.served || c.at > s.t) return c
    const tries = c.tries + 1
    return ok ? { ...c, tries, served: true } : { ...c, tries, at: s.t + pause(wait, tries, random) }
  })
  return { t: s.t + 1, clients, upAt: crash ? s.t + STORM.repair : s.upAt, crashes: s.crashes + +crash, bars: [...s.bars, { n: calls, ok }] }
}

export function Storm({ win }: GameProps) {
  const [wait, setWait] = useState<Wait>('now')
  const [s, setS] = useState(newStorm)
  const [on, setOn] = useState(false)
  const live = useRef(s)
  const report = useRef(win)
  useEffect(() => { report.current = win })
  useEffect(() => {
    if (!on) return
    const timer = setInterval(() => {
      const old = live.current
      const next = tick(old, wait)
      live.current = next
      setS(next)
      if (next.crashes > old.crashes) {
        play.lost()
        if (wait === 'now') report.current('crash')
        if (wait === 'longer' && next.crashes > 1) report.current('waves')
      } else if (served(next) > served(old)) play.done(served(next) / 3 | 0)
      else if (next.bars.at(-1)!.n > 5) play.wait(1)
      if (!over(next)) return
      setOn(false)
      if (served(next) === STORM.clients) { play.end(); report.current('calm') }
    }, 80)
    return () => clearInterval(timer)
  }, [on, wait])

  const reset = (w: Wait) => { setOn(false); setWait(w); live.current = newStorm(); setS(live.current) }
  const got = served(s)
  const up = s.t >= s.upAt
  const says = s.t === 0 ? 'Choose how the clients wait after an error, then start.'
    : on ? (s.t <= STORM.down ? 'The server is down. Everyone gets an error and tries again.' : up ? 'The server is up.' : 'Too many calls at once. The server fell over again.')
    : got === STORM.clients ? `All ${got} clients have their answer after ${(s.t / 10).toFixed(1)} seconds. They came back spread out.`
    : wait === 'now' ? 'It never had a chance. Every time it stood up, all 40 were already there.' : 'Fewer waves, but each is as high as before. All clients wait the same time, so they come back together.'

  return (
    <div className="game">
      <p key={s.crashes} className={`server ${s.t > 0 && !up ? 'down' : 'up'}${s.crashes && on ? ' shake' : ''}`}><b>Server</b> <span>{s.t === 0 ? 'ready' : up ? 'up' : 'down'}</span> <span className="falls">{s.crashes} fall{s.crashes === 1 ? '' : 's'}</span></p>
      <svg className="bars" viewBox={`0 0 ${STORM.end} ${STORM.clients + 1}`} preserveAspectRatio="none" role="img" aria-label="Calls that reach the server over time">
        <line x1="0" x2={STORM.end} y1={STORM.clients + 1 - STORM.most} y2={STORM.clients + 1 - STORM.most} />
        {s.bars.map((b, i) => b.n > 0 && <rect key={i} x={i} y={STORM.clients + 1 - b.n} width=".9" height={b.n} className={b.ok ? 'ok' : 'no'} />)}
      </svg>
      <p className="axis"><span>Calls per moment. Above the line, the server falls.</span></p>
      <div className="crowd" role="img" aria-label={`${got} of ${STORM.clients} clients have an answer`}>{s.clients.map((c, i) => <i key={i} className={c.served ? 'ok' : c.tries && c.tries % 2 ? 'odd' : ''} />)}</div>
      <p className="say" aria-live="polite"><Words text={says} /></p>
      <Picks label="Wait after an error" value={wait} options={{ now: 'At once', longer: 'Longer', random: 'Longer + random' }} onPick={reset} />
      <button className="btn" disabled={on} onClick={() => { live.current = newStorm(); setS(live.current); setOn(true) }}>{s.t ? 'Run it again' : 'Start'}</button>
    </div>
  )
}
