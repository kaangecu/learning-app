import { useState } from 'react'
import { facts, focuses, lessons, questions, topics } from '../content'
import type { TopicId } from '../content/types'
import type { View } from '../App'
import { setFocus, streak, useProgress } from '../store'
import { Scene } from '../ui/Scene'

/** Colour at the foot of each scene, so the art runs on under the button. */
const ground: Record<TopicId, string> = { agents: '#5a1f4f', aws: '#184550', react: '#5a1f4f' }

export function Home({ go }: { go: (v: View) => void }) {
  const p = useProgress()
  const [find, setFind] = useState('')
  const days = streak(p.days)
  const lead = focuses.find((f) => f.id === p.focus)?.order[0] ?? 'agents'
  const want = find.trim().toLowerCase()
  const hit = (...text: string[]) => !want || text.some((t) => t.toLowerCase().includes(want))

  const shown = topics
    .map((t) => ({
      t,
      lessons: lessons.filter((l) => l.topic === t.id && hit(l.title, t.name)),
      quiz: hit('practice quiz questions', t.name),
      facts: want ? facts.filter((f) => f.topic === t.id && hit(f.title, f.text)) : [],
      planned: t.planned.filter((x) => hit(x, t.name)),
    }))
    .filter((r) => r.lessons.length || r.quiz || r.facts.length || r.planned.length)
  const known = (id: TopicId) => questions.filter((q) => q.topic === id && p.answers[q.id]?.last === 'right').length
  const total = (id: TopicId) => questions.filter((q) => q.topic === id).length

  return (
    <main className="home">
      <header style={{ background: ground[lead] }}>
        <Scene topic={lead} />
        <div className="stats"><span>{days ? `${days} day${days > 1 ? 's' : ''} in a row` : 'Start a streak today'}</span><span>{p.points} points</span></div>
        <button className="quick" onClick={() => go({ at: 'quick' })}><b>Quick in</b><span>A minute or two, nothing to choose</span></button>
      </header>
      <section className="lib">
        <div className="focus" role="radiogroup" aria-label="Focus">
          {focuses.map((f) => <button key={f.id} role="radio" aria-checked={p.focus === f.id} onClick={() => setFocus(f.id)}>{f.name}</button>)}
        </div>
        <label className="search"><span className="sr">Search the library</span><input id="find" type="search" placeholder="Search lessons and questions" value={find} onChange={(e) => setFind(e.target.value)} /></label>
        {shown.map(({ t, ...r }) => (
          <article key={t.id}>
            <div className="art"><Scene topic={t.id} y={t.id === 'react' ? 60 : 180} h={t.id === 'react' ? 260 : 250} /></div>
            <h2>{t.name}</h2>
            <p className="sub">{t.blurb}. {known(t.id)} of {total(t.id)} questions answered right.</p>
            {r.lessons.map((l) => <button key={l.id} className="item" onClick={() => go({ at: 'lesson', id: l.id })}><b>{l.title}</b><span>{p.lessons.includes(l.id) ? 'Finished, read again' : `Lesson, ${l.minutes} min`}</span></button>)}
            {r.quiz && <button className="item" onClick={() => go({ at: 'practice', topic: t.id })}><b>Practice</b><span>{total(t.id)} questions</span></button>}
            {r.facts.map((f) => <p key={f.id} className="fact"><b>{f.title}</b> {f.text}</p>)}
            {r.planned.length > 0 && <p className="plan">Planned: {r.planned.join(', ')}</p>}
          </article>
        ))}
        {!shown.length && <p className="none">Nothing matches “{find}” yet. Ask for it in the project and it can be added.</p>}
      </section>
    </main>
  )
}
