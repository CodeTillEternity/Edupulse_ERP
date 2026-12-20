import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import {
  ClipboardCheck,
  UserPlus,
  IndianRupee,
  Award,
  Play,
  Pause,
  RotateCcw,
  Check,
  Building2,
  Users,
  GraduationCap,
  FileSpreadsheet,
} from 'lucide-react';

type ScenarioId = 'attendance' | 'admission' | 'payment' | 'results';
type RoutingStyle = 'bezier' | 'cascade' | 'split' | 'orthogonal';

interface DestinationNode {
  id: string;
  title: string;
  subtitle: string;
  edgeLabel: string;
  pendingState: string;
  doneState: string;
  artifactPending: string;
  artifactDone: string;
  kind: 'office' | 'parent' | 'student' | 'records';
}

interface NetworkScenario {
  id: ScenarioId;
  label: string;
  journeyTag: string;
  accentHex: string;
  accentSoftBg: string;
  accentBorder: string;
  accentText: string;
  routingStyle: RoutingStyle;
  originActor: {
    name: string;
    role: string;
    avatar: string;
    action: string;
    committed: string;
  };
  coreEngine: {
    name: string;
    subBadge: string;
    incomingLabel: string;
    processingLabel: string;
    doneLabel: string;
  };
  destinations: [DestinationNode, DestinationNode, DestinationNode, DestinationNode];
}

