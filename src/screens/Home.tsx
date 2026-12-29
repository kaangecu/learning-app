import { useState } from 'react'
import { facts, focuses, lessons, plays, questions } from '../content'
import type { Lesson, Play, Topic, TopicId } from '../../content/types'
import { clips as every } from '../content'
import { useWho } from '../me'
import type { View } from '../App'
import { level, levelStart, repairable, repairLeft, streak, strength } from '../engine'
import { asksFirst, mineOnly, myTerms, myTopics, orderOf, ready, todaysItems } from '../session'
import { mockRun, placeIn, setFocus, today, useProgress } from '../store'
import { Backup } from '../ui/Backup'
import { KeyNote } from '../ui/KeyForm'
import { Profile } from '../ui/Profile'
import { Reminder } from '../ui/Reminder'
import { Scene } from '../ui/Scene'
import { BadgeHelp } from '../ui/Badge'
import { offered } from './Topics'
import { wake } from '../ui/sound'
import { showWord, Words } from '../ui/Words'

/** Colour at the foot of each scene, so the art runs on under the button. */
const ground: Record<TopicId, string> = { agents: '#5a1f4f', aws: '#184550', react: '#5a1f4f', saa: '#2a2352', aiuse: '#33265a', money: '#24483c', world: '#1f4560', lang: '#6a2440' }

/** Where the picture above a topic starts in its scene. */
const top: Partial<Record<TopicId, number>> = { react: 60, saa: 130, aiuse: 150, money: 160, world: 100, lang: 120 }

const more = (n: number) => (n === 1 ? '1 more answer wins' : `${n} more answers win`)

function offer(s: ReturnType<typeof todaysItems>, started: number) {
  if (s.back === 0 && !s.reviews) return 'Enough for a first day back. More tomorrow'
  if (s.back === 0) return `Welcome back. ${s.reviews} short questions, nothing new`
  const parts = [s.reviews && `${s.reviews} to review`, s.fresh && `${s.fresh} new question${s.fresh > 1 ? 's' : ''}`].filter(Boolean)
  // Someone who is new to every topic has nothing to answer before the first lesson.
  if (!parts.length && started === 0) return 'Start with a short lesson'
  return parts.length ? parts.join(', ') : 'All reviewed for today. Read something short'
}

