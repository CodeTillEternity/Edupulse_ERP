import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, ArrowRight, PlayCircle, CheckCircle2 } from 'lucide-react';
import MarketingLayout from '../../components/marketing/MarketingLayout';
import { Reveal } from '../../components/marketing/MotionPrimitives';
import axiosClient from '../../api/axiosClient';
import { toast } from 'sonner';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan') || '';

  const [institutionName, setInstitutionName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studentStrength, setStudentStrength] = useState('');
  const [planInterest, setPlanInterest] = useState(initialPlan);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axiosClient.post('/api/v1/public/leads', {
        institutionName,
        contactName,
        email,
        phone,
        studentStrength,
        planInterest,
        message,
      });
      setSubmitted(true);
      toast.success('Enquiry received! Our onboarding team will reach out shortly.');
    } catch {
      toast.error('Could not submit online right now. Please email contact@edupulseerp.in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MarketingLayout>
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-16 border-b border-zinc-800">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
            Contact
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] text-white max-w-2xl">
            Talk with the EduPulse team
          </h1>
          <p className="mt-5 text-lg text-zinc-400 max-w-xl leading-relaxed">
            Questions about institutional onboarding, INR pricing, or data
            migration? Submit your details below or start a 14-day trial environment.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <Reveal className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-2 border-t border-l border-zinc-800">
            <div className="border-r border-b border-zinc-800 p-8 sm:p-10">
              <div className="flex items-center gap-2.5 mb-3">
                <Mail className="w-4 h-4 text-zinc-400" />
                <h2 className="text-2xl font-medium text-white">
                  Sales &amp; Onboarding Enquiry
                </h2>
              </div>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                Share your institution name, approximate student strength, and
                preferred plan. Or email{' '}
                <a href="mailto:contact@edupulseerp.in" className="text-amber-300 underline">
                  contact@edupulseerp.in
                </a>
                .
              </p>

              {submitted ? (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-300 font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Enquiry submitted
                  </div>
                  <p className="text-sm text-zinc-300">
                    Thank you, {contactName}. Our institutional onboarding team will contact you at {email} within 1 business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Institution Name *"
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      placeholder="Official Email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <select
                      value={studentStrength}
                      onChange={(e) => setStudentStrength(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-600"
                    >
                      <option value="">Approx. Student Strength</option>
                      <option value="Up to 1,000">Up to 1,000 students</option>
                      <option value="1,001 - 5,000">1,001 – 5,000 students</option>
                      <option value="5,001 - 15,000">5,001 – 15,000 students</option>
                      <option value="15,000+">15,000+ students</option>
                    </select>
                    <select
                      value={planInterest}
                      onChange={(e) => setPlanInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-600"
                    >
                      <option value="">Plan of Interest</option>
                      <option value="14-Day Trial">14-Day Free Trial</option>
                      <option value="Starter (5k INR)">Starter (₹5,000/mo)</option>
                      <option value="Professional (15k INR)">Professional (₹15,000/mo)</option>
                      <option value="Enterprise (25k+ INR)">Enterprise (₹25,000+/mo)</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Modules or migration requirements (optional)"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-white text-zinc-950 text-sm sm:text-base font-medium hover:bg-zinc-200 transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Submitting...' : 'Request Institutional Callback'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="border-r border-b border-zinc-800 p-8 sm:p-10 flex flex-col justify-between bg-zinc-950/60">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <PlayCircle className="w-4 h-4 text-zinc-400" />
                  <h2 className="text-2xl font-medium text-white">
                    Evaluate on your own
                  </h2>
                </div>
                <p className="text-base text-zinc-400 leading-relaxed mb-8">
                  Provision an isolated 14-day trial workspace for your school or
                  college in seconds and explore the live ERP modules.
                </p>
              </div>
              <Link
                to="/start-trial"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-zinc-900 text-white border border-zinc-800 text-sm sm:text-base font-medium hover:bg-zinc-800 transition-colors"
              >
                Start 14-day trial
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </MarketingLayout>
  );
}
