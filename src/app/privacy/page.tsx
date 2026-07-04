import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | BoardBrief',
  description: 'How BoardBrief collects, uses, and protects your personal data and board content. Operated by Two Cores Operations Ltd.',
}

const processors = [
  { name: 'Supabase', detail: 'Runs our database and authentication. Stores your account details, your saved updates, and any branding settings, and sends the magic link emails you use to sign in.' },
  { name: 'Anthropic', detail: 'Provides the Claude AI model that drafts the narrative in your updates. The metrics and notes you submit are sent to Anthropic only so your brief can be generated.' },
  { name: 'Stripe', detail: 'Processes subscription payments. Your card details go directly to Stripe and never touch our servers. We store only a Stripe customer reference and your subscription status.' },
  { name: 'Google', detail: 'We use Google Analytics 4 to understand how the site is used (pages viewed, approximate location, device and browser type). This relies on analytics cookies.' },
  { name: 'Netlify', detail: 'Hosts the site and processes submissions from our contact form and newsletter signup. Like any host, it keeps standard server logs that include IP addresses.' },
]

const rights = [
  { name: 'Access', detail: 'Ask for a copy of the personal data we hold about you.' },
  { name: 'Correction', detail: 'Ask us to fix personal data that is inaccurate or incomplete.' },
  { name: 'Deletion', detail: 'Ask us to delete your account and the personal data and content linked to it.' },
  { name: 'Restriction', detail: 'Ask us to limit how we process your data while a concern is resolved.' },
  { name: 'Portability', detail: 'Ask for the data you gave us in a portable, machine readable format.' },
  { name: 'Objection', detail: 'Object to processing we carry out on the basis of legitimate interests.' },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F4F1EB]">

      <nav className="max-w-[1200px] mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-[#C8102E]" />
          <Link href="/" className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] tracking-tight">
            BoardBrief
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/auth/login" className="font-[family-name:var(--font-data)] text-sm font-medium text-[#6B6456] hover:text-[#1A1A18] transition-colors">Login</Link>
          <Link href="/auth/signup" className="font-[family-name:var(--font-data)] text-sm font-semibold bg-[#1A1A18] text-white px-5 py-2.5 rounded hover:bg-[#C8102E] transition-colors">
            Start free
          </Link>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="h-[3px] bg-[#1A1A18] mb-0.5" />
        <div className="h-px bg-[#1A1A18]" />
      </div>

      <header className="max-w-[768px] mx-auto px-6 pt-16 pb-12">
        <p className="font-[family-name:var(--font-data)] text-[10px] font-bold text-[#C8102E] uppercase tracking-[0.2em] mb-4">
          Legal
        </p>
        <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-[#1A1A18] leading-tight mb-6">
          Privacy Policy
        </h1>
        <p className="font-[family-name:var(--font-body)] text-lg text-[#6B6456] leading-relaxed mb-6">
          BoardBrief exists to turn your numbers into a brief your board wants to read, not to collect data about you. This policy explains what we collect through deckbrief.com, why we collect it, who we share it with, and the choices you have.
        </p>
        <p className="font-[family-name:var(--font-data)] text-xs text-[#6B6456]">Last updated: 4 July 2026</p>
      </header>

      <main className="max-w-[768px] mx-auto px-6 pb-24">

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Who we are</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            BoardBrief is operated by Two Cores Operations Ltd, a company registered in England and Wales ("we", "us", "our"). We are the data controller for the personal data described in this policy.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            If you have any question about this policy or your data, reach us through the <Link href="/contact" className="text-[#C8102E] font-medium hover:underline">contact page</Link>.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">What we collect</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />

          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#1A1A18] mb-2">Account information</h3>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-6">
            When you sign up we collect your email address and, optionally, your company name. We use magic link sign in, so we never collect or store a password. Your account record also holds your subscription status and a Stripe customer reference if you subscribe to a paid plan.
          </p>

          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#1A1A18] mb-2">Content you provide</h3>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-6">
            To generate an update you enter company information such as your company name, reporting period, metrics (for example MRR, ARR, burn, runway, headcount, customers, churn, and NRR), and notes covering highlights, challenges, and asks. If you use custom branding, we also store the branding details you add, such as a company name, contact details, an accent colour, and a logo. This content is stored in our database against your account so your update history is available in your dashboard.
          </p>

          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#1A1A18] mb-2">Payment information</h3>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-6">
            Payments are handled by Stripe. Your card number goes directly to Stripe and is never seen or stored by us. We keep only the identifiers Stripe gives us and the status of your subscription.
          </p>

          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#1A1A18] mb-2">Usage data</h3>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-6">
            We use Google Analytics 4 to measure how the site is used, including pages viewed, approximate location, and device and browser information. Our hosting provider also keeps standard server logs, which include IP addresses.
          </p>

          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#1A1A18] mb-2">Newsletter and contact form</h3>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            If you join our newsletter, your email address is forwarded to our signup collector, which runs on Netlify Forms, and is used only to send you the newsletter. You can unsubscribe at any time. If you use the contact form, we receive the name, email address, and message you submit, also via Netlify Forms.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Your board content is confidential</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            The metrics and notes you submit are commercially sensitive, and we treat them that way. Your board content is processed only to generate your briefs. We never publish it, never share it with other customers, never use it for marketing, and never use it to train AI models.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            To draft the narrative in your update, the content you submit is sent to Anthropic's Claude API and used solely for that generation. The finished brief is yours. You download it and share it however you choose. We never contact your investors and we never access your contact lists.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Why we process your data</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            Under UK data protection law (UK GDPR and the Data Protection Act 2018) we rely on the following legal bases:
          </p>
          <ul className="list-disc pl-5 space-y-3 font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            <li><span className="font-semibold text-[#1A1A18]">Contract.</span> Providing the service you signed up for: your account, generating your updates, storing your history, and taking payment for paid plans.</li>
            <li><span className="font-semibold text-[#1A1A18]">Legitimate interests.</span> Understanding how the site is used, keeping the service secure, preventing abuse, and improving the product.</li>
            <li><span className="font-semibold text-[#1A1A18]">Consent.</span> Sending you the newsletter. You can withdraw consent at any time by unsubscribing.</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Who we share data with</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-8">
            We do not sell personal data. We share it only with the service providers we need to run BoardBrief, and only for the purposes below:
          </p>
          <div className="space-y-0">
            {processors.map((item, i) => (
              <div key={item.name} className={`border-t border-[#E5E0D5] py-6 ${i === processors.length - 1 ? 'border-b' : ''}`}>
                <div className="flex items-start gap-6">
                  <div className="shrink-0 w-32">
                    <span className="font-[family-name:var(--font-data)] text-sm font-semibold text-[#1A1A18] block">{item.name}</span>
                  </div>
                  <p className="font-[family-name:var(--font-body)] text-sm text-[#6B6456] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mt-8">
            We may also disclose data where the law requires it, for example in response to a valid legal request.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">International transfers</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            Some of the providers listed above process data outside the UK, including in the United States. Where that happens, transfers are protected by appropriate safeguards such as the UK Extension to the EU-US Data Privacy Framework or standard contractual clauses with the UK addendum.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">How long we keep data</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <ul className="list-disc pl-5 space-y-3 font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            <li>Account information and saved updates are kept for as long as your account is active. Plan limits may restrict how much history is visible on the free plan.</li>
            <li>If you try the product without an account, that anonymous demo data expires automatically after about two hours.</li>
            <li>Newsletter emails are kept until you unsubscribe.</li>
            <li>If you ask us to delete your account, we delete the personal data and content linked to it, except for records we must keep for legal or accounting reasons (for example invoices).</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Your rights</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-8">
            Under UK GDPR you have the following rights over your personal data:
          </p>
          <div className="space-y-0">
            {rights.map((item, i) => (
              <div key={item.name} className={`border-t border-[#E5E0D5] py-6 ${i === rights.length - 1 ? 'border-b' : ''}`}>
                <div className="flex items-start gap-6">
                  <div className="shrink-0 w-32">
                    <span className="font-[family-name:var(--font-data)] text-sm font-semibold text-[#1A1A18] block">{item.name}</span>
                  </div>
                  <p className="font-[family-name:var(--font-body)] text-sm text-[#6B6456] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mt-8">
            To exercise any of these rights, contact us through the <Link href="/contact" className="text-[#C8102E] font-medium hover:underline">contact page</Link> and we will respond within one month. You also have the right to complain to the Information Commissioner's Office (ico.org.uk) if you believe we have mishandled your data.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Cookies</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            We use essential cookies to keep you signed in to your account, and Google Analytics cookies to measure site usage as described above. You can block or delete cookies in your browser settings; blocking essential cookies will prevent sign in from working.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">Changes to this policy</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            If we change this policy, we will post the new version on this page and update the date at the top. If a change materially affects how we handle your data, we will take reasonable steps to bring it to your attention.
          </p>
        </section>

      </main>

      <footer className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="h-[2px] bg-[#1A1A18] mb-0.5" />
        <div className="h-px bg-[#1A1A18] mb-8" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-0.5 h-4 bg-[#C8102E]" />
            <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#6B6456]">BoardBrief</span>
          </div>
          <div className="flex items-center gap-6 font-[family-name:var(--font-data)] text-sm text-[#6B6456]">
            <Link href="/auth/login" className="hover:text-[#1A1A18] transition-colors">Login</Link>
            <Link href="/privacy" className="hover:text-[#1A1A18] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1A1A18] transition-colors">Terms</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
