export default function BillingSettingsPage() {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#1A1A1A] mb-1">
        Billing
      </h2>
      <p className="text-sm text-[#6B7280] mb-8">
        BoardBrief is free while the product is in beta.
      </p>
      <div className="bg-[#F8F6F1] border border-[#E5E0D5] rounded p-6 max-w-[520px]">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E] mb-2">Beta access</p>
        <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A18] mb-3">£0 during beta</p>
        <p className="text-sm text-[#6B6456] leading-relaxed">
          No payment method is required and BoardBrief is not accepting subscriptions. If paid plans are introduced later, they will be optional and shown clearly before any charge.
        </p>
      </div>
    </div>
  )
}
