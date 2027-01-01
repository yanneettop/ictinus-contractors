import { useEffect } from 'react'
import { trackEvent } from '../utils/tracking'
import { getContactEvent } from '../utils/contactTracking'

export default function useContactLinkTracking() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]')
      if (!link) return
      const action = getContactEvent(link.getAttribute('href'), link.dataset.linkLocation)
      if (action) trackEvent(action.name, action.params)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
