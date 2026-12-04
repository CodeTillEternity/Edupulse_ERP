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
  ArrowUpRight,
  Video,
  Download,
  Printer,
  Briefcase,
  CheckSquare,
  Square
} from 'lucide-react';
import { toast } from 'sonner';

export default function StudentDashboard() {
  const { institution } = useInstitutionStore();
  const [studyTasks, setStudyTasks] = useState([
    { id: 1, label: 'Review lecture notes & upcoming lab prep', done: false },
    { id: 2, label: 'Verify semester fee ledger & receipts', done: false },
    { id: 3, label: 'Check eligible campus placement drives', done: false },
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
      <div className="flex items-center justify-center min-h-[360px]">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-medium text-slate-500">Loading academic workspace...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white border border-rose-200 rounded-md p-6 text-center max-w-xl mx-auto my-8">
        <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto mb-2" />
        <h3 className="text-base font-semibold text-slate-900">Unable to load dashboard</h3>
        <p className="text-xs text-rose-600 mt-1">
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
      {/* 1. Monochrome Enterprise Header (matches PageFrame) */}
      <div className="bg-white border border-slate-200 rounded-md p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center flex-wrap gap-2 text-xs font-medium text-slate-500">
              <span>{institution.name || 'Central University System'}</span>
              <span>•</span>
              <span className="font-mono text-slate-700">{enrollmentNumber}</span>
              <span>•</span>
              <span>{batchName}</span>
              <span>•</span>
              <span>{departmentName}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome back, {studentName}!
            </h1>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-md bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={exportSemesterSummaryCsv}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-md bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export CSV</span>
            </button>
            <Link
              to="/portal/classroom"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Join Live Class</span>
            </Link>
            <Link
              to="/portal/materials"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-slate-50 text-slate-800 font-medium text-xs border border-slate-200 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>Faculty Notes</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Sharp Monochrome KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Academic Snapshot */}
        <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Academic Snapshot</span>
              <Award className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-3 flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-slate-900 font-mono tabular-nums">{formattedGpa}</span>
              <span className="text-xs font-medium text-slate-500">/ 4.00 CGPA</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">Cumulative grade point average across published results.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-semibold">Good Standing</span>
            <Link to="/portal/academics" className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:underline">
              <span>Transcripts</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Tuition & Fees */}
        <div
          className={`border rounded-md p-5 flex flex-col justify-between ${
            unpaidInvoices.length > 0 ? 'bg-amber-50/40 border-amber-300' : 'bg-white border-slate-200'
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {unpaidInvoices.length > 0 ? 'Action Required' : 'Tuition & Fees'}
              </span>
              <CreditCard className="w-4 h-4 text-slate-400" />
            </div>
            {unpaidInvoices.length > 0 ? (
              <>
                <div className="mt-3 text-3xl font-bold text-slate-900 font-mono tabular-nums">₹{formattedUnpaid}</div>
                <p className="text-xs text-amber-800 mt-1.5">
                  {unpaidInvoices.length} unpaid invoice{unpaidInvoices.length > 1 ? 's' : ''} due this semester.
                </p>
              </>
            ) : (
              <>
                <div className="mt-3 text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> All Clear
                </div>
                <p className="text-xs text-slate-500 mt-1.5">No pending tuition invoices on your account.</p>
              </>
            )}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
            <Link
              to="/portal/fees"
              className={
                unpaidInvoices.length > 0
                  ? 'inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-slate-900 text-white font-semibold hover:bg-slate-800'
                  : 'inline-flex items-center gap-1 font-semibold text-slate-900 hover:underline'
              }
            >
              <span>{unpaidInvoices.length > 0 ? 'Pay Outstanding Now' : 'Open Fee Center'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Semester Checklist */}
        <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Semester Checklist</span>
              <span className="text-xs font-mono text-slate-400">
                {studyTasks.filter((t) => t.done).length}/{studyTasks.length}
              </span>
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
                    <CheckSquare className="w-4 h-4 text-slate-900 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                  <span className={task.done ? 'line-through text-slate-400' : ''}>{task.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Personal tasks</span>
            <Link to="/portal/schedule" className="font-semibold text-slate-900 hover:underline">
              Full Schedule →
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Today's Schedule Table + Campus Placement Drives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              Today&apos;s Classes
            </h2>
            <Link to="/portal/schedule" className="text-xs font-semibold text-slate-700 hover:text-slate-900">
              Weekly Timetable →
            </Link>
          </div>

          {todayClasses.length === 0 ? (
            <div className="border border-dashed border-slate-200 rounded-md p-8 text-center">
              <div className="text-sm font-semibold text-slate-700">No classes scheduled for today</div>
              <p className="text-xs text-slate-500 mt-1">Review Faculty Notes or check upcoming campus placement drives.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {todayClasses.map((cls, idx) => (
                <div key={cls.id || idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-800 border border-slate-200 rounded-sm">
                        {cls.courseCode}
                      </span>
                      <span className="font-semibold text-slate-900 text-sm">{cls.courseName}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-1 text-xs text-slate-500">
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
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium shrink-0"
                  >
                    <Video className="w-3.5 h-3.5" /> Join
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-slate-500" />
              Campus Drives
            </h2>
            <Link to="/portal/placements" className="text-xs font-semibold text-slate-700 hover:text-slate-900">
              Explore →
            </Link>
          </div>
          {Array.isArray(openJobs) && openJobs.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {openJobs.slice(0, 4).map((job) => (
                <div key={job.id} className="py-2.5">
                  <div className="font-semibold text-sm text-slate-900">{job.roleTitle}</div>
                  <div className="text-xs text-slate-500 mt-0.5 font-mono">
                    CTC: ₹{job.ctcLpa} LPA · Min CGPA: {job.minCgpa}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-slate-200 rounded-md p-6 text-center text-xs text-slate-500">
              No active placement drives posted yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
