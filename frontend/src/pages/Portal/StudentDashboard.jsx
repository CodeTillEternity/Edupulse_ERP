import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getPortalDashboard } from '../../api/portalService';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { useInstitutionStore } from '../../store/useInstitutionStore';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Award,
  AlertTriangle,
  CreditCard,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Video,
  Download,
  Printer,
  Building2,
  Briefcase,
  Sparkles,
  CheckSquare,
  Square
} from 'lucide-react';
import { toast } from 'sonner';

export default function StudentDashboard() {
  const { institution } = useInstitutionStore();
  const [studyTasks, setStudyTasks] = useState([
    { id: 1, label: 'Review lecture notes & upcoming lab prep', done: false },
    { id: 2, label: 'Check semester fee ledger & receipts', done: false },
    { id: 3, label: 'Explore open campus placement drives', done: false },
  ]);

  const { data: dashboard, isLoading, isError, error } = useQuery({
    queryKey: ['portal-dashboard'],
    queryFn: getPortalDashboard,
    staleTime: 60000,
  });

  const { data: openJobs = [] } = useQuery({
    queryKey: ['student-portal-jobs'],
    queryFn: enterpriseModulesService.listJobs,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-slate-500">Loading your academic dashboard...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center max-w-xl mx-auto my-8">
        <AlertTriangle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-rose-900">Unable to load dashboard</h3>
        <p className="text-sm text-rose-600 mt-1">
          {error?.response?.data?.message || error?.message || 'Could not retrieve your student metrics.'}
        </p>
      </div>
    );
  }

  const {
    studentName = 'Student',
    enrollmentNumber = 'N/A',
    batchName = 'N/A',
    departmentName = 'N/A',
    cumulativeGpa = 0.0,
    todayClasses = [],
    unpaidInvoices = [],
    totalUnpaidAmount = 0,
  } = dashboard || {};

  const formattedGpa = Number(cumulativeGpa || 0).toFixed(2);
  const formattedUnpaid = Number(totalUnpaidAmount || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  const toggleTask = (id) => {
    setStudyTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const exportSemesterSummaryCsv = () => {
    const rows = [
      ['STUDENT ACADEMIC & TIMETABLE SNAPSHOT', '', '', ''],
      ['Institution', institution.name || 'Central University System', '', ''],
      ['Student Name', studentName, '', ''],
      ['Enrollment Number', enrollmentNumber, '', ''],
      ['Batch Cohort', batchName, '', ''],
      ['Department', departmentName, '', ''],
      ['Cumulative GPA', formattedGpa, '', ''],
      ['Outstanding Dues', `INR ${formattedUnpaid}`, '', ''],
      ['', '', '', ''],
      ['Course Code', 'Course Title', 'Slot Time', 'Room & Faculty'],
      ...todayClasses.map((c) => [
        c.courseCode || 'CLS',
        c.courseName || '',
        `${c.startTime || ''} - ${c.endTime || ''}`,
        `Room ${c.roomNumber || '-'} (${c.facultyName || 'Faculty'})`,
      ]),
    ];
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      rows.map((r) => r.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `Student_Portal_Snapshot_${enrollmentNumber}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Exported semester portal summary (CSV).');
  };

  return (
    <div className="space-y-6">
      {/* 1. Hero Student Welcome Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center flex-wrap gap-2 text-xs font-semibold text-indigo-200 uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>{institution.name || 'Central University System'}</span>
              <span className="text-indigo-500">•</span>
              <span className="text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full text-[10px]">
                Active Semester
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {studentName}!
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm flex flex-wrap items-center gap-2">
              <span className="font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded-md">{enrollmentNumber}</span>
              <span>•</span>
              <span className="font-semibold text-white">{batchName}</span>
              <span>•</span>
              <span>{departmentName}</span>
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/15 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={exportSemesterSummaryCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/15 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <Link
              to="/portal/classroom"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Join Live Class</span>
            </Link>
            <Link
              to="/portal/materials"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Faculty Notes</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. KPI Snapshot Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Academic Snapshot Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Academic Snapshot</span>
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight font-mono">{formattedGpa}</span>
              <span className="text-sm font-semibold text-slate-500">/ 4.00 CGPA</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Cumulative GPA across published examination results.</p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              Good Standing
            </span>
            <Link to="/portal/academics" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800">
              <span>View Transcripts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Fee Status Card */}
        <div
          className={`rounded-2xl p-6 border shadow-xs flex flex-col justify-between ${
            unpaidInvoices.length > 0 ? 'bg-amber-50/70 border-amber-200/80' : 'bg-white border-slate-200/80'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {unpaidInvoices.length > 0 ? 'Action Required' : 'Tuition & Fees'}
              </span>
              <div className={`p-2 rounded-xl ${unpaidInvoices.length > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-50 text-emerald-600'}`}>
                <CreditCard className="w-5 h-5" />
              </div>
            </div>
            {unpaidInvoices.length > 0 ? (
              <>
                <div className="text-3xl font-extrabold text-amber-900 font-mono">₹{formattedUnpaid}</div>
                <p className="text-xs text-amber-800 mt-1.5">
                  {unpaidInvoices.length} unpaid invoice{unpaidInvoices.length > 1 ? 's' : ''} due for this semester.
                </p>
              </>
            ) : (
              <>
                <div className="text-2xl font-extrabold text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6" /> All Clear
                </div>
                <p className="text-xs text-slate-500 mt-1.5">No pending tuition invoices on your account.</p>
              </>
            )}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200/60 flex items-center justify-between">
            <Link
              to="/portal/fees"
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                unpaidInvoices.length > 0
                  ? 'px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white'
                  : 'text-indigo-600 hover:text-indigo-800'
              }`}
            >
              <span>{unpaidInvoices.length > 0 ? 'Pay Outstanding Now' : 'Open Fee Center'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Personal Focus Checklist */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">My Semester Checklist</span>
              <div className="p-2 rounded-xl bg-violet-50 text-violet-600">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-2.5">
              {studyTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="w-full flex items-center gap-2.5 text-left text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
                >
                  {task.done ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                  <span className={task.done ? 'line-through text-slate-400' : ''}>{task.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>{studyTasks.filter((t) => t.done).length}/{studyTasks.length} completed</span>
            <Link to="/portal/schedule" className="font-bold text-indigo-600 hover:text-indigo-800">
              Full Schedule →
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Today's Classes + Campus Placement Drives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              Today&apos;s Classes
            </h2>
            <Link to="/portal/schedule" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
              Weekly Timetable →
            </Link>
          </div>

          {todayClasses.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-dashed border-slate-200 p-8 text-center">
              <Calendar className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <div className="text-sm font-semibold text-slate-700">No classes scheduled for today</div>
              <p className="text-xs text-slate-500 mt-1">Use the extra time to review Faculty Notes or explore placement drives.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayClasses.map((cls, idx) => (
                <div
                  key={cls.id || idx}
                  className="p-4 rounded-xl border border-slate-200/80 hover:border-indigo-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700">
                        {cls.courseCode}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">{cls.courseName}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-1.5 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {cls.startTime} - {cls.endTime}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> Room {cls.roomNumber}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> {cls.facultyName}
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/portal/classroom"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0"
                  >
                    <Video className="w-3.5 h-3.5 text-rose-400" /> Join
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Campus Placement Drives Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-indigo-600" />
              Campus Drives
            </h2>
            <Link to="/portal/placements" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
              Explore →
            </Link>
          </div>
          {Array.isArray(openJobs) && openJobs.length > 0 ? (
            <div className="space-y-2.5">
              {openJobs.slice(0, 4).map((job) => (
                <div key={job.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="font-semibold text-sm text-slate-900">{job.roleTitle}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    CTC: ₹{job.ctcLpa} LPA · Min CGPA: {job.minCgpa}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
              No active placement drives posted yet. Check back soon!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
