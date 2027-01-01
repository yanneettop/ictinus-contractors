import assert from 'node:assert/strict'
import test from 'node:test'
import { getContactEvent, consumeQuoteReceipt } from '../src/utils/contactTracking.js'

test('identifies public contact actions without including destinations or message text', () => {
  assert.deepEqual(getContactEvent('tel:07000000000', 'footer phone'), {
    name: 'phone_click', params: { link_location: 'footer phone' },
  })
  assert.deepEqual(getContactEvent('mailto:test@example.invalid?subject=Private'), {
    name: 'email_click', params: { link_location: 'public contact link' },
  })
  assert.deepEqual(getContactEvent('https://wa.me/447000000000?text=Private', 'contact card'), {
    name: 'whatsapp_click', params: { link_location: 'contact card' },
  })
  assert.equal(getContactEvent('https://api.whatsapp.com/send?phone=447000000000')?.name, 'whatsapp_click')
  assert.equal(getContactEvent('https://wa.me.example.invalid/447000000000'), null)
  assert.equal(getContactEvent('/contact'), null)
})

test('a successful quote receipt is consumed once; direct visits do not count', () => {
  const values = new Map()
  const storage = { getItem: (key) => values.get(key), removeItem: (key) => values.delete(key) }
  assert.equal(consumeQuoteReceipt(storage), false)
  values.set('ictinus_quote_context', JSON.stringify({ service_type: 'Painting & Decorating' }))
  assert.equal(consumeQuoteReceipt(storage), true)
  assert.equal(consumeQuoteReceipt(storage), false)
  values.set('ictinus_quote_context', 'invalid json')
  assert.equal(consumeQuoteReceipt(storage), false)
  assert.equal(values.size, 0)
})

test('tracking emits a single GA event and consented Clarity event; skips private routes', async () => {
  const ga = []
  const clarity = []
  let consent = true
  globalThis.window = {
    location: { pathname: '/contact' },
    localStorage: { getItem: () => JSON.stringify({ version: 1, analytics: consent }) },
    dataLayer: [],
    gtag: (...args) => ga.push(args),
    clarity: (...args) => clarity.push(args),
  }
  try {
    const { trackEvent } = await import('../src/utils/tracking.js')
    trackEvent('quote_form_submit', { service_type: 'Painting' })
    assert.deepEqual(ga, [['event', 'quote_form_submit', { page_path: '/contact', service_type: 'Painting' }]])
    assert.deepEqual(window.dataLayer, [])
    assert.deepEqual(clarity, [['event', 'quote_form_submit']])
    consent = false
    trackEvent('phone_click')
    assert.equal(ga.length, 2)
    assert.equal(clarity.length, 1)
    window.location.pathname = '/job-manager/projects/private-id'
    trackEvent('phone_click')
    assert.equal(ga.length, 2)
    window.location.pathname = '/contact'
    delete window.gtag
    trackEvent('email_click')
    assert.deepEqual(window.dataLayer, [{ event: 'email_click', page_path: '/contact' }])
  } finally {
    delete globalThis.window
  }
})
