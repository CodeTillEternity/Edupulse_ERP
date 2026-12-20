import { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useInstitutionStore } from '../store/useInstitutionStore';
import { useConnectivity } from '../hooks/useConnectivity';
import { useDesktopZoom } from '../hooks/useDesktopZoom';
import { OfflineSyncBadge } from '../components/OfflineSyncBadge';
import { toast } from 'sonner';
import {
  GraduationCap,
  LayoutDashboard,
  Calendar,
  Award,
  CreditCard,
  Receipt,
  FileCheck2,
  LogOut,
  Menu,
  X,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItem {
  name: string;
  path: string;
  exact?: boolean;
  icon: LucideIcon;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export default function StudentPortalLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { institution } = useInstitutionStore();
  const { status: connStatus, checkNow } = useConnectivity();
  const { zoom, zoomIn, zoomOut, resetZoom } = useDesktopZoom();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navGroups: NavGroup[] = [
    {
      title: 'Academics & Exams',
      items: [
        { name: 'Dashboard', path: '/portal', exact: true, icon: LayoutDashboard },
        { name: 'Give Exam', path: '/portal/exams', icon: FileCheck2 },
        { name: 'Academics / Grades', path: '/portal/academics', icon: Award },
        { name: 'My Schedule', path: '/portal/schedule', icon: Calendar },
      ],
    },
    {
      title: 'Finance & Ledger',
      items: [
        { name: 'Fee Center', path: '/portal/fees', icon: CreditCard },
        { name: 'Fee Ledger', path: '/portal/fee-ledger', icon: Receipt },
      ],
    },
  ];

  const renderNavLinks = (onNavigate?: () => void) => (
    <div className="space-y-6">
      {navGroups.map((group) => (
        <div key={group.title} className="mb-6">
          <div className="px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            {group.title}
          </div>
          <nav className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.exact}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center space-x-3 px-3.5 py-2.5 rounded-none transition-colors whitespace-nowrap text-sm',
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                    )
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* Desktop Sidebar matching main Layout.tsx */}
      <aside className="hidden md:flex md:w-64 lg:w-72 md:flex-col bg-white border-r border-slate-200">
        <div className="h-16 flex items-center px-5 border-b border-slate-200 gap-3">
          <Link to="/portal" className="flex items-center gap-3 min-w-0">
            {institution.logoUrl ? (
              <img src={institution.logoUrl} alt={institution.name || 'EduPulse'} className="w-8 h-8 object-contain shrink-0" />
            ) : (
              <div className="w-8 h-8 rounded-none bg-slate-900 text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-900 truncate">EduPulse</span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                  Student Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate">{institution.name || 'Exams & Info Ledger'}</p>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          {renderNavLinks()}
        </div>

        <div className="p-4 border-t border-slate-200 bg-white space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-none bg-slate-900 text-white flex items-center justify-center font-semibold text-xs shrink-0">
              {user?.username ? user.username.charAt(0).toUpperCase() : 'S'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-slate-900 truncate">{user?.username || 'Student'}</div>
              <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">{user?.role || 'STUDENT'}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center space-x-2 px-3 py-2 rounded-none text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area matching main Layout.tsx */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-none text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-medium',
                  connStatus === 'connected'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                )}
              >
                <span className={cn('w-1.5 h-1.5 rounded-full', connStatus === 'connected' ? 'bg-emerald-500' : 'bg-rose-500')} />
                {connStatus === 'connected' ? 'Online' : 'Backend Disconnected'}
              </span>
              {connStatus !== 'connected' && (
                <button type="button" onClick={checkNow} className="text-xs underline text-slate-600 hover:text-slate-900">
                  Retry
                </button>
              )}
              <OfflineSyncBadge />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center border border-slate-200 rounded-none bg-white px-2 py-1 text-xs text-slate-600 gap-1.5">
              <button type="button" onClick={zoomOut} className="hover:text-slate-900" title="Zoom out">
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={resetZoom} className="font-mono font-medium px-1 hover:text-slate-900">
                {Math.round(zoom * 100)}%
              </button>
              <button type="button" onClick={zoomIn} className="hover:text-slate-900" title="Zoom in">
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="md:hidden inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-none text-xs font-medium text-slate-700 border border-slate-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 overflow-y-auto">
            {renderNavLinks(() => setMobileMenuOpen(false))}
          </div>
        )}

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
