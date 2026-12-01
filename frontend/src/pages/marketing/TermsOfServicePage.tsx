import { LegalPageShell } from './LegalPageShell';

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      title="Terms of Service"
      lastUpdated="December 1, 2026"
      subtitle="Terms governing access to and use of the EduPulse Institutional ERP platform and desktop software."
    >
      <div>
        <h2 className="text-lg font-semibold text-white mb-2">1. Acceptance of Terms</h2>
        <p>
          By creating an institutional workspace, starting a 14-day trial, or subscribing to a paid plan on
          EduPulse (edupulseerp.in), you agree to these Terms on behalf of your Institution and represent that
          you have authority to bind your Institution.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">2. Subscriptions, Trials &amp; Student Limits</h2>
        <p>
          New workspaces receive a 14-day trial. Paid plans (Starter up to 1,000 students at ₹5,000/month,
          Professional up to 5,000 students at ₹15,000/month, and Enterprise for 15,000+ students at ₹25,000/month
          or custom agreement) are billed in Indian Rupees (INR) plus applicable taxes.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">3. Acceptable Use &amp; Account Security</h2>
        <p>
          Institutions are responsible for safeguarding administrator credentials, assigning accurate user roles,
          and complying with applicable Indian education and data protection laws. Unauthorized scraping,
          cross-tenant probing, or credential sharing is prohibited.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">4. Availability &amp; Support</h2>
        <p>
          EduPulse targets high availability for cloud workspaces and provides implementation and technical support
          via{' '}
          <a href="mailto:contact@edupulseerp.in" className="text-amber-300 underline">
            contact@edupulseerp.in
          </a>
          .
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">5. Governing Law</h2>
        <p>
          These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive
          jurisdiction of the competent courts in India.
        </p>
      </div>
    </LegalPageShell>
  );
}
