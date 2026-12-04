import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Ticket, Users, FileCheck2, GraduationCap, Plus, Check } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function ExamOpsManager() {
  const qc = useQueryClient();
  const [examName, setExamName] = useState('End Sem Dec 2026');
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [roomNumber, setRoomNumber] = useState('A-101');
  const [seatNumber, setSeatNumber] = useState('S-01');

  const [invFaculty, setInvFaculty] = useState('');
  const [invRoom, setInvRoom] = useState('A-101');

  const [revStudent, setRevStudent] = useState('');
  const [revCourse, setRevCourse] = useState('CS301');
  const [origMarks, setOrigMarks] = useState('58');

  const [gradStudent, setGradStudent] = useState('');
  const [gradProgram, setGradProgram] = useState('B.Tech CSE');
  const [completedCredits, setCompletedCredits] = useState('164');
  const [cgpa, setCgpa] = useState('8.2');

  const { data: tickets = [] } = useQuery({ queryKey: ['exam-hall-tickets'], queryFn: enterpriseModulesService.listHallTickets });
  const { data: invigilators = [] } = useQuery({ queryKey: ['exam-invigilators'], queryFn: enterpriseModulesService.listInvigilators });
  const { data: revaluations = [] } = useQuery({ queryKey: ['exam-revaluations'], queryFn: enterpriseModulesService.listRevaluations });
  const { data: audits = [] } = useQuery({ queryKey: ['graduation-audits'], queryFn: enterpriseModulesService.listGraduationAudits });
  const { data: analytics } = useQuery({ queryKey: ['exam-ops-analytics'], queryFn: enterpriseModulesService.examOpsAnalytics });

  const issueTicket = useMutation({
    mutationFn: () =>
      enterpriseModulesService.issueHallTicket({
        examName,
        studentId: 1,
        studentName,
        rollNumber,
        examCenter: 'Main Campus Block',
        roomNumber,
        seatNumber,
      }),
    onSuccess: () => {
      toast.success('Hall ticket generated');
      setStudentName('');
      setRollNumber('');
      qc.invalidateQueries({ queryKey: ['exam-hall-tickets'] });
      qc.invalidateQueries({ queryKey: ['exam-ops-analytics'] });
    },
  });

  const assignInv = useMutation({
    mutationFn: () =>
      enterpriseModulesService.assignInvigilator({
        examName,
        facultyName: invFaculty,
        roomNumber: invRoom,
      }),
    onSuccess: () => {
      toast.success('Invigilator assigned');
      setInvFaculty('');
      qc.invalidateQueries({ queryKey: ['exam-invigilators'] });
      qc.invalidateQueries({ queryKey: ['exam-ops-analytics'] });
    },
  });

  const addReval = useMutation({
    mutationFn: () =>
      enterpriseModulesService.requestRevaluation({
        studentId: 1,
        studentName: revStudent,
        courseCode: revCourse,
        originalMarks: Number(origMarks),
      }),
    onSuccess: () => {
      toast.success('Revaluation request logged');
      setRevStudent('');
      qc.invalidateQueries({ queryKey: ['exam-revaluations'] });
      qc.invalidateQueries({ queryKey: ['exam-ops-analytics'] });
    },
  });

  const approveReval = useMutation({
    mutationFn: (id: number) =>
      enterpriseModulesService.resolveRevaluation(id, { revisedMarks: Number(origMarks) + 4, graceMarks: 2, status: 'APPROVED' }),
    onSuccess: () => {
      toast.success('Revaluation approved');
      qc.invalidateQueries({ queryKey: ['exam-revaluations'] });
      qc.invalidateQueries({ queryKey: ['exam-ops-analytics'] });
    },
  });

  const runAudit = useMutation({
    mutationFn: () =>
      enterpriseModulesService.runGraduationAudit({
        studentId: 1,
        studentName: gradStudent,
        programName: gradProgram,
        requiredCredits: 160,
        completedCredits: Number(completedCredits),
        cgpa: Number(cgpa),
        hasActiveHolds: false,
      }),
    onSuccess: () => {
      toast.success('Graduation audit completed');
      setGradStudent('');
      qc.invalidateQueries({ queryKey: ['graduation-audits'] });
      qc.invalidateQueries({ queryKey: ['exam-ops-analytics'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Ticket className="h-6 w-6 text-indigo-600" />
          Exam Operations & Graduation Audit
        </h1>
        <p className="text-sm text-slate-500">Hall tickets & seating plans, invigilator duty rosters, revaluation workflows, and degree eligibility audits</p>
      </div>

      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Hall Tickets Issued</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{analytics.hallTicketsIssued ?? tickets.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Invigilators Assigned</div>
            <div className="text-2xl font-bold text-indigo-600 mt-1">{analytics.invigilatorsAssigned ?? invigilators.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Pending Revaluations</div>
            <div className="text-2xl font-bold text-amber-600 mt-1">{analytics.pendingRevaluations ?? 0}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Eligible Graduates</div>
            <div className="text-2xl font-bold text-emerald-600 mt-1">{analytics.eligibleGraduates ?? 0}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Ticket className="h-4 w-4 text-indigo-600" /> Hall Tickets & Seating Plan
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Student Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} placeholder="Roll #" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} placeholder="Room" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={seatNumber} onChange={(e) => setSeatNumber(e.target.value)} placeholder="Seat" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => issueTicket.mutate()} disabled={!studentName || !rollNumber} className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Issue Hall Ticket
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {tickets.map((t: any) => (
              <div key={t.id} className="py-2 text-sm flex justify-between">
                <span><strong>{t.studentName}</strong> ({t.rollNumber}) · Room {t.roomNumber} / {t.seatNumber}</span>
                <span className="font-mono text-xs text-indigo-600">{t.ticketCode}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Users className="h-4 w-4 text-indigo-600" /> Invigilator Allocation
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={examName} onChange={(e) => setExamName(e.target.value)} placeholder="Exam Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={invFaculty} onChange={(e) => setInvFaculty(e.target.value)} placeholder="Faculty Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={invRoom} onChange={(e) => setInvRoom(e.target.value)} placeholder="Room" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => assignInv.mutate()} disabled={!invFaculty} className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Assign Invigilator
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {invigilators.map((i: any) => (
              <div key={i.id} className="py-2 text-sm flex justify-between">
                <span className="font-medium text-slate-900">{i.facultyName} · Room {i.roomNumber}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">{i.sessionSlot}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 text-amber-600" /> Revaluation & Grace Marks
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={revStudent} onChange={(e) => setRevStudent(e.target.value)} placeholder="Student Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={revCourse} onChange={(e) => setRevCourse(e.target.value)} placeholder="Course Code" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input type="number" value={origMarks} onChange={(e) => setOrigMarks(e.target.value)} placeholder="Original Marks" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addReval.mutate()} disabled={!revStudent} className="inline-flex items-center gap-1.5 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Log Revaluation
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {revaluations.map((r: any) => (
              <div key={r.id} className="py-2 text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-900">{r.studentName}</span>
                  <span className="text-xs text-slate-500 ml-2">{r.courseCode} · Orig: {r.originalMarks}</span>
                </div>
                {r.status === 'PENDING' ? (
                  <button onClick={() => approveReval.mutate(r.id)} className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md hover:bg-emerald-100">
                    <Check className="h-3 w-3" /> Approve
                  </button>
                ) : (
                  <span className="text-xs text-emerald-700 font-medium">{r.status} ({r.revisedMarks})</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-emerald-600" /> Graduation Eligibility Audit
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <input value={gradStudent} onChange={(e) => setGradStudent(e.target.value)} placeholder="Student Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={gradProgram} onChange={(e) => setGradProgram(e.target.value)} placeholder="Program" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input type="number" value={completedCredits} onChange={(e) => setCompletedCredits(e.target.value)} placeholder="Credits" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input type="number" step="0.1" value={cgpa} onChange={(e) => setCgpa(e.target.value)} placeholder="CGPA" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => runAudit.mutate()} disabled={!gradStudent} className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Run Audit
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {audits.map((a: any) => (
              <div key={a.id} className="py-2 text-sm flex justify-between">
                <span><strong>{a.studentName}</strong> ({a.programName}) · {a.completedCredits}/{a.requiredCredits} cr · CGPA {a.cgpa}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${a.eligibilityStatus === 'ELIGIBLE' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                  {a.eligibilityStatus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
