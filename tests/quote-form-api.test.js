import assert from 'node:assert/strict'
import test from 'node:test'
import { onRequestPost, onRequestOptions } from '../functions/api/quote.js'

const origin = 'https://www.ictinuscontractors.co.uk'
const env = {
  ALLOWED_ORIGIN: origin,
  TURNSTILE_SECRET_KEY: 'mock-secret',
  RESEND_API_KEY: 'mock-key',
  QUOTE_FROM_EMAIL: 'quote@example.invalid',
  QUOTE_TO_EMAIL: 'test@example.invalid',
}

function request({ fields = {}, token = 'mock-token', photo = false, from = origin } = {}) {
  const data = new FormData()
  for (const [key, value] of Object.entries({
    name: 'TEST - NOT A REAL LEAD', phone: '07000000000', email: 'test@example.invalid',
    area: 'Test area', workType: 'Painting & Decorating', description: '<script>test</script>', ...fields,
  })) data.append(key, value)
  if (token) data.append('cf-turnstile-response', token)
  if (photo) data.append('photos', new Blob(['mock photo'], { type: 'image/png' }), 'mock.png')
  return new Request(`${origin}/api/quote`, { method: 'POST', headers: { Origin: from }, body: data })
}

test('quote API accepts same-origin preflight and rejects an invalid origin', async () => {
  assert.equal(onRequestOptions({ request: new Request(`${origin}/api/quote`, { headers: { Origin: origin } }), env }).status, 204)
  const result = await onRequestPost({ request: request({ from: 'https://example.invalid' }), env })
  assert.equal(result.status, 403)
})

test('quote API rejects missing CAPTCHA and invalid fields before delivery', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({ success: true })))
  assert.equal((await onRequestPost({ request: request({ token: '' }), env })).status, 400)
  assert.equal(fetchMock.mock.callCount(), 0)
  assert.equal((await onRequestPost({ request: request({ fields: { email: 'invalid' } }), env })).status, 400)
  assert.equal(fetchMock.mock.callCount(), 1)
})

test('quote API success delivers exactly one mocked email with escaped details and attachment', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push([url, options])
    return new Response(JSON.stringify({ success: true }), { status: 200 })
  })
  const result = await onRequestPost({ request: request({ photo: true }), env })
  assert.equal(result.status, 200)
  assert.equal((await result.json()).ok, true)
  assert.equal(calls.length, 2)
  assert.equal(calls[0][0], 'https://challenges.cloudflare.com/turnstile/v0/siteverify')
  assert.equal(calls[1][0], 'https://api.resend.com/emails')
  const payload = JSON.parse(calls[1][1].body)
  assert.equal(payload.attachments.length, 1)
  assert.match(payload.html, /&lt;script&gt;/)
  assert.doesNotMatch(payload.html, /<script>/)
})

test('quote API returns failure rather than false success if delivery fails', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => url.includes('siteverify')
    ? new Response(JSON.stringify({ success: true }))
    : new Response('mock delivery failure', { status: 503 }))
  const result = await onRequestPost({ request: request(), env })
  assert.equal(result.status, 502)
  assert.equal((await result.json()).ok, false)
})
