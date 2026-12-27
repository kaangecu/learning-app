import { useState, type FormEvent } from 'react'
import type { View } from '../App'
import { api, askWho, beOwner, rename, showCode, useWho } from '../me'
import { forget, sync, useCopy } from '../sync'
import { Sure } from './Sure'

/** For the owner's first start after profiles arrived. */
function Begin() {
  const [said, setSaid] = useState('')
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = String(new FormData(e.currentTarget).get('name') ?? '')
    const got = await beOwner(name)
    if (got !== 'ok') return setSaid(got === 'offline' ? 'No connection. Try again in a moment.' : 'That did not work. Reload the app and try again.')
    await askWho()
    await sync()
  }
  return (
    <article className="mine" id="profile">
      <h2>Make your profile</h2>
      <p>Your progress stays as it is and gets a copy online. After that you can invite people.</p>
      <form className="key" onSubmit={send}>
        <label htmlFor="me">Your name in the app</label>
        <input id="me" name="name" maxLength={40} autoComplete="nickname" required />
        <button className="btn">Make my profile</button>
        <p role="status">{said}</p>
      </form>
    </article>
  )
}

const copies = { new: 'The copy online is not made yet. It needs a connection.', saved: 'Your progress is also saved online.', waiting: 'Your latest progress is on this device. The copy online follows when there is a connection.' }

export function Profile({ go }: { go: (v: View) => void }) {
  const who = useWho()
  const copy = useCopy()
  const [code, setCode] = useState('')
  const [said, setSaid] = useState('')
  if (who.is === 'key') return <Begin />
  if (who.is !== 'in') return null

  const device = async () => {
    // The other device should find everything there, also what was done in the last seconds.
    await sync()
    const r = await api('POST', 'code')
    if (r?.ok) setCode(showCode((await r.json()).code))
    else setSaid('No connection. Try again in a moment.')
  }
  const wish = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const r = await api('POST', 'wishes', { text: String(new FormData(form).get('wish') ?? '') })
    if (r?.ok) form.reset()
    setSaid(r?.ok ? 'Sent. Thank you.' : r?.status === 429 ? 'You have many open suggestions. Wait until some are answered.' : 'No connection. Try again in a moment.')
  }
  const name = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaid(await rename(String(new FormData(e.currentTarget).get('name') ?? '').trim()) ? 'Name changed.' : 'The name did not change. Check your connection.')
  }
  const remove = async () => {
    const r = await api('DELETE', 'me')
    if (!r?.ok) return setSaid('Nothing was deleted. Check your connection and try again.')
    forget()
    location.replace('/')
  }
  return (
    <article className="mine" id="profile">
      <h2>{who.name}</h2>
      <p>{copies[copy]}</p>
      <button className="item" onClick={() => go({ at: 'topics' })}><b>Your topics</b><span>Change</span></button>
      {who.owner && <button className="item" onClick={() => go({ at: 'people' })}><b>People</b><span>Invite, remove</span></button>}
      {code
        ? <p className="note">Open the app on the other device and enter <b className="code8">{code}</b> It works once and for 15 minutes.</p>
        : <button className="item" onClick={device}><b>Add a device</b><span>Get a code</span></button>}
      {!who.owner && (
        <form className="key" onSubmit={wish}>
          <label htmlFor="wish">Suggest a topic</label>
          <input id="wish" name="wish" maxLength={300} autoComplete="off" required />
          <button className="btn ghost">Send</button>
        </form>
      )}
      <details>
        <summary>Name{who.owner ? '' : ' and deleting'}</summary>
        <form className="key" onSubmit={name}>
          <label htmlFor="rename">Your name in the app</label>
          <input id="rename" name="name" key={who.name} defaultValue={who.name} maxLength={40} required />
          <button className="btn ghost">Change</button>
        </form>
        {!who.owner && <Sure label="Delete my profile" sure="This deletes your name and all your progress, online and on this device. It cannot be undone." onSure={remove} />}
      </details>
      <p role="status">{said}</p>
    </article>
  )
}
