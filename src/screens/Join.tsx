import { useState } from 'react'
import { installFirst, join, showCode } from '../me'

const says = {
  wrong: 'This invite does not work any more. Ask for a new one.',
  already: 'This device already has a profile, so the invite was not used. Open it on the other person’s device or in a private window.',
  offline: 'No connection. Try again in a moment.',
}
/** Opened by an invite link. Nothing is used up before the tap, so a link preview cannot spend the invite. */
export function Join({ code }: { code: string }) {
  const [said, setSaid] = useState('')
  const [busy, setBusy] = useState(false)
  const [here, setHere] = useState(() => !installFirst())
  const go = async () => {
    setBusy(true)
    const got = await join(code)
    if (got === 'ok') { history.replaceState(null, '', '/'); return location.reload() }
    setBusy(false)
    setSaid(says[got])
  }
  if (!here) return (
    <main className="lost">
      <h1>First put the app on your home screen</h1>
      <ol><li>Tap Share in Safari, then “Add to Home Screen”.</li><li>Open the app from your home screen.</li><li>Enter this code there: <b className="code8">{showCode(code.replace('-', ''))}</b></li></ol>
      <button className="link" onClick={() => setHere(true)}>Use it here in the browser instead</button>
    </main>
  )
  return (
    <main className="lost">
      <h1>You are invited</h1>
      <p>Short lessons and questions on topics you choose. No password needed: this device will remember you.</p>
      <button className="btn" disabled={busy} onClick={go}>Join</button>
      <p role="status">{said}</p>
      {said && <a href="/">Open the app</a>}
    </main>
  )
}
