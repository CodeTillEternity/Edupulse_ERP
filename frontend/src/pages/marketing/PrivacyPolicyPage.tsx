import { LegalPageShell } from './LegalPageShell';

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      lastUpdated="December 1, 2026"
      subtitle="How EduPulse collects, processes, isolates, and protects institutional and student data."
    >
      <div>
        <h2 className="text-lg font-semibold text-white mb-2">1. Institutional Data Ownership</h2>
        <p>
          Each school, college, or university (&quot;Institution&quot;) retains full ownership of all student,
          guardian, faculty, academic, attendance, and financial records entered into EduPulse. EduPulse acts
          strictly as a data processor on behalf of the subscribing Institution.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">2. Information We Collect</h2>
        <p>
          We collect account registration details (institution name, administrator name, email address, phone
          number), institutional records uploaded by authorized staff, and technical telemetry needed for security,
          audit logging, and service reliability. Payment transactions are processed securely via Razorpay; EduPulse
          does not store raw card numbers or UPI PINs.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">3. Multi-Tenant Isolation &amp; Security</h2>
        <p>
          Institutional workspaces are logically isolated using tenant-scoped identifiers, JWT cryptographic tenant
          binding, and database row-level security controls. Access is restricted by role-based permissions.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">4. Data Retention &amp; Deletion</h2>
        <p>
          Active institutional data is retained for the duration of the subscription and applicable statutory
          retention periods. Upon written request from an authorized institutional administrator to{' '}
          <a href="mailto:contact@edupulseerp.in" className="text-amber-300 underline">
            contact@edupulseerp.in
          </a>
          , tenant data can be exported and scheduled for deletion within 30 days.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-2">5. Contact</h2>
        <p>
          For privacy inquiries or data protection requests, contact{' '}
          <a href="mailto:contact@edupulseerp.in" className="text-amber-300 underline">
            contact@edupulseerp.in
          </a>
          .
        </p>
      </div>
    </LegalPageShell>
  );
}
