import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { PageFrame } from '../../components/ui/PageFrame';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/button';
import { apiClient } from '../../config/api';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { Clock, FileCheck2, Play, CheckCircle2, Ticket, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ExamQuestion {
  id: number;
  questionText: string;
  questionType?: string;
  optionsJson?: string;
  marks?: number;
}

interface ActiveSession {
  submissionId: number;
  examId: number;
  title: string;
  durationMinutes: number;
  questions: ExamQuestion[];
}

export default function StudentExamPortal() {
  const [pinByExam, setPinByExam] = useState<Record<number, string>>({});
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<any>(null);

  const { data: exams = [], isLoading: loadingExams } = useQuery({
    queryKey: ['student-portal-exams'],
    queryFn: async () => {
      const res = await apiClient.get('/api/v1/exams');
      return Array.isArray(res.data) ? res.data : (res.data?.data || []);
    },
    retry: false,
  });

  const { data: hallTickets = [] } = useQuery({
    queryKey: ['student-portal-hall-tickets'],
    queryFn: enterpriseModulesService.listHallTickets,
    retry: false,
  });

  useEffect(() => {
    if (!activeSession || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeSession, secondsLeft]);

  const startExam = async (exam: any) => {
    try {
      const res = await apiClient.post(`/api/v1/exams/${exam.id}/start`, {
        examPin: pinByExam[exam.id] || exam.examPin || undefined,
      });
      const data = res.data;
      setActiveSession({
        submissionId: data.submissionId,
        examId: data.examId ?? exam.id,
        title: data.title || exam.title || exam.name,
        durationMinutes: data.durationMinutes || exam.durationMinutes || 60,
        questions: data.questions || exam.questions || [],
      });
      setSecondsLeft((data.durationMinutes || exam.durationMinutes || 60) * 60);
      setAnswers({});
      setSubmittedResult(null);
      toast.success('Examination session started');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.response?.data?.detail || 'Unable to start exam session');
    }
  };

  const submitExam = async () => {
    if (!activeSession) return;
    setSubmitting(true);
    try {
      const payload = {
        submissionId: activeSession.submissionId,
        answers: Object.entries(answers).map(([qId, selectedAnswer]) => ({
          questionId: Number(qId),
          selectedAnswer,
        })),
      };
      const res = await apiClient.post(`/api/v1/exams/${activeSession.examId}/submit`, payload);
      setSubmittedResult(res.data || { status: 'SUBMITTED' });
      setActiveSession(null);
      toast.success('Exam submitted successfully');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  const parseOptions = (optionsJson?: string): string[] => {
    if (!optionsJson) return [];
    try {
      const parsed = JSON.parse(optionsJson);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return optionsJson.split(',').map((s) => s.trim()).filter(Boolean);
    }
  };

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (activeSession) {
    return (
      <PageFrame
        title={activeSession.title}
        description="Active examination session. Answer all questions and submit before the timer expires."
        breadcrumbs={[{ label: 'Student Portal', href: '/portal' }, { label: 'Exams', href: '/portal/exams' }, { label: 'Active Attempt' }]}
        actions={
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white font-mono text-xs font-bold text-slate-900">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <Button onClick={submitExam} disabled={submitting} size="sm" className="bg-slate-900 text-white hover:bg-slate-800">
              {submitting ? 'Submitting...' : 'Submit Exam'}
            </Button>
          </div>
        }
      >
        {activeSession.questions.length === 0 ? (
          <div className="bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
            No questions attached to this exam yet. You may still submit to record attendance.
          </div>
        ) : (
          <div className="space-y-4">
            {activeSession.questions.map((q, idx) => {
              const opts = parseOptions(q.optionsJson);
              return (
                <div key={q.id} className="bg-white border border-slate-200 p-5 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-sm font-semibold text-slate-900">
                      <span className="font-mono text-slate-500 mr-2">Q{idx + 1}.</span>
                      {q.questionText}
                    </div>
                    {q.marks && (
                      <span className="font-mono text-xs text-slate-500 shrink-0">{q.marks} pts</span>
                    )}
                  </div>

                  {opts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {opts.map((opt) => {
                        const selected = answers[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`text-left px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <textarea
                      rows={3}
                      value={answers[q.id] || ''}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Enter your answer..."
                      className="w-full border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </PageFrame>
    );
  }

  return (
    <PageFrame
      title="Examinations & Hall Tickets"
      description="View scheduled examinations, verify your hall ticket, and launch active online exam attempts."
      breadcrumbs={[{ label: 'Student Portal', href: '/portal' }, { label: 'Exams' }]}
    >
      <div className="space-y-6">
        {submittedResult && (
          <div className="bg-white border border-slate-300 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-slate-900 shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-slate-900">Examination Submitted</div>
                <div className="text-slate-600">
                  Status: {submittedResult.status || 'SUBMITTED'}
                  {submittedResult.score !== undefined ? ` • Score: ${submittedResult.score}` : ''}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scheduled / Published Exams */}
        <div className="bg-white border border-slate-200">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-slate-500" />
              Available &amp; Scheduled Exams
            </h2>
          </div>
          {loadingExams ? (
            <div className="p-6 text-xs text-slate-500">Loading examinations...</div>
          ) : exams.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              <AlertCircle className="w-6 h-6 text-slate-400 mx-auto mb-2" />
              No published examinations are currently open for your enrollment.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Exam</th>
                    <th className="px-5 py-2.5 font-semibold">Course</th>
                    <th className="px-5 py-2.5 font-semibold">Date &amp; Duration</th>
                    <th className="px-5 py-2.5 font-semibold">Status</th>
                    <th className="px-5 py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {exams.map((exam: any) => (
                    <tr key={exam.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-semibold text-slate-900">{exam.title || exam.name}</td>
                      <td className="px-5 py-3 font-mono text-slate-600">{exam.courseCode || 'CORE'}</td>
                      <td className="px-5 py-3 text-slate-600">
                        {exam.examDate || 'Scheduled'} • {exam.durationMinutes || 60} mins
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={exam.status || 'PUBLISHED'} />
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="PIN (if any)"
                            value={pinByExam[exam.id] || ''}
                            onChange={(e) => setPinByExam((p) => ({ ...p, [exam.id]: e.target.value }))}
                            className="w-24 border border-slate-200 px-2 py-1 text-xs font-mono"
                          />
                          <Button
                            size="sm"
                            onClick={() => startExam(exam)}
                            className="h-7 px-3 text-xs bg-slate-900 text-white hover:bg-slate-800"
                          >
                            <Play className="w-3 h-3 mr-1" /> Start Exam
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Hall Tickets */}
        <div className="bg-white border border-slate-200">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Ticket className="w-4 h-4 text-slate-500" />
              Issued Hall Tickets
            </h2>
          </div>
          {hallTickets.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">No hall tickets issued yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Ticket Code</th>
                    <th className="px-5 py-2.5 font-semibold">Exam</th>
                    <th className="px-5 py-2.5 font-semibold">Center / Room / Seat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {hallTickets.map((t: any) => (
                    <tr key={t.id}>
                      <td className="px-5 py-3 font-mono font-semibold text-slate-900">{t.ticketCode}</td>
                      <td className="px-5 py-3 text-slate-800">{t.examName}</td>
                      <td className="px-5 py-3 text-slate-600">
                        {t.examCenter} • Room {t.roomNumber} • Seat {t.seatNumber}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageFrame>
  );
}
