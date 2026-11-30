import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import {
  ClipboardCheck,
  UserPlus,
  IndianRupee,
  Award,
  Check,
  CheckCheck,
  Play,
  Pause,
  RotateCcw,
  Building2,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

type ScenarioId = 'attendance' | 'admission' | 'payment' | 'results';

interface PropagationStage {
  id: string;
  actor: string;
  role: string;
  pendingLabel: string;
  doneLabel: string;
  summaryTitle: string;
  summaryDetail: string;
  metricLabel: string;
  metricBefore: string;
  metricAfter: string;
}

interface ScenarioSpec {
  id: ScenarioId;
  label: string;
  modulePath: string;
  contextTitle: string;
  contextMeta: string;
  operatorName: string;
  operatorAvatar: string;
  ctaIdle: string;
  ctaSaving: string;
  ctaDone: string;
  stages: [PropagationStage, PropagationStage, PropagationStage, PropagationStage];
}

const ROSTER_STUDENTS = [
  { roll: '101', name: 'Aditi Deshmukh', initials: 'AD', standing: '96.4%', present: true },
  { roll: '102', name: 'Kabir Malhotra', initials: 'KM', standing: '91.2%', present: true },
  { roll: '103', name: 'Meera Iyer', initials: 'MI', standing: '98.0%', present: true },
  { roll: '104', name: 'Aarav Sharma', initials: 'AS', standing: '94.2%', present: true, highlight: true },
  { roll: '105', name: 'Rohan Kulkarni', initials: 'RK', standing: '82.5%', present: false },
];

const ADMISSION_CHECKS = [
  { doc: '10th & 12th Academic Transcripts', ref: 'CBSE-2026-8841', status: 'Verified' },
  { doc: 'Transfer & Migration Certificate', ref: 'TC-9042', status: 'Verified' },
  { doc: 'Guardian Identity & Contact KYC', ref: 'KYC-VER-112', status: 'Verified' },
  { doc: 'Program Fee Tier Assignment', ref: 'B.Sc. CS · Batch A', status: 'Mapped' },
];

const FEE_LINE_ITEMS = [
  { head: 'Term II Tuition Fee', code: 'TUIT-2026-T2', mode: 'Razorpay UPI' },
  { head: 'Laboratory & Library Access', code: 'LAB-2026-T2', mode: 'Razorpay UPI' },
  { head: 'Hostel & Mess Settlement', code: 'HST-2026-T2', mode: 'Razorpay UPI' },
  { head: 'End-Semester Examination Fee', code: 'EXM-2026-T2', mode: 'Razorpay UPI' },
];

const EXAM_RESULTS_ROWS = [
  { code: 'PHY-201', subject: 'Applied Physics II', internal: '28 / 30', external: '64 / 70', grade: 'A+' },
  { code: 'CSC-204', subject: 'Data Structures', internal: '27 / 30', external: '61 / 70', grade: 'A' },
  { code: 'MTH-202', subject: 'Linear Algebra', internal: '26 / 30', external: '59 / 70', grade: 'A' },
  { code: 'ENG-201', subject: 'Academic Writing', internal: '29 / 30', external: '63 / 70', grade: 'A+' },
];

const SCENARIOS: ScenarioSpec[] = [
  {
    id: 'attendance',
    label: 'Mark Attendance',
    modulePath: 'Academics / Daily Attendance',
    contextTitle: 'Class X-A · Physics (PHY-102)',
    contextMeta: 'Period 02 · 10:15 AM · 40 Enrolled',
    operatorName: 'Prof. Ananya Nair',
    operatorAvatar: '/characters/faculty.jpg',
    ctaIdle: 'Save Attendance',
    ctaSaving: 'Saving Register…',
    ctaDone: 'Attendance Saved',
    stages: [
      {
        id: 'faculty',
        actor: 'Faculty Desk',
        role: 'Prof. Ananya Nair',
        pendingLabel: 'Marking roster',
        doneLabel: 'Register saved',
        summaryTitle: 'Section register submitted',
        summaryDetail: '38 present and 2 absent entries committed for Period 02.',
        metricLabel: 'Session attendance',
        metricBefore: 'Draft (Unsaved)',
        metricAfter: '38 / 40 (95.0%)',
      },
      {
        id: 'hod',
        actor: 'HOD Dashboard',
        role: 'Department of Sciences',
        pendingLabel: 'Awaiting submission',
        doneLabel: 'Register locked',
        summaryTitle: 'Department attendance updated',
        summaryDetail: 'Class X-A marked complete; 2 absentee follow-ups queued for counseling.',
        metricLabel: 'Class status',
        metricBefore: 'Pending Period 02',
        metricAfter: 'Verified · 2 Flagged',
      },
      {
        id: 'parent',
        actor: 'Parent Notification',
        role: 'Rajesh Sharma (Guardian)',
        pendingLabel: 'Queued',
        doneLabel: 'Delivered',
        summaryTitle: 'Verified WhatsApp & SMS sent',
        summaryDetail:
          '“Aarav Sharma was marked Present for Physics (10:15 AM).”',
        metricLabel: 'Delivery channel',
        metricBefore: 'Preparing notice',
        metricAfter: 'WhatsApp · Read',
      },
      {
        id: 'student',
        actor: 'Student Portal',
        role: 'Aarav Sharma (Roll #104)',
        pendingLabel: 'Syncing standing',
        doneLabel: 'Updated',
        summaryTitle: 'Term standing recalculated',
        summaryDetail: 'Attendance standing updated automatically on the student dashboard.',
        metricLabel: 'Term standing',
        metricBefore: '93.8%',
        metricAfter: '94.2% · Eligible',
      },
    ],
  },
  {
    id: 'admission',
    label: 'Approve Admission',
    modulePath: 'Admissions / Applicant Review',
    contextTitle: 'Application #ADM-2026-418 · Aarav Sharma',
    contextMeta: 'B.Sc. Computer Science · Intake 2026–27',
    operatorName: 'Meera Kulkarni',
    operatorAvatar: '/characters/registrar.jpg',
    ctaIdle: 'Approve & Enroll',
    ctaSaving: 'Enrolling Student…',
    ctaDone: 'Student Enrolled',
    stages: [
      {
        id: 'registrar',
        actor: 'Registrar Desk',
        role: 'Meera Kulkarni',
        pendingLabel: 'Reviewing dossier',
        doneLabel: 'Approved',
        summaryTitle: 'Admission file approved',
        summaryDetail: 'All academic transcripts and guardian KYC verified.',
        metricLabel: 'Application status',
        metricBefore: 'Pending Review',
        metricAfter: 'Approved · Roll #204',
      },
      {
        id: 'accounts',
        actor: 'Accounts Office',
        role: 'Fee Structure Desk',
        pendingLabel: 'Waiting for roll no.',
        doneLabel: 'Invoice issued',
        summaryTitle: 'Term I fee invoice generated',
        summaryDetail: 'Applicable INR fee heads mapped to Batch A.',
        metricLabel: 'Fee ledger',
        metricBefore: 'Not mapped',
        metricAfter: '#INV-2026-089 Ready',
      },
      {
        id: 'parent',
        actor: 'Parent Welcome',
        role: 'Rajesh Sharma (Guardian)',
        pendingLabel: 'Queued',
        doneLabel: 'Sent',
        summaryTitle: 'Enrollment confirmation delivered',
        summaryDetail:
          '“Welcome to EduPulse! Aarav is enrolled in B.Sc. CS (Roll #204).”',
        metricLabel: 'Portal credentials',
        metricBefore: 'Inactive',
        metricAfter: 'Issued & Sent',
      },
      {
        id: 'student',
        actor: 'Student Portal',
        role: 'Aarav Sharma (Roll #204)',
        pendingLabel: 'Provisioning',
        doneLabel: 'Unlocked',
        summaryTitle: 'Timetable & study notes unlocked',
        summaryDetail: 'Student receives digital ID, class timetable, and course spaces.',
        metricLabel: 'Portal access',
        metricBefore: 'Applicant view',
        metricAfter: 'Active Student',
      },
    ],
  },
  {
    id: 'payment',
    label: 'Collect Fee',
    modulePath: 'Finance / Fee Reconciliation',
    contextTitle: 'Invoice #INV-2026-089 · Aarav Sharma',
    contextMeta: 'Term II Settlement · Ref #RZP-98412',
    operatorName: 'Rajesh Sharma',
    operatorAvatar: '/characters/parent.jpg',
    ctaIdle: 'Reconcile Payment',
    ctaSaving: 'Settling Ledger…',
    ctaDone: 'Invoice Settled',
    stages: [
      {
        id: 'checkout',
        actor: 'Razorpay UPI',
        role: 'Rajesh Sharma (Parent)',
        pendingLabel: 'Authorizing UPI',
        doneLabel: 'Captured',
        summaryTitle: 'UPI settlement confirmed',
        summaryDetail: 'Gateway confirmation received with zero manual bank matching.',
        metricLabel: 'Gateway status',
        metricBefore: 'Awaiting UPI',
        metricAfter: 'Captured · #RZP-98412',
      },
      {
        id: 'finance',
        actor: 'Finance Desk',
        role: 'Institutional Accounts',
        pendingLabel: 'Pending entry',
        doneLabel: 'Reconciled',
        summaryTitle: 'Daily collection register updated',
        summaryDetail: 'All 4 fee heads posted to the audit-ready INR cashbook.',
        metricLabel: 'Ledger sync',
        metricBefore: 'Unreconciled',
        metricAfter: 'Auto-reconciled',
      },
      {
        id: 'receipt',
        actor: 'Parent Receipt',
        role: 'Rajesh Sharma (Guardian)',
        pendingLabel: 'Generating PDF',
        doneLabel: 'Delivered',
        summaryTitle: 'Official PDF receipt delivered',
        summaryDetail:
          '“Thank you! Receipt_INV-089.pdf has been attached on WhatsApp & Portal.”',
        metricLabel: 'Receipt file',
        metricBefore: 'Pending',
        metricAfter: 'PDF Verified',
      },
      {
        id: 'student',
        actor: 'Student Fee Pass',
        role: 'Aarav Sharma (Roll #204)',
        pendingLabel: 'Checking dues',
        doneLabel: 'Cleared',
        summaryTitle: 'Invoice marked settled',
        summaryDetail: 'Pending dues cleared; exam hall ticket eligibility unlocked.',
        metricLabel: 'Balance standing',
        metricBefore: 'Due',
        metricAfter: 'Cleared · INR 0 Due',
      },
    ],
  },
  {
    id: 'results',
    label: 'Publish Examination Results',
    modulePath: 'Examinations / Term II Moderation',
    contextTitle: 'B.Sc. Computer Science · Semester IV',
    contextMeta: 'Controller of Examinations · 120 Candidates',
    operatorName: 'Dr. Vikramaditya Rao',
    operatorAvatar: '/characters/faculty.jpg',
    ctaIdle: 'Publish Results',
    ctaSaving: 'Signing Transcripts…',
    ctaDone: 'Results Published',
    stages: [
      {
        id: 'examcell',
        actor: 'Exam Cell',
        role: 'Moderation Board',
        pendingLabel: 'Draft moderation',
        doneLabel: 'Published',
        summaryTitle: 'Semester IV gradebook locked',
        summaryDetail: 'Internal and external marks finalized under CBCS grading rules.',
        metricLabel: 'Moderation',
        metricBefore: 'Draft Review',
        metricAfter: 'Signed & Locked',
      },
      {
        id: 'dean',
        actor: 'Academic Dean Desk',
        role: 'Result Analytics',
        pendingLabel: 'Computing pass rate',
        doneLabel: 'Updated',
        summaryTitle: 'Department pass summary ready',
        summaryDetail: 'Batch grade distribution and credit summaries updated live.',
        metricLabel: 'Batch standing',
        metricBefore: 'Awaiting lock',
        metricAfter: '96.7% Pass · Verified',
      },
      {
        id: 'parent',
        actor: 'Parent Alert',
        role: 'Rajesh Sharma (Guardian)',
        pendingLabel: 'Queued',
        doneLabel: 'Delivered',
        summaryTitle: 'Result summary sent to parents',
        summaryDetail:
          '“Term II Semester IV results are now published on the EduPulse Portal.”',
        metricLabel: 'Notification',
        metricBefore: 'Scheduled',
        metricAfter: 'Delivered',
      },
      {
        id: 'student',
        actor: 'Student Portal',
        role: 'Aarav Sharma (Roll #204)',
        pendingLabel: 'Generating card',
        doneLabel: 'Available',
        summaryTitle: 'Digital grade card published',
        summaryDetail: 'Subject-wise grades and SGPA 8.9 transcript ready to download.',
        metricLabel: 'Term II SGPA',
        metricBefore: 'Withheld',
        metricAfter: '8.90 · Pass',
      },
    ],
  },
];

export default function ConnectedPulseDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = SCENARIOS[scenarioIdx];

  // Propagate stages 0 -> 1 -> 2 -> 3 deterministically over time
  useEffect(() => {
    if (prefersReducedMotion) {
      setStageIdx(3);
      return;
    }
    if (!isInView || paused) return;

    const timer = setInterval(() => {
      setStageIdx((prev) => {
        if (prev < 3) return prev + 1;
        setScenarioIdx((s) => (s + 1) % SCENARIOS.length);
        return 0;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [prefersReducedMotion, isInView, paused]);

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setStageIdx(prefersReducedMotion ? 3 : 0);
  };

  const handleReplay = () => {
    if (prefersReducedMotion) {
      setStageIdx(3);
      return;
    }
    setStageIdx(0);
    setPaused(false);
  };

  const isCommitted = stageIdx >= 1;
  const activeStage = current.stages[stageIdx];

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 border-t border-zinc-800 bg-zinc-950/60"
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header + Scenario Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 mb-3">
              Connected Campus Flow
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-white leading-[1.08]">
              One action. Synchronized everywhere.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-400 leading-relaxed">
              Select a campus workflow to watch one real action propagate across
              department desks, parent notifications, and student portals.
            </p>
          </div>

          {/* Four Selectable Workflow Scenarios */}
          <div
            role="group"
            aria-label="Select campus workflow scenario"
            className="flex flex-wrap gap-2"
          >
            {SCENARIOS.map((scenario, idx) => {
              const selected = scenarioIdx === idx;
              const Icon =
                scenario.id === 'attendance'
                  ? ClipboardCheck
                  : scenario.id === 'admission'
                    ? UserPlus
                    : scenario.id === 'payment'
                      ? IndianRupee
                      : Award;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSelectScenario(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-white text-zinc-950 border-white'
                      : 'bg-[#09090B] text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{scenario.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* High-Fidelity Enterprise Product Surface */}
        <div
          style={{ backgroundColor: '#FAFAF9', color: '#0F172A' }}
          className="rounded-lg border border-slate-300/90 shadow-2xl overflow-hidden"
        >
          {/* Top Enterprise Application Bar */}
          <div className="px-5 sm:px-6 py-3.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-700" />
                <span
                  style={{ color: '#0F172A' }}
                  className="text-xs sm:text-sm font-semibold tracking-tight"
                >
                  EduPulse ERP
                </span>
              </div>
              <span className="text-slate-300">/</span>
              <span className="text-xs sm:text-sm font-medium text-slate-600 truncate">
                {current.modulePath}
              </span>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-[11px] font-medium text-slate-500">
                Interactive workflow preview · Deterministic sample data
              </span>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume demonstration' : 'Pause demonstration'}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  color: '#0F172A',
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{paused ? 'Resume' : 'Pause'}</span>
              </button>
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay demonstration"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  color: '#0F172A',
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>
            </div>
          </div>

          {/* Main 12-Col Master-Detail Workbench */}
          <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* LEFT (7 cols): Primary EduPulse Enterprise Interface */}
            <div className="lg:col-span-7 bg-white p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                {/* Context Header & Save Action */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={current.operatorAvatar}
                      alt={current.operatorName}
                      className="w-11 h-11 rounded-md object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p
                        style={{ color: '#0F172A', textShadow: 'none' }}
                        className="text-base sm:text-lg font-semibold tracking-tight truncate"
                      >
                        {current.contextTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 truncate">
                        {current.contextMeta} · {current.operatorName}
                      </p>
                    </div>
                  </div>

                  {/* Primary Action Button (Pending Amber -> Saved Emerald) */}
                  <button
                    type="button"
                    onClick={() => {
                      setStageIdx(1);
                      setPaused(true);
                    }}
                    style={{
                      backgroundColor: isCommitted ? '#047857' : '#0F172A',
                      color: '#FFFFFF',
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0"
                  >
                    {isCommitted ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                    )}
                    <span>
                      {isCommitted
                        ? current.ctaDone
                        : stageIdx === 0
                          ? current.ctaIdle
                          : current.ctaSaving}
                    </span>
                  </button>
                </div>

                {/* Scenario-Specific High-Fidelity Interface Table */}
                <motion.div
                  key={current.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5"
                >
                    {/* 1. ATTENDANCE ROSTER TABLE */}
                    {current.id === 'attendance' && (
                      <div>
                        <div className="grid grid-cols-3 gap-3 mb-4">
                          <div className="px-3.5 py-2.5 rounded-md bg-slate-50 border border-slate-200">
                            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                              Present
                            </p>
                            <p className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
                              38 / 40
                            </p>
                          </div>
                          <div className="px-3.5 py-2.5 rounded-md bg-slate-50 border border-slate-200">
                            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                              Session Rate
                            </p>
                            <p className="text-lg font-semibold text-emerald-700 tabular-nums mt-0.5">
                              95.0%
                            </p>
                          </div>
                          <div className="px-3.5 py-2.5 rounded-md bg-slate-50 border border-slate-200">
                            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                              Register Status
                            </p>
                            <p
                              className={`text-sm font-semibold mt-1 ${
                                isCommitted ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {isCommitted ? 'Saved & Locked' : 'Unsaved Draft'}
                            </p>
                          </div>
                        </div>

                        <div className="border border-slate-200 rounded-md overflow-hidden">
                          <div className="grid grid-cols-12 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            <div className="col-span-2">Roll</div>
                            <div className="col-span-5">Student</div>
                            <div className="col-span-2 text-right">Term %</div>
                            <div className="col-span-3 text-right">Status</div>
                          </div>
                          <div className="divide-y divide-slate-200">
                            {ROSTER_STUDENTS.map((s) => (
                              <div
                                key={s.roll}
                                className={`grid grid-cols-12 items-center px-4 py-2.5 text-sm transition-colors ${
                                  s.highlight && stageIdx === 3
                                    ? 'bg-emerald-50/70'
                                    : 'bg-white'
                                }`}
                              >
                                <div className="col-span-2 font-mono text-xs text-slate-500">
                                  #{s.roll}
                                </div>
                                <div className="col-span-5 flex items-center gap-2.5 min-w-0">
                                  {s.highlight ? (
                                    <img
                                      src="/characters/student.svg"
                                      alt={s.name}
                                      className="w-7 h-7 rounded-md object-cover border border-slate-200 shrink-0"
                                    />
                                  ) : (
                                    <span className="w-7 h-7 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center justify-center shrink-0">
                                      {s.initials}
                                    </span>
                                  )}
                                  <span className="font-medium text-slate-900 truncate">
                                    {s.name}
                                  </span>
                                </div>
                                <div className="col-span-2 text-right font-mono text-xs text-slate-600 tabular-nums">
                                  {s.standing}
                                </div>
                                <div className="col-span-3 flex justify-end">
                                  <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                      s.present
                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                                    }`}
                                  >
                                    {s.present ? 'Present' : 'Absent'}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 2. ADMISSIONS VERIFICATION WORKBENCH */}
                    {current.id === 'admission' && (
                      <div className="border border-slate-200 rounded-md overflow-hidden">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                          <span>Applicant Verification Checklist</span>
                          <span className={isCommitted ? 'text-emerald-700' : 'text-amber-700'}>
                            {isCommitted ? 'Enrolled · Roll #204' : 'Ready for Approval'}
                          </span>
                        </div>
                        <div className="divide-y divide-slate-200">
                          {ADMISSION_CHECKS.map((item) => (
                            <div
                              key={item.ref}
                              className="px-4 py-3 flex items-center justify-between gap-4 bg-white text-sm"
                            >
                              <div>
                                <p className="font-medium text-slate-900">{item.doc}</p>
                                <p className="text-xs font-mono text-slate-500">{item.ref}</p>
                              </div>
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700">
                                <Check className="w-3.5 h-3.5" />
                                {item.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 3. FEE COLLECTION & LEDGER RECONCILIATION */}
                    {current.id === 'payment' && (
                      <div className="border border-slate-200 rounded-md overflow-hidden">
                        <div className="grid grid-cols-12 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          <div className="col-span-6">Fee Head</div>
                          <div className="col-span-3">Channel</div>
                          <div className="col-span-3 text-right">Ledger</div>
                        </div>
                        <div className="divide-y divide-slate-200">
                          {FEE_LINE_ITEMS.map((item) => (
                            <div
                              key={item.code}
                              className="grid grid-cols-12 items-center px-4 py-3 bg-white text-sm"
                            >
                              <div className="col-span-6">
                                <p className="font-medium text-slate-900">{item.head}</p>
                                <p className="text-xs font-mono text-slate-500">{item.code}</p>
                              </div>
                              <div className="col-span-3 text-xs text-slate-600">
                                {item.mode}
                              </div>
                              <div className="col-span-3 flex justify-end">
                                <span
                                  className={`px-2 py-0.5 rounded text-xs font-medium border ${
                                    isCommitted
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : 'bg-amber-50 text-amber-800 border-amber-200'
                                  }`}
                                >
                                  {isCommitted ? 'Settled' : 'Pending'}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4. EXAMINATION RESULTS GRADEBOOK */}
                    {current.id === 'results' && (
                      <div className="border border-slate-200 rounded-md overflow-hidden">
                        <div className="grid grid-cols-12 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          <div className="col-span-6">Course</div>
                          <div className="col-span-2 text-right">Internal</div>
                          <div className="col-span-2 text-right">External</div>
                          <div className="col-span-2 text-right">Grade</div>
                        </div>
                        <div className="divide-y divide-slate-200">
                          {EXAM_RESULTS_ROWS.map((row) => (
                            <div
                              key={row.code}
                              className="grid grid-cols-12 items-center px-4 py-3 bg-white text-sm"
                            >
                              <div className="col-span-6">
                                <p className="font-medium text-slate-900">{row.subject}</p>
                                <p className="text-xs font-mono text-slate-500">{row.code}</p>
                              </div>
                              <div className="col-span-2 text-right font-mono text-xs text-slate-600 tabular-nums">
                                {row.internal}
                              </div>
                              <div className="col-span-2 text-right font-mono text-xs text-slate-600 tabular-nums">
                                {row.external}
                              </div>
                              <div className="col-span-2 flex justify-end">
                                <span
                                  className={`px-2 py-0.5 rounded text-xs font-semibold border ${
                                    isCommitted
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : 'bg-slate-100 text-slate-700 border-slate-200'
                                  }`}
                                >
                                  {row.grade}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
              </div>
            </div>

            {/* RIGHT (5 cols): Sequential Propagation Timeline & Live State */}
            <div className="lg:col-span-5 bg-slate-50/70 p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Downstream Propagation
                  </p>
                  <span className="text-xs font-mono text-slate-500">
                    Stage {stageIdx + 1} of 4
                  </span>
                </div>

                {/* 4-Stage Interactive Stepper */}
                <div className="space-y-2.5">
                  {current.stages.map((stage, idx) => {
                    const reached = stageIdx >= idx;
                    const active = stageIdx === idx;
                    const StageIcon =
                      idx === 0
                        ? ShieldCheck
                        : idx === 1
                          ? Building2
                          : idx === 2
                            ? MessageSquare
                            : GraduationCap;

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => {
                          setStageIdx(idx);
                          setPaused(true);
                        }}
                        style={{
                          backgroundColor: active ? '#FFFFFF' : reached ? '#F8FAFC' : '#F1F5F9',
                          borderColor: active ? '#0F172A' : reached ? '#CBD5E1' : '#E2E8F0',
                        }}
                        className="w-full text-left p-3.5 rounded-md border transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                                reached
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-white text-slate-400 border border-slate-200'
                              }`}
                            >
                              <StageIcon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p
                                style={{ color: '#0F172A' }}
                                className="text-sm font-semibold truncate"
                              >
                                {idx + 1}. {stage.actor}
                              </p>
                              <p className="text-xs text-slate-500 truncate">{stage.role}</p>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium shrink-0 ${
                              reached
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {reached ? (
                              <>
                                <CheckCheck className="w-3 h-3" />
                                {stage.doneLabel}
                              </>
                            ) : (
                              stage.pendingLabel
                            )}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Stage Detail Inspector */}
              <motion.div
                key={`${current.id}-${activeStage.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded-md border border-slate-200 bg-white p-4"
              >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {activeStage.actor} State
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      {activeStage.metricAfter}
                    </span>
                  </div>
                  <h3
                    style={{ color: '#0F172A', textShadow: 'none' }}
                    className="text-base font-semibold"
                  >
                    {activeStage.summaryTitle}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {activeStage.summaryDetail}
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{activeStage.metricLabel}</span>
                    <span className="font-mono text-slate-400 line-through">
                      {activeStage.metricBefore}
                    </span>
                  </div>
                </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
