export interface PricingTier {
  id: 'trial' | 'starter' | 'professional' | 'enterprise';
  name: string;
  priceLabel: string;
  periodLabel: string;
  audience: string;
  badge?: string;
  highlight?: boolean;
  enterpriseAccent?: boolean;
  inheritedLabel?: string;
  features: string[];
  ctaLabel: string;
  ctaTo: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'trial',
    name: '14-Day Free Trial',
    priceLabel: '₹0',
    periodLabel: '14 days · Up to 100 students',
    audience: 'Evaluate EduPulse with sample data or a pilot batch before committing.',
    badge: 'Default Plan',
    features: [
      'Up to 100 active student profiles',
      'Core admissions & daily attendance',
      'Sample INR fee ledger & receipt preview',
      'Guided CSV data import',
    ],
    ctaLabel: 'Start 14-day trial',
    ctaTo: '/start-trial',
  },
  {
    id: 'starter',
    name: 'Starter',
    priceLabel: '₹5,000',
    periodLabel: 'per month · Up to 1,000 students',
    audience: 'Built for schools and single-campus institutions running core daily operations.',
    inheritedLabel: 'Includes core campus suite:',
    features: [
      'Up to 1,000 active student profiles',
      'Student directory & 360° academic records',
      'End-to-end admissions & document intake',
      'Academic catalog & section timetables',
      'Daily attendance registers & CSV bulk import',
      'INR fee structures, invoicing & manual receipts',
    ],
    ctaLabel: 'Choose Starter',
    ctaTo: '/contact',
  },
  {
    id: 'professional',
    name: 'Professional',
    priceLabel: '₹15,000',
    periodLabel: 'per month · Up to 5,000 students',
    audience: 'Designed for growing colleges and multi-department institutes automating campus-wide workflows.',
    badge: 'Most popular',
    highlight: true,
    inheritedLabel: 'Everything in Starter, plus:',
    features: [
      'Expanded capacity for up to 5,000 students',
      'Examinations, CBCS grading & digital transcripts',
      'Student & guardian self-service portals',
      'Razorpay UPI checkout & auto-reconciliation',
      'Automated WhatsApp parent & fee reminders',
      'Library catalog & GPS fleet transport tracking',
      'HR leave, faculty workload, payroll & audit logs',
    ],
    ctaLabel: 'Choose Professional',
    ctaTo: '/contact',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceLabel: '₹25,000',
    periodLabel: 'per month · 15,000+ students (customizable)',
    audience: 'Engineered for universities and multi-campus trusts tailored to institutional scale and governance.',
    badge: 'Full Suite',
    enterpriseAccent: true,
    inheritedLabel: 'Everything in Professional, plus:',
    features: [
      '15,000+ students, scaled per campus requirement',
      'Multi-campus trust governance & consolidated rollups',
      'Dedicated campus data isolation & uptime SLA',
      'Custom onboarding & legacy ERP data migration',
      'NAAC, NIRF & statutory compliance reporting',
      'Windows Desktop bundled campus runtime',
      'Dedicated implementation lead & custom agreements',
    ],
    ctaLabel: 'Choose Enterprise',
    ctaTo: '/contact',
  },
];
