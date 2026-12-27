export const YEAR = 365 * 24 * 60 * 60
const text = new TextEncoder()
const hex = (bytes: ArrayBuffer) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')

export async function sign(key: string, message: string) {
  const k = await crypto.subtle.importKey('raw', text.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return hex(await crypto.subtle.sign('HMAC', k, text.encode(message)))
}
/** Passes and codes are stored only like this, so the database alone lets nobody in. */
export const hash = async (s: string) => hex(await crypto.subtle.digest('SHA-256', text.encode(s)))

export const cookie = (request: Request, name: string) =>
  new RegExp(`(?:^|;\\s*)${name}=([0-9a-f]+)`).exec(request.headers.get('Cookie') ?? '')?.[1]

export const newPass = () => hex(crypto.getRandomValues(new Uint8Array(32)).buffer)

/** No 0, 1, I or O, which are easy to mix up. 32 signs, so every byte gives an even choice. */
const SIGNS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => SIGNS[b % 32]).join('')
export const cleanCode = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '')
