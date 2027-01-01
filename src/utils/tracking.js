import { getStoredConsent } from './consent.js'

const isBrowser = () => typeof window !== 'undefined'
const isPrivatePath = (path) => /^\/job-manager(?:\/|$)/i.test(path || '')
const CLARITY_EVENTS = new Set(['quote_form_start', 'quote_form_submit', 'quote_form_error', 'thank_you_view', 'phone_click', 'email_click', 'whatsapp_click', 'service_cta_click'])

function cleanParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '')
  )
}

export function trackEvent(eventName, params = {}) {
  if (!isBrowser() || !eventName || isPrivatePath(window.location.pathname)) return

  try {
    const eventParams = cleanParams({
      page_path: window.location.pathname,
      ...params,
    })

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, eventParams)
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...eventParams,
      })
    }

    if (import.meta.env?.DEV) {
      console.debug('[tracking]', eventName, eventParams)
    }
  } catch (error) {
    if (import.meta.env?.DEV) {
      console.debug('[tracking] event skipped', eventName, error)
    }
  }

  // Clarity receives only fixed event names, never enquiry details. Respect
  // the stored analytics consent, including a later opt-out.
  try {
    if (CLARITY_EVENTS.has(eventName) && getStoredConsent()?.analytics && typeof window.clarity === 'function') {
      window.clarity('event', eventName)
    }
  } catch {
    // Tracking must never interfere with a contact action.
  }
}

export function trackQuoteFormSubmit(params = {}) {
  trackEvent('quote_form_submit', params)
}

export function trackThankYouView(params = {}) {
  trackEvent('thank_you_view', params)
}

export function trackPhoneClick(params = {}) {
  trackEvent('phone_click', params)
}

export function trackEmailClick(params = {}) {
  trackEvent('email_click', params)
}

export function trackServiceCtaClick(params = {}) {
  trackEvent('service_cta_click', {
    source_page: isBrowser() ? window.location.pathname : undefined,
    ...params,
  })
}

export function trackWhatsAppClick(params = {}) {
  trackEvent('whatsapp_click', params)
}
