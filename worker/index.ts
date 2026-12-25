/**
 * Runs in front of the lesson files only. Everything else is served as a plain file, for free.
 * The key is the secret LESSON_KEY in Cloudflare. While it is not set, the lessons are open.
 */
export interface Env {
  LESSON_KEY?: string
  ASSETS: { fetch(request: Request): Promise<Response> }
}

const YEAR = 365 * 24 * 60 * 60
const text = new TextEncoder()

async function sign(key: string, message: string) {
  const k = await crypto.subtle.importKey('raw', text.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', k, text.encode(message)))
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
}
/** Takes the same time for every wrong value, so the time says nothing about the right one. */
function same(a: string, b: string) {
  let diff = a.length ^ b.length
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length)
  return diff === 0
}

const answer = (status: number, headers: Record<string, string> = {}) => new Response(null, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const isKey = new URL(request.url).pathname === '/key'
    const key = env.LESSON_KEY?.trim()
    if (!key) return isKey ? answer(204) : env.ASSETS.fetch(request)

    // The cookie holds a value made from the key and never the key itself. A new key makes old cookies useless.
    const pass = await sign(key, 'lesson pass')
    const remember = { 'Set-Cookie': `pass=${pass}; Max-Age=${YEAR}; Path=/; HttpOnly; Secure; SameSite=Lax` }

    if (isKey && request.method === 'POST') {
      const typed = (await request.text()).slice(0, 200).trim()
      return same(await sign(typed || ' ', 'lesson pass'), pass) ? answer(204, remember) : answer(401)
    }
    const sent = /(?:^|;\s*)pass=([0-9a-f]+)/.exec(request.headers.get('Cookie') ?? '')?.[1] ?? '-'
    if (!same(sent, pass)) return answer(401)
    // Every online start asks here, so the year begins again each time.
    return isKey ? answer(204, remember) : env.ASSETS.fetch(request)
  },
}
