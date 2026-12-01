import { LegalPageShell } from './LegalPageShell';

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      title="Refund & Cancellation Policy"
      lastUpdated="December 1, 2026"
      subtitle="Clear rules for 14-day trials, subscription cancellations, and INR payment refunds."
    >
      <div>
        <h2 className="text-lg font-semibold text-white mb-2">1. 14-Day Free Trial</h2>
        <p>
          Every new institution starts with a 14-day trial with no upfront credit card charge. You may evaluate the
          platform and cancel at any time before upgrading to a paid subscription without incurring any fee.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">2. Subscription Cancellation</h2>
        <p>
          You may cancel your monthly or annual institutional subscription at any time from your billing settings
          or by emailing{' '}
          <a href="mailto:contact@edupulseerp.in" className="text-amber-300 underline">
            contact@edupulseerp.in
          </a>
          . Cancellations take effect at the end of the current billing cycle, and your workspace remains active
          through that period.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">3. Refund Eligibility</h2>
        <p>
          Duplicate charges, failed transactions debited by your bank, or verified billing errors are refunded
          100% to the original payment method within 5–7 business days via Razorpay. For first-time annual plans,
          full refund requests submitted within 7 days of initial payment are honored if no bulk migration or
          custom onboarding work has been completed.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">4. Institutional Fee Payments</h2>
        <p>
          Tuition, hostel, or examination fees paid by students/parents to an Institution through EduPulse are
          settled directly to the respective Institution&apos;s merchant account and are governed by that
          Institution&apos;s own fee refund policy.
        </p>
      </div>
    </LegalPageShell>
  );
}
