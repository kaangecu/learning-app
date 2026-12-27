import { useState } from 'react'
import { myTerms } from '../session'
import { progress } from '../store'
import { showWord } from '../ui/Words'

export function WordList({ close }: { close: () => void }) {
  const [find, setFind] = useState('')
  const [sorted] = useState(() => myTerms(progress()).sort((a, b) => a.name.localeCompare(b.name)))
  const want = find.trim().toLowerCase()
  const shown = sorted.filter((t) => !want || [t.name, t.means, ...(t.forms ?? [])].some((x) => x.toLowerCase().includes(want)))
  return (
    <main className="player plain">
      <div className="bar"><button className="x" onClick={close} aria-label="Close the word list">✕</button><h1>Words</h1></div>
      <div className="page solo">
        <label className="search"><span className="sr">Search the words</span><input type="search" placeholder="Search words" value={find} onChange={(e) => setFind(e.target.value)} /></label>
        <div className="words">{shown.map((t) => <button key={t.id} onClick={() => showWord(t.id)}><b>{t.name}</b><span>{t.means}</span></button>)}</div>
        {!shown.length && <p>No word matches “{find}” in your topics yet.</p>}
      </div>
    </main>
  )
}
