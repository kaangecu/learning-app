import { useEffect, useRef, useState } from 'react'
import { busy, newShop, reached, RUSH, send, step, waiting, type Order, type Shop } from '../rush'
import { burst, fit, fly, paint, type Spark } from './sparks'
import { play, wake } from './sound'
import { Words } from './Words'
import type { GameProps } from '../play/kit'

const R = 10

function say(s: Shop) {
  if (s.lost && !s.queue) return `${s.lost} ${s.lost === 1 ? 'order was' : 'orders were'} lost, because no worker was free. Turn on the queue and send the same rush.`
  if (s.queue && waiting(s)) return 'The queue keeps what the workers cannot take yet. Nothing is lost, it only takes longer.'
  if (s.queue && s.done >= RUSH.size && !busy(s)) return s.workers < 4 ? 'All orders arrived safely. Add workers, and the queue empties faster.' : 'All safe, and fast. But every worker costs money, also when nobody orders.'
  return 'A worker handles one order at a time. What happens when many arrive at once?'
}

export function RushGame({ win }: GameProps) {
  const [shop, setShop] = useState(() => newShop(false, 2))
  const box = useRef<HTMLCanvasElement>(null)
  /** Lives outside React, because it changes 60 times a second. */
  const live = useRef({ shop, at: new Map<number, { x: number; y: number }>(), sparks: [] as Spark[], frame: 0, last: 0 })

  const draw = (dt: number) => {
    const l = live.current
    const f = box.current && fit(box.current)
    if (!f) return
    const { c, w, h } = f
    const css = getComputedStyle(box.current!)
    const [ink, line] = [css.color, css.borderTopColor]
    const perRow = Math.floor((w - 24) / 24)
    const desk = (i: number) => ({ x: (w * (i + 1)) / (l.shop.workers + 1), y: h - 78 })
    const queued = l.shop.orders.filter((o) => o.place === 'waiting')

    c.font = "600 14px 'Figtree Variable', system-ui, sans-serif"
    c.fillStyle = ink
    c.fillText(l.shop.queue ? 'Queue' : 'No queue', 12, 58)
    c.fillText('Workers', 12, h - 116)
    c.lineWidth = 2
    c.strokeStyle = line
    c.setLineDash(l.shop.queue ? [] : [5, 6])
    c.strokeRect(6, 68, w - 12, 107)
    c.setLineDash([])
    for (let i = 0; i < l.shop.workers; i++) {
      const d = desk(i)
      const job = l.shop.orders.find((o) => o.place === 'working' && o.worker === i)
      c.lineWidth = 4
      c.strokeStyle = line
      c.beginPath(); c.arc(d.x, d.y, 22, 0, Math.PI * 2); c.stroke()
      if (job) { c.strokeStyle = 'hsl(160 55% 45%)'; c.beginPath(); c.arc(d.x, d.y, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, job.t / RUSH.work)); c.stroke() }
    }

    const goal = (o: Order) => {
      if (o.place === 'waiting') { const i = queued.indexOf(o); return { x: 24 + (i % perRow) * 24, y: 84 + Math.floor(i / perRow) * 25 } }
      if (o.place === 'working') return desk(o.worker)
      if (o.place === 'done') return { x: desk(o.worker).x, y: h + 20 }
      if (o.place === 'lost') return { x: w / 2 + (o.id % 2 ? 1 : -1) * w * 0.6, y: h * 0.75 }
      return { x: w / 2, y: 50 }
    }
    for (const o of l.shop.orders) {
      if (o.t < 0) continue
      const p = l.at.get(o.id) ?? { x: w / 2, y: -12 }
      const g = goal(o)
      const k = 1 - Math.exp(-dt * (o.place === 'lost' || o.place === 'done' ? 4 : 10))
      p.x += (g.x - p.x) * k
      p.y += (g.y - p.y) * k
      l.at.set(o.id, p)
      const pop = o.place === 'working' ? 1 + 0.12 * Math.sin(o.t * 18) : 1
      c.fillStyle = o.place === 'lost' ? 'hsl(8 70% 52%)' : `hsl(${(o.id * 47) % 360} 70% 58%)`
      c.beginPath(); c.arc(p.x, p.y, R * pop, 0, Math.PI * 2); c.fill()
      if (o.place === 'lost') {
        c.strokeStyle = '#fff'; c.lineWidth = 2.5
        c.beginPath(); c.moveTo(p.x - 4, p.y - 4); c.lineTo(p.x + 4, p.y + 4); c.moveTo(p.x + 4, p.y - 4); c.lineTo(p.x - 4, p.y + 4); c.stroke()
      }
    }
    paint(c, l.sparks)
  }

  const tick = (now: number) => {
    const l = live.current
    const dt = Math.min(0.05, (now - l.last) / 1000)
    l.last = now
    const { shop: next, moved } = step(l.shop, dt)
    l.shop = next
    l.sparks = fly(l.sparks, dt)
    for (const o of moved) {
      if (o.place === 'done') { play.done(next.done - 1); const p = l.at.get(o.id); if (p) l.sparks.push(...burst(p.x, p.y, 10, 170)) }
      if (o.place === 'lost') play.lost()
      if (o.place === 'waiting') play.wait(waiting(next))
    }
    for (const id of l.at.keys()) if (!next.orders.some((o) => o.id === id)) l.at.delete(id)
    if (moved.length) reached(next).forEach(win)
    draw(dt)
    if (moved.length || !next.orders.length) setShop(next)
    l.frame = next.orders.length || l.sparks.length ? requestAnimationFrame(tick) : 0
  }
  const run = (next: Shop) => {
    const l = live.current
    l.shop = next
    setShop(next)
    if (!l.frame) { l.last = performance.now(); l.frame = requestAnimationFrame(tick) }
  }
  /** A new setting starts from zero, so that two tries can be compared. */
  const change = (queue: boolean, workers: number) => { live.current.at.clear(); run(newShop(queue, workers)) }

  useEffect(() => {
    const l = live.current
    const still = () => { if (!l.frame) draw(0) }
    still()
    void document.fonts?.ready.then(still)
    addEventListener('resize', still)
    return () => { removeEventListener('resize', still); cancelAnimationFrame(l.frame); l.frame = 0 }
  }, [])

  const [least, most] = RUSH.workers
  return (
    <div className="rush">
      <canvas ref={box} role="img" aria-label="Orders fall in, wait in the queue if there is one, and are handled by the workers" />
      <p className="tally"><span><b>{shop.done}</b> handled</span><span><b>{waiting(shop)}</b> waiting</span><span><b>{shop.lost}</b> lost</span></p>
      <p className="say" aria-live="polite"><Words text={say(shop)} /></p>
      <div className="ctl">
        <label className="sw"><input type="checkbox" checked={shop.queue} onChange={(e) => change(e.target.checked, shop.workers)} />Queue</label>
        <div className="stepper" role="group" aria-label="Workers">
          <button disabled={shop.workers === least} onClick={() => change(shop.queue, shop.workers - 1)} aria-label="One worker less">−</button>
          <span>{shop.workers} worker{shop.workers > 1 ? 's' : ''}</span>
          <button disabled={shop.workers === most} onClick={() => change(shop.queue, shop.workers + 1)} aria-label="One worker more">+</button>
        </div>
      </div>
      <div className="pair"><button className="btn ghost" onClick={() => { wake(); run(send(live.current.shop, 1)) }}>Send one</button><button className="btn" onClick={() => { wake(); run(send(live.current.shop, RUSH.size)) }}>Send a rush</button></div>
    </div>
  )
}
