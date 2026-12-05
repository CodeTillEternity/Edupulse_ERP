import { Component, Suspense, lazy } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import LandingPage from './pages/LandingPage';
import OnboardingFlow from './pages/OnboardingFlow';
import Layout from './components/Layout';
import { GlobalSearch } from './components/GlobalSearch';
import { VideoProvider } from './context/VideoContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from './components/ui/sonner';
import { Toaster as HotToaster } from 'react-hot-toast';
import { Button } from './components/ui/button';
import { useTenantTheme } from './hooks/useTenantTheme';

// Lazy-loaded secondary marketing pages
const PlatformPage = lazy(() => import('./pages/marketing/PlatformPage'));
const PricingPage = lazy(() => import('./pages/marketing/PricingPage'));
const SecurityPage = lazy(() => import('./pages/marketing/SecurityPage'));
const ContactPage = lazy(() => import('./pages/marketing/ContactPage'));
const DesktopPage = lazy(() => import('./pages/marketing/DesktopPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/marketing/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/marketing/TermsOfServicePage'));
const RefundPolicyPage = lazy(() => import('./pages/marketing/RefundPolicyPage'));

// Lazy-loaded ERP & Portal routes so public visitors don't pay full ERP bundle cost
const Dashboard = lazy(() => import('./pages/Dashboard'));
const StudentsList = lazy(() => import('./pages/StudentsList'));
const StudentProfile = lazy(() => import('./pages/StudentProfile'));
const DepartmentsList = lazy(() => import('./pages/DepartmentsList'));
const Attendance = lazy(() => import('./pages/Attendance'));
const FinanceDashboard = lazy(() => import('./pages/FinanceDashboard'));
const InstitutionsList = lazy(() => import('./pages/InstitutionsList'));
const CampusesList = lazy(() => import('./pages/CampusesList'));
const GuardiansList = lazy(() => import('./pages/GuardiansList'));
const AdminUsersList = lazy(() => import('./pages/AdminUsersList'));
const Admissions = lazy(() => import('./pages/Admissions'));
const Academics = lazy(() => import('./pages/Academics'));
const FacultySections = lazy(() => import('./pages/FacultySections'));
const PublicAdmissions = lazy(() => import('./pages/PublicAdmissions'));
const RegisterInstitution = lazy(() => import('./pages/RegisterInstitution'));
const RegistrationSuccess = lazy(() => import('./pages/RegistrationSuccess'));
const SubscriptionLockout = lazy(() => import('./pages/SubscriptionLockout'));
const SuperAdminDashboard = lazy(() => import('./pages/SuperAdminDashboard'));
const SaaSTenantDashboard = lazy(() => import('./pages/SaaSTenantDashboard'));
const TenantBillingSettings = lazy(() => import('./pages/TenantBillingSettings'));
const PaymentSuccess = lazy(() => import('./pages/PaymentSuccess'));
const PaymentCancelled = lazy(() => import('./pages/PaymentCancelled'));
const BillingDashboard = lazy(() => import('./pages/BillingDashboard'));
const EnrollStudent = lazy(() => import('./pages/Admissions/EnrollStudent'));
const SaaSBillingDashboard = lazy(() => import('./pages/Billing/BillingDashboard'));
const CheckoutSuccess = lazy(() => import('./pages/Billing/CheckoutSuccess'));
const CheckoutCancel = lazy(() => import('./pages/Billing/CheckoutCancel'));
const CourseManager = lazy(() => import('./pages/Academic/CourseManager'));
const ExamManager = lazy(() => import('./pages/Academic/ExamManager'));
const TranscriptViewer = lazy(() => import('./pages/Academic/TranscriptViewer'));
const TimetableManager = lazy(() => import('./pages/Operations/TimetableManager'));
const AttendanceTracker = lazy(() => import('./pages/Operations/AttendanceTracker'));
const LibraryManager = lazy(() => import('./pages/Operations/LibraryManager'));
const TransportManager = lazy(() => import('./pages/Operations/TransportManager'));
const FeeManager = lazy(() => import('./pages/Finance/FeeManager'));
const StudentLedger = lazy(() => import('./pages/Finance/StudentLedger'));
const LeaveManager = lazy(() => import('./pages/HR/LeaveManager'));
const PayrollDashboard = lazy(() => import('./pages/HR/PayrollDashboard'));
const InstitutionProfile = lazy(() => import('./pages/InstitutionProfile'));
const DataMigration = lazy(() => import('./pages/DataMigration').then((m) => ({ default: m.DataMigration })));
const ComplianceDashboard = lazy(() => import('./pages/ComplianceDashboard').then((m) => ({ default: m.ComplianceDashboard })));
const AuditLogs = lazy(() => import('./pages/AuditLogs').then((m) => ({ default: m.AuditLogs })));
const PublicVerification = lazy(() => import('./pages/PublicVerification'));
const StudentPortalLayout = lazy(() => import('./layouts/StudentPortalLayout'));
const StudentDashboard = lazy(() => import('./pages/Portal/StudentDashboard'));
const FeeCenter = lazy(() => import('./pages/Portal/FeeCenter'));
const StudentFeeLedger = lazy(() => import('./pages/Portal/StudentFeeLedger'));
const VirtualClassroom = lazy(() => import('./components/classroom/VirtualClassroom'));
const AcademicMaterialView = lazy(() => import('./components/materials/AcademicMaterialView'));
const ProfileRedirect = lazy(() => import('./components/ProfileRedirect').then((m) => ({ default: m.ProfileRedirect })));
const HostelManager = lazy(() => import('./pages/Enterprise/HostelManager'));
const ProcurementManager = lazy(() => import('./pages/Enterprise/ProcurementManager'));
const AssetManager = lazy(() => import('./pages/Enterprise/AssetManager'));
const ResearchManager = lazy(() => import('./pages/Enterprise/ResearchManager'));
const PlacementManager = lazy(() => import('./pages/Enterprise/PlacementManager'));
const AlumniManager = lazy(() => import('./pages/Enterprise/AlumniManager'));
const GovernanceOpsManager = lazy(() => import('./pages/Enterprise/GovernanceOpsManager'));
const AccountingScholarshipsManager = lazy(() => import('./pages/Enterprise/AccountingScholarshipsManager'));
const ExamOpsManager = lazy(() => import('./pages/Enterprise/ExamOpsManager'));
const SecurityOpsManager = lazy(() => import('./pages/Enterprise/SecurityOpsManager'));
const StudentExamPortal = lazy(() => import('./pages/Portal/StudentExamPortal'));

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-white">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-enterprise-navy border-t-transparent" />
  </div>
);

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught component error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 text-center">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-slate-900">Something went wrong.</h1>
            <p className="text-slate-600">The application encountered an unexpected error.</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function RoleProtectedRoute({ children, allowedRoles }: { children: ReactNode, allowedRoles: string[] }) {
  const user = useAuthStore((state) => state.user);
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }
  return <>{children}</>;
}

