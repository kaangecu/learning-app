/**
 * The people who use the app: names, sign-ins and a copy of their progress, in one small database.
 * Cloudflare runs this as a single object, so two requests never get in each other's way.
 */
import { cleanCode, cookie, hash, newCode, newPass, YEAR } from './pass'

export const RULES = {
  invite: 14 * 24 * 60 * 60 * 1000, // how long an invite can be used
  device: 15 * 60 * 1000, // how long the code for a second device works
  name: 40,
  wish: 300,
  wishes: 20, // open wishes per person
  progress: 2_000_000, // characters of saved progress per person
  people: 50,
}

type Row = Record<string, string | number | null>
/** The part of Cloudflare's storage that is used here. */
export interface Sql { exec(query: string, ...values: (string | number | null)[]): { toArray(): Row[] } }
export interface State { storage: { sql: Sql } }

const json = (data: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } })
const none = (status = 204, headers: Record<string, string> = {}) => new Response(null, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
const remember = (pass: string, age = YEAR) => ({ 'Set-Cookie': `me=${pass}; Max-Age=${age}; Path=/; HttpOnly; Secure; SameSite=Lax` })
const today = () => new Date().toISOString().slice(0, 10)

export class People {
  private sql: Sql
  constructor(state: State) {
    this.sql = state.storage.sql
    // Ids are never used twice, so a phone can tell a new person from one who was removed.
    this.sql.exec('CREATE TABLE IF NOT EXISTS people (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, owner INTEGER NOT NULL DEFAULT 0, seen TEXT)')
    this.sql.exec('CREATE TABLE IF NOT EXISTS passes (hash TEXT PRIMARY KEY, person INTEGER NOT NULL) WITHOUT ROWID')
    this.sql.exec('CREATE TABLE IF NOT EXISTS codes (hash TEXT PRIMARY KEY, person INTEGER NOT NULL, kind TEXT NOT NULL, until INTEGER NOT NULL) WITHOUT ROWID')
    this.sql.exec('CREATE TABLE IF NOT EXISTS progress (person INTEGER PRIMARY KEY, rev INTEGER NOT NULL, write TEXT NOT NULL, data TEXT NOT NULL)')
    this.sql.exec('CREATE TABLE IF NOT EXISTS wishes (id INTEGER PRIMARY KEY AUTOINCREMENT, person INTEGER NOT NULL, text TEXT NOT NULL, day TEXT NOT NULL)')
  }

  private all = (query: string, ...values: (string | number | null)[]) => this.sql.exec(query, ...values).toArray()

  private async signIn(person: number) {
    const pass = newPass()
    this.all('INSERT INTO passes (hash, person) VALUES (?, ?)', await hash(pass), person)
    return remember(pass)
  }
  /** A new code replaces the older ones of its kind, so a lost link stops working. */
  private async code(person: number, kind: 'invite' | 'device') {
    const code = newCode()
    const mark = await hash(code)
    this.all('DELETE FROM codes WHERE (person = ? AND kind = ?) OR until < ?', person, kind, Date.now())
    this.all('INSERT INTO codes (hash, person, kind, until) VALUES (?, ?, ?, ?)', mark, person, kind, Date.now() + RULES[kind])
    return json({ code })
  }
  private remove(person: number) {
    for (const table of ['passes', 'codes', 'progress', 'wishes']) this.all(`DELETE FROM ${table} WHERE person = ?`, person)
    this.all('DELETE FROM people WHERE id = ?', person)
  }

  async fetch(request: Request): Promise<Response> {
    const path = new URL(request.url).pathname.slice('/api/'.length)
    const at = `${request.method} ${path.replace(/\d+/, '#')}`
    const id = Number(/\d+/.exec(path)?.[0])
    const pass = cookie(request, 'me')
    const [me] = pass ? this.all('SELECT p.id, p.name, p.owner, p.seen FROM passes s JOIN people p ON p.id = s.person WHERE s.hash = ?', await hash(pass)) : []
    const hasKey = request.headers.get('X-Has-Key') === '1'
    const body = async (): Promise<{ name: string; code: string; text: string }> => {
      const raw = await request.text()
      let x: Record<string, unknown> | null = null
      try { x = raw.length < 5000 ? JSON.parse(raw) : null } catch { /* Not ours. */ }
      const word = (k: string, max: number) => (typeof x?.[k] === 'string' ? x[k].replace(/\s+/g, ' ').trim().slice(0, max) : '')
      return { name: word('name', RULES.name), code: cleanCode(word('code', 40)), text: word('text', RULES.wish) }
    }

    if (at === 'GET check') return none(me ? 204 : 401)
    if (at === 'POST join') {
      if (me) return none(409)
      const { code } = await body()
      const [used] = code ? this.all('DELETE FROM codes WHERE hash = ? AND until > ? RETURNING person', await hash(code), Date.now()) : []
      if (!used) return none(404)
      return none(204, await this.signIn(Number(used.person)))
    }
    // The key makes the first profile, and opens the same one on the owner's other devices.
    if (at === 'POST owner') {
      if (!hasKey) return none(401)
      if (me) return none(409)
      const { name } = await body()
      if (!name) return none(400)
      if (!this.all('SELECT id FROM people WHERE owner = 1').length) this.all('INSERT INTO people (name, owner) VALUES (?, 1)', name)
      return none(204, await this.signIn(Number(this.all('SELECT id FROM people WHERE owner = 1')[0].id)))
    }
    if (at === 'GET me' && !me && hasKey) return json({ key: true })
    if (!me) return none(401)
    const my = Number(me.id)

    switch (at) {
      case 'GET me':
        if (me.seen !== today()) this.all('UPDATE people SET seen = ? WHERE id = ?', today(), my)
        return json({ id: my, name: me.name, owner: !!me.owner }, remember(pass!))
      case 'PUT me': {
        const { name } = await body()
        if (!name) return none(400)
        this.all('UPDATE people SET name = ? WHERE id = ?', name, my)
        return none()
      }
      case 'DELETE me':
        // Without an owner nobody could invite or remove people any more.
        if (me.owner) return none(403)
        this.remove(my)
        return none(204, remember('', 0))
      case 'POST code':
        return this.code(my, 'device')
      case 'POST wishes': {
        const { text } = await body()
        if (!text) return none(400)
        if (this.all('SELECT id FROM wishes WHERE person = ?', my).length >= RULES.wishes) return none(429)
        this.all('INSERT INTO wishes (person, text, day) VALUES (?, ?, ?)', my, text, today())
        return none()
      }
      case 'GET progress': {
        const [row] = this.all('SELECT rev, write FROM progress WHERE person = ?', my)
        const headers = { 'X-Rev': String(row?.rev ?? 0), 'X-Write': String(row?.write ?? '') }
        // The phone says what it has, so that unchanged progress is not sent again.
        if (!row || request.headers.get('X-Rev') === headers['X-Rev']) return none(204, headers)
        const [{ data }] = this.all('SELECT data FROM progress WHERE person = ?', my)
        return new Response(String(data), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } })
      }
      case 'PUT progress': {
        const data = await request.text()
        if (data.length > RULES.progress) return none(413)
        if (!data.startsWith('{')) return none(400)
        const rev = Number(this.all('SELECT rev FROM progress WHERE person = ?', my)[0]?.rev ?? 0)
        // Another device was faster. The phone fetches that, joins both and tries again.
        if (request.headers.get('X-Rev') !== String(rev)) return none(409)
        this.all('INSERT OR REPLACE INTO progress (person, rev, write, data) VALUES (?, ?, ?, ?)', my, rev + 1, (request.headers.get('X-Write') ?? '').slice(0, 64), data)
        return none(204, { 'X-Rev': String(rev + 1) })
      }
    }

    if (!me.owner) return none(403)
    switch (at) {
      case 'GET people':
        return json({
          people: this.all(`SELECT id, name, owner, seen, EXISTS(SELECT 1 FROM passes WHERE person = people.id) AS joined,
            (SELECT until FROM codes WHERE person = people.id AND kind = 'invite' AND until > ?) AS until FROM people ORDER BY id`, Date.now()),
          wishes: this.all('SELECT w.id, w.text, w.day, p.name FROM wishes w JOIN people p ON p.id = w.person ORDER BY w.id'),
        })
      case 'POST people': {
        const { name } = await body()
        if (!name) return none(400)
        if (this.all('SELECT id FROM people').length >= RULES.people) return none(429)
        return this.code(Number(this.all('INSERT INTO people (name) VALUES (?) RETURNING id', name)[0].id), 'invite')
      }
      case 'POST people/#/invite':
        return this.all('SELECT id FROM people WHERE id = ?', id).length ? this.code(id, 'invite') : none(404)
      case 'DELETE people/#':
        if (id === my) return none(403)
        this.remove(id)
        return none()
      case 'DELETE wishes/#':
        this.all('DELETE FROM wishes WHERE id = ?', id)
        return none()
    }
    return none(404)
  }
}
