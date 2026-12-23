import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Mail,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useRegisterTenant } from '../hooks/useRegisterTenant';
import { toast } from 'sonner';

export interface RegisterInstitutionFormData {
  institutionName: string;
  adminEmail: string;
  adminName: string;
  adminPassword?: string;
}

interface RegisterInstitutionProps {
  onSubmit?: (data: RegisterInstitutionFormData) => void;
  isLoading?: boolean;
}

function toWorkspaceSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 28);
}

export default function RegisterInstitution({ onSubmit, isLoading }: RegisterInstitutionProps) {
  const navigate = useNavigate();
  const registerMutation = useRegisterTenant();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterInstitutionFormData>({
    defaultValues: {
      institutionName: '',
      adminEmail: '',
      adminName: '',
      adminPassword: '',
    },
  });

  const institutionNameValue = watch('institutionName') || '';
  const workspaceSlug = toWorkspaceSlug(institutionNameValue) || 'your-institution';
  const loading = isLoading ?? registerMutation.isPending;

  const handleFormSubmit = async (data: RegisterInstitutionFormData) => {
    setServerError(null);
    const cleaned: RegisterInstitutionFormData = {
      institutionName: data.institutionName.trim(),
      adminName: data.adminName.trim(),
      adminEmail: data.adminEmail.trim().toLowerCase(),
      ...(data.adminPassword?.trim() ? { adminPassword: data.adminPassword } : {}),
    };

    if (onSubmit) {
      onSubmit(cleaned);
      return;
    }

    try {
      const response = await registerMutation.mutateAsync(cleaned);
      toast.success(response.message || 'Institutional workspace provisioned successfully!');
      navigate('/register-success', { state: response });
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Failed to register institution';
      setServerError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-slate-50">
      {/* Left Brand Panel: Institutional Chalkboard Emerald */}
      <div
        className="w-full lg:w-5/12 xl:w-1/2 relative flex flex-col justify-between p-8 sm:p-12 xl:p-14 text-white overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #062118 0%, #0b3325 52%, #071d15 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(52, 211, 153, 0.35), transparent 45%), radial-gradient(circle at 80% 85%, rgba(16, 185, 129, 0.25), transparent 40%)',
          }}
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 bg-white/10 border border-emerald-400/30 p-1 flex items-center justify-center overflow-hidden">
              <img src="/logo.svg" alt="EduPulse Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-white">EduPulse</div>
              <div className="text-[11px] uppercase tracking-widest text-emerald-300/80 font-medium">
                Campus Operating System
              </div>
            </div>
          </Link>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
            <CheckCircle2 className="w-3.5 h-3.5" /> 14-Day Free Trial
          </span>
        </div>

        {/* Center Value Proposition & Workspace Preview */}
        <div className="relative z-10 my-10 lg:my-0 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 border border-emerald-500/25 px-3 py-1">
            EduPulse Institutional Cloud
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            One campus platform for admissions, academics, and finance.
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/75 leading-relaxed">
            Set up your institution&apos;s private EduPulse portal with student records,
            attendance, fee ledgers, exams, and role-based access ready from day one.
          </p>

          {/* Live Tenant Workspace Preview */}
          <div className="bg-black/25 border border-emerald-400/20 p-4 space-y-2 backdrop-blur-sm">
            <div className="text-[11px] uppercase tracking-wider text-emerald-300/80 font-semibold flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> Your EduPulse Portal URL
            </div>
            <div className="font-mono text-sm text-white truncate">
              https://<span className="text-emerald-300 font-semibold">{workspaceSlug}</span>.edupulseerp.in
            </div>
            <p className="text-xs text-emerald-100/60">
              Private campus data isolation, root administrator credentials, and immediate portal access.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-emerald-100/85">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Private campus data isolation</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Root administrator workspace</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Admissions, exams &amp; fee ledgers</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>14-day full-feature trial</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 pt-4 border-t border-emerald-500/20 flex items-center justify-between text-xs text-emerald-100/60">
          <span>EduPulse ERP • Built for Schools &amp; Universities</span>
          <span>TLS &amp; Row-Level Security</span>
        </div>
      </div>

      {/* Right Form Panel: High-Contrast Crisp White */}
      <div className="w-full lg:w-7/12 xl:w-1/2 bg-white flex flex-col justify-between p-6 sm:p-10 xl:p-14">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to website
          </Link>
          <div className="text-xs text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4">
              Log in to your tenant
            </Link>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto my-8">
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Register New Institution
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your school or university information to automatically provision your isolated tenant partition.
            </p>
          </div>

          {serverError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4" noValidate>
            {/* Institution Name */}
            <div className="space-y-1.5">
              <label htmlFor="institutionName" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Institution Name <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Building2 className="h-4 w-4" />
                </div>
                <Input
                  id="institutionName"
                  type="text"
                  placeholder="e.g. Apex Global University"
                  className="pl-10 h-11 bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:ring-emerald-700/20 rounded-none"
                  {...register('institutionName', {
                    required: 'Institution name is required',
                    minLength: { value: 3, message: 'Must be at least 3 characters' },
                  })}
                />
              </div>
              {errors.institutionName && (
                <p className="text-xs text-rose-600 font-medium">{errors.institutionName.message}</p>
              )}
            </div>

            {/* Admin Name */}
            <div className="space-y-1.5">
              <label htmlFor="adminName" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Administrator Full Name <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <Input
                  id="adminName"
                  type="text"
                  placeholder="e.g. Dr. Jane Doe"
                  className="pl-10 h-11 bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:ring-emerald-700/20 rounded-none"
                  {...register('adminName', {
                    required: 'Administrator name is required',
                    minLength: { value: 2, message: 'Must be at least 2 characters' },
                  })}
                />
              </div>
              {errors.adminName && (
                <p className="text-xs text-rose-600 font-medium">{errors.adminName.message}</p>
              )}
            </div>

            {/* Admin Email */}
            <div className="space-y-1.5">
              <label htmlFor="adminEmail" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Administrator Official Email <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <Input
                  id="adminEmail"
                  type="email"
                  placeholder="admin@institution.edu"
                  className="pl-10 h-11 bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:ring-emerald-700/20 rounded-none"
                  {...register('adminEmail', {
                    required: 'Official email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address format',
                    },
                  })}
                />
              </div>
              {errors.adminEmail && (
                <p className="text-xs text-rose-600 font-medium">{errors.adminEmail.message}</p>
              )}
            </div>

            {/* Optional Admin Password */}
            <div className="space-y-1.5">
              <label htmlFor="adminPassword" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Initial Admin Password <span className="text-[11px] normal-case text-slate-400 font-normal">(optional)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <Input
                  id="adminPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Leave blank to auto-generate"
                  className="pl-10 pr-10 h-11 bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:ring-emerald-700/20 rounded-none"
                  {...register('adminPassword', {
                    minLength: { value: 6, message: 'Password must be at least 6 characters if provided' },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.adminPassword && (
                <p className="text-xs text-rose-600 font-medium">{errors.adminPassword.message}</p>
              )}
            </div>

            {/* Submit Button — High-Contrast Emerald on White */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 mt-2 bg-emerald-900 hover:bg-emerald-800 text-white font-semibold rounded-none transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Provisioning Tenant Partition...
                </>
              ) : (
                <>
                  Complete Registration <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>

            <div className="pt-2 text-center text-xs text-slate-500">
              Need full guided setup with custom subdomain selection?{' '}
              <Link to="/onboard" className="font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4">
                Open Guided Onboarding
              </Link>
            </div>
          </form>
        </div>

        <div className="text-xs text-slate-400 flex items-center justify-between pt-4 border-t border-slate-100">
          <span>EduPulse ERP SaaS Control Plane</span>
          <span>Instant 14-Day Trial Activation</span>
        </div>
      </div>
    </div>
  );
}