const SCENARIOS: NetworkScenario[] = [
  {
    id: 'attendance',
    label: 'Mark Attendance',
    journeyTag: 'Classroom Broadcast · Class X-A (40 Students)',
    accentHex: '#047857',
    accentSoftBg: '#ECFDF5',
    accentBorder: '#A7F3D0',
    accentText: '#065F46',
    routingStyle: 'bezier',
    originActor: {
      name: 'Prof. Ananya Nair',
      role: 'Faculty Member · Class X-A',
      avatar: '/characters/faculty.jpg',
      action: 'Marks Period 02 Physics attendance',
      committed: '38 Present · 2 Absent committed',
    },
    coreEngine: {
      name: 'Attendance Sync',
      subBadge: 'Period 02 · PHY-102',
      incomingLabel: 'Roster delta',
      processingLabel: 'Validating registers…',
      doneLabel: 'Broadcast complete',
    },
    destinations: [
      {
        id: 'hod',
        title: 'HOD / Principal',
        subtitle: 'Department Dashboard',
        edgeLabel: 'Class coverage',
        pendingState: 'Awaiting Period 02…',
        doneState: 'Register locked',
        artifactPending: 'Draft',
        artifactDone: '38 / 40',
        kind: 'office',
      },
      {
        id: 'parent',
        title: 'Parent Portal',
        subtitle: 'Guardian Notification',
        edgeLabel: 'Verified notice',
        pendingState: 'Preparing alert…',
        doneState: 'Present at 10:15 AM',
        artifactPending: 'Queued',
        artifactDone: 'WhatsApp',
        kind: 'parent',
      },
      {
        id: 'student',
        title: 'Student Portal',
        subtitle: 'Aarav Sharma · #104',
        edgeLabel: 'Term standing',
        pendingState: 'Recalculating…',
        doneState: 'Eligible for finals',
        artifactPending: '93.8%',
        artifactDone: '94.2%',
        kind: 'student',
      },
      {
        id: 'records',
        title: 'Academic Records',
        subtitle: 'Permanent Register',
        edgeLabel: 'Audit entry',
        pendingState: 'Queued for archive…',
        doneState: 'Period 02 archived',
        artifactPending: 'Pending',
        artifactDone: 'Locked',
        kind: 'records',
      },
    ],
  },
  {
    id: 'admission',
    label: 'Approve Admission',
    journeyTag: 'Enrollment Cascade · Intake 2026–27',
    accentHex: '#4338CA',
    accentSoftBg: '#EEF2FF',
    accentBorder: '#C7D2FE',
    accentText: '#3730A3',
    routingStyle: 'cascade',
    originActor: {
      name: 'Meera Kulkarni',
      role: 'Institutional Administrator',
      avatar: '/characters/registrar.jpg',
      action: 'Approves applicant #ADM-2026-418',
      committed: 'Enrolled · B.Sc. Computer Science',
    },
    coreEngine: {
      name: 'Admissions Sync',
      subBadge: 'ID & Fee Provisioning',
      incomingLabel: 'Verified dossier',
      processingLabel: 'Assigning Roll #204…',
      doneLabel: 'Student provisioned',
    },
    destinations: [
      {
        id: 'principal',
        title: 'HOD / Principal',
        subtitle: 'Intake & Batch Roster',
        edgeLabel: 'Seat allocation',
        pendingState: 'Seat reserved…',
        doneState: 'Batch A seat confirmed',
        artifactPending: 'Pending',
        artifactDone: 'Roll #204',
        kind: 'office',
      },
      {
        id: 'parent',
        title: 'Parent Portal',
        subtitle: 'Guardian Onboarding',
        edgeLabel: 'Welcome packet',
        pendingState: 'Drafting notice…',
        doneState: 'Welcome & login sent',
        artifactPending: 'Inactive',
        artifactDone: 'Login Sent',
        kind: 'parent',
      },
      {
        id: 'student',
        title: 'Student Portal',
        subtitle: 'Aarav Sharma · #204',
        edgeLabel: 'Portal access',
        pendingState: 'Applicant view…',
        doneState: 'Timetable & notes unlocked',
        artifactPending: 'Locked',
        artifactDone: 'Unlocked',
        kind: 'student',
      },
      {
        id: 'finance',
        title: 'Finance Records',
        subtitle: 'INR Fee Structure',
        edgeLabel: 'Invoice mapping',
        pendingState: 'Awaiting roll no…',
        doneState: 'Term I fee schedule mapped',
        artifactPending: 'Unmapped',
        artifactDone: '#INV-089',
        kind: 'records',
      },
    ],
  },
  {
    id: 'payment',
    label: 'Collect Fee',
    journeyTag: 'UPI Reconciliation · Term II Settlement',
    accentHex: '#B45309',
    accentSoftBg: '#FFFBEB',
    accentBorder: '#FDE68A',
    accentText: '#92400E',
    routingStyle: 'split',
    originActor: {
      name: 'Rajesh Sharma',
      role: 'Finance Operator / UPI',
      avatar: '/characters/parent.jpg',
      action: 'Records Term II settlement (#RZP-98412)',
      committed: 'INR settlement captured',
    },
    coreEngine: {
      name: 'Ledger Sync',
      subBadge: '4 Fee Heads · UPI',
      incomingLabel: 'UPI confirmation',
      processingLabel: 'Reconciling fee heads…',
      doneLabel: 'Ledger balanced',
    },
    destinations: [
      {
        id: 'accounts',
        title: 'Accounts & Principal',
        subtitle: 'Daily Collection Desk',
        edgeLabel: 'Cashbook post',
        pendingState: 'Awaiting settlement…',
        doneState: 'Daybook reconciled',
        artifactPending: 'Pending',
        artifactDone: 'Matched',
        kind: 'office',
      },
      {
        id: 'parent',
        title: 'Parent Portal',
        subtitle: 'Digital Receipt',
        edgeLabel: 'Signed PDF',
        pendingState: 'Generating PDF…',
        doneState: 'Receipt_INV-089.pdf sent',
        artifactPending: 'Draft',
        artifactDone: 'PDF Sent',
        kind: 'parent',
      },
      {
        id: 'student',
        title: 'Student Portal',
        subtitle: 'Fee & Exam Pass',
        edgeLabel: 'Dues clearance',
        pendingState: 'Checking balance…',
        doneState: 'Invoice marked settled',
        artifactPending: 'Due',
        artifactDone: 'INR 0 Due',
        kind: 'student',
      },
      {
        id: 'records',
        title: 'Finance Records',
        subtitle: 'Institutional Audit Trail',
        edgeLabel: 'Ledger entry',
        pendingState: 'Unreconciled…',
        doneState: 'Audit ledger stamped',
        artifactPending: 'Open',
        artifactDone: 'Verified',
        kind: 'records',
      },
    ],
  },
  {
    id: 'results',
    label: 'Publish Examination Results',
    journeyTag: 'CBCS Moderation · Semester IV Transcripts',
    accentHex: '#6D28D9',
    accentSoftBg: '#F5F3FF',
    accentBorder: '#DDD6FE',
    accentText: '#5B21B6',
    routingStyle: 'orthogonal',
    originActor: {
      name: 'Dr. Vikramaditya Rao',
      role: 'Examination Coordinator',
      avatar: '/characters/coordinator.svg',
      action: 'Publishes Semester IV CBCS gradebook',
      committed: '120 transcripts signed & locked',
    },
    coreEngine: {
      name: 'Evaluation Sync',
      subBadge: 'CBCS Grading · Sem IV',
      incomingLabel: 'Locked marks',
      processingLabel: 'Computing SGPA & ranks…',
      doneLabel: 'Transcripts sealed',
    },
    destinations: [
      {
        id: 'hod',
        title: 'HOD / Principal',
        subtitle: 'Academic Analytics',
        edgeLabel: 'Batch pass rate',
        pendingState: 'Aggregating grades…',
        doneState: 'Pass analytics published',
        artifactPending: 'Draft',
        artifactDone: '96.7% Pass',
        kind: 'office',
      },
      {
        id: 'parent',
        title: 'Parent Portal',
        subtitle: 'Term II Summary',
        edgeLabel: 'Result alert',
        pendingState: 'Queued…',
        doneState: 'Semester IV notice sent',
        artifactPending: 'Hold',
        artifactDone: 'Notified',
        kind: 'parent',
      },
      {
        id: 'student',
        title: 'Student Portal',
        subtitle: 'Aarav Sharma · #204',
        edgeLabel: 'Grade card',
        pendingState: 'Withheld…',
        doneState: 'Digital grade card live',
        artifactPending: 'Pending',
        artifactDone: 'SGPA 8.90',
        kind: 'student',
      },
      {
        id: 'records',
        title: 'Academic Records',
        subtitle: 'Transcript Archive',
        edgeLabel: 'Signed ledger',
        pendingState: 'Draft moderation…',
        doneState: 'CBCS archive sealed',
        artifactPending: 'Unsigned',
        artifactDone: 'Sealed',
        kind: 'records',
      },
    ],
  },
];

