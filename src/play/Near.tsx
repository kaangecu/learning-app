import { useRef, useState, type PointerEvent } from 'react'
import { Picks } from '../ui/Picks'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import type { GameProps } from './kit'

export type Mode = 'meaning' | 'word' | 'both'
interface Spot { x: number; y: number }
interface Passage extends Spot { id: string; about: 'money' | 'delivery' | 'errors'; text: string; short: string; /** Its name stands above the point. */ up?: true }
export const passages: Passage[] = [
  { id: 'refund', about: 'money', short: 'Refunds', text: 'Refunds arrive within 5 days', x: 62, y: 46 },
  { id: 'invoice', about: 'money', short: 'Invoices', text: 'Get a copy of an invoice', x: 118, y: 74 },
  { id: 'voucher', about: 'money', short: 'Vouchers', text: 'Use a gift voucher', x: 46, y: 104 },
  { id: 'track', about: 'delivery', short: 'Tracking', text: 'Follow your parcel', x: 262, y: 52 },
  { id: 'late', about: 'delivery', short: 'Late parcels', text: 'What to do when a parcel is late', x: 214, y: 86 },
  { id: 'times', about: 'delivery', short: 'Delivery days', text: 'Days on which we deliver', x: 272, y: 116 },
  { id: 'e4471', about: 'errors', short: 'E-4471', text: 'Error E-4471: no connection', x: 128, y: 190, up: true },
  { id: 'e4417', about: 'errors', short: 'E-4417', text: 'Error E-4417: card has expired', x: 70, y: 222 },
  { id: 'e1044', about: 'errors', short: 'E-1044', text: 'Error E-1044: wrong PIN', x: 176, y: 226 },
]
interface Ask extends Spot { id: string; text: string; right: string }
export const asks: Ask[] = [
  { id: 'money', text: 'money back', right: 'refund', x: 84, y: 34 },
  { id: 'code', text: 'E-4417', right: 'e4417', x: 146, y: 206 },
]

export const byMeaning = (q: Spot) => [...passages].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).map((p) => p.id)
export const byWord = (text: string) => passages.filter((p) => text.toLowerCase().split(' ').some((w) => p.text.toLowerCase().split(/[\s:]+/).includes(w))).map((p) => p.id)
/** The two best passages. Both lists are joined by reciprocal rank fusion: 1 / (60 + place) for each list. */
export function find(q: Spot & { text?: string }, mode: Mode): string[] {
  const lists = [mode !== 'word' ? byMeaning(q) : [], mode !== 'meaning' && q.text ? byWord(q.text) : []]
  const score = new Map<string, number>()
  for (const l of lists) l.forEach((id, i) => score.set(id, (score.get(id) ?? 0) + 1 / (61 + i)))
  return [...score].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([id]) => id)
}

export function Near({ win }: GameProps) {
  const [mode, setMode] = useState<Mode>('meaning')
  const [q, setQ] = useState<Spot & { ask?: Ask }>({ x: 160, y: 140 })
  const svg = useRef<SVGSVGElement>(null)
  const drag = useRef(false)
  const good = useRef(new Set<string>())
  const found = find({ x: q.x, y: q.y, text: q.ask?.text }, mode)

  const see = (at: Spot & { ask?: Ask }, m: Mode) => {
    const hits = find({ x: at.x, y: at.y, text: at.ask?.text }, m)
    if (hits.join() !== found.join() && hits.length) play.wait(passages.findIndex((p) => p.id === hits[0]))
    if (!at.ask) { if (hits.every((id) => passages.find((p) => p.id === id)?.about === 'delivery')) win('drag'); return }
    if (hits[0] !== at.ask.right) { play.lost(); if (m === 'meaning') win('miss') }
    else { play.done(5); good.current.add(`${m} ${at.ask.id}`); if (asks.every((a) => good.current.has(`${m} ${a.id}`))) win('both') }
  }
  const put = (e: PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    const at = { x: Math.max(8, Math.min(312, ((e.clientX - r.left) / r.width) * 320)), y: Math.max(8, Math.min(252, ((e.clientY - r.top) / r.height) * 260)) }
    setQ(at)
    setMode('meaning')
    see(at, 'meaning')
  }
  const askFor = (a: Ask) => { const at = { x: a.x, y: a.y, ask: a }; setQ(at); see(at, mode) }
  const change = (m: Mode) => { setMode(m); if (q.ask) see(q, m) }

  const first = passages.find((p) => p.id === found[0])
  const says = !q.ask ? (mode === 'word' ? 'Search by word needs words. Choose one of the two questions below.' : `Nearest: “${first?.text}”.`)
    : !first ? `“${q.ask.text}”: no passage contains these words.`
    : first.id === q.ask.right ? `“${q.ask.text}” finds “${first.text}”. That is the right one.`
    : `“${q.ask.text}” finds “${first.text}”. Close, but wrong. To an embedding, codes look much alike.`

  return (
    <div className="game">
      <svg ref={svg} className="map" viewBox="0 0 320 260" role="img" aria-label="A map of passages. Drag the question over it, or use the buttons below."
        onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); put(e) }} onPointerMove={(e) => { if (drag.current) put(e) }} onPointerUp={() => { drag.current = false }} onPointerCancel={() => { drag.current = false }}>
        {found.map((id) => { const p = passages.find((x) => x.id === id)!; return <line key={id} x1={q.x} y1={q.y} x2={p.x} y2={p.y} /> })}
        {passages.map((p) => <g key={p.id} className={`spot ${p.about}${found.includes(p.id) ? ' on' : ''}`}><circle cx={p.x} cy={p.y} r="8" /><text x={p.x} y={p.y + (p.up ? -18 : 24)}>{p.short}</text></g>)}
        <g className={`asked${q.ask ? ' glide' : ''}`} style={{ transform: `translate(${q.x}px, ${q.y}px)` }}><circle r="22" className="halo" /><circle r="13" /><text y="6">?</text></g>
      </svg>
      <p className="say" aria-live="polite"><Words text={says} /></p>
      <div className="pair">{asks.map((a) => <button key={a.id} className="btn" onClick={() => askFor(a)}>“{a.text}”</button>)}</div>
      <Picks label="Search" value={mode} options={{ meaning: 'By meaning', word: 'By word', both: 'Both' }} onPick={change} />
    </div>
  )
}
