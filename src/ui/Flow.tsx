import { useEffect, useState } from 'react'
import { anims, type Anim, type AnimId } from '../content/anims'

/** Plays a short process animation. Tap to pause, and it starts paused when the phone asks for less motion. */
export function Flow({ id }: { id: AnimId }) {
  const a: Anim = anims[id]
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!play) return
    const t = setInterval(() => setI((n) => (n + 1) % a.steps.length), 1900)
    return () => clearInterval(t)
  }, [play, a])
  const s = a.steps[i]
  const at = a.nodes[s.at]
  return (
    <figure className="flow">
      <svg viewBox="0 0 320 222" role="img" aria-label={a.label}>
        {a.links.map(([f, t]) => <line key={`${f}${t}`} x1={a.nodes[f].x} y1={a.nodes[f].y} x2={a.nodes[t].x} y2={a.nodes[t].y} />)}
        {a.nodes.map((n, k) => (
          <g key={n.name} className={`node${k === s.at ? (s.bad ? ' on bad' : ' on') : ''}`}>
            <rect x={n.x - 64} y={n.y - 26} width="128" height="52" rx="16" /><text x={n.x} y={n.y + 6}>{n.name}</text>
          </g>
        ))}
        <circle className="dot" r="9" style={{ transform: `translate(${at.x + 58}px, ${at.y - 24}px)` }} />
      </svg>
      <figcaption><span><b>{at.name}</b> {s.says}</span>
        <button className="link" onClick={() => (play ? setPlay(false) : (setI((i + 1) % a.steps.length), setPlay(true)))}>{play ? 'Pause' : 'Play'}</button></figcaption>
    </figure>
  )
}
