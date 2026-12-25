/** Builds a repeating calendar entry, as a link for Google Calendar and as a file for other calendars. */
export type Days = 'every' | 'week'

export interface Entry {
  /** Time of day as HH:MM. */
  time: string
  days: Days
  /** Address of the app, so that the entry can open it. */
  url: string
}

const TITLE = 'Five minutes of learning'
const MINUTES = 10
const RULE: Record<Days, string> = { every: 'FREQ=DAILY', week: 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR' }

const two = (n: number) => String(n).padStart(2, '0')
/** Local time without a zone. The calendar then keeps it at the same time of day, also when clocks change. */
const local = (d: Date) => `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}T${two(d.getHours())}${two(d.getMinutes())}00`

/** The next time this entry comes up, later than now. */
export function firstTime({ time, days }: Pick<Entry, 'time' | 'days'>, now: Date): Date {
  const [h, m] = time.split(':').map(Number)
  const d = new Date(now)
  d.setHours(h, m, 0, 0)
  while (d <= now || (days === 'week' && (d.getDay() === 0 || d.getDay() === 6))) {
    d.setDate(d.getDate() + 1)
    d.setHours(h, m, 0, 0)
  }
  return d
}

const span = (e: Entry, now: Date) => {
  const from = firstTime(e, now)
  const to = new Date(from)
  to.setMinutes(to.getMinutes() + MINUTES)
  return [local(from), local(to)]
}

export function googleLink(e: Entry, now: Date, zone: string): string {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: TITLE, dates: span(e, now).join('/'), ctz: zone, details: e.url, recur: `RRULE:${RULE[e.days]}` })
  return `https://calendar.google.com/calendar/render?${q}`
}

export function calendarFile(e: Entry, now: Date): string {
  const [from, to] = span(e, now)
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, '')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//learning-app//reminder//EN',
    'BEGIN:VEVENT', `UID:${stamp}@learning-app`, `DTSTAMP:${stamp}`, `DTSTART:${from}`, `DTEND:${to}`, `RRULE:${RULE[e.days]}`,
    `SUMMARY:${TITLE}`, `URL:${e.url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${TITLE}`, 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
}
