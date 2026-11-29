import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import {
  ClipboardCheck,
  UserPlus,
  IndianRupee,
  UserCheck,
  Receipt,
  Bell,
} from 'lucide-react';

interface PulseScenario {
  id: string;
  label: string;
  action: string;
  icon: typeof ClipboardCheck;
  outcomes: [
    { node: string; title: string; detail: string; icon: typeof UserCheck },
    { node: string; title: string; detail: string; icon: typeof Receipt },
    { node: string; title: string; detail: string; icon: typeof Bell },
  ];
}

const SCENARIOS: PulseScenario[] = [
  {
    id: 'attendance',
    label: 'Mark Attendance',
    action: 'Faculty records section attendance',
    icon: ClipboardCheck,
      outcomes: [
      {
        node: 'Student Record',
        title: 'Attendance standing updated',
        detail: 'Term percentage and daily register synced immediately.',
        icon: UserCheck,
      },
      {
        node: 'Department Desk',
        title: 'HOD register refreshed',
        detail: 'Class coverage and attendance alerts updated.',
        icon: ClipboardCheck,
      },
      {
        node: 'Parent & Student',
        title: 'Instant WhatsApp & portal alert',
        detail: 'Verified attendance notice delivered to guardians.',
        icon: Bell,
      },
    ],
  },
  {
    id: 'admission',
    label: 'Approve Admission',
    action: 'Registrar approves applicant file',
    icon: UserPlus,
    outcomes: [
      {
        node: 'Student Directory',
        title: 'Enrollment profile created',
        detail: 'Roll number, class batch, and guardian contacts added.',
        icon: UserCheck,
      },
      {
        node: 'Accounts Office',
        title: 'Term fee invoice ready',
        detail: 'Applicable INR fee structure mapped to the student.',
        icon: Receipt,
      },
      {
        node: 'Campus Portal',
        title: 'Timetable & notes unlocked',
        detail: 'Student gains immediate access to classes & study notes.',
        icon: Bell,
      },
    ],
  },
  {
    id: 'payment',
    label: 'Collect Fee',
    action: 'Parent pays via Razorpay UPI',
    icon: IndianRupee,
    outcomes: [
      {
        node: 'Student Ledger',
        title: 'Invoice marked settled',
        detail: 'Pending dues cleared with zero manual entry.',
        icon: Receipt,
      },
      {
        node: 'Finance Desk',
        title: 'Daily collection updated',
        detail: 'Audit-ready fee register posted in real time.',
        icon: IndianRupee,
      },
      {
        node: 'Parent & Student',
        title: 'PDF receipt delivered',
        detail: 'Official fee receipt sent on WhatsApp & portal.',
        icon: Bell,
      },
    ],
  },
];

export default function ConnectedPulseDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SCENARIOS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isInView, paused]);

  const current = SCENARIOS[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-22 border-t border-zinc-800 bg-zinc-950/60"
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 mb-3">
              Connected Campus Workflows
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-white leading-[1.08]">
              One action. Synchronized everywhere.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-400 leading-relaxed">
              Select a daily campus task below to see how academic, accounts,
              and parent records stay updated together.
            </p>
          </div>

          {/* Interactive Trigger Buttons */}
          <div
            role="group"
            aria-label="Simulate connected ERP action"
            className="flex flex-wrap gap-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {SCENARIOS.map((scenario, idx) => {
              const Icon = scenario.icon;
              const selected = activeIdx === idx;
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

        {/* Signal Bus + 3 Synchronized Nodes */}
        <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-6 sm:p-8">
          {/* Source Event Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                <current.icon className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Campus Action
                </p>
                <p className="text-sm sm:text-base font-medium text-white">
                  {current.action}
                </p>
              </div>
            </div>

            {/* Animated Signal Pulse Line */}
            <div className="hidden md:flex items-center flex-1 max-w-xs mx-6" aria-hidden="true">
              <div className="relative w-full h-[2px] bg-zinc-800 rounded-full overflow-hidden">
                {!prefersReducedMotion && (
                  <motion.div
                    key={current.id}
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                    initial={{ x: '-100%' }}
                    animate={{ x: '220%' }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </div>
            </div>

            <span className="text-xs font-medium text-emerald-500">
              Updated across Academics, Accounts &amp; Parent Portal
            </span>
          </div>

          {/* 3 Synchronized Target Cards */}
          <div className="grid md:grid-cols-3 gap-5 pt-6">
            {current.outcomes.map((outcome, i) => {
              const Icon = outcome.icon;
              return (
                <motion.div
                  key={`${current.id}-${outcome.node}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: i * 0.08 }}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                        {outcome.node}
                      </span>
                      <Icon className="w-4 h-4 text-zinc-400 shrink-0" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-1.5">
                      {outcome.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {outcome.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
