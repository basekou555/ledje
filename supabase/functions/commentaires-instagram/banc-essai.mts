// Banc d'essai : Instagram et Supabase simulés, aucun réseau, faux secrets.
// node --experimental-strip-types supabase/functions/commentaires-instagram/banc-essai.mts
import assert from 'node:assert/strict'

let handler: (r: Request) => Promise<Response>
const env: Record<string, string> = {
  INSTAGRAM_TOKEN: 'faux-jeton', COMMENTAIRES_SECRET: 'faux-secret',
  SUPABASE_URL: 'https://base.test', SUPABASE_SERVICE_ROLE_KEY: 'fausse-cle',
}
;(globalThis as any).Deno = { env: { get: (k: string) => env[k] }, serve: (h: any) => { handler = h } }

const appels: { url: string; methode: string }[] = []
let rangees: any[] = []
let casse = false
globalThis.fetch = (async (u: any, o: any = {}) => {
  const url = String(u)
  appels.push({ url, methode: o.method ?? 'GET' })
  const ok = (x: unknown) => new Response(JSON.stringify(x))
  if (url.startsWith('https://base.test')) { rangees = JSON.parse(o.body); return ok(rangees) }
  assert.equal(o.headers.Authorization, 'Bearer faux-jeton')
  if (url.includes('/me/media')) return ok({ data: [{ id: 'm1', permalink: 'https://ig/m1' }, { id: 'm2' }] })
  if (url.includes('/m2/')) return casse ? new Response('non', { status: 400 }) : ok({ data: [] })
  if (url.includes('page2')) return ok({ data: [{ id: 'c4', text: '1️⃣🔥', username: 'd' }] })
  return ok({
    data: [
      { id: 'c1', text: 'On la trouve où ?', username: 'a' },
      { id: 'c2', text: '❤️❤️❤️', username: 'b' },
      { id: 'c3', text: 'pas d’accord', username: 'c', parent_id: 'c1' },
      { id: 'c5', text: 'ما شاء الله', username: 'e' },
    ],
    paging: { next: 'https://graph.instagram.com/page2' },
  })
}) as any

await import('./index.ts')
const appel = (secret?: string) => handler(new Request('https://f.test', {
  method: 'POST', headers: secret ? { 'x-commentaires-secret': secret } : {},
}))

assert.equal((await appel()).status, 401)
assert.equal((await appel('mauvais')).status, 401)
assert.equal(appels.length, 0)

const r = await appel('faux-secret')
assert.equal(r.status, 200)
assert.deepEqual(rangees.map(l => [l.id, l.categorie]),
  [['c1', null], ['c2', 'emoji'], ['c5', null], ['c4', 'emoji']])
// Rien n'est jamais envoyé à Instagram : que des lectures.
assert.ok(appels.filter(a => a.url.startsWith('https://graph.instagram.com')).every(a => a.methode === 'GET'))

casse = true
const r2 = await appel('faux-secret')
assert.equal(r2.status, 502)
assert.equal((await r2.json()).lus, 4)
console.log('Banc d’essai : tout passe')
