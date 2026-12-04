import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { toast } from 'sonner';
import {
  GraduationCap,
  LayoutDashboard,
  Calendar,
  Award,
  CreditCard,
  Video,
  BookOpen,
  LogOut,
  Menu,
  X,
  Briefcase,
  MessageSquare,
  Sparkles,
  Receipt
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ClassroomCallOverlay } from '../components/classroom/ClassroomCallOverlay';
import { CommunicationOutboxDrawer } from '../components/communication/CommunicationOutboxDrawer';

export default function StudentPortalLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOutboxOpen, setIsOutboxOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navGroups = [
    {
      title: 'Academics & Learning',
      items: [
        { name: 'Dashboard', path: '/portal', exact: true, icon: LayoutDashboard },
        { name: 'My Schedule', path: '/portal/schedule', icon: Calendar },
        { name: 'Virtual Classroom', path: '/portal/classroom', icon: Video },
        { name: 'Faculty Notes', path: '/portal/materials', icon: BookOpen },
        { name: 'Academics / Grades', path: '/portal/academics', icon: Award },
      ],
    },
    {
      title: 'Fees & Campus Life',
      items: [
        { name: 'Fee Center', path: '/portal/fees', icon: CreditCard },
        { name: 'Fee Ledger (B2C)', path: '/portal/fee-ledger', icon: Receipt },
        { name: 'Placements & Drives', path: '/portal/placements', icon: Briefcase },
      ],
    },
  ];

  const renderNavLinks = (onNavigate) => (
    <div className="space-y-6">
      {navGroups.map((group) => (
        <div key={group.title} className="space-y-1.5">
          <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {group.title}
          </div>
          <div className="space-y-1">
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
                      'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap',
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    )
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex antialiased text-slate-800">
      {/* Desktop Left Sidebar (matches main ERP aesthetic) */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-white border-r border-slate-200/80 z-30">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-200/70">
          <Link to="/portal" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-sm shadow-indigo-200 group-hover:scale-105 transition-transform shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-slate-900">EduPulse</span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60 whitespace-nowrap">
                  Student Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium truncate">Self-Service Campus</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          {renderNavLinks()}
        </nav>

        <div className="p-4 border-t border-slate-200/70 space-y-3 bg-slate-50/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {user?.username ? user.username.charAt(0).toUpperCase() : 'S'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900 truncate">{user?.username || 'Student'}</div>
              <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">{user?.role || 'STUDENT'}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:text-rose-700 bg-white hover:bg-rose-50 border border-rose-200/70 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0">
        {/* Clean Top Utility Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>Academic Workspace</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-900 capitalize">
                {location.pathname === '/portal' ? 'Overview' : location.pathname.replace('/portal/', '').replace('-', ' ')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsOutboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>Notifications & Outbox</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 border border-rose-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 shadow-lg">
            {renderNavLinks(() => setMobileMenuOpen(false))}
          </div>
        )}

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Outlet />
        </main>
      </div>

      <ClassroomCallOverlay />
      <CommunicationOutboxDrawer isOpen={isOutboxOpen} onClose={() => setIsOutboxOpen(false)} />
    </div>
  );
}
