'use client'

import { useState } from 'react'
import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [website, setWebsite] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const response = await fetch('/api/auth/magic-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ intent: 'signup', email, companyName, website }),
    })
    const data = await response.json().catch(() => ({}))

    setLoading(false)
    if (!response.ok) {
      setError(typeof data.error === 'string' ? data.error : 'Could not send a sign-in link')
    } else {
      trackEvent('magic_link_requested', { intent: 'signup' })
      setSent(true)
    }
  }

  if (sent) {
    return (
      <div className="min-h-screen bg-[#F4F1EB] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-[#FFFFFF] border border-[#E5E0D5] rounded-lg p-8 text-center">
          <div className="w-14 h-14 bg-[#C8102E]/10 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-7 h-7 text-[#C8102E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#1A1A18] mb-2">
            Check your email
          </h1>
          <p className="text-sm text-[#6B6456] mb-1">
            We sent a magic link to <span className="font-medium text-[#1A1A18]">{email}</span>
          </p>
          <p className="text-xs text-[#6B6456]">
            Open the secure BoardBrief link to finish signing in. It expires in one hour.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F4F1EB] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#1A1A18]">
            BoardBrief
          </Link>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E5E0D5] rounded-lg p-8">
          <h1 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-[#1A1A18] mb-1">
            Join the free beta
          </h1>
          <p className="text-sm text-[#6B6456] mb-6">
            Create and export board updates free while BoardBrief is in beta.
          </p>

          <form onSubmit={handleSubmit}>
            <label className="block text-xs font-medium text-[#6B6456] uppercase tracking-wide mb-1.5">
              Work email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoFocus
              placeholder="you@company.com"
              className="w-full text-sm border border-[#E5E0D5] rounded-md px-3 py-2.5 bg-white text-[#1A1A18] placeholder:text-[#6B6456]/50 focus:outline-none focus:ring-2 focus:ring-[#C8102E] mb-4"
            />
            <input
              type="text"
              name="website"
              value={website}
              onChange={event => setWebsite(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />

            <label className="block text-xs font-medium text-[#6B6456] uppercase tracking-wide mb-1.5">
              Company name <span className="text-[#6B6456]/50">(optional)</span>
            </label>
            <input
              type="text"
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              placeholder="Acme Search Partners"
              className="w-full text-sm border border-[#E5E0D5] rounded-md px-3 py-2.5 bg-white text-[#1A1A18] placeholder:text-[#6B6456]/50 focus:outline-none focus:ring-2 focus:ring-[#C8102E] mb-4"
            />

            {error && (
              <p className="text-sm text-[#C8102E] mb-4">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || !email}
              className="w-full bg-[#C8102E] text-white text-sm font-medium rounded-md px-4 py-2.5 hover:bg-[#A00E26] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send magic link'}
            </button>
          </form>

          <p className="text-xs text-[#6B6456] text-center mt-5">
            Already have an account? <Link href="/auth/login" className="text-[#C8102E] font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
