import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ShieldCheck, Lock, Unlock, BookOpenCheck, Briefcase, Plus } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function GovernanceOpsManager() {
  const qc = useQueryClient();
  const [bodyName, setBodyName] = useState('');
  const [chairperson, setChairperson] = useState('');
  const [holdStudentId, setHoldStudentId] = useState('');
  const [holdReason, setHoldReason] = useState('');
  const [courseCode, setCourseCode] = useState('CS101');
  const [questionText, setQuestionText] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [deptName, setDeptName] = useState('Computer Science');

  const { data: governance = [] } = useQuery({ queryKey: ['ops-governance'], queryFn: enterpriseModulesService.listGovernance });
  const { data: holds = [] } = useQuery({ queryKey: ['ops-holds'], queryFn: enterpriseModulesService.listHolds });
  const { data: questions = [] } = useQuery({ queryKey: ['ops-questions'], queryFn: enterpriseModulesService.listQuestions });
  const { data: openings = [] } = useQuery({ queryKey: ['ops-openings'], queryFn: enterpriseModulesService.listOpenings });

  const addBody = useMutation({
    mutationFn: () => enterpriseModulesService.saveGovernance({ name: bodyName, chairperson, bodyType: 'COMMITTEE', memberCount: 7 }),
    onSuccess: () => {
      toast.success('Governance body added');
      setBodyName('');
      setChairperson('');
      qc.invalidateQueries({ queryKey: ['ops-governance'] });
    },
  });

  const placeHold = useMutation({
    mutationFn: () => enterpriseModulesService.placeHold({ studentId: Number(holdStudentId), holdType: 'FINANCIAL', reason: holdReason }),
    onSuccess: () => {
      toast.success('Student hold placed');
      setHoldStudentId('');
      setHoldReason('');
      qc.invalidateQueries({ queryKey: ['ops-holds'] });
    },
  });

  const releaseHold = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.releaseHold(id),
    onSuccess: () => {
      toast.success('Hold released');
      qc.invalidateQueries({ queryKey: ['ops-holds'] });
    },
  });

  const addQuestion = useMutation({
    mutationFn: () => enterpriseModulesService.addQuestion({ courseCode, questionText, questionType: 'MCQ', difficulty: 'MEDIUM', maxMarks: 2 }),
    onSuccess: () => {
      toast.success('Question added to bank');
      setQuestionText('');
      qc.invalidateQueries({ queryKey: ['ops-questions'] });
    },
  });

  const addOpening = useMutation({
    mutationFn: () => enterpriseModulesService.saveOpening({ title: jobTitle, departmentName: deptName, openingsCount: 1 }),
    onSuccess: () => {
      toast.success('HR requisition created');
      setJobTitle('');
      qc.invalidateQueries({ queryKey: ['ops-openings'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-indigo-600" />
          Institutional Governance & Academic Operations
        </h1>
        <p className="text-sm text-slate-500">Committees & councils, student registration holds, exam question bank, and HR recruitment requisitions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-indigo-600" /> Committees & Governing Bodies
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <input value={bodyName} onChange={(e) => setBodyName(e.target.value)} placeholder="Body Name (e.g. Academic Council)" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={chairperson} onChange={(e) => setChairperson(e.target.value)} placeholder="Chairperson" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addBody.mutate()} disabled={!bodyName} className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Add Body
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {governance.map((g: any) => (
              <div key={g.id} className="py-2 text-sm flex justify-between">
                <span className="font-medium text-slate-900">{g.name}</span>
                <span className="text-xs text-slate-500">{g.chairperson || 'TBD'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Lock className="h-4 w-4 text-amber-600" /> Student Holds
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <input type="number" value={holdStudentId} onChange={(e) => setHoldStudentId(e.target.value)} placeholder="Student ID" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={holdReason} onChange={(e) => setHoldReason(e.target.value)} placeholder="Hold Reason" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => placeHold.mutate()} disabled={!holdStudentId || !holdReason} className="inline-flex items-center gap-1.5 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 disabled:opacity-50">
            <Lock className="h-4 w-4" /> Place Hold
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {holds.map((h: any) => (
              <div key={h.id} className="py-2 text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-900">Student #{h.studentId}</span>
                  <span className="text-xs text-slate-500 ml-2">{h.reason}</span>
                </div>
                {h.isActive ? (
                  <button onClick={() => releaseHold.mutate(h.id)} className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md hover:bg-emerald-100">
                    <Unlock className="h-3 w-3" /> Release
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">Released</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-indigo-600" /> Exam Question Bank
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={courseCode} onChange={(e) => setCourseCode(e.target.value)} placeholder="Course Code" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={questionText} onChange={(e) => setQuestionText(e.target.value)} placeholder="Question prompt" className="col-span-2 border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addQuestion.mutate()} disabled={!questionText} className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Add Question
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {questions.map((q: any) => (
              <div key={q.id} className="py-2 text-sm">
                <span className="text-xs font-semibold text-indigo-600 mr-2">{q.courseCode}</span>
                <span className="text-slate-800">{q.questionText}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-indigo-600" /> HR Recruitment Requisitions
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="Position Title" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={deptName} onChange={(e) => setDeptName(e.target.value)} placeholder="Department" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addOpening.mutate()} disabled={!jobTitle} className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Open Requisition
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {openings.map((o: any) => (
              <div key={o.id} className="py-2 text-sm flex justify-between">
                <span className="font-medium text-slate-900">{o.title} ({o.departmentName})</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">{o.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
