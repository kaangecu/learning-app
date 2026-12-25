import { expect, test } from 'vitest'
import { calendarFile, firstTime, googleLink, type Entry } from './reminder'

const e: Entry = { time: '20:00', days: 'every', url: 'https://example.com/' }
const fri = (h: number) => new Date(2026, 11, 25, h) // Friday

test('starts today while the time is still ahead, otherwise on the next fitting day', () => {
  expect(firstTime(e, fri(9))).toEqual(fri(20))
  expect(firstTime(e, fri(20))).toEqual(new Date(2026, 11, 26, 20))
  expect(firstTime({ ...e, days: 'week' }, fri(21))).toEqual(new Date(2026, 11, 28, 20))
  expect(firstTime(e, new Date(2026, 11, 31, 23))).toEqual(new Date(2027, 0, 1, 20))
})
test('the Google Calendar link carries time, zone, repeat and address', () => {
  const u = new URL(googleLink({ ...e, days: 'week' }, fri(9), 'Europe/Paris'))
  expect(u.origin + u.pathname).toBe('https://calendar.google.com/calendar/render')
  expect(Object.fromEntries(u.searchParams)).toMatchObject({
    action: 'TEMPLATE', dates: '20261225T200000/20261225T201000', ctz: 'Europe/Paris', recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', details: e.url,
  })
})
test('the file is a repeating entry with an alarm at its start', () => {
  const lines = calendarFile({ ...e, time: '23:55' }, fri(9)).split('\r\n')
  expect(lines).toEqual(expect.arrayContaining(['DTSTART:20261225T235500', 'DTEND:20261226T000500', 'RRULE:FREQ=DAILY', 'TRIGGER:PT0M']))
  expect(lines.find((l) => l.startsWith('DTSTAMP'))).toMatch(/^DTSTAMP:\d{8}T\d{6}Z$/)
  expect(lines.at(-1)).toBe('')
  expect(lines.every((l) => l.length <= 75)).toBe(true)
})
