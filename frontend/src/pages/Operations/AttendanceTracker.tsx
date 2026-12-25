import { useState, useMemo, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';
import {
  Calendar,
  Clock,
  UserCheck,
  UserX,
  Filter,
  Save,
  Users,
  CheckCheck,
  Clock3,
  HelpCircle,
  Search,
  MessageSquare,
  Send,
  Download,
  Printer,
  ShieldAlert,
  GraduationCap,
} from 'lucide-react';
import {
  getTimetableByBatch,
  getStudentsForBatch,
  getAttendanceByTimetableAndDate,
  markAttendance,
} from '../../api/operationsService';
import { communicationService } from '../../api/communicationService';
import { CommunicationOutboxDrawer } from '../../components/communication/CommunicationOutboxDrawer';
import { TableSkeleton, Skeleton } from '../../components/ui/SkeletonLoader';
import { useInstitutionStore } from '../../store/useInstitutionStore';
import { sanitizeCsvCell } from '../../lib/formatters';

type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

interface TimetableSlotItem {
  id: number | string;
  dayOfWeek?: string;
  startTime?: string;
  endTime?: string;
  courseCode?: string;
  courseName?: string;
  facultyName?: string;
  roomNumber?: string;
  courseOffering?: {
    courseCode?: string;
    course?: { name?: string };
  };
}

interface BatchStudentItem {
  id: number | string;
  enrollmentNumber?: string;
  firstName: string;
  lastName: string;
  email?: string;
  cumulativeAttendancePercentage?: number | string;
}

interface AttendanceRecordItem {
  studentId: number | string;
  status?: AttendanceStatus;
}

interface AttendanceMarkPayloadItem {
  studentId: number | string;
  timetableEntryId: number;
  date: string;
  status: AttendanceStatus;
}

const EMPTY_TIMETABLE: TimetableSlotItem[] = [];
const EMPTY_STUDENTS: BatchStudentItem[] = [];
const EMPTY_ATTENDANCE: AttendanceRecordItem[] = [];

const STATUS_CONFIG: Record<
  AttendanceStatus,
  { label: string; badge: string; activeBtn: string; inactiveBtn: string }
> = {
  PRESENT: {
    label: 'Present',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    activeBtn: 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/30',
    inactiveBtn: 'bg-white text-emerald-700 hover:bg-emerald-50 border-slate-200',
  },
  ABSENT: {
    label: 'Absent',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    activeBtn: 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-500/30',
    inactiveBtn: 'bg-white text-rose-700 hover:bg-rose-50 border-slate-200',
  },
  LATE: {
    label: 'Late',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    activeBtn: 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-500/30',
    inactiveBtn: 'bg-white text-amber-700 hover:bg-amber-50 border-slate-200',
  },
  EXCUSED: {
    label: 'Excused',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    activeBtn: 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/30',
    inactiveBtn: 'bg-white text-blue-700 hover:bg-blue-50 border-slate-200',
  },
};

export default function AttendanceTracker() {
  const queryClient = useQueryClient();
  const { institution } = useInstitutionStore();

  // Selection Filters
  const [selectedBatchId, setSelectedBatchId] = useState(1);
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [selectedTimetableId, setSelectedTimetableId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [complianceFilter, setComplianceFilter] = useState<'ALL' | 'CRITICAL' | 'COMPLIANT'>('ALL');

  const [attendanceOverrides, setAttendanceOverrides] = useState<Record<string | number, AttendanceStatus>>({});
  const [autoNotifyAbsent, setAutoNotifyAbsent] = useState(true);
  const [isOutboxOpen, setIsOutboxOpen] = useState(false);

  // 1. Fetch Timetable Entries for selected Batch
  const timetableQuery = useQuery<TimetableSlotItem[]>({
    queryKey: ['timetable', selectedBatchId],
    queryFn: async () => (await getTimetableByBatch(selectedBatchId)) as TimetableSlotItem[],
    enabled: Boolean(selectedBatchId),
  });
  const timetable = timetableQuery.data || EMPTY_TIMETABLE;

  // Active timetable slot (user selection or first available slot)
  const activeTimetableId = useMemo(() => {
    if (selectedTimetableId && timetable.some((t) => t.id === Number(selectedTimetableId))) {
      return selectedTimetableId;
    }
    return timetable.length > 0 ? String(timetable[0].id) : '';
  }, [selectedTimetableId, timetable]);

  // 2. Fetch Students enrolled in the Batch
  const studentsQuery = useQuery<BatchStudentItem[]>({
    queryKey: ['students', selectedBatchId],
    queryFn: async () => (await getStudentsForBatch(selectedBatchId)) as BatchStudentItem[],
    enabled: Boolean(selectedBatchId),
  });
  const students = studentsQuery.data || EMPTY_STUDENTS;

  // 3. Fetch Existing Attendance for current Timetable + Date
  const attendanceQuery = useQuery<AttendanceRecordItem[]>({
    queryKey: ['attendance', activeTimetableId, selectedDate],
    queryFn: async () =>
      (await getAttendanceByTimetableAndDate(activeTimetableId, selectedDate)) as AttendanceRecordItem[],
    enabled: Boolean(activeTimetableId) && Boolean(selectedDate),
  });
  const existingAttendance = attendanceQuery.data || EMPTY_ATTENDANCE;

  // Derive status for a student (Override -> Existing -> Default PRESENT)
  const getStudentStatus = useCallback(
    (studentId: number | string): AttendanceStatus => {
      if (attendanceOverrides[studentId]) {
        return attendanceOverrides[studentId];
      }
      const found = existingAttendance.find((rec) => rec.studentId === studentId);
      if (found && found.status) {
        return found.status;
      }
      return 'PRESENT';
    },
    [attendanceOverrides, existingAttendance]
  );

  // Currently active timetable slot info
  const activeSlot = useMemo(() => {
    return timetable.find((t) => t.id === Number(activeTimetableId));
  }, [timetable, activeTimetableId]);

  // Mutation to persist attendance records
  const saveMutation = useMutation<
    unknown[],
    AxiosError<{ message?: string; error?: string }>,
    AttendanceMarkPayloadItem[]
  >({
    mutationFn: async (payload) => (await markAttendance(payload)) as unknown[],
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ['attendance', activeTimetableId, selectedDate],
      });
      queryClient.invalidateQueries({ queryKey: ['naacMetrics'] });
      queryClient.invalidateQueries({ queryKey: ['nirfSummary'] });
      setAttendanceOverrides({});
      toast.success(
        `Attendance successfully saved for ${data?.length || students.length} students!`
      );

      if (autoNotifyAbsent) {
        const absentStudentIds = students
          .filter((s) => getStudentStatus(s.id) === 'ABSENT')
          .map((s) => Number(s.id));

        if (absentStudentIds.length > 0) {
          communicationService
            .dispatchAbsenceAlerts({
              timetableEntryId: Number(activeTimetableId),
              date: selectedDate,
              absentStudentIds,
              courseName:
                activeSlot?.courseOffering?.course?.name ||
                activeSlot?.courseOffering?.courseCode ||
                'Scheduled Lecture',
              roomNumber: activeSlot?.roomNumber || 'Room 304',
              timeSlot: activeSlot ? `${activeSlot.startTime} - ${activeSlot.endTime}` : undefined,
              autoDispatch: true,
            })
            .then((res) => {
              toast.success(
                `WhatsApp Absence Alerts dispatched to ${res.length} guardian(s)!`,
                {
                  action: {
                    label: 'View Outbox',
                    onClick: () => setIsOutboxOpen(true),
                  },
                }
              );
            })
            .catch((commErr) => {
              console.warn('[AttendanceTracker] Absence alert dispatch warning:', commErr);
            });
        }
      }
    },
    onError: (err) => {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to save attendance records';
      toast.error(message);
    },
  });

  const handleStatusChange = (studentId: number | string, status: AttendanceStatus) => {
    setAttendanceOverrides((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleMarkAllPresent = () => {
    const updated: Record<string | number, AttendanceStatus> = {};
    students.forEach((s) => {
      updated[s.id] = 'PRESENT';
    });
    setAttendanceOverrides(updated);
    toast.info('Marked all students as Present');
  };

  const handleSaveAttendance = () => {
    if (!activeTimetableId) {
      toast.error('Please select an active class timetable slot');
      return;
    }
    if (students.length === 0) {
      toast.error('No enrolled students found in this batch');
      return;
    }

    const payload: AttendanceMarkPayloadItem[] = students.map((s) => ({
      studentId: s.id,
      timetableEntryId: Number(activeTimetableId),
      date: selectedDate,
      status: getStudentStatus(s.id),
    }));

    saveMutation.mutate(payload);
  };

  const getStudentCumulativeAttendance = (student: BatchStudentItem): number | null => {
    if (student.cumulativeAttendancePercentage !== undefined && student.cumulativeAttendancePercentage !== null) {
      return Number(student.cumulativeAttendancePercentage);
    }
    return null;
  };

  const filteredStudents = useMemo(() => {
    let list = students;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.firstName?.toLowerCase().includes(q) ||
          s.lastName?.toLowerCase().includes(q) ||
          s.enrollmentNumber?.toLowerCase().includes(q) ||
          s.email?.toLowerCase().includes(q)
      );
    }
    if (complianceFilter === 'CRITICAL') {
      list = list.filter((s) => {
        const pct = getStudentCumulativeAttendance(s);
        return pct !== null && pct < 75;
      });
    } else if (complianceFilter === 'COMPLIANT') {
      list = list.filter((s) => {
        const pct = getStudentCumulativeAttendance(s);
        return pct !== null && pct >= 75;
      });
    }
    return list;
  }, [students, searchQuery, complianceFilter]);

  const exportAttendanceCsv = () => {
    if (filteredStudents.length === 0) {
      toast.error('No student records to export.');
      return;
    }

    const headers = [
      'Sl No',
      'Enrollment Number',
      'Student Full Name',
      'Institutional Email',
      'Session Date',
      'Course Code',
      'Course Name',
      'Classroom',
      'Session Time',
      'Recorded Status',
      'Cumulative Attendance %',
      'UGC Statutory Eligibility',
      'Institution Name',
      'Campus Node',
    ];

    const rows = filteredStudents.map((s, idx) => {
      const status = getStudentStatus(s.id);
      const cumPct = getStudentCumulativeAttendance(s);
      const eligibility = cumPct === null ? 'PENDING_DATA' : (cumPct >= 75 ? 'ELIGIBLE' : 'DEBARMENT_RISK_CONDONATION_REQ');
      return [
        idx + 1,
        s.enrollmentNumber || `ENR-${s.id}`,
        `${s.firstName} ${s.lastName}`,
        s.email || 'N/A',
        selectedDate,
        activeSlot?.courseCode || 'N/A',
        activeSlot?.courseName || 'Lecture Session',
        activeSlot?.roomNumber || 'Room',
        activeSlot ? `${activeSlot.startTime?.substring(0, 5)} - ${activeSlot.endTime?.substring(0, 5)}` : 'N/A',
        status,
        `${cumPct}%`,
        eligibility,
        institution.name || 'Central University',
        institution.campus || 'Main Campus',
      ];
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers, ...rows]
        .map((e) => e.map(sanitizeCsvCell).join(','))
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `Attendance_Register_${activeSlot?.courseCode || 'BATCH'}_${selectedDate}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Official Daily Attendance Register exported successfully.');
  };

  const handlePrint = () => {
    window.print();
  };

  const stats = useMemo(() => {
    const total = students.length;
    let present = 0;
    let absent = 0;
    let late = 0;
    let excused = 0;

    students.forEach((s) => {
      const status = getStudentStatus(s.id);
      if (status === 'PRESENT') present++;
      else if (status === 'ABSENT') absent++;
      else if (status === 'LATE') late++;
      else if (status === 'EXCUSED') excused++;
    });

    const presentPercentage = total > 0 ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, late, excused, presentPercentage };
  }, [students, getStudentStatus]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60 mb-2">
              <UserCheck className="w-3.5 h-3.5" /> Operations &amp; Daily Attendance
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Class Attendance Tracker
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Record daily lecture attendance, track real-time attendance ratios, and audit student presence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={exportAttendanceCsv}
              disabled={filteredStudents.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-none border border-slate-200 shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              title="Export official attendance sheet to CSV"
            >
              <Download className="w-3.5 h-3.5 text-slate-800" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              disabled={filteredStudents.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-none border border-slate-200 shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              title="Print official attendance register"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>Print Register</span>
            </button>

            <label className="flex items-center gap-2 cursor-pointer bg-white border border-slate-200 px-3 py-2 rounded-none text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-2xs transition-colors">
              <input
                type="checkbox"
                checked={autoNotifyAbsent}
                onChange={(e) => setAutoNotifyAbsent(e.target.checked)}
                className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5 cursor-pointer"
              />
              <span className="flex items-center gap-1.5 font-semibold">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>Auto-notify parents on Absent (WhatsApp)</span>
              </span>
            </label>

            <button
              type="button"
              onClick={() => setIsOutboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-none border border-slate-200 shadow-2xs transition-colors cursor-pointer"
              title="Open Parent WhatsApp Communication Outbox"
            >
              <Send className="w-3.5 h-3.5 text-emerald-600" />
              <span>Outbox</span>
            </button>

            <button
              type="button"
              onClick={handleMarkAllPresent}
              disabled={students.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-none border border-emerald-200 transition-colors disabled:opacity-50"
            >
              <CheckCheck className="w-4 h-4" /> Mark All Present
            </button>
            <button
              type="button"
              onClick={handleSaveAttendance}
              disabled={saveMutation.isPending || students.length === 0 || !activeTimetableId}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-900 text-white text-sm font-semibold rounded-none shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saveMutation.isPending ? 'Saving...' : 'Save Attendance'}
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white border border-slate-200 rounded-none p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
          <div>
            <label htmlFor="batchSelectInput" className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-slate-400" /> Academic Batch
            </label>
            <select
              id="batchSelectInput"
              value={selectedBatchId}
              onChange={(e) => {
                setSelectedBatchId(Number(e.target.value));
                setSelectedTimetableId('');
                setAttendanceOverrides({});
              }}
              className="w-full text-xs font-medium border border-slate-300 rounded-none p-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-900 focus:outline-none"
            >
              <option value={1}>Batch 1 (CS 2026-A)</option>
              <option value={2}>Batch 2 (EE 2026-B)</option>
              <option value={3}>Batch 3 (ME 2026-C)</option>
              <option value={4}>Batch 4 (CS 2027)</option>
            </select>
          </div>

          <div>
            <label htmlFor="datePickerInput" className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> Attendance Date
            </label>
            <input
              id="datePickerInput"
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setAttendanceOverrides({});
              }}
              className="w-full text-xs font-medium border border-slate-300 rounded-none p-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="timetableSelectInput" className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> Scheduled Class Session
            </label>
            <select
              id="timetableSelectInput"
              value={activeTimetableId}
              onChange={(e) => {
                setSelectedTimetableId(e.target.value);
                setAttendanceOverrides({});
              }}
              className="w-full text-xs font-medium border border-slate-300 rounded-none p-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-900 focus:outline-none"
            >
              {timetable.length === 0 ? (
                <option value="">No classes scheduled for this batch</option>
              ) : (
                timetable.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {slot.dayOfWeek} ({slot.startTime?.substring(0, 5)} - {slot.endTime?.substring(0, 5)}) : {slot.courseCode || 'CS'} - {slot.courseName || 'Course'} ({slot.roomNumber || 'Room'})
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {/* Real-time Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="bg-white border border-slate-200 rounded-none p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
              <span>Total Roster</span>
              <Users className="w-4 h-4 text-slate-400" />
            </div>
            {studentsQuery.isLoading ? (
              <Skeleton className="mt-1 h-7 w-12" />
            ) : (
              <div className="mt-1 text-2xl font-bold text-slate-900">{stats.total}</div>
            )}
            <div className="text-[11px] text-slate-400 mt-0.5">Enrolled students</div>
          </div>

          <div className="bg-emerald-50/50 border border-emerald-200/60 rounded-none p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-emerald-700 text-xs font-semibold">
              <span>Present</span>
              <UserCheck className="w-4 h-4 text-emerald-600" />
            </div>
            {studentsQuery.isLoading ? (
              <Skeleton className="mt-1 h-7 w-16" />
            ) : (
              <div className="mt-1 text-2xl font-bold text-emerald-700">
                {stats.present}{' '}
                <span className="text-xs font-normal text-emerald-600/80">
                  ({stats.presentPercentage}%)
                </span>
              </div>
            )}
            <div className="text-[11px] text-emerald-600/70 mt-0.5">In attendance</div>
          </div>

          <div className="bg-rose-50/50 border border-rose-200/60 rounded-none p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-rose-700 text-xs font-semibold">
              <span>Absent</span>
              <UserX className="w-4 h-4 text-rose-600" />
            </div>
            {studentsQuery.isLoading ? (
              <Skeleton className="mt-1 h-7 w-12" />
            ) : (
              <div className="mt-1 text-2xl font-bold text-rose-700">{stats.absent}</div>
            )}
            <div className="text-[11px] text-rose-600/70 mt-0.5">Not present</div>
          </div>

          <div className="bg-amber-50/50 border border-amber-200/60 rounded-none p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-amber-700 text-xs font-semibold">
              <span>Late</span>
              <Clock3 className="w-4 h-4 text-amber-600" />
            </div>
            {studentsQuery.isLoading ? (
              <Skeleton className="mt-1 h-7 w-12" />
            ) : (
              <div className="mt-1 text-2xl font-bold text-amber-700">{stats.late}</div>
            )}
            <div className="text-[11px] text-amber-600/70 mt-0.5">Tardy arrival</div>
          </div>

          <div className="bg-blue-50/50 border border-blue-200/60 rounded-none p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-blue-700 text-xs font-semibold">
              <span>Excused</span>
              <HelpCircle className="w-4 h-4 text-blue-600" />
            </div>
            {studentsQuery.isLoading ? (
              <Skeleton className="mt-1 h-7 w-12" />
            ) : (
              <div className="mt-1 text-2xl font-bold text-blue-700">{stats.excused}</div>
            )}
            <div className="text-[11px] text-blue-600/70 mt-0.5">Approved leave</div>
          </div>
        </div>

        {/* Active Session Banner */}
        {activeSlot && (
          <div className="bg-slate-100 border border-slate-300/70 rounded-none p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-indigo-950">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 uppercase px-2 py-0.5 rounded bg-slate-100 font-mono">
                {activeSlot.courseCode || 'COURSE'}
              </span>
              <span className="font-semibold text-slate-800">{activeSlot.courseName || 'Lecture'}</span>
              <span className="text-slate-400">&bull;</span>
              <span className="text-slate-600">Instructor: {activeSlot.facultyName || 'Faculty Assigned'}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <span>Room: <strong className="text-slate-800">{activeSlot.roomNumber}</strong></span>
              <span>Time: <strong className="text-slate-800">{activeSlot.startTime?.substring(0, 5)} - {activeSlot.endTime?.substring(0, 5)}</strong></span>
            </div>
          </div>
        )}

        {/* Student Roster Table */}
        <div className="bg-white border border-slate-200 rounded-none shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900">Enrolled Student Roster</h2>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                {filteredStudents.length} {filteredStudents.length === 1 ? 'student' : 'students'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline">Eligibility:</span>
                <select
                  value={complianceFilter}
                  onChange={(e) => setComplianceFilter(e.target.value as 'ALL' | 'CRITICAL' | 'COMPLIANT')}
                  className="text-xs font-semibold border border-slate-300 rounded-none px-2.5 py-1.5 bg-slate-50 text-slate-700 focus:bg-white focus:ring-1 focus:ring-slate-900"
                >
                  <option value="ALL">All Students ({students.length})</option>
                  <option value="CRITICAL">⚠️ Debarment Risk (&lt;75%)</option>
                  <option value="COMPLIANT">✅ Exam Eligible (≥75%)</option>
                </select>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter student or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-none focus:outline-none focus:ring-1 focus:ring-slate-900 w-44 sm:w-56"
                />
              </div>
            </div>
          </div>

          {studentsQuery.isLoading || attendanceQuery.isLoading ? (
            <div className="p-4">
              <TableSkeleton rows={5} cols={5} />
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400 text-center px-4">
              <Users className="w-10 h-10 mb-2 text-slate-300 stroke-[1.5]" />
              <p className="text-sm font-medium text-slate-700">No students found</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {searchQuery || complianceFilter !== 'ALL' ? 'Try adjusting your search or compliance filter criteria.' : 'No students enrolled in this academic batch yet.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold tracking-wider text-[11px]">
                  <tr>
                    <th scope="col" className="px-4 py-3">#</th>
                    <th scope="col" className="px-4 py-3">Enrollment No.</th>
                    <th scope="col" className="px-4 py-3">Student Name</th>
                    <th scope="col" className="px-4 py-3">Email</th>
                    <th scope="col" className="px-4 py-3 text-center">UGC 75% Rule</th>
                    <th scope="col" className="px-4 py-3 text-center">Daily Status</th>
                    <th scope="col" className="px-4 py-3 text-right">Attendance Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((student, idx) => {
                    const currentStatus = getStudentStatus(student.id);
                    const cfg = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.PRESENT;
                    const cumPct = getStudentCumulativeAttendance(student);

                    return (
                      <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-4 py-3 font-medium text-slate-400">{idx + 1}</td>
                        <td className="px-4 py-3 font-mono font-semibold text-slate-900">
                          {student.enrollmentNumber || `ENR-${student.id}`}
                        </td>
                        <td className="px-4 py-3 font-semibold text-slate-800">
                          {student.firstName} {student.lastName}
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {student.email || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {cumPct === null ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500">
                              No History
                            </span>
                          ) : cumPct < 75 ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80">
                              <ShieldAlert className="w-3 h-3 text-rose-600" />
                              {cumPct}% Debarment Risk
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                              <GraduationCap className="w-3 h-3 text-emerald-600" />
                              {cumPct}% Exam Eligible
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${cfg.badge}`}
                          >
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex rounded-none border border-slate-200 bg-slate-100/60 p-0.5 gap-0.5">
                            {(Object.keys(STATUS_CONFIG) as AttendanceStatus[]).map((statusKey) => {
                              const isActive = currentStatus === statusKey;
                              const statusItem = STATUS_CONFIG[statusKey];
                              return (
                                <button
                                  key={statusKey}
                                  type="button"
                                  onClick={() => handleStatusChange(student.id, statusKey)}
                                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-none transition-all ${
                                    isActive
                                      ? statusItem.activeBtn
                                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                                  }`}
                                >
                                  {statusItem.label}
                                </button>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* WhatsApp & SMS Communication Outbox Drawer */}
      <CommunicationOutboxDrawer
        isOpen={isOutboxOpen}
        onClose={() => setIsOutboxOpen(false)}
        defaultFilter="ABSENCE_ALERT"
      />
    </div>
  );
}
