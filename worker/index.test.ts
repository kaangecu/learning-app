import { expect, test } from 'vitest'
import worker from './index'
import { cloud } from './test-cloud'

const ASSETS = { fetch: async () => new Response('{"a":"lesson"}') }
const env = { LESSON_KEY: 'three blue boats at dawn', ASSETS }
const at = (path: string, init?: RequestInit & { headers?: Record<string, string> }, e: Parameters<typeof worker.fetch>[1] = env) => worker.fetch(new Request(`https://app.test${path}`, init), e, cloud())
/** A fake request, because a browser-like Request drops the Cookie header. */
const withCookie = (path: string, cookie: string, e = env) =>
  worker.fetch({ url: `https://app.test${path}`, method: 'GET', headers: { get: () => cookie } } as unknown as Request, e, cloud())
const enter = (key: string) => at('/key', { method: 'POST', body: key })
const passFrom = (r: Response) => r.headers.get('Set-Cookie')!.split(';')[0]

test('without a pass there are no lessons', async () => {
  const r = await at('/lessons/index.json')
  expect([r.status, await r.text()]).toEqual([401, ''])
  expect((await withCookie('/lessons/index.json', 'pass=')).status).toBe(401)
  expect((await withCookie('/lessons/index.json', 'pass=abc123')).status).toBe(401)
})
test('a wrong or empty key gives no pass', async () => {
  for (const key of ['', ' ', 'three blue boats', 'Three blue boats at dawn']) {
    const r = await enter(key)
    expect([r.status, r.headers.get('Set-Cookie')]).toEqual([401, null])
  }
})
test('the right key opens the lessons and is remembered for a year', async () => {
  const r = await enter(' three blue boats at dawn\n')
  expect(r.status).toBe(204)
  expect(r.headers.get('Set-Cookie')).toMatch(/Max-Age=31536000; Path=\/; HttpOnly; Secure; SameSite=Lax$/)
  expect(r.headers.get('Set-Cookie')).not.toContain('boats')
  expect(await (await withCookie('/lessons/index.json', `x=1; ${passFrom(r)}`)).text()).toContain('lesson')
  // Asking again starts the year anew.
  expect(passFrom(await withCookie('/key', passFrom(r)))).toBe(passFrom(r))
})
test('a new key ends old passes', async () => {
  const pass = passFrom(await enter(env.LESSON_KEY))
  expect((await withCookie('/lessons/index.json', pass, { ...env, LESSON_KEY: 'another one' })).status).toBe(401)
})
test('without a key in Cloudflare everything is open', async () => {
  expect((await at('/lessons/index.json', undefined, { ASSETS })).status).toBe(200)
  expect((await at('/key', undefined, { ASSETS })).status).toBe(204)
})
