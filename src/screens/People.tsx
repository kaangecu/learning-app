import { useEffect, useState } from 'react'
import { daysBetween } from '../engine'
import { api, inviteLink } from '../me'
import { today } from '../store'
import { Sure } from '../ui/Sure'

interface Person { id: number; name: string; owner: number; seen: string | null; joined: number; until: number | null }
interface List { people: Person[]; wishes: { id: number; text: string; day: string; name: string }[] }

function seen(p: Person) {
  if (!p.joined) return p.until ? 'Invited, not here yet' : 'The invite has run out'
  const days = p.seen ? daysBetween(p.seen, today()) : 0
  return days <= 0 ? 'Here today' : days === 1 ? 'Last here yesterday' : `Last here ${days} days ago`
}

async function load(): Promise<List | null> {
  const r = await api('GET', 'people')
  return r?.ok ? r.json() : null
}

/** Only for the owner: invite people, remove them, and read which topics they suggest. */
export function People({ close }: { close: () => void }) {
  const [list, setList] = useState<List | null>(null)
  const [name, setName] = useState('')
  const [invite, setInvite] = useState<{ name: string; link: string } | null>(null)
  const [said, setSaid] = useState('')

  const show = (got: List | null) => (got ? setList(got) : setSaid('The list did not load. Check your connection.'))
  useEffect(() => { void load().then(show) }, [])

  /** Every change, followed by the new list. */
  const change = async (method: string, path: string, body?: object) => {
    setSaid('')
    const r = await api(method, path, body)
    if (!r?.ok) { setSaid(r?.status === 429 ? 'The list is full.' : 'That did not work. Check your connection and try again.'); return null }
    void load().then(show)
    return r
  }
  const send = async (who: string, path: string, body?: object) => {
    const r = await change('POST', path, body)
    if (!r) return
    setInvite({ name: who, link: inviteLink((await r.json()).code) })
    setName('')
  }
  const share = async (link: string) => {
    try {
      if (navigator.share) return await navigator.share({ text: `Here is your invite to my learning app: ${link}` })
      await navigator.clipboard.writeText(link)
      setSaid('Link copied.')
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setSaid('Copy the link by hand.')
    }
  }
  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close people">✕</button><span>People</span></div>
      <div className="page solo people">
        <h1>People</h1>
        <form className="key" onSubmit={(e) => { e.preventDefault(); if (name.trim()) void send(name.trim(), 'people', { name }) }}>
          <label htmlFor="invite">Invite someone</label>
          <input id="invite" value={name} maxLength={40} placeholder="Their name" autoComplete="off" onChange={(e) => setName(e.target.value)} />
          <button className="btn" disabled={!name.trim()}>Make an invite</button>
        </form>
        {invite && (
          <div className="invite">
            <h2>Invite for {invite.name}</h2>
            <p className="link-text">{invite.link}</p>
            <p className="sub">It works once and for 14 days. Send it only to {invite.name}, because whoever opens it first gets the profile.</p>
            <div className="btns"><button className="btn" onClick={() => share(invite.link)}>{'share' in navigator ? 'Send it' : 'Copy the link'}</button></div>
          </div>
        )}
        <p role="status">{said}</p>
        {list?.people.map((p) => (
          <section key={p.id}>
            <h2>{p.name}{!!p.owner && ' (you)'}</h2>
            <p className="sub">{seen(p)}</p>
            {!p.owner && <div className="btns"><button className="btn ghost" onClick={() => send(p.name, `people/${p.id}/invite`)}>New link</button><Sure label="Remove" sure={`Delete ${p.name} and all progress?`} onSure={() => change('DELETE', `people/${p.id}`)} /></div>}
          </section>
        ))}
        {!!list?.wishes.length && <h2>Topics they suggest</h2>}
        {list?.wishes.map((w) => <section key={w.id}><p>{w.text}</p><p className="sub">{w.name}, {w.day}</p><div className="btns"><button className="btn ghost" onClick={() => change('DELETE', `wishes/${w.id}`)}>Done</button></div></section>)}
      </div>
    </main>
  )
}
