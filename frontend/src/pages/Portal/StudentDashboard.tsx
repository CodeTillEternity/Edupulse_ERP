import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { AxiosError } from 'axios';
import { getPortalDashboard } from '../../api/portalService';
import { useInstitutionStore } from '../../store/useInstitutionStore';
import { PageFrame } from '../../components/ui/PageFrame';
import {
  Calendar,
  Award,
  AlertTriangle,
  CreditCard,
  ArrowUpRight,
  UserCheck,
  FileCheck2,
} from 'lucide-react';

interface PortalInvoice {
  id: number | string;
  invoiceNumber: string;
  outstandingBalance?: number | string;
  netAmount?: number | string;
  status: string;
}

interface PortalClassItem {
  id?: number | string;
  courseCode: string;
  courseName: string;
  startTime: string;
  endTime: string;
  roomNumber: string;
  facultyName: string;
}

interface PortalDashboardData {
  studentName?: string;
  enrollmentNumber?: string;
  batchName?: string;
  departmentName?: string;
  cumulativeGpa?: number | string;
  todayClasses?: PortalClassItem[];
  unpaidInvoices?: PortalInvoice[];
  totalUnpaidAmount?: number | string;
}

export default function StudentDashboard() {
  const { institution } = useInstitutionStore();

  const { data: dashboard, isLoading, isError, error } = useQuery<PortalDashboardData, AxiosError<{ message?: string }>>({
    queryKey: ['portal-dashboard'],
    queryFn: getPortalDashboard,
    staleTime: 60000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[360px]">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-7 h-7 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-medium text-slate-500">Loading student ledger...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white border border-slate-300 p-6 text-center max-w-xl mx-auto my-8">
        <AlertTriangle className="w-7 h-7 text-slate-700 mx-auto mb-2" />
        <h3 className="text-base font-semibold text-slate-900">Unable to load dashboard</h3>
        <p className="text-xs text-slate-600 mt-1">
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

  return (
    <PageFrame
      title={`Welcome back, ${studentName}!`}
      description={`${institution.name || 'Central University System'} • Exams, Academic Transcripts & Student Fee Ledger`}
      breadcrumbs={[{ label: 'Student Portal' }, { label: 'Overview' }]}
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/portal/exams"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Give Exam</span>
          </Link>
          <Link
            to="/portal/fee-ledger"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-900 font-medium text-xs border border-slate-300 transition-colors"
          >
            <CreditCard className="w-3.5 h-3.5 text-slate-600" />
            <span>Fee Ledger</span>
          </Link>
        </div>
      }
    >
      {/* Architectural 3-Cell Ledger Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-200 border border-slate-200 mb-6">
        <div className="bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Academic Snapshot</span>
              <Award className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-3 flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-slate-900 font-mono tabular-nums">{formattedGpa}</span>
              <span className="text-xs font-medium text-slate-500">/ 4.00 CGPA</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">Cumulative grade point average across published exams.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-700 font-semibold">Good Standing</span>
            <Link to="/portal/academics" className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:underline">
              <span>View Transcripts</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {unpaidInvoices.length > 0 ? 'Action Required' : 'Fee Ledger'}
              </span>
              <CreditCard className="w-4 h-4 text-slate-400" />
            </div>
            {unpaidInvoices.length > 0 ? (
              <>
                <div className="mt-3 text-3xl font-bold text-slate-900 font-mono tabular-nums">₹{formattedUnpaid}</div>
                <p className="text-xs text-slate-600 mt-1.5">
                  {unpaidInvoices.length} unpaid invoice{unpaidInvoices.length > 1 ? 's' : ''} pending settlement.
                </p>
              </>
            ) : (
              <>
                <div className="mt-3 text-2xl font-bold text-slate-900 font-mono">₹0.00</div>
                <p className="text-xs text-slate-500 mt-1.5">All semester fee invoices are settled.</p>
              </>
            )}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <Link
              to="/portal/fees"
              className={
                unpaidInvoices.length > 0
                  ? 'inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 text-white font-semibold hover:bg-slate-800'
                  : 'inline-flex items-center gap-1 font-semibold text-slate-900 hover:underline'
              }
            >
              <span>{unpaidInvoices.length > 0 ? 'Pay Outstanding Now' : 'Open Fee Center'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Student Record</span>
              <UserCheck className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Enrollment ID</span>
                <span className="font-mono font-semibold text-slate-900">{enrollmentNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Batch</span>
                <span className="font-semibold text-slate-900">{batchName}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Department</span>
                <span className="font-semibold text-slate-900">{departmentName}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Active Enrollment</span>
            <Link to="/portal/exams" className="font-semibold text-slate-900 hover:underline">
              Examinations →
            </Link>
          </div>
        </div>
      </div>

      {/* Pending Fee Invoices Ledger Table */}
      <div className="bg-white border border-slate-200 mb-6">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Fee Ledger Summary</h2>
          <Link to="/portal/fee-ledger" className="text-xs font-semibold text-slate-700 hover:text-slate-900">
            Full Ledger →
          </Link>
        </div>
        {unpaidInvoices.length === 0 ? (
          <div className="p-6 text-xs text-slate-500 text-center">No pending invoices in your ledger.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Invoice #</th>
                  <th className="px-5 py-2.5 font-semibold">Amount</th>
                  <th className="px-5 py-2.5 font-semibold">Status</th>
                  <th className="px-5 py-2.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {unpaidInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-mono font-semibold text-slate-900">{inv.invoiceNumber}</td>
                    <td className="px-5 py-3 font-mono text-slate-900">
                      ₹{Number(inv.outstandingBalance ?? inv.netAmount ?? 0).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border border-slate-300 bg-slate-100 text-slate-800">
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link to="/portal/fees" className="font-semibold text-slate-900 hover:underline">
                        Pay →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Today's Schedule Table */}
      <div className="bg-white border border-slate-200">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            Today&apos;s Classes
          </h2>
          <Link to="/portal/schedule" className="text-xs font-semibold text-slate-700 hover:text-slate-900">
            Weekly Timetable →
          </Link>
        </div>
        {todayClasses.length === 0 ? (
          <div className="p-6 text-xs text-slate-500 text-center">No classes scheduled for today.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Code</th>
                  <th className="px-5 py-2.5 font-semibold">Course</th>
                  <th className="px-5 py-2.5 font-semibold">Time</th>
                  <th className="px-5 py-2.5 font-semibold">Room</th>
                  <th className="px-5 py-2.5 font-semibold">Faculty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {todayClasses.map((cls, idx) => (
                  <tr key={cls.id || idx} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-mono font-semibold text-slate-900">{cls.courseCode}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{cls.courseName}</td>
                    <td className="px-5 py-3 font-mono text-slate-600">{cls.startTime} - {cls.endTime}</td>
                    <td className="px-5 py-3 text-slate-600">Room {cls.roomNumber}</td>
                    <td className="px-5 py-3 text-slate-600">{cls.facultyName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PageFrame>
  );
}
