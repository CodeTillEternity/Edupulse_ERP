import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import {
  ClipboardCheck,
  UserPlus,
  IndianRupee,
  CheckCircle2,
  CheckCheck,
  RotateCcw,
  Building2,
} from 'lucide-react';

interface NodeScenario {
  id: 'attendance' | 'admission' | 'payment';
  label: string;
  actorName: string;
  actorRole: string;
  actorAvatar: string;
  actorAction: string;
  actorDone: string;
  edgeLabels: [string, string, string];
  officeNodeTitle: string;
  officePending: string;
  officeDone: string;
  officeSub: string;
  parentName: string;
  parentPending: string;
  parentDone: string;
  parentSub: string;
  studentTitle: string;
  studentPending: string;
  studentDone: string;
  studentSub: string;
  beats: [string, string, string, string];
}

const SCENARIOS: NodeScenario[] = [
  {
    id: 'attendance',
    label: 'Mark Attendance',
    actorName: 'Prof. Ananya Nair',
    actorRole: 'Physics Faculty',
    actorAvatar: '/characters/faculty.jpg',
    actorAction: 'Marking Class X-A · Period 02…',
    actorDone: 'Marked 38 Present, 2 Absent',
    edgeLabels: ['Updating register', 'Sending WhatsApp', 'Updating 94%'],
    officeNodeTitle: 'HOD & Principal Desk',
    officePending: 'Waiting for Period 02…',
    officeDone: '38 / 40 Present · Locked',
    officeSub: 'Daily attendance register saved',
    parentName: 'Rajesh Sharma (Parent)',
    parentPending: 'Waiting for alert…',
    parentDone: 'Aarav marked Present (10:15 AM)',
    parentSub: 'Delivered on WhatsApp',
    studentTitle: 'Aarav Sharma (Student)',
    studentPending: 'Term Standing: 93.8%…',
    studentDone: 'Attendance standing updated',
    studentSub: '94.2% Term Standing',
    beats: ['0.0s Faculty marks', '1.8s HOD desk', '3.6s Parent alert', '5.4s Student portal'],
  },
  {
    id: 'admission',
    label: 'Approve Admission',
    actorName: 'Meera Kulkarni',
    actorRole: 'Campus Registrar',
    actorAvatar: '/characters/registrar.jpg',
    actorAction: 'Reviewing #ADM-2026-418…',
    actorDone: 'Approved Aarav for B.Sc. CS',
    edgeLabels: ['Generating invoice', 'Sending welcome', 'Issuing Roll #204'],
    officeNodeTitle: 'Accounts & Admissions',
    officePending: 'Awaiting approval…',
    officeDone: 'Term I Invoice #INV-089 Ready',
    officeSub: 'INR fee schedule mapped',
    parentName: 'Rajesh Sharma (Parent)',
    parentPending: 'Waiting for confirmation…',
    parentDone: 'Welcome! Roll #204 & login sent',
    parentSub: 'Delivered on WhatsApp',
    studentTitle: 'Aarav Sharma (Student)',
    studentPending: 'Application under review…',
    studentDone: 'Timetable & notes unlocked',
    studentSub: 'Roll #204 · Active Student',
    beats: ['0.0s Registrar approves', '1.8s Accounts desk', '3.6s Parent notice', '5.4s Student ID'],
  },
  {
    id: 'payment',
    label: 'Collect Fee',
    actorName: 'Rajesh Sharma',
    actorRole: 'Parent (Razorpay UPI)',
    actorAvatar: '/characters/parent.jpg',
    actorAction: 'Authorizing UPI #RZP-98412…',
    actorDone: 'Paid Term II Tuition & Hostel',
    edgeLabels: ['Reconciling ledger', 'Attaching PDF', 'Clearing dues'],
    officeNodeTitle: 'Accounts & Audit Desk',
    officePending: 'Awaiting UPI settlement…',
    officeDone: 'Daybook Auto-Reconciled',
    officeSub: 'Zero manual entry',
    parentName: 'Rajesh Sharma (Parent)',
    parentPending: 'Generating PDF receipt…',
    parentDone: 'Receipt_INV-089.pdf delivered',
    parentSub: 'Verified on WhatsApp',
    studentTitle: 'Aarav Sharma (Student)',
    studentPending: 'Checking payment…',
    studentDone: 'Invoice marked settled',
    studentSub: 'INR 0.00 Due · Hall Ticket Clear',
    beats: ['0.0s Parent pays UPI', '1.8s Cashbook sync', '3.6s PDF receipt', '5.4s Fee pass'],
  },
];

