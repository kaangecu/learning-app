import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { clock, length, seconds, type Clip } from '../content/clips'
import { setWatched, useProgress } from '../store'
import { Scene } from './Scene'
import { Words } from './Words'

const listen = (cb: () => void) => {
  addEventListener('online', cb)
  addEventListener('offline', cb)
  return () => { removeEventListener('online', cb); removeEventListener('offline', cb) }
}
const useOnline = () => useSyncExternalStore(listen, () => navigator.onLine)

function embed(c: Clip) {
  const q = new URLSearchParams({ autoplay: '1', playsinline: '1', rel: '0', cc_load_policy: '1', cc_lang_pref: 'en', start: String(seconds(c.from)) })
  if (c.to) q.set('end', String(seconds(c.to)))
  return `https://www.youtube-nocookie.com/embed/${c.video}?${q}`
}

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
      <p className="ask"><b>Listen for</b>{clip.ask}</p>
      <div className="screen">
        {playing && online
          ? <iframe src={embed(clip)} title={`${clip.title}, ${clip.by}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          : <><Scene topic={clip.topic} y={120} h={225} />{online && <button className="btn" onClick={() => setPlaying(true)}>Play {time}</button>}</>}
      </div>
      <p className="src">{online ? 'YouTube' : 'You are offline, so the video cannot play. The answer below still works. YouTube'}, {clip.by}. <a href={`https://youtu.be/${clip.video}?t=${seconds(clip.from)}`} target="_blank" rel="noreferrer">Open it there</a></p>
      {open ? <p className="gist"><Words text={clip.gist} /></p> : <button className="btn ghost" onClick={() => setOpen(true)}>Show the answer</button>}
      <button className={watched ? 'btn ghost seen' : 'btn ghost'} aria-pressed={watched} onClick={() => setWatched(clip.id, !watched)}>{watched ? '✓ Watched' : 'Mark as watched'}</button>
    </div>
  )
}
