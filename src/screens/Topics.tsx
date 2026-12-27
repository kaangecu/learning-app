import { useState } from 'react'
import type { TopicId } from '../../content/types'
import { lessons, topics } from '../content'
import type { Knows } from '../engine'
import { rename, whoNow } from '../me'
import { progress, setFocus, setMine } from '../store'

const how: Record<Knows, string> = { new: 'New to me', some: 'I know some', well: 'I know it well' }
/** A topic can be on the list before its first lesson is written, but nobody can choose it yet. */
export const offered = topics.filter((t) => lessons.some((l) => l.topic === t.id))

/** Choosing topics, on the first start of an invited person and later from the library. */
export function Topics({ first, close }: { first?: boolean; close: () => void }) {
  const who = whoNow()
  const [name, setName] = useState(who.is === 'in' ? who.name : '')
  const [mine, set] = useState<Partial<Record<TopicId, Knows>>>(() => progress().mine ?? (first ? {} : Object.fromEntries(offered.filter((t) => !t.everyday).map((t) => [t.id, 'some']))))
  const picked = offered.filter((t) => mine[t.id])
  const flip = (id: TopicId) => { const { [id]: had, ...rest } = mine; set(had ? rest : { ...mine, [id]: 'some' }) }

  const save = () => {
    // Without a connection the old name stays, and it can be changed later in the profile.
    if (first && name.trim() && who.is === 'in' && name.trim() !== who.name) void rename(name.trim())
    setMine(mine as Record<string, Knows>)
    if (first) setFocus(picked[0].id)
    close()
  }
  return (
    <main className="player plain">
      <div className="bar">{!first && <button className="x" onClick={close} aria-label="Close topics">✕</button>}<span>{first ? 'Your profile' : 'Your topics'}</span></div>
      <div className="page solo choosing">
        <h1>{first ? 'What do you want to learn?' : 'Choose your topics'}</h1>
        <p>{first ? 'Choose one or more. ' : ''}You can change this at any time, and what you learned stays.</p>
        {first && <div className="key"><label htmlFor="name">Your name in the app</label><input id="name" value={name} maxLength={40} autoComplete="nickname" onChange={(e) => setName(e.target.value)} /></div>}
        {offered.map((t) => (
          <section key={t.id}>
            <button className="opt topic" role="checkbox" aria-checked={!!mine[t.id]} onClick={() => flip(t.id)}><span><b>{t.name}</b><small>{t.blurb}</small></span></button>
            {mine[t.id] && (
              <div className="picks" role="radiogroup" aria-label={`How well do you know ${t.name}?`}>
                {(Object.keys(how) as Knows[]).map((k) => <button key={k} role="radio" aria-checked={mine[t.id] === k} onClick={() => set({ ...mine, [t.id]: k })}>{how[k]}</button>)}
              </div>
            )}
          </section>
        ))}
        <p className="sub">If a topic is new to you, it starts with lessons. If you know it well, it starts with questions.</p>
        {first && <p className="sub">Your progress is saved online under your name. In the app, whoever invited you sees your name, the day you were last here and the topics you suggest. You can delete your profile at any time.</p>}
      </div>
      <div className="foot"><button className="btn" disabled={!picked.length} onClick={save}>{first ? 'Start' : 'Save'}</button></div>
    </main>
  )
}
