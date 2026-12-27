import worker, { type Ctx } from './index'
import { People, type Sql } from './people'

// Not an import, because the test browser's bundler refuses this one.
const { DatabaseSync } = process.getBuiltinModule('node:sqlite')

/** Cloudflare's storage for tests: the same database engine, in memory. */
export function cloud(): Ctx {
  const db = new DatabaseSync(':memory:')
  const sql: Sql = { exec: (query, ...values) => { const rows = db.prepare(query).all(...values); return { toArray: () => rows as ReturnType<ReturnType<Sql['exec']>['toArray']> } } }
  const people = new People({ storage: { sql } })
  return { exports: { People: { getByName: () => people } } }
}

/** A browser that keeps cookies, talking to the real server code. */
export const KEY = 'three blue boats at dawn'
const ASSETS = { fetch: async () => new Response('lesson') }
export function browser(ctx: Ctx) {
  const jar = new Map<string, string>()
  return async (method: string, path: string, body?: object | string, extra: Record<string, string> = {}) => {
    const headers = { Origin: 'https://app.test', Cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), ...extra }
    const r = await worker.fetch(new Request(`https://app.test${path}`, { method, headers, body: typeof body === 'object' ? JSON.stringify(body) : body }), { LESSON_KEY: KEY, ASSETS }, ctx)
    const set = r.headers.get('Set-Cookie')
    if (set) { const [, k, v] = /^(\w+)=([^;]*)/.exec(set)!; if (set.includes('Max-Age=0')) jar.delete(k); else jar.set(k, v) }
    return r
  }
}
