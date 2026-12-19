import Link from 'next/link'

export function BetaPausedNotice() {
  return (
    <div className="min-h-screen bg-[#F4F1EB] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] inline-flex items-center gap-2"
          >
            <span className="w-1 h-6 bg-[#C8102E] inline-block" />
            BoardBrief
          </Link>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E5E0D5] rounded-lg p-8 text-center">
          <p className="font-[family-name:var(--font-data)] text-[10px] font-bold text-[#C8102E] uppercase tracking-[0.2em] mb-3">
            Beta Status
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-3">
            BoardBrief beta is paused
          </h1>
          <p className="font-[family-name:var(--font-body)] text-sm text-[#6B6456] leading-relaxed mb-6">
            Account sign-in and interactive board update generation are currently paused.
            Our startup board guides and templates remain freely available to read.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/guides"
              className="w-full sm:w-auto font-[family-name:var(--font-data)] text-sm font-semibold bg-[#1A1A18] text-white px-5 py-2.5 rounded hover:bg-[#C8102E] transition-colors"
            >
              Read board guides
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto font-[family-name:var(--font-data)] text-sm font-medium text-[#6B6456] border border-[#E5E0D5] px-5 py-2.5 rounded hover:text-[#1A1A18] hover:border-[#1A1A18] transition-colors"
            >
              Back to home
            </Link>
          </div>

          <p className="font-[family-name:var(--font-data)] text-xs text-[#6B6456] mt-6">
            Questions?{' '}
            <Link href="/contact" className="text-[#C8102E] font-medium hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
