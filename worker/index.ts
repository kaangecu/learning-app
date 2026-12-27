/**
 * Runs in front of the lesson files and the profiles. Everything else is served as a plain file, for free.
 * The owner's key is the secret LESSON_KEY in Cloudflare. While it is not set, the lessons are open and there are no profiles.
 */
import { People } from './people'
import { cookie, sign, YEAR } from './pass'

export { People }

export interface Env {
  LESSON_KEY?: string
  ASSETS: { fetch(request: Request): Promise<Response> }
}
interface Stub { fetch(request: Request): Promise<Response> }
/** Cloudflare lists the classes exported above here, so they need no binding, and every preview gets its own. */
export interface Ctx { exports: { People: { getByName(name: string): Stub } } }

/** Takes the same time for every wrong value, so the time says nothing about the right one. */
function same(a: string, b: string) {
  let diff = a.length ^ b.length
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length)
  return diff === 0
}

const answer = (status: number, headers: Record<string, string> = {}) => new Response(null, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

export default {
  async fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> {
    const { pathname, origin } = new URL(request.url)
    const isKey = pathname === '/key'
    const isApi = pathname.startsWith('/api/')
    const key = env.LESSON_KEY?.trim()
    if (!key) return isKey || isApi ? answer(204) : env.ASSETS.fetch(request)

    // The cookie holds a value made from the key and never the key itself. A new key makes old cookies useless.
    const pass = await sign(key, 'lesson pass')
    const remember = { 'Set-Cookie': `pass=${pass}; Max-Age=${YEAR}; Path=/; HttpOnly; Secure; SameSite=Lax` }

    if (isKey && request.method === 'POST') {
      const typed = (await request.text()).slice(0, 200).trim()
      return same(await sign(typed || ' ', 'lesson pass'), pass) ? answer(204, remember) : answer(401)
    }
    const hasKey = same(cookie(request, 'pass') ?? '-', pass)
    const people = () => ctx.exports.People.getByName('all')

    if (isApi) {
      // Other sites cannot make a browser change anything here.
      const from = request.headers.get('Origin')
      if (request.method !== 'GET' && from !== origin) return answer(403)
      // Set here and never taken from outside: whether this browser entered the owner's key.
      const headers = new Headers(request.headers)
      headers.set('X-Has-Key', hasKey ? '1' : '0')
      return people().fetch(new Request(request, { headers }))
    }
    // Every online start asks here, so the year begins again each time.
    if (hasKey) return isKey ? answer(204, remember) : env.ASSETS.fetch(request)
    // Invited people have no key. Without a pass of any kind the database is not even asked.
    if (!cookie(request, 'me')) return answer(401)
    const { status } = await people().fetch(new Request(`${origin}/api/check`, { headers: { Cookie: request.headers.get('Cookie') ?? '' } }))
    if (status !== 204) return answer(status)
    return isKey ? answer(204) : env.ASSETS.fetch(request)
  },
}
