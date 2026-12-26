import { useState } from 'react'
import { play } from '../ui/sound'
import { Words } from '../ui/Words'
import { useLater, type GameProps } from './kit'

interface Part { id: string; name: string; under?: string; x: number; y: number; memo?: true }
export const parts: Part[] = [
  { id: 'app', name: 'App', x: 50, y: 12 },
  { id: 'search', name: 'Search', under: 'app', x: 16, y: 46 },
  { id: 'list', name: 'List', under: 'app', x: 42, y: 46, memo: true },
  { id: 'chart', name: 'Chart', under: 'app', x: 78, y: 46, memo: true },
  { id: 'row1', name: 'Row', under: 'list', x: 24, y: 84 },
  { id: 'row2', name: 'Row', under: 'list', x: 46, y: 84 },
  { id: 'axis', name: 'Axis', under: 'chart', x: 68, y: 84 },
  { id: 'bars', name: 'Bars', under: 'chart', x: 90, y: 84 },
]

/** What renders after a state change, with the step at which it does. A part in memo stays out unless its props are new. */
export function wave(from: string, memo: boolean, fresh: boolean): { id: string; step: number }[] {
  const out = [{ id: from, step: 0 }]
  for (const now of out)
    for (const p of parts) if (p.under === now.id && !(p.memo && memo && !fresh)) out.push({ id: p.id, step: now.step + 1 })
  return out
}

export function Ripple({ win }: GameProps) {
  const [memo, setMemo] = useState(false)
  const [fresh, setFresh] = useState(false)
  const [count, setCount] = useState<Record<string, number>>({})
  const [last, setLast] = useState<{ name: string; n: number } | null>(null)
  const { later, stop } = useLater()

  const change = (f: () => void) => { stop(); f(); setCount({}); setLast(null) }
  const tap = (p: Part) => {
    stop()
    const hit = wave(p.id, memo, fresh)
    const steps = Math.max(...hit.map((h) => h.step))
    setLast({ name: p.name, n: hit.length })
    for (let s = 0; s <= steps; s++) {
      later(s * 330, () => {
        const now = hit.filter((h) => h.step === s)
        now.forEach((_, i) => play.wait(s * 3 + i))
        setCount((c) => ({ ...c, ...Object.fromEntries(now.map((h) => [h.id, (c[h.id] ?? 0) + 1])) }))
        if (s < steps) return
        if (hit.length === parts.length) win(memo ? 'broken' : 'all')
        if (hit.length === 1) win('leaf')
        if (p.id === 'app' && hit.length === 2) win('memo')
      })
    }
  }
  const says = !last ? (memo && fresh ? 'App now writes a new object into the props of List and Chart on every render.' : memo ? 'List and Chart are in memo now. They skip a render when all their props are the same.' : 'Each box is a component. Tap one.')
    : last.n === 1 ? `Only ${last.name} rendered. Nothing below it had to.`
    : last.n === parts.length && memo ? 'All 8 rendered, in spite of memo. It compared the props, found a new object, and let the render through.'
    : `${last.n} of ${parts.length} components rendered after a change in ${last.name}.`

  return (
    <div className="game">
      <div className="tree" role="group" aria-label="Component tree">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {parts.map((p) => { const up = parts.find((x) => x.id === p.under); return up && <line key={p.id} x1={up.x} y1={up.y} x2={p.x} y2={p.y} className={p.memo && memo ? 'gate' : undefined} /> })}
        </svg>
        {parts.map((p) => (
          <button key={p.id} className="tile" style={{ left: `${p.x}%`, top: `${p.y}%` }} onClick={() => tap(p)}>
            {!!count[p.id] && <i key={count[p.id]} className="hit" />}{p.name}<b>{count[p.id] ?? 0}</b>
          </button>
        ))}
      </div>
      <p className="say" aria-live="polite"><Words text={says} /></p>
      <div className="sws">
        <label className="sw"><input type="checkbox" checked={memo} onChange={(e) => change(() => setMemo(e.target.checked))} />List and Chart in memo</label>
        <label className="sw"><input type="checkbox" checked={fresh} onChange={(e) => change(() => setFresh(e.target.checked))} />New object in their props</label>
      </div>
    </div>
  )
}
