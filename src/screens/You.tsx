import type { ReactNode } from 'react'
import type { View } from '../App'
import { level, levelStart } from '../engine'
import { useProgress } from '../store'
import { Backup } from '../ui/Backup'
import { Profile } from '../ui/Profile'

/** How well the feeling of knowing matches the answers. Shown once there is enough to say something. */
function Sure() {
  const { sure } = useProgress()
  if (sure.reduce((n, [, all]) => n + all, 0) < 5) return null
  const names = ['a guess', 'fairly sure', 'certain']
  return <p className="sub">When you say how sure you are: {sure.map(([right, all], i) => all > 0 && `${names[i]} was right ${right} of ${all} times`).filter(Boolean).join(', ')}.</p>
}

/** The fourth tab: progress, profile and settings. */
export function You({ go }: { go: (v: View) => void }) {
  const p = useProgress()
  const lvl = level(p.points)
  return (
    <main className="home tab">
      <h1>You</h1>
      <article className="mine" id="mine">
        <h2>Your progress</h2>
        <p>You are on level {lvl}, with {p.points} points. Level {lvl + 1} starts at {levelStart(lvl + 1)}.</p>
        <p className="sub">Points come from remembering an answer on a later day. Strength is the share of a topic you can probably still recall.</p>
        <Sure />
        <Backup />
      </article>
      <Profile go={go} />
      <article>
        <h2>More</h2>
        <button className="item" onClick={() => go({ at: 'reminder' })}><b>Reminder<small>An entry in your calendar</small></b></button>
        <button className="item" onClick={() => go({ at: 'labels' })}><b>Question labels<small>What the levels mean</small></b></button>
      </article>
    </main>
  )
}

/** A small page around one part, with its own close button. */
export const Page = ({ name, close, children }: { name: string; close: () => void; children: ReactNode }) => (
  <main className="player plain">
    <div className="bar"><button className="x" onClick={close} aria-label={`Close ${name}`}>✕</button></div>
    <div className="page solo">{children}</div>
  </main>
)
