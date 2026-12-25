/** The key that opens the lessons. The check runs in `worker/index.ts`; the browser keeps the pass as a cookie. */
export type Pass = 'ok' | 'needed' | 'unknown'

const ask = async (init?: RequestInit): Promise<Pass> => {
  try {
    const { status } = await fetch('/key', { cache: 'no-store', ...init })
    return status === 401 ? 'needed' : status === 204 ? 'ok' : 'unknown'
  } catch {
    return 'unknown' // No connection. What is on the phone still works.
  }
}
/** Asked once per start. Only the published app has a server to ask. */
export const checkPass = () => (import.meta.env.MODE === 'production' ? ask() : Promise.resolve<Pass>('ok'))
export const enterKey = (key: string) => ask({ method: 'POST', body: key })
