import { afterEach, expect, test, vi } from 'vitest'
import { RULES } from './people'
import { browser, cloud, KEY } from './test-cloud'

afterEach(() => { vi.useRealTimers() })

/** The owner with a profile, and a way to invite. */
async function start() {
  const ctx = cloud()
  const owner = browser(ctx)
  await owner('POST', '/key', KEY)
  await owner('POST', '/api/owner', { name: 'Ada' })
  const invite = async (name: string) => (await (await owner('POST', '/api/people', { name })).json()).code as string
  const join = async (name: string) => { const b = browser(ctx); await b('POST', '/api/join', { code: await invite(name) }); return b }
  return { ctx, owner, invite, join }
}

test('the key makes the owner, once, and opens the same profile on another device', async () => {
  const { ctx, owner } = await start()
  expect(await (await owner('GET', '/api/me')).json()).toEqual({ id: 1, name: 'Ada', owner: true })
  const second = browser(ctx)
  expect((await second('POST', '/api/owner', { name: 'Eve' })).status, 'without the key').toBe(401)
  expect((await second('POST', '/api/owner', { name: 'Eve' }, { 'X-Has-Key': '1' })).status, 'nobody can claim to have it').toBe(401)
  await second('POST', '/key', KEY)
  expect(await (await second('GET', '/api/me')).json()).toEqual({ key: true })
  await second('POST', '/api/owner', { name: 'Eve' })
  expect(await (await second('GET', '/api/me')).json()).toMatchObject({ id: 1, name: 'Ada' })
})
test('an invite opens the lessons, once', async () => {
  const { ctx, invite } = await start()
  const code = await invite('Ben')
  const ben = browser(ctx)
  expect((await ben('GET', '/lessons/index.json')).status).toBe(401)
  expect((await ben('POST', '/api/join', { code: `${code.slice(0, 4)}-${code.slice(4)}`.toLowerCase() })).status).toBe(204)
  expect(await (await ben('GET', '/lessons/index.json')).text()).toBe('lesson')
  expect((await ben('GET', '/key')).status).toBe(204)
  expect(await (await ben('GET', '/api/me')).json()).toEqual({ id: 2, name: 'Ben', owner: false })
  expect((await browser(ctx)('POST', '/api/join', { code })).status).toBe(404)
})
test('invites run out, and a new one replaces the old one', async () => {
  const { ctx, owner, invite } = await start()
  const old = await invite('Ben')
  const { code } = await (await owner('POST', '/api/people/2/invite')).json()
  expect((await browser(ctx)('POST', '/api/join', { code: old })).status).toBe(404)
  vi.useFakeTimers({ toFake: ['Date'], now: Date.now() + RULES.invite + 1000 })
  expect((await browser(ctx)('POST', '/api/join', { code })).status).toBe(404)
})
test('a used invite does not change who a device belongs to', async () => {
  const { invite, owner, ctx } = await start()
  const code = await invite('Ben')
  expect((await owner('POST', '/api/join', { code })).status).toBe(409)
  expect((await browser(ctx)('POST', '/api/join', { code })).status, 'and is not spent').toBe(204)
})
test('a second device gets the same progress', async () => {
  const { ctx, join } = await start()
  const phone = await join('Ben')
  expect((await phone('GET', '/api/progress')).headers.get('X-Rev')).toBe('0')
  expect((await phone('PUT', '/api/progress', '{"v":2}', { 'X-Rev': '0', 'X-Write': 'a' })).headers.get('X-Rev')).toBe('1')
  const { code } = await (await phone('POST', '/api/code')).json()
  const tablet = browser(ctx)
  await tablet('POST', '/api/join', { code })
  const r = await tablet('GET', '/api/progress')
  expect([await r.text(), r.headers.get('X-Rev'), r.headers.get('X-Write')]).toEqual(['{"v":2}', '1', 'a'])
  expect((await tablet('GET', '/api/progress', undefined, { 'X-Rev': '1' })).status, 'nothing new').toBe(204)
  await tablet('PUT', '/api/progress', '{"v":2,"n":1}', { 'X-Rev': '1' })
  expect((await phone('PUT', '/api/progress', '{"v":2,"n":2}', { 'X-Rev': '1' })).status, 'the phone has to join them first').toBe(409)
  expect((await phone('PUT', '/api/progress', 'x'.repeat(RULES.progress + 1), { 'X-Rev': '2' })).status).toBe(413)
})
test('people see only their own data, and only the owner manages', async () => {
  const { owner, join } = await start()
  const [ben, cleo] = [await join('Ben'), await join('Cleo')]
  await ben('PUT', '/api/progress', '{"of":"ben"}', { 'X-Rev': '0' })
  expect((await cleo('GET', '/api/progress')).headers.get('X-Rev')).toBe('0')
  for (const [method, path] of [['GET', 'people'], ['POST', 'people'], ['POST', 'people/2/invite'], ['DELETE', 'people/2'], ['DELETE', 'wishes/1']])
    expect((await ben(method, `/api/${path}`, method === 'POST' ? { name: 'x' } : undefined)).status, `${method} ${path}`).toBe(403)
  await ben('POST', '/api/wishes', { text: ' Bird   songs ' })
  const list = await (await owner('GET', '/api/people')).json()
  expect(list.wishes).toEqual([expect.objectContaining({ name: 'Ben', text: 'Bird songs' })])
  expect(list.people.map((p: { name: string; joined: number }) => [p.name, p.joined])).toEqual([['Ada', 1], ['Ben', 1], ['Cleo', 1]])
  expect(JSON.stringify(list), 'no progress in the list').not.toContain('of')
})
test('removing someone ends their access and deletes their data, and their number is not used again', async () => {
  const { owner, join } = await start()
  const ben = await join('Ben')
  await ben('PUT', '/api/progress', '{"of":"ben"}', { 'X-Rev': '0' })
  await owner('DELETE', '/api/people/2')
  expect((await ben('GET', '/lessons/index.json')).status).toBe(401)
  const cleo = await join('Cleo')
  expect(await (await cleo('GET', '/api/me')).json()).toMatchObject({ id: 3 })
  expect((await cleo('DELETE', '/api/me')).status).toBe(204)
  expect((await (await owner('GET', '/api/people')).json()).people).toHaveLength(1)
  expect((await owner('DELETE', '/api/me')).status, 'the owner stays').toBe(403)
  expect((await owner('DELETE', '/api/people/1')).status).toBe(403)
})
test('other websites cannot act for someone', async () => {
  const { join } = await start()
  const ben = await join('Ben')
  expect((await ben('DELETE', '/api/me', undefined, { Origin: 'https://evil.test' })).status).toBe(403)
  expect((await ben('GET', '/api/me')).status).toBe(200)
})
test('limits keep the lists short', async () => {
  const { owner, join } = await start()
  const ben = await join('Ben')
  for (let i = 0; i < RULES.wishes; i++) await ben('POST', '/api/wishes', { text: `t${i}` })
  expect((await ben('POST', '/api/wishes', { text: 'more' })).status).toBe(429)
  expect((await owner('POST', '/api/people', { name: '  ' })).status).toBe(400)
  expect((await owner('PUT', '/api/me', { name: 'x'.repeat(100) })).status).toBe(204)
  expect((await (await owner('GET', '/api/me')).json()).name).toHaveLength(RULES.name)
})
