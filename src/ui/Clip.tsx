import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { clock, length, seconds } from '../clips'
import type { Clip } from '../../content/types'
import { setWatched, useProgress } from '../store'
import { usedIn } from '../words'
import { Scene } from './Scene'
import { Words } from './Words'

const listen = (cb: () => void) => {
  addEventListener('online', cb)
  addEventListener('offline', cb)
  return () => { removeEventListener('online', cb); removeEventListener('offline', cb) }
}
const useOnline = () => useSyncExternalStore(listen, () => navigator.onLine)

/** Not youtube-nocookie.com: only the normal address can see a YouTube sign-in, which Premium needs to skip ads. */
function embed(c: Clip) {
  const q = new URLSearchParams({ autoplay: '1', playsinline: '1', rel: '0', cc_load_policy: '1', cc_lang_pref: 'en', start: String(seconds(c.from)) })
  if (c.to) q.set('end', String(seconds(c.to)))
  return `https://www.youtube.com/embed/${c.video}?${q}`
}

/** Brings the answer into view, since it can open below the edge of the screen. */
const reveal = (el: HTMLElement | null) => el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })

/** Nothing is requested from YouTube until the play button is tapped. */
export function ClipView({ clip }: { clip: Clip }) {
  const online = useOnline()
  const watched = useProgress().watched.includes(clip.id)
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  // YouTube does not allow a player to keep going out of sight, so swiping away closes it.
  useEffect(() => {
    if (!playing || !box.current) return
    const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setPlaying(false) })
    seen.observe(box.current)
    return () => seen.disconnect()
  }, [playing])

  const time = clip.to ? clock(length(clip)) : 'the whole video'
  return (
    <div className="clip" ref={box}>
      <p><Words text={clip.about} topic={clip.topic} /></p>
      <p className="ask"><b>Listen for</b>{clip.ask}</p>
      <div className="screen">
        {playing && online
          ? <iframe src={embed(clip)} title={`${clip.title}, ${clip.by}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          : <><Scene topic={clip.topic} y={120} h={225} />{online && <button className="btn" onClick={() => setPlaying(true)}>Play {time}</button>}</>}
      </div>
      <p className="src">{online ? 'YouTube' : 'You are offline, so the video cannot play. The answer below still works. YouTube'}, {clip.by}. <a href={`https://youtu.be/${clip.video}?t=${seconds(clip.from)}`} target="_blank" rel="noreferrer">Open it there</a></p>
      <div className="pair">
        <button className="btn ghost" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide answer' : 'Show answer'}</button>
        <button className={watched ? 'btn ghost seen' : 'btn ghost'} aria-pressed={watched} onClick={() => setWatched(clip.id, !watched)}>{watched ? '✓ Watched' : 'Mark as watched'}</button>
      </div>
      {open && <p className="gist" ref={reveal}><Words text={clip.gist} skip={usedIn(clip.topic, clip.about)} topic={clip.topic} /></p>}
    </div>
  )
}