interface EdgeGeometry {
  d: string;
  mx: number;
  my: number;
}

function buildEdgePath(
  sx: number,
  sy: number,
  dx: number,
  dy: number,
  style: RoutingStyle,
  index: number
): EdgeGeometry {
  if (style === 'orthogonal') {
    const stepX = sx + (dx - sx) * (0.14 + index * 0.03);
    const r = 10;
    if (Math.abs(dy - sy) < 6) {
      return { d: `M ${sx} ${sy} L ${dx} ${dy}`, mx: (sx + dx) / 2, my: sy };
    }
    const dir = dy > sy ? 1 : -1;
    const d = `M ${sx} ${sy} L ${stepX - r} ${sy} Q ${stepX} ${sy}, ${stepX} ${sy + r * dir} L ${stepX} ${dy - r * dir} Q ${stepX} ${dy}, ${stepX + r} ${dy} L ${dx} ${dy}`;
    return {
      d,
      mx: stepX + (dx - stepX) * 0.44,
      my: dy,
    };
  }

  if (style === 'cascade') {
    const cx1 = sx + (dx - sx) * (0.65 - index * 0.08);
    const cx2 = sx + (dx - sx) * 0.85;
    return {
      d: `M ${sx} ${sy} C ${cx1} ${sy}, ${cx2} ${dy}, ${dx} ${dy}`,
      mx: sx + (dx - sx) * 0.56,
      my: sy + (dy - sy) * 0.62,
    };
  }

  if (style === 'split') {
    const cx1 = sx + (dx - sx) * 0.25;
    const cx2 = sx + (dx - sx) * 0.45;
    return {
      d: `M ${sx} ${sy} C ${cx1} ${sy}, ${cx2} ${dy}, ${dx} ${dy}`,
      mx: sx + (dx - sx) * 0.54,
      my: sy + (dy - sy) * 0.72,
    };
  }

  // default smooth 'bezier'
  const cx1 = sx + (dx - sx) * 0.48;
  const cx2 = sx + (dx - sx) * 0.52;
  return {
    d: `M ${sx} ${sy} C ${cx1} ${sy}, ${cx2} ${dy}, ${dx} ${dy}`,
    mx: sx + (dx - sx) * 0.54,
    my: sy + (dy - sy) * 0.58,
  };
}

