/** Rush hour: orders, an optional queue and a few workers. Pure, so it can be tested. */
export const RUSH = {
  size: 12, // orders in one rush
  apart: 0.09, // seconds between them
  travel: 0.45, // seconds until an order arrives
  work: 1.1, // seconds a worker needs for one
  leave: 0.8, // seconds an order stays visible at the end
  workers: [1, 5], // fewest and most
  most: 60, // orders on the screen at once
}

export type Place = 'coming' | 'waiting' | 'working' | 'done' | 'lost'
export interface Order { id: number; place: Place; /** Seconds in this place. Below zero: not sent yet. */ t: number; worker: number }
export interface Shop { orders: Order[]; queue: boolean; workers: number; done: number; lost: number; sent: number }

export const newShop = (queue: boolean, workers: number): Shop => ({ orders: [], queue, workers, done: 0, lost: 0, sent: 0 })

export function send(s: Shop, n: number): Shop {
  const room = Math.min(n, RUSH.most - s.orders.length)
  const more = Array.from({ length: Math.max(0, room) }, (_, i): Order => ({ id: s.sent + i, place: 'coming', t: -i * RUSH.apart, worker: -1 }))
  return { ...s, orders: [...s.orders, ...more], sent: s.sent + more.length }
}

/** The goals of the interactive lesson that this shop has reached. */
export function reached(s: Shop): string[] {
  const safe = s.queue && !s.lost && s.done >= RUSH.size && !busy(s)
  return [s.lost ? 'lose' : '', safe ? 'safe' : '', safe && s.workers === RUSH.workers[1] ? 'fast' : ''].filter(Boolean)
}

export const waiting = (s: Shop) => s.orders.filter((o) => o.place === 'waiting').length
export const busy = (s: Shop) => s.orders.some((o) => o.place !== 'done' && o.place !== 'lost')

/** Moves time on. `moved` lists the orders that changed place. */
export function step(s: Shop, dt: number): { shop: Shop; moved: Order[] } {
  const orders = s.orders.map((o) => ({ ...o, t: o.t + dt }))
  const moved: Order[] = []
  const put = (o: Order, place: Place, worker = -1) => { o.place = place; o.t = 0; o.worker = worker; moved.push(o) }
  let { done, lost } = s

  for (const o of orders) if (o.place === 'working' && o.t >= RUSH.work) { put(o, 'done', o.worker); done++ }
  const taken = new Set(orders.filter((o) => o.place === 'working').map((o) => o.worker))
  const free = Array.from({ length: s.workers }, (_, i) => i).filter((i) => !taken.has(i))
  // First come, first served: whoever waits goes before a new arrival.
  for (const o of orders) if (o.place === 'waiting' && free.length) put(o, 'working', free.shift())
  for (const o of orders) {
    if (o.place !== 'coming' || o.t < RUSH.travel) continue
    if (free.length) put(o, 'working', free.shift())
    else if (s.queue) put(o, 'waiting')
    else { put(o, 'lost'); lost++ }
  }
  const stay = orders.filter((o) => !((o.place === 'done' || o.place === 'lost') && o.t >= RUSH.leave))
  return { shop: { ...s, orders: stay, done, lost }, moved }
}