/** The lesson that was left halfway or else the next one, with the rest behind a button so that long topics stay short. Search shows all matches. */
function Lessons({ list, all, go }: { list: Lesson[]; all: boolean; go: (v: View) => void }) {
  const p = useProgress()
  const [open, setOpen] = useState(false)
  const label = (l: Lesson) => {
    const left = placeIn(l.id)
    if (left) return `Go on at ${left.n} of ${left.of}`
    return p.lessons.includes(l.id) ? 'Finished' : asksFirst(l, p) ? `${l.check.length} questions first, ${l.minutes} min` : `${l.lively ? 'Lively lesson' : 'Lesson'}, ${l.minutes} min`
  }
  const next = list.find((l) => placeIn(l.id) && !p.lessons.includes(l.id)) ?? list.find((l) => !p.lessons.includes(l.id)) ?? list[0]
  const shown = all || open || list.length < 4 ? list : [next]
  return (
    <>
      {shown.map((l) => <button key={l.id} className="item" onClick={() => { if (l.lively) wake(); go({ at: 'lesson', id: l.id }) }}><b>{l.title}</b><span>{label(l)}</span></button>)}
      {!all && list.length > 3 && <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show only the next lesson' : `Show all ${list.length} lessons`}</button>}
    </>
  )
}

/** Lessons of other topics that count towards an exam. */
const linked = (t: Topic) => (t.exam?.parts ?? []).flatMap((x) => x.lessons).flatMap((id) => lessons.find((l) => l.id === id && l.topic !== t.id) ?? [])
function Linked({ list, go }: { list: Lesson[]; go: (v: View) => void }) {
  const p = useProgress()
  const [open, setOpen] = useState(false)
  const done = list.filter((l) => p.lessons.includes(l.id)).length
  return (
    <>
      <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide the lessons that also count' : `${list.length} lessons from other topics also count, ${done} finished`}</button>
      {open && list.map((l) => <button key={l.id} className="item" onClick={() => go({ at: 'lesson', id: l.id })}><b>{l.title}</b><span>{p.lessons.includes(l.id) ? 'Finished' : `Lesson, ${l.minutes} min`}</span></button>)}
    </>
  )
}

/** Games of a topic shown at first. */
const FIRST = 4
/** Below the lessons of a topic: its interactive lessons and a round of its questions, with lively motion and sound. */
function Playground({ list, topic, round, go }: { list: Play[]; topic: TopicId; round: boolean; go: (v: View) => void }) {
  const p = useProgress()
  const [all, setAll] = useState(false)
  // Games that are still new come first, and the rest is behind a button so that a topic stays short.
  const sorted = [...list].sort((a, b) => +p.played.includes(a.id) - +p.played.includes(b.id))
  const shown = all || !round || list.length <= FIRST + 1 ? sorted : sorted.slice(0, FIRST)
  // The tap that opens the screen also allows sound, so the first one is not lost.
  const open = (v: View) => { wake(); go(v) }
  return (
    <section className="ground" aria-label="Playground">
      <h3>Playground</h3>
      <p className="sub">Try it yourself, with motion and sound</p>
      {shown.map((x) => <button key={x.id} className="item" onClick={() => open({ at: 'play', id: x.id })}><b>{x.title}<small>{x.about}</small></b><span>{p.played.includes(x.id) ? 'Played' : 'New'}</span></button>)}
      {(all || shown.length < list.length) && <button className="link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${list.length} games`}</button>}
      {round && <button className="item" onClick={() => open({ at: 'round', topic })}><b>Lively round<small>Answer with motion and sound</small></b><span>5 questions</span></button>}
    </section>
  )
}

/** How well the feeling of knowing matches the answers. Shown once there is enough to say something. */
function Sure() {
  const { sure } = useProgress()
  if (sure.reduce((n, [, all]) => n + all, 0) < 5) return null
  const names = ['a guess', 'fairly sure', 'certain']
  return <p className="sub">When you say how sure you are: {sure.map(([right, all], i) => all > 0 && `${names[i]} was right ${right} of ${all} times`).filter(Boolean).join(', ')}.</p>
}

export function Home({ go }: { go: (v: View) => void }) {
  const p = useProgress()
  const [find, setFind] = useState('')
  const now = today()
  const days = streak(p, now)
  const missed = repairable(p, now)
  const plan = todaysItems(p, now, now)
  const lvl = level(p.points)
  const who = useWho()
  const topics = myTopics(p)
  const terms = myTerms(p)
  const clips = mineOnly(p, every)
  // Ready-made orders are for all topics. With an own choice, each chosen topic can come first.
  const firsts = p.mine ? topics : focuses
  const lead = orderOf(p)[0]
  const unseen = clips.filter((c) => !p.watched.includes(c.id)).length
  const test = mockRun()
  const tested = p.tests.at(-1)
  const want = find.trim().toLowerCase()
  const hit = (...text: string[]) => !want || text.some((t) => t.toLowerCase().includes(want))

  const shown = topics
    .map((t) => ({
      t,
      lessons: lessons.filter((l) => l.topic === t.id && hit(l.title, t.name)),
      quiz: hit('practice quiz questions', t.name),
      plays: plays.filter((x) => x.topic === t.id && hit(x.title, x.about, t.name, 'playground interactive motion sound')),
      facts: want ? facts.filter((f) => f.topic === t.id && hit(f.title, f.text)) : [],
      planned: t.planned.filter((x) => hit(x, t.name)),
    }))
    .filter((r) => r.lessons.length || r.quiz || r.plays.length || r.facts.length || r.planned.length)
  const words = want ? terms.filter((t) => hit(t.name, ...(t.forms ?? []))) : []
  const solid = (id: TopicId) => strength(p, questions.filter((q) => q.topic === id).map((q) => q.id), now)

  return (
    <main className="home">
      <header style={{ background: ground[lead] }}>
        <Scene topic={lead} />
        <div className="stats"><button onClick={() => document.getElementById('mine')?.scrollIntoView({ behavior: 'smooth' })}>{days ? `${days} day${days > 1 ? 's' : ''} in a row` : 'Start a streak today'}, level {lvl}</button></div>
        <button className="quick" onClick={() => go({ at: 'quick' })}><b>Quick in</b><span>{offer(plan, Object.keys(p.cards).length)}</span></button>
      </header>
      <section className="lib">
        <KeyNote />
        {missed.length > 0 && <p className="note">You missed {missed.length === 1 ? 'a day' : `${missed.length} days`}. {p.days[now] ? `${more(repairLeft(p, now))} ${missed.length === 1 ? 'it' : 'one'} back.` : 'One answer today, then five more, win one back.'}</p>}
        {firsts.length > 1 && <div className="focus" role="radiogroup" aria-label={p.mine ? 'Topic that comes first' : 'Focus'}>
          {firsts.map((f) => <button key={f.id} role="radio" aria-checked={p.focus === f.id || (!!p.mine && lead === f.id)} onClick={() => setFocus(f.id)}>{f.name}</button>)}
        </div>}
        <label className="search"><span className="sr">Search the library</span><input id="find" type="search" placeholder="Search lessons and words" value={find} onChange={(e) => setFind(e.target.value)} /></label>
        {!want && clips.length > 0 && <button className="item" onClick={() => go({ at: 'watch' })}><b>Watch</b><span>{unseen ? `${unseen} new clip${unseen > 1 ? 's' : ''}` : 'All watched'}</span></button>}
        {(!want || hit('mock test exam')) && <button className="item" onClick={() => go({ at: 'mock' })}><b>Mock test</b><span>{test ? 'Go on where you left' : tested ? `Last time ${Math.round((tested.right / tested.total) * 100)}%` : 'Like a real exam'}</span></button>}
        {words.length > 0 && <div className="words">{words.map((t) => <button key={t.id} onClick={() => showWord(t.id)}><b>{t.name}</b><span>{t.means}</span></button>)}</div>}
        {shown.map(({ t, ...r }) => (
          <article key={t.id}>
            <div className="art"><Scene topic={t.id} y={top[t.id] ?? 180} h={250} /></div>
            <h2>{t.name}</h2>
            <p className="sub">{t.blurb}</p>
            <div className="solid"><div className="meter"><div style={{ width: `${solid(t.id)}%` }} /></div><b>{solid(t.id)}%</b><span>strength</span></div>
            <Lessons list={r.lessons} all={!!want} go={go} />
            {!want && linked(t).length > 0 && <Linked list={linked(t)} go={go} />}
            {r.quiz && (ready(t.id, p).length
              ? <button className="item" onClick={() => go({ at: 'practice', topic: t.id })}><b>Practice</b><span>{ready(t.id, p).length} questions</span></button>
              : <p className="plan">Practice opens after the first lesson.</p>)}
            {r.plays.length > 0 && <Playground list={r.plays} topic={t.id} round={!want && ready(t.id, p).length > 0} go={go} />}
            {r.facts.map((f) => <p key={f.id} className="fact"><b>{f.title}</b> {f.text}</p>)}
            {r.planned.length > 0 && <p className="plan">Planned: <Words text={r.planned.join(', ')} topic={t.id} /></p>}
          </article>
        ))}
        {!shown.length && !words.length && <p className="none">Nothing matches “{find}” in your topics yet.</p>}
        {!want && (who.is === 'in' || topics.length < offered.length) && <button className="item" onClick={() => go({ at: 'topics' })}><b>Add a topic</b><span>{topics.length} chosen</span></button>}
        {(!want || hit('question labels level')) && <BadgeHelp />}
        <article>
          <h2>Words</h2>
          <p className="sub">Every term in the app, with a plain meaning and a comparison</p>
          <button className="item" onClick={() => go({ at: 'words' })}><b>Word list</b><span>{terms.length} words</span></button>
        </article>
        {(!want || hit('reminder calendar')) && <Reminder />}
        <Profile go={go} />
        <article className="mine" id="mine">
          <h2>Your progress</h2>
          <p>You are on level {lvl}, with {p.points} points. Level {lvl + 1} starts at {levelStart(lvl + 1)}.</p>
          <p className="sub">Points come from remembering an answer on a later day. Strength is the share of a topic you can probably still recall.</p>
          <Sure />
          <Backup />
        </article>
      </section>
    </main>
  )
}