function PortIndicator({
  state,
  accentHex,
}: {
  state: 'idle' | 'active' | 'done';
  accentHex: string;
}) {
  const bg =
    state === 'done' ? '#047857' : state === 'active' ? accentHex : '#CBD5E1';
  const ring =
    state === 'done'
      ? '0 0 0 4px rgba(4, 120, 87, 0.14)'
      : state === 'active'
        ? `0 0 0 4px ${accentHex}28`
        : 'none';
  return (
    <span
      style={{ backgroundColor: bg, boxShadow: ring }}
      className="w-2.5 h-2.5 rounded-full border-2 border-white transition-all duration-300 block shrink-0"
    />
  );
}

export default function ConnectedPulseDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [rawStep, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const step = prefersReducedMotion ? 5 : rawStep;

  const networkRef = useRef<HTMLDivElement>(null);
  const originPortRef = useRef<HTMLDivElement>(null);
  const coreInPortRef = useRef<HTMLDivElement>(null);
  const coreOutPortRef = useRef<HTMLDivElement>(null);
  const destPortRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);

  const [inEdge, setInEdge] = useState<EdgeGeometry | null>(null);
  const [outEdges, setOutEdges] = useState<EdgeGeometry[]>([]);

  const current = SCENARIOS[scenarioIdx];

  const measureNetwork = useCallback(() => {
    const container = networkRef.current;
    const oPort = originPortRef.current;
    const cIn = coreInPortRef.current;
    const cOut = coreOutPortRef.current;
    if (!container || !oPort || !cIn || !cOut) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0) return;

    const pt = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left + r.width / 2 - cRect.left,
        y: r.top + r.height / 2 - cRect.top,
      };
    };

    const pO = pt(oPort);
    const pCIn = pt(coreInPortRef.current!);
    const pCOut = pt(cOut);

    if (pO.x === 0 && pO.y === 0) return;

    setInEdge(buildEdgePath(pO.x, pO.y, pCIn.x, pCIn.y, current.routingStyle, 0));

    const computedOut = destPortRefs.current.map((dEl, idx) => {
      if (!dEl) return null;
      const pD = pt(dEl);
      return buildEdgePath(pCOut.x, pCOut.y, pD.x, pD.y, current.routingStyle, idx);
    });

    if (computedOut.every((e): e is EdgeGeometry => e !== null)) {
      setOutEdges(computedOut);
    }
  }, [current.routingStyle]);

  useLayoutEffect(() => {
    measureNetwork();
    const container = networkRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measureNetwork());
    ro.observe(container);
    window.addEventListener('resize', measureNetwork);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureNetwork);
    };
  }, [measureNetwork, scenarioIdx]);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || paused) return;

    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev < 5) return prev + 1;
        setScenarioIdx((s) => (s + 1) % SCENARIOS.length);
        return 0;
      });
    }, 1350);

    return () => clearInterval(timer);
  }, [prefersReducedMotion, isInView, paused]);

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setStep(prefersReducedMotion ? 5 : 0);
  };

  const handleReplay = () => {
    if (prefersReducedMotion) {
      setStep(5);
      return;
    }
    setStep(0);
    setPaused(false);
  };

  const renderDestIcon = (kind: DestinationNode['kind']) => {
    if (kind === 'office') return <Building2 className="w-4 h-4" />;
    if (kind === 'parent') return <Users className="w-4 h-4" />;
    if (kind === 'student') return <GraduationCap className="w-4 h-4" />;
    return <FileSpreadsheet className="w-4 h-4" />;
  };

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
              Each institutional workflow follows its own routing, engine rules,
              and downstream artifacts across campus.
            </p>
          </div>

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

        {/* Warm White Spatial Network Canvas */}
        <div
          style={{
            backgroundColor: '#FAFAF9',
            backgroundImage: 'radial-gradient(#E2E8F0 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            color: '#0F172A',
          }}
          className="rounded-lg border border-slate-300/80 shadow-2xl overflow-hidden"
        >
          {/* Minimalist Top Bar with Scenario Journey Signature */}
          <div className="px-5 sm:px-7 py-3 bg-white/95 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span
                style={{
                  backgroundColor: current.accentSoftBg,
                  borderColor: current.accentBorder,
                  color: current.accentText,
                }}
                className="px-2.5 py-0.5 rounded border font-semibold"
              >
                {current.journeyTag}
              </span>
              <span className="text-slate-400 hidden sm:inline">
                Simulated workflow preview
              </span>
            </div>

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

          {/* Spatial Network Stage */}
          <div ref={networkRef} className="relative px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
            {/* Desktop SVG Connection Topology */}
            <svg
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full overflow-visible z-0"
            >
              {inEdge && (
                <g>
                  <path
                    d={inEdge.d}
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {step >= 1 && (
                    <motion.path
                      key={`in-${current.id}`}
                      d={inEdge.d}
                      fill="none"
                      stroke={current.accentHex}
                      strokeWidth="2.5"
                      initial={prefersReducedMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                    />
                  )}
                  {step === 1 && !prefersReducedMotion && (
                    <circle r="4.5" fill={current.accentHex}>
                      <animateMotion dur="0.9s" repeatCount="1" fill="freeze" path={inEdge.d} />
                    </circle>
                  )}
                </g>
              )}

              {outEdges.map((edge, idx) => {
                const targetStep = idx + 2;
                const completed = step >= targetStep;
                const firing = step === targetStep;
                return (
                  <g key={`out-g-${current.id}-${idx}`}>
                    <path
                      d={edge.d}
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    {completed && (
                      <motion.path
                        key={`out-${current.id}-${idx}`}
                        d={edge.d}
                        fill="none"
                        stroke={current.accentHex}
                        strokeWidth="2.5"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                      />
                    )}
                    {firing && !prefersReducedMotion && (
                      <circle r="4.5" fill={current.accentHex}>
                        <animateMotion dur="0.95s" repeatCount="1" fill="freeze" path={edge.d} />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Minimalist Typographic Path Labels */}
            <div className="hidden lg:block pointer-events-none absolute inset-0 z-10" aria-hidden="true">
              {inEdge && (
                <span
                  style={{
                    left: inEdge.mx,
                    top: inEdge.my,
                    backgroundColor: '#FAFAF9',
                    color: step >= 1 ? current.accentText : '#94A3B8',
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 text-[11px] font-mono font-medium tracking-tight transition-colors"
                >
                  {current.coreEngine.incomingLabel}
                </span>
              )}
              {outEdges.map((edge, idx) => {
                const active = step >= idx + 2;
                return (
                  <span
                    key={`lbl-${current.id}-${idx}`}
                    style={{
                      left: edge.mx,
                      top: edge.my,
                      backgroundColor: '#FAFAF9',
                      color: active ? current.accentText : '#94A3B8',
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 text-[11px] font-mono font-medium tracking-tight transition-colors"
                  >
                    {current.destinations[idx].edgeLabel}
                  </span>
                );
              })}
            </div>

            {/* 3-Zone Spatial Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr_200px_1fr_340px] gap-8 lg:gap-0 items-center relative z-20">
              {/* LEFT ZONE: ORIGIN ACTOR */}
              <div className="flex lg:justify-start">
                <div
                  style={{ borderColor: current.accentBorder }}
                  className="relative w-full bg-white rounded-lg border-2 p-4 shadow-sm transition-colors duration-300"
                >
                  <div
                    ref={originPortRef}
                    className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2"
                  >
                    <PortIndicator
                      state={step >= 1 ? 'done' : 'active'}
                      accentHex={current.accentHex}
                    />
                  </div>

                  <p
                    style={{ color: current.accentText }}
                    className="text-[11px] font-mono uppercase tracking-wider mb-3 font-semibold"
                  >
                    Origin Actor
                  </p>
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={current.originActor.avatar}
                      alt={current.originActor.name}
                      className="w-11 h-11 rounded-md object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p
                        style={{ color: '#0F172A', textShadow: 'none' }}
                        className="text-sm font-semibold truncate"
                      >
                        {current.originActor.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {current.originActor.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug pt-3 border-t border-slate-100">
                    {step >= 1 ? current.originActor.committed : current.originActor.action}
                  </p>
                </div>
              </div>

              <div className="hidden lg:block" aria-hidden="true" />

              {/* CENTER ZONE: EDUPULSE PROCESSING HUB */}
              <div className="flex flex-col items-center justify-center py-2 lg:py-0">
                <div
                  style={{
                    borderColor: step >= 1 ? current.accentHex : '#CBD5E1',
                  }}
                  className="relative bg-white rounded-lg border-2 px-4 py-4 shadow-sm w-full text-center transition-colors duration-300"
                >
                  <div
                    ref={coreInPortRef}
                    className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2"
                  >
                    <PortIndicator
                      state={step >= 2 ? 'done' : step === 1 ? 'active' : 'idle'}
                      accentHex={current.accentHex}
                    />
                  </div>
                  <div
                    ref={coreOutPortRef}
                    className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2"
                  >
                    <PortIndicator
                      state={step >= 5 ? 'done' : step >= 2 ? 'active' : 'idle'}
                      accentHex={current.accentHex}
                    />
                  </div>

                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                    EduPulse Core
                  </p>
                  <p
                    style={{ color: '#0F172A', textShadow: 'none' }}
                    className="text-sm font-semibold mt-0.5"
                  >
                    {current.coreEngine.name}
                  </p>
                  <span
                    style={{
                      backgroundColor: current.accentSoftBg,
                      color: current.accentText,
                    }}
                    className="inline-block mt-1.5 px-2 py-0.5 rounded text-[11px] font-mono font-medium"
                  >
                    {current.coreEngine.subBadge}
                  </span>
                  <p
                    style={{
                      color: step >= 2 ? '#047857' : step === 1 ? current.accentText : '#94A3B8',
                    }}
                    className="text-xs font-medium mt-2"
                  >
                    {step >= 2
                      ? current.coreEngine.doneLabel
                      : step === 1
                        ? current.coreEngine.processingLabel
                        : 'Ready'}
                  </p>
                </div>
              </div>

              <div className="hidden lg:block" aria-hidden="true" />

              {/* RIGHT ZONE: 4 DESTINATION ACTORS WITH DISTINCT ARTIFACTS */}
              <div className="space-y-6">
                {current.destinations.map((dest, idx) => {
                  const targetStep = idx + 2;
                  const completed = step >= targetStep;
                  const active = step === targetStep;
                  return (
                    <div
                      key={`${current.id}-${dest.id}`}
                      style={{
                        borderColor: completed ? current.accentBorder : '#E2E8F0',
                      }}
                      className={`relative bg-white rounded-lg border px-4 py-3 transition-all duration-300 ${
                        completed ? 'opacity-100' : 'opacity-75'
                      }`}
                    >
                      <div
                        ref={(el) => {
                          destPortRefs.current[idx] = el;
                        }}
                        className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2"
                      >
                        <PortIndicator
                          state={completed ? 'done' : active ? 'active' : 'idle'}
                          accentHex={current.accentHex}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            style={
                              completed
                                ? {
                                    backgroundColor: current.accentSoftBg,
                                    color: current.accentText,
                                  }
                                : undefined
                            }
                            className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                              completed ? '' : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {renderDestIcon(dest.kind)}
                          </span>
                          <div className="min-w-0">
                            <h3
                              style={{ color: '#0F172A', textShadow: 'none' }}
                              className="text-sm font-semibold truncate"
                            >
                              {dest.title}
                            </h3>
                            <p
                              className={`text-xs mt-0.5 truncate transition-colors ${
                                completed ? 'text-slate-800 font-medium' : 'text-slate-500'
                              }`}
                            >
                              {completed ? dest.doneState : dest.pendingState}
                            </p>
                          </div>
                        </div>

                        {/* Distinct Scenario Artifact Badge */}
                        <span
                          style={
                            completed
                              ? {
                                  backgroundColor: current.accentSoftBg,
                                  borderColor: current.accentBorder,
                                  color: current.accentText,
                                }
                              : undefined
                          }
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-mono font-semibold shrink-0 transition-colors ${
                            completed
                              ? ''
                              : 'bg-slate-50 border-slate-200 text-slate-400'
                          }`}
                        >
                          {completed && <Check className="w-3 h-3 shrink-0" />}
                          <span>{completed ? dest.artifactDone : dest.artifactPending}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
