import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { EmailOtpType } from '@supabase/supabase-js'

const OTP_TYPES = new Set<EmailOtpType>(['email', 'signup', 'magiclink', 'recovery', 'invite', 'email_change'])

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const tokenHash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType | null
  const requestedNext = searchParams.get('next') || '/app/dashboard'
  const next = requestedNext.startsWith('/app/') || requestedNext === '/app' ? requestedNext : '/app/dashboard'

  if (tokenHash && type && OTP_TYPES.has(type)) {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll: cookiesToSet => cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)),
        },
      }
    )
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
    if (!error) {
      const outcome = type === 'signup' ? 'signup' : 'login'
      const response = NextResponse.redirect(new URL(`${next}${next.includes('?') ? '&' : '?'}auth=${outcome}`, 'https://deckbrief.com'))
      response.headers.set('Referrer-Policy', 'no-referrer')
      return response
    }
  }

  return NextResponse.redirect(new URL('/auth/login?error=expired', 'https://deckbrief.com'))
}
