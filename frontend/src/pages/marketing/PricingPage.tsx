import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import MarketingLayout from '../../components/marketing/MarketingLayout';
import { Reveal } from '../../components/marketing/MotionPrimitives';
import { PRICING_TIERS } from '../../data/pricingTiers';

export default function PricingPage() {
  return (
    <MarketingLayout>
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-16 border-b border-zinc-800">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
            Pricing
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] text-white max-w-3xl">
            Transparent institutional pricing in INR
          </h1>
          <p className="mt-5 text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Begin with our default 14-day free trial, then scale into Starter
            (₹5,000/mo), Professional (₹15,000/mo), or Enterprise (₹25,000/mo) as
            your campus grows.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`rounded-xl p-7 flex flex-col justify-between transition-all ${
                    tier.highlight
                      ? 'border-2 border-amber-400/70 bg-zinc-900 shadow-2xl xl:-translate-y-2'
                      : tier.enterpriseAccent
                        ? 'border border-emerald-400/40 bg-zinc-900/70'
                        : tier.id === 'trial'
                          ? 'border border-zinc-800 bg-zinc-950/50'
                          : 'border border-zinc-800 bg-zinc-900/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h2 className="text-xl font-semibold text-white">
                        {tier.name}
                      </h2>
                      {tier.badge && (
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider border ${
                            tier.highlight
                              ? 'border-amber-400/60 text-amber-300 bg-amber-400/10'
                              : tier.enterpriseAccent
                                ? 'border-emerald-400/40 text-emerald-300 bg-emerald-500/10'
                                : 'border-zinc-700 text-zinc-300 bg-zinc-900'
                          }`}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 mb-4 pb-4 border-b border-zinc-800">
                      <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {tier.priceLabel}
                      </span>
                      <p className="text-xs font-mono text-zinc-400 mt-1">
                        {tier.periodLabel}
                      </p>
                    </div>

                    <p className="text-sm text-zinc-400 mb-5 leading-relaxed">
                      {tier.audience}
                    </p>

                    {tier.inheritedLabel && (
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                          tier.highlight
                            ? 'text-amber-300'
                            : tier.enterpriseAccent
                              ? 'text-emerald-300'
                              : 'text-zinc-400'
                        }`}
                      >
                        {tier.inheritedLabel}
                      </p>
                    )}

                    <ul className="space-y-2.5 mb-8">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.highlight
                                ? 'text-amber-400'
                                : tier.enterpriseAccent
                                  ? 'text-emerald-400'
                                  : 'text-zinc-400'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <Link
                      to={tier.ctaTo}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                        tier.highlight || tier.id === 'trial'
                          ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                          : 'bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800'
                      }`}
                    >
                      {tier.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {tier.id !== 'trial' && (
                      <a
                        href={`mailto:contact@edupulseerp.in?subject=${encodeURIComponent(
                          `EduPulse ${tier.name} Plan (${tier.priceLabel}) Enquiry`
                        )}`}
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-md text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                      >
                        Request institutional quote
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </MarketingLayout>
  );
}
