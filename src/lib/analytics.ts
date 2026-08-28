type EventParameters = Record<string, string | number | boolean>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (command: 'event', eventName: string, parameters?: EventParameters) => void
  }
}

export function trackEvent(name: string, parameters: EventParameters = {}) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, parameters)
    return
  }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...parameters })
}
