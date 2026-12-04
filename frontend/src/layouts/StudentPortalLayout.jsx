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
        <div key={group.title}>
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
                      'flex items-center space-x-3 px-3.5 py-2.5 rounded-md text-sm transition-colors whitespace-nowrap',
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
    <div className="min-h-screen bg-slate-50/50 flex antialiased text-slate-900">
      {/* Desktop Sidebar matching main ERP Layout */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-white border-r border-slate-200 z-30">
        <div className="h-16 px-5 flex items-center border-b border-slate-200">
          <Link to="/portal" className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-md bg-slate-900 flex items-center justify-center text-white shrink-0">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base tracking-tight text-slate-900">EduPulse</span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 rounded-sm whitespace-nowrap">
                  Student Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate">Institutional Self-Service</p>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          {renderNavLinks()}
        </div>

        <div className="p-4 border-t border-slate-200 space-y-3 bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-md bg-slate-900 text-white flex items-center justify-center font-semibold text-xs shrink-0">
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
            className="w-full inline-flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-xs font-semibold text-slate-700 hover:text-rose-700 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden sm:flex items-center space-x-2 text-xs font-medium text-slate-500">
              <span>Student Workspace</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-900 font-semibold capitalize">
                {location.pathname === '/portal' ? 'Overview' : location.pathname.replace('/portal/', '').replace('-', ' ')}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              type="button"
              onClick={() => setIsOutboxOpen(true)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
              <span>Messages & Alerts</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="md:hidden inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-700 border border-slate-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4">
            {renderNavLinks(() => setMobileMenuOpen(false))}
          </div>
        )}

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </main>
      </div>

      <ClassroomCallOverlay />
      <CommunicationOutboxDrawer isOpen={isOutboxOpen} onClose={() => setIsOutboxOpen(false)} />
    </div>
  );
}
