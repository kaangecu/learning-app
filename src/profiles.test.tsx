// @vitest-environment happy-dom
import { cleanup, fireEvent } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { browser, cloud, KEY } from '../worker/test-cloud'
import { answer, empty, type Progress } from './engine'
import { lessons, questions, topics } from './content'
import { openApp, saved, settle, tab, tap } from './test/app'
import { PlainRequest, PlainResponse } from './test/request'

/** The real app against the real server code, with several devices. */
type Device = { ask: ReturnType<typeof browser>; store: Record<string, string> }
let ctx: ReturnType<typeof cloud>
let online = true
let loseAnswer = false
const page = () => document.body.textContent!
const device = (): Device => ({ ask: browser(ctx), store: {} })
let current: Device | null = null
const wait = async () => { for (let i = 0; i < 40; i++) await settle() }

async function open(d: Device, before?: Progress) {
  if (current) current.store = { ...localStorage }
  current = d
  localStorage.clear()
  for (const [k, v] of Object.entries(d.store)) localStorage.setItem(k, v)
  vi.stubGlobal('fetch', async (path: string, init: RequestInit = {}) => {
    if (!online) throw new TypeError('offline')
    const r = await d.ask(init.method ?? 'GET', path, init.body as string, init.headers as Record<string, string>)
    if (loseAnswer && init.method === 'PUT') { loseAnswer = false; throw new TypeError('lost') }
    return r
  })
  await openApp(before)
  await wait()
}
const say = (p: Progress, n: number) => answer(p, questions[n].id, true, false, new Date())[0]
const type = (id: string, value: string) => fireEvent.change(document.getElementById(id)!, { target: { value } })

/** The owner's phone, as it is today, with a profile. */
async function owner() {
  const d = device()
  await d.ask('POST', '/key', KEY)
  await open(d, say(empty, 0))
  tab('You')
  type('me', 'Ada')
  fireEvent.submit(document.getElementById('me')!.closest('form')!)
  await wait()
  return d
}
async function invited(o: Device) {
  const { code } = await (await o.ask('POST', '/api/people', { name: 'Ben' })).json()
  const d = device()
  await d.ask('POST', '/api/join', { code })
  await open(d)
  return d
}

beforeEach(() => {
  localStorage.clear()
  vi.stubEnv('VITE_SERVER', '1')
  vi.stubGlobal('Request', PlainRequest)
  vi.stubGlobal('Response', PlainResponse)
  ctx = cloud()
  current = null
  online = true
  Element.prototype.scrollIntoView = vi.fn()
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} })
})
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.unstubAllEnvs() })

it('keeps the owner’s progress and all topics', async () => {
  await owner()
  expect(page()).toContain('Your progress is also saved online')
  expect(Object.keys(saved().cards)).toEqual([questions[0].id])
  // Nobody chose the everyday topics yet, so they wait behind the button.
  tab('Learn')
  for (const t of topics) expect(page().includes(t.name), t.name).toBe(!t.everyday)
  expect(page()).toContain('Add a topic')
})
it('lets the owner invite, and shows who came', async () => {
  const o = await owner()
  tap('People')
  await wait()
  type('invite', 'Ben')
  tap('Make an invite')
  await wait()
  expect(page()).toMatch(/#join=[A-Z0-9]{4}-[A-Z0-9]{4}/)
  expect(page()).toContain('Invited, not here yet')
  tap('Remove')
  expect(page()).toContain('Delete Ben')
  tap('Remove')
  await wait()
  expect((await (await o.ask('GET', '/api/people')).json()).people).toHaveLength(1)
})
it('asks an invited person for topics, and then shows only those', async () => {
  const ben = await invited(await owner())
  expect(page()).toContain('What do you want to learn?')
  type('name', 'Benny')
  const [one, other] = topics
  tap(one.name)
  tap('New to me')
  tap('Start')
  await wait()
  expect(saved()).toMatchObject({ mine: { [one.id]: 'new' }, focus: one.id })
  tab('Learn')
  expect(page()).toContain(one.name)
  expect(page()).not.toContain(other.name)
  tab('You')
  expect(page()).toContain('Benny')
  const { todaysItems, ready } = await import('./session')
  const { items } = todaysItems(saved(), '2027-01-01', 's')
  expect(items.filter((i) => 'q' in i), 'nothing is asked before the first lesson').toEqual([])
  expect(items.flatMap((i) => ('l' in i ? i.l.topic : 'f' in i ? i.f.topic : [])).every((t) => t === one.id)).toBe(true)
  expect(ready(one.id, saved())).toEqual([])

  await open(ben)
  expect(page(), 'asked only once').not.toContain('What do you want to learn?')
})
it('starts with questions for whoever knows a topic well', async () => {
  const { asksFirst, ready } = await import('./session')
  for (const t of topics) {
    const p: Progress = { ...empty, mine: { [t.id]: 'well' } }
    expect(ready(t.id, p)).toEqual(questions.filter((q) => q.topic === t.id))
    expect(lessons.filter((l) => l.topic === t.id).every((l) => asksFirst(l, p))).toBe(true)
  }
})
it('brings two devices together, also after work without a connection', async () => {
  const phone = await owner()
  const { code } = await (await phone.ask('POST', '/api/code')).json()
  const tablet = device()
  await tablet.ask('POST', '/api/join', { code })
  await open(tablet)
  expect(Object.keys(saved().cards), 'the tablet starts with the progress of the phone').toEqual([questions[0].id])

  online = false
  localStorage.setItem('learning-progress', JSON.stringify(say(saved(), 1)))
  await open(tablet, JSON.parse(localStorage.getItem('learning-progress')!))
  tab('You')
  expect(page()).toContain('follows when there is a connection')
  online = true
  await open(phone)
  await open(phone, say(saved(), 2))
  await open(tablet)
  await open(phone)
  expect(Object.keys(saved().cards).sort()).toEqual([0, 1, 2].map((n) => questions[n].id).sort())
  expect(Object.values(saved().days)).toEqual([3])
})
it('counts nothing twice when the answer of the server gets lost', async () => {
  const phone = await owner()
  loseAnswer = true
  await open(phone, say(saved(), 1))
  await open(phone)
  await open(phone)
  expect(Object.values(saved().days)).toEqual([2])
  expect(Object.values(JSON.parse(await (await phone.ask('GET', '/api/progress')).text()).days)).toEqual([2])
})
it('does not mix the progress of two people on one device', async () => {
  const o = await owner()
  const ben = await invited(o)
  ben.store = { ...o.store, 'learning-met': JSON.stringify({ person: 1, rev: 1, data: say(empty, 0) }), 'learning-progress': JSON.stringify(say(empty, 0)) }
  current = null
  await open(ben)
  expect(saved().cards).toEqual({})
  expect(localStorage.getItem('learning-aside-1')).toContain(questions[0].id)
})
it('tells a removed person, and keeps what is on the phone', async () => {
  const o = await owner()
  const ben = await invited(o)
  tap(topics[0].name)
  tap('Start')
  await wait()
  await o.ask('DELETE', '/api/people/2')
  await open(ben)
  expect(saved().mine).toEqual({ [topics[0].id]: 'some' })
  tab('You')
  expect(document.getElementById('profile')).toBe(null)
})
