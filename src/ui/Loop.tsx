import { useEffect, useState } from 'react'

const parts = [
  { name: 'Model', says: 'asks for a tool', x: 160, y: 46 },
  { name: 'Your code', says: 'runs it', x: 262, y: 196 },
  { name: 'Messages', says: 'keep the result', x: 58, y: 196 },
]

/** Short animation: a request travels model, code, messages and back. */
export function Loop() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % 3), 1700)
    return () => clearInterval(id)
  }, [])
  return (
    <figure className="loop">
      <svg viewBox="0 0 320 250" role="img" aria-label="The model asks for a tool, your code runs it, the messages keep the result, and the model reads them again.">
        <path className="track" d="M196 70 C262 92 286 124 280 158 M214 206 C184 222 136 222 106 206 M40 158 C34 124 58 92 124 70" />
        <circle className="dot" r="10" style={{ transform: `translate(${parts[i].x}px, ${parts[i].y - 40}px)` }} />
        {parts.map((p, n) => (
          <g key={p.name} className={n === i ? 'node on' : 'node'}>
            <rect x={p.x - 54} y={p.y - 26} width="108" height="52" rx="16" />
            <text x={p.x} y={p.y + 6}>{p.name}</text>
          </g>
        ))}
      </svg>
      <figcaption><b>{parts[i].name}</b> {parts[i].says}</figcaption>
    </figure>
  )
}
