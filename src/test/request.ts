/** Requests and answers that keep their cookies. Those of the simulated browser drop them, and the server code needs them. */
export class PlainRequest {
  url: string
  method: string
  headers: Headers
  private body: string
  constructor(from: string | PlainRequest, { method, headers, body }: { method?: string; headers?: HeadersInit; body?: string } = {}) {
    const old = typeof from === 'string' ? null : from
    this.url = old ? old.url : (from as string)
    this.method = method ?? old?.method ?? 'GET'
    this.headers = new Headers(headers ?? old?.headers)
    this.body = body ?? old?.body ?? ''
  }
  text = async () => this.body
}
export class PlainResponse {
  status: number
  headers: Headers
  constructor(private body: string | null = null, { status = 200, headers }: { status?: number; headers?: HeadersInit } = {}) {
    this.status = status
    this.headers = new Headers(headers)
  }
  get ok() { return this.status >= 200 && this.status < 300 }
  text = async () => this.body ?? ''
  json = async () => JSON.parse(this.body ?? '')
}
