import { useEffect, useState, type FormEvent } from 'react'
import { checkPass, enterKey } from '../key'
import { join, looksLikeCode } from '../me'

/** Takes a code from an invite or another device, and also the owner's key. */
export function KeyForm() {
  const [said, setSaid] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const typed = String(new FormData(e.currentTarget).get('key') ?? '')
    setBusy(true)
    const got = looksLikeCode(typed) ? await join(typed) : 'wrong'
    // A key can have the form of a code, so it is tried as well.
    const key = got === 'wrong' ? await enterKey(typed) : 'unknown'
    // Starting again also fetches what the phone missed without a pass.
    if (got === 'ok' || got === 'already' || key === 'ok') return location.reload()
    setBusy(false)
    setSaid(key === 'needed' ? 'That did not work. A code can be used once and runs out after a while.' : 'No connection. Try again in a moment.')
  }
  return (
    <form className="key" onSubmit={send}>
      <label htmlFor="key">Code or key</label>
      <input id="key" name="key" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} required />
      <button className="btn" disabled={busy}>Open</button>
      <p role="status">{said}</p>
    </form>
  )
}

/** For an installed app without a pass: the saved lessons still open, but new ones cannot arrive. */
export function KeyNote() {
  const [needed, setNeeded] = useState(false)
  useEffect(() => { checkPass().then((p) => setNeeded(p === 'needed')) }, [])
  return needed ? <article className="mine" id="unlock"><h2>Enter your code</h2><p>Your saved lessons still work. New ones arrive again after you enter a code. Ask whoever invited you for one.</p><KeyForm /></article> : null
}
