'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

export function AuthSuccessEvent() {
  useEffect(() => {
    const url = new URL(window.location.href)
    const outcome = url.searchParams.get('auth')
    if (outcome !== 'signup' && outcome !== 'login') return
    trackEvent(outcome === 'signup' ? 'sign_up' : 'login', { method: 'magic_link' })
    url.searchParams.delete('auth')
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
  }, [])

  return null
}
