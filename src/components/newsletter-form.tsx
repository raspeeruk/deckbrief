'use client'

import { useState } from 'react'
import { trackEvent } from '@/lib/analytics'

type Status = 'idle' | 'sending' | 'success' | 'error'

/** Source attribution: current page path plus utm_source/utm_medium/utm_campaign from the URL. */
function currentAttribution() {
  if (typeof window === 'undefined') return { page: '', source: '' }
  const params = new URLSearchParams(window.location.search)
  const utm = ['utm_source', 'utm_medium', 'utm_campaign']
    .map(key => params.get(key)?.trim())
    .filter(Boolean)
    .join('/')
  return { page: window.location.pathname, source: utm }
}

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website, ...currentAttribution() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus('error')
        setError(typeof data.error === 'string' ? data.error : 'Could not subscribe right now')
        return
      }
      trackEvent('newsletter_signup', { source: 'footer' })
      setStatus('success')
    } catch {
      setStatus('error')
      setError('Could not subscribe right now')
    }
  }

  if (status === 'success') {
    return (
      <p className="font-[family-name:var(--font-data)] text-sm font-semibold text-[#1A1A18]">
        You&apos;re in. The next brief is on its way.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full sm:max-w-[420px]">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          name="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          placeholder="you@company.com"
          aria-label="Email address"
          className="font-[family-name:var(--font-data)] flex-1 text-sm border border-[#E5E0D5] rounded px-3 py-2.5 bg-white text-[#1A1A18] placeholder:text-[#6B6456]/50 focus:outline-none focus:ring-2 focus:ring-[#C8102E]"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="font-[family-name:var(--font-data)] bg-[#C8102E] text-white text-sm font-semibold rounded px-6 py-2.5 hover:bg-[#A00E26] transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {status === 'sending' ? 'Sending...' : 'Get the brief'}
        </button>
      </div>
      <input
        type="text"
        name="website"
        value={website}
        onChange={e => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      {status === 'error' && (
        <p className="font-[family-name:var(--font-data)] text-xs text-[#C8102E] mt-2" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