function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  if (isAuthenticated) {
    if (user?.role === 'STUDENT') {
      return <Navigate to="/portal" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

function DashboardRoute() {
  const user = useAuthStore((state) => state.user);
  if (user?.role === 'STUDENT') {
    return <Navigate to="/portal" replace />;
  }
  return <Dashboard />;
}

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center space-y-4">
    <h1 className="text-4xl font-bold text-slate-900">404 - Page Not Found</h1>
    <p className="text-slate-600">The page you are looking for doesn't exist or has been moved.</p>
    <Button onClick={() => window.location.href = '/'}>Go to Home</Button>
  </div>
);

const Forbidden = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center space-y-4">
    <h1 className="text-4xl font-bold text-slate-900">403 - Access Denied</h1>
    <p className="text-slate-600">You do not have permission to access this page.</p>
    <Button onClick={() => window.location.href = '/'}>Go to Home</Button>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  useTenantTheme();
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <VideoProvider>
            <GlobalSearch />
            <Suspense fallback={<RouteFallback />}>
            <Routes>
            <Route path="/login" element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            } />
            <Route path="/sign-in" element={<Navigate to="/login" replace />} />
            <Route path="/start-trial" element={<OnboardingFlow />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/desktop" element={<DesktopPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/register" element={<RegisterInstitution />} />
            <Route path="/register-success" element={<RegistrationSuccess />} />
            <Route path="/onboard" element={<OnboardingFlow />} />
            <Route path="/verify" element={<PublicVerification />} />
            <Route path="/verify/:token" element={<PublicVerification />} />
            <Route path="/subscription-lockout" element={<SubscriptionLockout />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-cancelled" element={<PaymentCancelled />} />
            <Route path="/admissions" element={<PublicAdmissions />} />
            <Route path="/admissions/enroll" element={<ProtectedRoute><EnrollStudent /></ProtectedRoute>} />
            <Route path="/academic/courses" element={<ProtectedRoute><CourseManager /></ProtectedRoute>} />
            <Route path="/academic/course-manager" element={<ProtectedRoute><CourseManager /></ProtectedRoute>} />
            <Route path="/academic/exams" element={<ProtectedRoute><ExamManager /></ProtectedRoute>} />
            <Route path="/academic/transcripts" element={<ProtectedRoute><TranscriptViewer /></ProtectedRoute>} />
            <Route path="/academic/classroom" element={<ProtectedRoute><VirtualClassroom /></ProtectedRoute>} />
            <Route path="/academic/materials" element={<ProtectedRoute><AcademicMaterialView /></ProtectedRoute>} />
            <Route path="/operations/timetable" element={<ProtectedRoute><TimetableManager /></ProtectedRoute>} />
            <Route path="/operations/attendance" element={<ProtectedRoute><AttendanceTracker /></ProtectedRoute>} />
            <Route path="/operations/library" element={<ProtectedRoute><LibraryManager /></ProtectedRoute>} />
            <Route path="/operations/transport" element={<ProtectedRoute><TransportManager /></ProtectedRoute>} />
            <Route path="/finance/fees" element={<ProtectedRoute><FeeManager /></ProtectedRoute>} />
            <Route path="/finance/ledger" element={<ProtectedRoute><StudentLedger /></ProtectedRoute>} />
            <Route path="/finance/tuition-collection" element={<ProtectedRoute><StudentFeeLedger /></ProtectedRoute>} />
            <Route path="/hr/leaves" element={<ProtectedRoute><LeaveManager /></ProtectedRoute>} />
            <Route path="/hr/payroll" element={<ProtectedRoute><PayrollDashboard /></ProtectedRoute>} />
            <Route path="/billing" element={<ProtectedRoute><SaaSBillingDashboard /></ProtectedRoute>} />
            <Route path="/billing/success" element={<ProtectedRoute><CheckoutSuccess /></ProtectedRoute>} />
            <Route path="/billing/cancel" element={<ProtectedRoute><CheckoutCancel /></ProtectedRoute>} />
            <Route path="/403" element={<Forbidden />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardRoute />} />
              <Route path="profile" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><ProfileRedirect /></RoleProtectedRoute>} />
              <Route path="students" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><StudentsList /></RoleProtectedRoute>} />
              <Route path="students/:id" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><StudentProfile /></RoleProtectedRoute>} />
              <Route path="departments" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><DepartmentsList /></RoleProtectedRoute>} />
              <Route path="attendance" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT']}><Attendance /></RoleProtectedRoute>} />
              <Route path="operations/timetable" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><TimetableManager /></RoleProtectedRoute>} />
              <Route path="operations/attendance" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><AttendanceTracker /></RoleProtectedRoute>} />
              <Route path="operations/library" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'LIBRARIAN', 'FACULTY']}><LibraryManager /></RoleProtectedRoute>} />
              <Route path="operations/transport" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'TRANSPORT_MANAGER', 'FACULTY']}><TransportManager /></RoleProtectedRoute>} />
              <Route path="finance" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'STUDENT', 'PARENT']}><FinanceDashboard /></RoleProtectedRoute>} />
              <Route path="finance/fees" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER']}><FeeManager /></RoleProtectedRoute>} />
              <Route path="finance/structures" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER']}><FeeManager /></RoleProtectedRoute>} />
              <Route path="finance/ledger" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER']}><StudentLedger /></RoleProtectedRoute>} />
              <Route path="fees/ledger" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER']}><StudentLedger /></RoleProtectedRoute>} />
              <Route path="hr/leaves" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'HR_MANAGER']}><LeaveManager /></RoleProtectedRoute>} />
              <Route path="hr/payroll" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'HR_MANAGER']}><PayrollDashboard /></RoleProtectedRoute>} />
              <Route path="enterprise/hostels" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><HostelManager /></RoleProtectedRoute>} />
              <Route path="enterprise/procurement" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE']}><ProcurementManager /></RoleProtectedRoute>} />
              <Route path="enterprise/assets" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE']}><AssetManager /></RoleProtectedRoute>} />
              <Route path="enterprise/research" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><ResearchManager /></RoleProtectedRoute>} />
              <Route path="enterprise/placements" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT']}><PlacementManager /></RoleProtectedRoute>} />
              <Route path="enterprise/alumni" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><AlumniManager /></RoleProtectedRoute>} />
              <Route path="enterprise/governance" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'FINANCE', 'HR_MANAGER']}><GovernanceOpsManager /></RoleProtectedRoute>} />
              <Route path="enterprise/accounting" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER']}><AccountingScholarshipsManager /></RoleProtectedRoute>} />
              <Route path="enterprise/exam-ops" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'ACADEMIC_ADMIN', 'FACULTY']}><ExamOpsManager /></RoleProtectedRoute>} />
              <Route path="enterprise/security-ops" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><SecurityOpsManager /></RoleProtectedRoute>} />
              <Route path="institutions" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}><InstitutionsList /></RoleProtectedRoute>} />
              <Route path="institution-profile" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><InstitutionProfile /></RoleProtectedRoute>} />
              <Route path="migration" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><DataMigration /></RoleProtectedRoute>} />
              <Route path="data-migration" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><DataMigration /></RoleProtectedRoute>} />
              <Route path="compliance" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><ComplianceDashboard /></RoleProtectedRoute>} />
              <Route path="audit-logs" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}><AuditLogs /></RoleProtectedRoute>} />
              <Route path="campuses" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}><CampusesList /></RoleProtectedRoute>} />
              <Route path="admissions" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><Admissions /></RoleProtectedRoute>} />
              <Route path="admissions/enroll" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><EnrollStudent /></RoleProtectedRoute>} />
              <Route path="enroll" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><EnrollStudent /></RoleProtectedRoute>} />
              <Route path="attendance/oversight" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT']}><Attendance /></RoleProtectedRoute>} />
              <Route path="academics" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><Academics /></RoleProtectedRoute>} />
              <Route path="academic/courses" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY']}><CourseManager /></RoleProtectedRoute>} />
              <Route path="academic/exams" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'ACADEMIC_ADMIN', 'FACULTY']}><ExamManager /></RoleProtectedRoute>} />
              <Route path="academic/transcripts" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'ACADEMIC_ADMIN', 'FACULTY', 'STUDENT']}><TranscriptViewer /></RoleProtectedRoute>} />
              <Route path="transcripts" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'ACADEMIC_ADMIN', 'FACULTY', 'STUDENT']}><TranscriptViewer /></RoleProtectedRoute>} />
              <Route path="academic/classroom" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><VirtualClassroom /></RoleProtectedRoute>} />
              <Route path="classroom" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><VirtualClassroom /></RoleProtectedRoute>} />
              <Route path="academic/materials" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><AcademicMaterialView /></RoleProtectedRoute>} />
              <Route path="materials" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><AcademicMaterialView /></RoleProtectedRoute>} />
              <Route path="tuition-collection" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><StudentFeeLedger /></RoleProtectedRoute>} />
              <Route path="tuition-ledger" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><StudentFeeLedger /></RoleProtectedRoute>} />
              <Route path="finance/tuition" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><StudentFeeLedger /></RoleProtectedRoute>} />
              <Route path="finance/tuition-collection" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT', 'PARENT', 'FINANCE']}><StudentFeeLedger /></RoleProtectedRoute>} />
              <Route path="sections" element={<RoleProtectedRoute allowedRoles={['FACULTY']}><FacultySections /></RoleProtectedRoute>} />
              <Route path="guardians" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><GuardiansList /></RoleProtectedRoute>} />
              <Route path="admin/users" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><AdminUsersList /></RoleProtectedRoute>} />
              <Route path="billing" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}><BillingDashboard /></RoleProtectedRoute>} />
              <Route path="billing/settings" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}><TenantBillingSettings /></RoleProtectedRoute>} />
              <Route path="super-admin" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}><SuperAdminDashboard /></RoleProtectedRoute>} />
              <Route path="saas-admin" element={<RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}><SaaSTenantDashboard /></RoleProtectedRoute>} />
            </Route>
            <Route
              path="/billing/settings"
              element={
                <ProtectedRoute>
                  <RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                    <Layout />
                  </RoleProtectedRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<TenantBillingSettings />} />
            </Route>
            <Route
              path="/portal"
              element={
                <ProtectedRoute>
                  <RoleProtectedRoute allowedRoles={['STUDENT', 'SUPER_ADMIN', 'ADMIN']}>
                    <StudentPortalLayout />
                  </RoleProtectedRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<StudentDashboard />} />
              <Route path="exams" element={<StudentExamPortal />} />
              <Route path="schedule" element={<TimetableManager />} />
              <Route path="classroom" element={<VirtualClassroom />} />
              <Route path="materials" element={<AcademicMaterialView />} />
              <Route path="academics" element={<TranscriptViewer />} />
              <Route path="fees" element={<FeeCenter />} />
              <Route path="fee-ledger" element={<StudentFeeLedger />} />
              <Route path="placements" element={<PlacementManager />} />
            </Route>
            <Route
              path="/super-admin"
              element={
                <ProtectedRoute>
                  <RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                    <Layout />
                  </RoleProtectedRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<SuperAdminDashboard />} />
            </Route>
            <Route
              path="/saas-admin"
              element={
                <ProtectedRoute>
                  <RoleProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                    <Layout />
                  </RoleProtectedRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<SaaSTenantDashboard />} />
            </Route>
            <Route path="/" element={<LandingPage />} />
            <Route path="/www" element={<LandingPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </VideoProvider>
        </Router>
        <Toaster position="top-right" richColors />
        <HotToaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#0f172a',
              color: '#f8fafc',
              fontSize: '12px',
              borderRadius: '8px',
              border: '1px solid #334155',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;