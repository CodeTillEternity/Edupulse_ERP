import type { ReactNode } from 'react';
import MarketingLayout from '../../components/marketing/MarketingLayout';

interface LegalPageShellProps {
  title: string;
  lastUpdated: string;
  subtitle: string;
  children: ReactNode;
}

export function LegalPageShell({ title, lastUpdated, subtitle, children }: LegalPageShellProps) {
  return (
    <MarketingLayout>
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300/90 mb-3">
            Legal & Compliance
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            {title}
          </h1>
          <p className="text-sm text-gray-400 mb-2">{subtitle}</p>
          <p className="text-xs text-gray-500 mb-10 pb-6 border-b border-white/10">
            Last updated: {lastUpdated}
          </p>
          <div className="space-y-8 text-sm sm:text-base text-gray-300 leading-relaxed">
            {children}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
