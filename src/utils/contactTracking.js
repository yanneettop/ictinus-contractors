// Public business contact actions only. Never send the destination number,
// email address, WhatsApp message, or arbitrary link text to analytics.
export function getContactEvent(href, linkLocation = 'public contact link') {
  const location = typeof linkLocation === 'string' && linkLocation.trim()
    ? linkLocation.trim().slice(0, 100)
    : 'public contact link'
  const params = { link_location: location }
  if (typeof href !== 'string') return null
  if (/^tel:/i.test(href)) return { name: 'phone_click', params }
  if (/^mailto:/i.test(href)) return { name: 'email_click', params }

  try {
    const url = new URL(href)
    if (url.protocol === 'https:' && (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com')) {
      return { name: 'whatsapp_click', params }
    }
  } catch {
    // Relative and malformed links are not contact actions.
  }
  return null
}

export function consumeQuoteReceipt(storage) {
  try {
    const value = storage.getItem('ictinus_quote_context')
    storage.removeItem('ictinus_quote_context')
    if (!value) return false
    const context = JSON.parse(value)
    return Boolean(context && typeof context === 'object' && context.service_type)
  } catch {
    return false
  }
}
