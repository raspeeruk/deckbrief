import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | BoardBrief',
  description: 'The terms that govern your use of BoardBrief, the AI investor update generator operated by Two Cores Operations Ltd.',
}

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="font-[family-name:var(--font-body)] text-lg text-[#6B6456] leading-relaxed mb-6">
          These terms are the agreement between you and Two Cores Operations Ltd, a company registered in England and Wales, for your use of BoardBrief at deckbrief.com. By creating an account or using the service, you agree to them. If you are using BoardBrief on behalf of a company, you confirm you have authority to accept these terms for that company.
        </p>
        <p className="font-[family-name:var(--font-data)] text-xs text-[#6B6456]">Last updated: 4 July 2026</p>
      </header>

      <main className="max-w-[768px] mx-auto px-6 pb-24">

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">1. The service</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            BoardBrief turns the company information you provide (metrics such as MRR, ARR, burn, runway, headcount, customers, churn, and NRR, plus notes on highlights, challenges, and asks) into a formatted investor or board update. AI drafts the narrative sections, you review and adjust the result, and you export it as a PDF. Saved updates are available in your dashboard, subject to your plan's limits.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            We are constantly improving BoardBrief, so features may change over time. We will not materially reduce the core functionality of a paid plan during a period you have already paid for.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">2. Your account</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            You sign in with a magic link sent to your email address, so keeping that email account secure is essential. You are responsible for all activity under your BoardBrief account and for making sure the information you give us is accurate and kept up to date.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            You must be at least 18 to use BoardBrief. Tell us straight away through the <Link href="/contact" className="text-[#C8102E] font-medium hover:underline">contact page</Link> if you believe your account has been accessed without permission.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">3. Plans, trials, and billing</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <ul className="list-disc pl-5 space-y-3 font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            <li><span className="font-semibold text-[#1A1A18]">Free plan.</span> Includes a limited number of updates per month, exports that carry BoardBrief branding, and limited update history, as described on our pricing section. We may adjust free plan limits from time to time.</li>
            <li><span className="font-semibold text-[#1A1A18]">Paid plans.</span> Pro and Team are monthly subscriptions. Current prices are shown on the site and confirmed at checkout before you pay. Payments are processed by Stripe.</li>
            <li><span className="font-semibold text-[#1A1A18]">Trials.</span> Where we offer a free trial, its length is shown at signup and no card is required to start. If you do not subscribe by the end of the trial, your account continues on free plan limits.</li>
            <li><span className="font-semibold text-[#1A1A18]">Renewal and cancellation.</span> Subscriptions renew automatically each month until cancelled. You can cancel at any time from your billing settings; you keep access to paid features until the end of the period you have paid for. Except where the law requires otherwise, payments already made are not refunded for partial periods.</li>
            <li><span className="font-semibold text-[#1A1A18]">Price changes.</span> We may change prices with reasonable advance notice. Changes take effect from your next billing period, and you can cancel before they apply.</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">4. Acceptable use</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            You agree not to:
          </p>
          <ul className="list-disc pl-5 space-y-3 font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            <li>use the service for anything unlawful, or submit content that is unlawful or that infringes anyone's rights;</li>
            <li>submit content you do not have the right to use;</li>
            <li>attempt to gain unauthorised access to the service, other users' data, or our systems;</li>
            <li>interfere with the operation of the service, including overloading it or circumventing usage limits;</li>
            <li>copy, resell, or offer the service to third parties as your own, or reverse engineer it except where the law allows;</li>
            <li>use automated tools to scrape the service or generate updates at abusive volume.</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">5. Your content and confidentiality</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            You keep all rights to the content you submit and to the briefs generated from it. You grant us a limited licence to host and process that content solely to provide the service to you, including sending it to our AI provider (Anthropic) to draft your narrative.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            We understand that board metrics and notes are commercially sensitive. We treat the content you submit as confidential: we do not publish it, share it with other customers, use it for marketing, or use it to train AI models, and we disclose it only to the service providers needed to run BoardBrief or where the law requires. More detail is in our <Link href="/privacy" className="text-[#C8102E] font-medium hover:underline">privacy policy</Link>.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">6. AI-generated output</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            BoardBrief drafts narrative from the data you supply using AI. Like any AI output, it can contain errors, omissions, or phrasing you would not choose yourself. Generated briefs are provided for information only and are not financial, legal, accounting, or investment advice.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            You are responsible for reviewing and approving every brief before you share it with your board, investors, or anyone else, and for the accuracy of the underlying numbers you enter. What you send to your investors is your communication, not ours.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">7. Our intellectual property</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            The BoardBrief service, including its software, design, templates, and branding, belongs to us or our licensors. These terms give you the right to use the service; they do not transfer any ownership in it. Feedback you send us may be used to improve the product without obligation to you.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">8. Availability</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            We work to keep BoardBrief available and fast, but we provide it on an "as is" and "as available" basis and do not guarantee uninterrupted or error free operation. We may suspend the service temporarily for maintenance or to protect its security. We recommend keeping your own copies of exported briefs.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">9. Liability</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            Nothing in these terms excludes or limits liability that cannot be excluded or limited under the law of England and Wales, including liability for death or personal injury caused by negligence, or for fraud.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            Subject to that, we are not liable for indirect or consequential losses, loss of profits, loss of revenue, loss of business opportunity, or loss of data arising from your use of the service, including decisions made by you, your board, or your investors in reliance on a generated brief.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            Our total liability to you for all claims arising out of or in connection with the service is capped at the fees you paid us in the 12 months before the event giving rise to the claim.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">10. Termination</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed mb-4">
            You can stop using BoardBrief at any time, and you can ask us to delete your account through the <Link href="/contact" className="text-[#C8102E] font-medium hover:underline">contact page</Link>. We may suspend or terminate your access if you materially breach these terms, if your use creates risk or legal exposure for us, or if we discontinue the service (in which case we will give you reasonable notice).
          </p>
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            On termination your right to use the service ends and access to saved updates ends with it, so export anything you want to keep first. Sections of these terms that by their nature should survive (including confidentiality, intellectual property, and liability) survive termination.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">11. Changes to these terms</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            We may update these terms from time to time. The current version will always be on this page with the date at the top. For material changes we will take reasonable steps to notify you, for example by email or a notice on the site. Continuing to use BoardBrief after a change takes effect means you accept the updated terms.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-2">12. Governing law</h2>
          <div className="h-0.5 w-12 bg-[#C8102E] mb-8" />
          <p className="font-[family-name:var(--font-body)] text-[#6B6456] leading-relaxed">
            These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from them or from your use of the service. If any part of these terms is found unenforceable, the rest remains in effect.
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
