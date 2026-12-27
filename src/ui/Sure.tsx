import { useState } from 'react'

/** A button for something that cannot be undone. It asks once more before it acts. */
export function Sure({ label, sure, onSure }: { label: string; sure: string; onSure: () => void }) {
  const [asked, setAsked] = useState(false)
  if (!asked) return <button className="btn ghost" onClick={() => setAsked(true)}>{label}</button>
  return <div className="sure" role="alert"><p>{sure}</p><button className="btn" onClick={() => { setAsked(false); onSure() }}>{label}</button><button className="btn ghost" onClick={() => setAsked(false)}>Keep</button></div>
}
