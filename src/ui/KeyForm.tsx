import { useEffect, useState, type FormEvent } from 'react'
import { checkPass, enterKey } from '../key'

export function KeyForm() {
  const [said, setSaid] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const key = String(new FormData(e.currentTarget).get('key') ?? '')
    setBusy(true)
    const got = await enterKey(key)
    // Starting again also fetches what the phone missed without a pass.
    if (got === 'ok') return location.reload()
    setBusy(false)
    setSaid(got === 'needed' ? 'That is not the key.' : 'No connection. Try again in a moment.')
  }
  return (
    <form className="key" onSubmit={send}>
      <label htmlFor="key">Key</label>
      <input id="key" name="key" type="password" autoComplete="current-password" autoCapitalize="none" required />
      <button className="btn" disabled={busy}>Unlock</button>
      <p role="status">{said}</p>
    </form>
  )
}

/** For an installed app without a pass: the saved lessons still open, but new ones cannot arrive. */
export function KeyNote() {
  const [needed, setNeeded] = useState(false)
  useEffect(() => { checkPass().then((p) => setNeeded(p === 'needed')) }, [])
  return needed ? <article className="mine" id="unlock"><h2>Enter your key</h2><p>Your saved lessons still work. New ones arrive again after you enter the key.</p><KeyForm /></article> : null
}