function PortDot({ active, color = '#059669' }: { active: boolean; color?: string }) {
  return (
    <span
      style={{
        backgroundColor: active ? color : '#cbd5e1',
        boxShadow: active ? `0 0 0 4px ${color}24` : 'none',
      }}
      className="w-3 h-3 rounded-full border-2 border-white transition-all duration-300 shrink-0"
    />
  );
}

export default function ConnectedPulseDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [beat, setBeat] = useState<number>(0);
  const [paused, setPaused] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const srcPortRef = useRef<HTMLDivElement>(null);
  const dstPortRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const [wires, setWires] = useState<
    { d: string; mx: number; my: number }[]
  >([]);

  const measureWires = useCallback(() => {
    const canvas = canvasRef.current;
    const src = srcPortRef.current;
    if (!canvas || !src) return;
    const cRect = canvas.getBoundingClientRect();
    const sRect = src.getBoundingClientRect();
    if (cRect.width === 0 || sRect.width === 0) return;

    const sx = sRect.left + sRect.width / 2 - cRect.left;
    const sy = sRect.top + sRect.height / 2 - cRect.top;

    const next = dstPortRefs.current.map((dst) => {
      if (!dst) return null;
      const dRect = dst.getBoundingClientRect();
      if (dRect.width === 0) return null;
      const dx = dRect.left + dRect.width / 2 - cRect.left;
      const dy = dRect.top + dRect.height / 2 - cRect.top;
      const cx1 = sx + (dx - sx) * 0.48;
      const cx2 = sx + (dx - sx) * 0.52;
      return {
        d: `M ${sx} ${sy} C ${cx1} ${sy}, ${cx2} ${dy}, ${dx} ${dy}`,
        mx: (sx + dx) / 2,
        my: (sy + dy) / 2,
      };
    });

    if (next.every((item): item is { d: string; mx: number; my: number } => item !== null)) {
      setWires(next);
    }
  }, []);

  useLayoutEffect(() => {
    measureWires();
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measureWires());
    ro.observe(canvas);
    window.addEventListener('resize', measureWires);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureWires);
    };
  }, [measureWires, activeIdx, beat]);

  // Slow sequential temporal flow for the active scenario: Beat 0 -> 1 (1.8s) -> 2 (3.6s) -> 3 (5.4s)
  useEffect(() => {
    if (prefersReducedMotion) {
      setBeat(3);
      return;
    }
    setBeat(0);
    const t1 = setTimeout(() => setBeat(1), 1800);
    const t2 = setTimeout(() => setBeat(2), 3600);
    const t3 = setTimeout(() => setBeat(3), 5400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [activeIdx, prefersReducedMotion]);

  // After the last beat finishes, advance to the next scenario and loop back to initial flow
  useEffect(() => {
    if (prefersReducedMotion || !isInView || paused) return;
    const tNext = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % SCENARIOS.length);
    }, 8200);
    return () => clearTimeout(tNext);
  }, [activeIdx, prefersReducedMotion, isInView, paused]);

  const replayTimeline = () => {
    if (prefersReducedMotion) return;
    setPaused(false);
    setBeat(0);
    setTimeout(() => setBeat(1), 1800);
    setTimeout(() => setBeat(2), 3600);
    setTimeout(() => setBeat(3), 5400);
  };

  const current = SCENARIOS[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 border-t border-zinc-800 bg-zinc-950/60"
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header + Scenario Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 mb-3">
              Connected Campus Flow
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-white leading-[1.08]">
              One action. Synchronized everywhere.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-400 leading-relaxed">
              Watch how one campus action flows live across every actor node in
              real time.
            </p>
          </div>

          <div
            role="group"
            aria-label="Simulate connected ERP action"
            className="flex flex-wrap gap-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {SCENARIOS.map((scenario, idx) => {
              const selected = activeIdx === idx;
              const Icon =
                scenario.id === 'attendance'
                  ? ClipboardCheck
                  : scenario.id === 'admission'
                    ? UserPlus
                    : IndianRupee;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveIdx(idx);
                    setPaused(true);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all cursor-pointer ${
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

        {/* PURE WHITE ARCHITECTURAL NODAL FLOW CANVAS */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            backgroundColor: '#FFFFFF',
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            color: '#0f172a',
          }}
          className="rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        >
          {/* Top White Canvas Toolbar (Timeline Beats + Replay) */}
          <div className="px-4 sm:px-6 py-3.5 bg-white/95 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {current.beats.map((b, idx) => {
                const reached = beat >= idx;
                const active = beat === idx;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBeat(idx)}
                    style={{
                      backgroundColor: active
                        ? '#0f172a'
                        : reached
                          ? '#ecfdf5'
                          : '#f8fafc',
                      borderColor: active
                        ? '#0f172a'
                        : reached
                          ? '#a7f3d0'
                          : '#e2e8f0',
                      color: active
                        ? '#ffffff'
                        : reached
                          ? '#065f46'
                          : '#64748b',
                    }}
                    className="px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer"
                  >
                    {b}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={replayTimeline}
              style={{
                backgroundColor: '#f8fafc',
                borderColor: '#cbd5e1',
                color: '#0f172a',
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Flow</span>
            </button>
          </div>

          {/* Interactive Nodal Canvas Body */}
          <div ref={canvasRef} className="relative p-6 sm:p-10 lg:p-12">
            {/* Pixel-Exact Port-to-Port Bezier Flow SVG Overlay */}
            <svg
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full overflow-visible z-0"
            >
              {wires.map((wire, idx) => {
                const activeAt = idx + 1;
                const color = idx === 0 ? '#d97706' : idx === 1 ? '#059669' : '#2563eb';
                const isActive = beat >= activeAt;
                return (
                  <g key={`wire-g-${idx}`}>
                    <path
                      d={wire.d}
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />
                    {isActive && (
                      <motion.path
                        key={`wire-${current.id}-${idx}`}
                        d={wire.d}
                        fill="none"
                        stroke={color}
                        strokeWidth="2.8"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.25, ease: 'easeInOut' }}
                      />
                    )}
                    {beat === activeAt && !prefersReducedMotion && (
                      <circle r="5.5" fill={color}>
                        <animateMotion dur="1.5s" repeatCount="1" fill="freeze" path={wire.d} />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Floating Real-Time Edge Labels Positioned at Exact Wire Midpoints */}
            <div className="hidden lg:block pointer-events-none absolute inset-0 z-20" aria-hidden="true">
              {wires.map((wire, idx) => {
                const activeAt = idx + 1;
                const isActive = beat >= activeAt;
                const tone =
                  idx === 0
                    ? 'text-amber-700 border-amber-200 bg-amber-50'
                    : idx === 1
                      ? 'text-emerald-700 border-emerald-200 bg-emerald-50'
                      : 'text-blue-700 border-blue-200 bg-blue-50';
                return (
                  <div
                    key={`label-${idx}`}
                    style={{ left: wire.mx, top: wire.my }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full border text-[11px] font-semibold whitespace-nowrap shadow-sm transition-all duration-300 ${
                      isActive ? tone : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    {current.edgeLabels[idx]}
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-0 items-center relative z-10">
              {/* LEFT: SOURCE ACTOR NODE (4 cols) */}
              <div className="lg:col-span-4 relative">
                <motion.div
                  key={`node-src-${current.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0.75, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28 }}
                  className="relative rounded-2xl bg-white border-2 border-amber-500 shadow-lg p-5"
                >
                  {/* Right Output Port */}
                  <div
                    ref={srcPortRef}
                    className="hidden lg:flex absolute -right-2 top-1/2 -translate-y-1/2 items-center"
                  >
                    <PortDot active={beat >= 0} color="#d97706" />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-semibold">
                      Trigger Actor
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {beat >= 1 ? 'Completed' : 'Acting'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 mb-4">
                    <img
                      src={current.actorAvatar}
                      alt={current.actorName}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-sm shrink-0"
                    />
                    <div className="min-w-0">
                      <p
                        style={{ color: '#0f172a', textShadow: 'none' }}
                        className="text-base font-bold truncate"
                      >
                        {current.actorName}
                      </p>
                      <p className="text-xs font-medium text-amber-700 truncate">
                        {current.actorRole}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      Live Action
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {beat >= 1 ? current.actorDone : current.actorAction}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* CENTER SPACER FOR WIRE LANES (3 cols) */}
              <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

              {/* RIGHT: 3 DISTANT DESTINATION ACTOR NODES (5 cols) */}
              <div className="lg:col-span-5 space-y-8 relative">
                {/* Node 2: Campus Office / HOD / Accounts Node */}
                <motion.div
                  animate={{
                    borderColor: beat >= 1 ? '#f59e0b' : '#e2e8f0',
                    opacity: beat >= 1 ? 1 : 0.72,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl bg-white border-2 p-4 shadow-md"
                >
                  <div
                    ref={(el) => {
                      dstPortRefs.current[0] = el;
                    }}
                    className="hidden lg:flex absolute -left-2 top-1/2 -translate-y-1/2"
                  >
                    <PortDot active={beat >= 1} color="#d97706" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5 text-amber-700" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          {current.officeNodeTitle}
                        </p>
                        <p
                          style={{ color: '#0f172a', textShadow: 'none' }}
                          className="text-sm font-bold truncate"
                        >
                          {beat >= 1 ? current.officeDone : current.officePending}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{current.officeSub}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                        beat >= 1
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {beat >= 1 ? 'Synced' : 'Waiting'}
                    </span>
                  </div>
                </motion.div>

                {/* Node 3: Parent Actor Node */}
                <motion.div
                  animate={{
                    borderColor: beat >= 2 ? '#10b981' : '#e2e8f0',
                    opacity: beat >= 2 ? 1 : 0.72,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl bg-white border-2 p-4 shadow-md"
                >
                  <div
                    ref={(el) => {
                      dstPortRefs.current[1] = el;
                    }}
                    className="hidden lg:flex absolute -left-2 top-1/2 -translate-y-1/2"
                  >
                    <PortDot active={beat >= 2} color="#059669" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src="/characters/parent.jpg"
                        alt={current.parentName}
                        className="w-11 h-11 rounded-xl object-cover border border-emerald-300 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          {current.parentName}
                        </p>
                        <p
                          style={{ color: '#0f172a', textShadow: 'none' }}
                          className="text-sm font-bold truncate"
                        >
                          {beat >= 2 ? current.parentDone : current.parentPending}
                        </p>
                        <p className="text-xs text-emerald-700 flex items-center gap-1 truncate">
                          {beat >= 2 ? (
                            <>
                              <CheckCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                              <span>{current.parentSub}</span>
                            </>
                          ) : (
                            <span className="text-slate-400">Queued…</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                        beat >= 2
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {beat >= 2 ? 'Delivered' : 'Queued'}
                    </span>
                  </div>
                </motion.div>

                {/* Node 4: Student Actor Node */}
                <motion.div
                  animate={{
                    borderColor: beat >= 3 ? '#3b82f6' : '#e2e8f0',
                    opacity: beat >= 3 ? 1 : 0.72,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl bg-white border-2 p-4 shadow-md"
                >
                  <div
                    ref={(el) => {
                      dstPortRefs.current[2] = el;
                    }}
                    className="hidden lg:flex absolute -left-2 top-1/2 -translate-y-1/2"
                  >
                    <PortDot active={beat >= 3} color="#2563eb" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src="/characters/student.svg"
                        alt={current.studentTitle}
                        className="w-11 h-11 rounded-xl object-cover border border-blue-300 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          {current.studentTitle}
                        </p>
                        <p
                          style={{ color: '#0f172a', textShadow: 'none' }}
                          className="text-sm font-bold truncate"
                        >
                          {beat >= 3 ? current.studentDone : current.studentPending}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{current.studentSub}</p>
                      </div>
                    </div>

                    {current.id === 'attendance' ? (
                      <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 36 36" className="w-11 h-11 -rotate-90">
                          <circle
                            cx="18"
                            cy="18"
                            r="15"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="3.2"
                          />
                          <motion.circle
                            cx="18"
                            cy="18"
                            r="15"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            animate={{
                              strokeDasharray: beat >= 3 ? '88.7 94.2' : '84 94.2',
                            }}
                            transition={{ duration: 0.6 }}
                          />
                        </svg>
                        <span className="absolute text-[10px] font-bold text-slate-800">
                          {beat >= 3 ? '94%' : '93%'}
                        </span>
                      </div>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                          beat >= 3
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        {beat >= 3
                          ? current.id === 'admission'
                            ? 'Active'
                            : 'Cleared'
                          : 'Pending'}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
