import { useState } from 'react'
import { calendarFile, googleLink, type Days } from '../reminder'
import { canBackUp, download } from '../store'

const names: Record<Days, string> = { every: 'Every day', week: 'Monday to Friday' }

export function Reminder() {
  const [time, setTime] = useState('20:00')
  const [days, setDays] = useState<Days>('every')
  const [said, setSaid] = useState('')
  const entry = { time, days, url: `${location.origin}/` }

  // Built on the tap, so that the first date is right even if the app was open for days.
  const google = () => {
    window.open(googleLink(entry, new Date(), Intl.DateTimeFormat().resolvedOptions().timeZone), '_blank', 'noopener')
    setSaid(`Look at “repeat” before you save. If it says “Does not repeat”, choose ${days === 'every' ? '“Every day”' : 'every week from Monday to Friday'}.`)
  }
  const file = () => {
    download(new File([calendarFile(entry, new Date())], 'learning-reminder.ics', { type: 'text/calendar' }))
    setSaid('File saved. Open it with your calendar. Google Calendar takes such files only on a computer.')
  }
  return (
    <article id="reminder">
      <h2>Reminder</h2>
      <p className="sub">A repeating entry in your calendar. The app itself sends no messages.</p>
      <label className="time"><span>Time</span><input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
      <div className="picks" role="radiogroup" aria-label="Days">
        {(['every', 'week'] as Days[]).map((d) => <button key={d} role="radio" aria-checked={days === d} onClick={() => setDays(d)}>{names[d]}</button>)}
      </div>
      <div className="btns"><button className="btn" disabled={!time} onClick={google}>Google Calendar</button>{canBackUp && <button className="btn ghost" disabled={!time} onClick={file}>Other calendar</button>}</div>
      {said && <p role="status">{said}</p>}
    </article>
  )
}
