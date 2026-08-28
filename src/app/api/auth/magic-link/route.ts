import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SITE_URL = 'https://deckbrief.com'
const FROM = 'BoardBrief <boardbrief@siftforms.com>'
const REPLY_TO = 'boardbrief@rogergroup.xyz'

function normalise(value: unknown, max = 200) {
  return String(value ?? '').replace(/[\r\n\t]/g, ' ').trim().slice(0, max)
}

function digest(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

async function rateLimit(request: NextRequest, email: string) {
  const supabase = createAdminClient()
  const forwarded = request.headers.get('x-nf-client-connection-ip')
    || request.headers.get('x-forwarded-for')?.split(',')[0]
    || 'unknown'
  const ipHash = digest(forwarded.trim())
  const now = Date.now()
  const windowId = `bb-auth-ip-${ipHash}`
  const emailId = `bb-auth-pair-${digest(`${ipHash}:${email}`)}`

  const { data: rows } = await supabase
    .from('demo_sessions')
    .select('id,data,expires_at')
    .in('id', [windowId, emailId])

  const emailLimit = rows?.find(row => row.id === emailId)
  if (emailLimit && new Date(emailLimit.expires_at).getTime() > now) return false

  const ipLimit = rows?.find(row => row.id === windowId)
  const activeWindow = ipLimit && new Date(ipLimit.expires_at).getTime() > now
  const attempts = activeWindow && typeof ipLimit.data?.attempts === 'number' ? ipLimit.data.attempts : 0
  if (attempts >= 5) return false

  const expiresAt = new Date(now + 10 * 60 * 1000).toISOString()
  const { error } = await supabase.from('demo_sessions').upsert([
    {
      id: windowId,
      type: 'session',
      data: { kind: 'boardbrief_auth_rate_limit', attempts: attempts + 1 },
      expires_at: activeWindow ? ipLimit.expires_at : expiresAt,
    },
    {
      id: emailId,
      type: 'session',
      data: { kind: 'boardbrief_auth_rate_limit' },
      expires_at: new Date(now + 60 * 1000).toISOString(),
    },
  ])
  if (error) throw error
  return true
}

async function sendMagicLink(email: string, link: string) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [email],
      reply_to: REPLY_TO,
      subject: 'Your BoardBrief sign-in link',
      text: `Sign in to BoardBrief\n\nOpen this secure link to continue:\n${link}\n\nThis link expires in one hour and can only be used once. If you did not request it, you can ignore this email.\n\nBoardBrief — investor updates worth reading\n${SITE_URL}`,
      html: `<!doctype html><html><body style="margin:0;background:#f4f1eb;color:#1a1a18;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f1eb"><tr><td align="center" style="padding:40px 16px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#fff;border:1px solid #e5e0d5"><tr><td style="border-top:5px solid #c8102e;padding:32px"><p style="margin:0 0 28px;font-family:Georgia,serif;font-size:25px;font-weight:700">BoardBrief</p><h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:30px;line-height:1.2">Your secure sign-in link</h1><p style="margin:0 0 28px;color:#6b6456;font-size:16px;line-height:1.6">Continue to your BoardBrief dashboard. The link expires in one hour and can only be used once.</p><p style="margin:0 0 28px"><a href="${link}" style="display:inline-block;background:#c8102e;color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:4px">Sign in to BoardBrief</a></p><p style="margin:0;color:#6b6456;font-size:13px;line-height:1.5">If you did not request this email, you can safely ignore it.</p></td></tr><tr><td style="background:#1a1a18;color:#fff;padding:18px 32px;font-size:12px">Investor updates worth reading · deckbrief.com</td></tr></table></td></tr></table></body></html>`,
    }),
  })
  if (!response.ok) throw new Error(`Email provider returned ${response.status}`)
}
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const email = normalise(body.email).toLowerCase()
    const companyName = normalise(body.companyName, 120)
    const intent = body.intent === 'login' ? 'login' : 'signup'

    if (body.website) return NextResponse.json({ ok: true })
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
    if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: 'Email is temporarily unavailable' }, { status: 503 })
    if (!(await rateLimit(request, email))) {
      return NextResponse.json({ error: 'Please wait before requesting another link' }, { status: 429 })
    }

    const supabase = createAdminClient()
    const { data: userPage, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 })
    if (listError) throw listError
    const existingUser = userPage.users.find(user => user.email?.toLowerCase() === email)

    // Do not reveal whether an address has an account.
    if (intent === 'login' && !existingUser) return NextResponse.json({ ok: true })

    const { data, error } = await supabase.auth.admin.generateLink({ type: 'magiclink', email })
    if (error) throw error
    const userId = data.user?.id
    const tokenHash = data.properties?.hashed_token
    const verificationType = data.properties?.verification_type
    if (!userId || !tokenHash || !verificationType) throw new Error('Authentication provider did not create a link')

    const metadata = {
      ...(data.user.user_metadata || {}),
      boardbrief_access: true,
      source_site: 'deckbrief',
      ...(companyName ? { company_name: companyName } : {}),
    }
    const { error: metadataError } = await supabase.auth.admin.updateUserById(userId, { user_metadata: metadata })
    if (metadataError) throw metadataError

    await supabase.from('profiles').update({
      source_site: existingUser ? undefined : 'deckbrief',
      ...(companyName ? { company_name: companyName } : {}),
      updated_at: new Date().toISOString(),
    }).eq('id', userId)

    const link = new URL('/auth/confirm', SITE_URL)
    link.searchParams.set('token_hash', tokenHash)
    link.searchParams.set('type', verificationType)
    link.searchParams.set('next', '/app/dashboard')

    try {
      await sendMagicLink(email, link.toString())
    } catch (emailError) {
      if (!existingUser) await supabase.auth.admin.deleteUser(userId)
      throw emailError
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('BoardBrief magic-link request failed', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: 'Could not send a sign-in link right now' }, { status: 500 })
  }
}
