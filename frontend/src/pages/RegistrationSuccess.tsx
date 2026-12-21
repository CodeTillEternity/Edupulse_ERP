import { useState, useMemo } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  Building2,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  LogIn,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';

interface RegistrationSuccessLocationState {
  tenantId?: string;
  institutionName?: string;
  adminEmail?: string;
  trialEndDate?: string;
  status?: string;
}

export default function RegistrationSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const state = (location.state as RegistrationSuccessLocationState) || {};
  const query = new URLSearchParams(location.search);

  const tenantId = state.tenantId || query.get('tenantId') || 'apex-univ-demo';
  const institutionName = state.institutionName || query.get('institutionName') || 'Your Institution';
  const adminEmail = state.adminEmail || query.get('adminEmail') || 'admin@institution.edu';

  const trialEndDateRaw = state.trialEndDate || query.get('trialEndDate');
  const [defaultTrialDate] = useState<Date>(() => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000));
  const formattedTrialDate = useMemo(() => {
    try {
      const date = trialEndDateRaw ? new Date(trialEndDateRaw) : defaultTrialDate;
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return '14 days from registration';
    }
  }, [trialEndDateRaw, defaultTrialDate]);

  const copyTenantId = () => {
    navigator.clipboard.writeText(tenantId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-none bg-emerald-900 text-emerald-300 border border-emerald-700 mb-3 shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Workspace Provisioned
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            <span className="text-slate-900 font-semibold">{institutionName}</span> is live with isolated tenant storage.
          </p>
        </div>

        <Card className="bg-white border-slate-200 shadow-lg text-slate-900 rounded-none overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-500" />

          <CardHeader className="text-center pb-4 border-b border-slate-100">
            <div className="inline-flex items-center justify-center gap-1.5 mx-auto px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              SaaS Partition Active
            </div>
            <CardTitle className="text-2xl font-bold text-slate-900">
              14-Day Free Trial Activated
            </CardTitle>
            <CardDescription className="text-slate-500 text-sm">
              Your institution is initialized with dedicated multi-tenant isolation and administrative roles.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 pt-6">
            {/* Trial Window Highlight */}
            <div className="rounded-none bg-emerald-50/70 border border-emerald-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-none bg-emerald-900 text-emerald-200">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-800 font-semibold">
                    Trial End Date
                  </div>
                  <div className="text-sm font-semibold text-slate-900">{formattedTrialDate}</div>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-900 text-white">
                Active
              </span>
            </div>

            {/* Tenant Partition Details */}
            <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-none p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-slate-400" /> Institution
                </span>
                <span className="font-semibold text-slate-900 text-right">{institutionName}</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-400" /> Admin Email
                </span>
                <span className="font-mono text-xs text-emerald-800 font-medium">{adminEmail}</span>
              </div>

              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 block">Tenant Identifier</span>
                  <span className="font-mono text-xs text-slate-900 font-semibold">{tenantId}</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={copyTenantId}
                  className="bg-white border-slate-300 hover:bg-slate-100 text-slate-700 h-8 px-2.5 text-xs flex items-center gap-1.5 rounded-none cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy ID
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="text-xs text-slate-500 text-center space-y-1">
              <p>You can now sign in using your administrator credentials.</p>
              <p className="text-slate-400">
                If you left the password blank, check your administrator inbox or provisioning logs for the generated password.
              </p>
            </div>
          </CardContent>

          <CardFooter className="pt-2 pb-6 flex flex-col gap-3">
            <Button
              onClick={() =>
                navigate(`/login?username=${encodeURIComponent(adminEmail)}&role=ADMIN`)
              }
              className="w-full h-11 bg-emerald-900 hover:bg-emerald-800 text-white font-semibold rounded-none transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" /> Proceed to Login <ArrowRight className="w-4 h-4" />
            </Button>

            <Link to="/" className="text-xs text-slate-500 hover:text-slate-900 text-center">
              Return to EduPulse Home
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
