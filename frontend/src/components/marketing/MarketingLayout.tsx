import { useState, useEffect, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Menu, X, Sun, Moon, PenLine } from 'lucide-react';
import {
  MarketingThemeContext,
  type MarketingTheme,
} from '../../context/MarketingThemeContext';

const NAV_ITEMS = [
  { label: 'Platform', to: '/platform' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Security', to: '/security' },
  { label: 'Desktop', to: '/desktop' },
  { label: 'FAQ', to: '/#faq', hash: 'faq' },
  { label: 'Contact', to: '/contact' },
] as const;

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<MarketingTheme>(() => {
    try {
      const saved = localStorage.getItem('edupulse_marketing_theme_v2');
      if (saved === 'light' || saved === 'dark' || saved === 'chalkboard') {
        return saved;
      }
      return 'chalkboard';
    } catch {
      return 'chalkboard';
    }
  });
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    try {
      localStorage.setItem('edupulse_marketing_theme_v2', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === 'chalkboard' ? 'light' : prev === 'light' ? 'dark' : 'chalkboard'
    );
  };

  const nextThemeLabel =
    theme === 'chalkboard'
      ? 'Switch to light theme'
      : theme === 'light'
        ? 'Switch to dark theme'
        : 'Switch to chalkboard theme';

  const handleNavClick = (item: (typeof NAV_ITEMS)[number], e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if ('hash' in item && item.hash) {
      e.preventDefault();
      if (pathname === '/') {
        document.getElementById(item.hash)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(`/#${item.hash}`);
      }
    }
  };

  return (
    <MarketingThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        data-marketing-theme={theme}
        className="marketing min-h-screen flex flex-col bg-[#09090B] text-zinc-100 font-sans antialiased selection:bg-zinc-700 selection:text-white transition-colors duration-300"
      >
      {/* Subtle SVG chalk-edge & interior porosity filter for chalkboard headings */}
      <svg aria-hidden="true" className="absolute w-0 h-0 overflow-hidden pointer-events-none">
        <defs>
          <filter id="chalk-grain" x="-6%" y="-6%" width="112%" height="112%">
            <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves="3" seed="7" result="edgeNoise" />
            <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="roughened" />
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="19" result="dustNoise" />
            <feColorMatrix
              in="dustNoise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.6 -1.55"
              result="dustMask"
            />
            <feComposite in="roughened" in2="dustMask" operator="out" />
          </filter>
        </defs>
      </svg>
      {/* Header */}
      <header className="sticky top-0 z-[100] bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-[72px]">
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <img
                src="/logo.jpg"
                alt="EduPulse"
                className="h-8 w-8 rounded-md object-cover"
              />
              <span className="font-semibold text-lg tracking-tight text-white">
                EduPulse
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const active =
                  'hash' in item && item.hash
                    ? pathname === '/' && hash === `#${item.hash}`
                    : pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`text-[15px] font-medium transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={nextThemeLabel}
                title={nextThemeLabel}
                className="p-2.5 rounded-md border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {theme === 'chalkboard' ? (
                  <Sun className="w-[18px] h-[18px]" />
                ) : theme === 'light' ? (
                  <Moon className="w-[18px] h-[18px]" />
                ) : (
                  <PenLine className="w-[18px] h-[18px]" />
                )}
              </button>
              <Link
                to="/login"
                className="text-[15px] font-medium text-zinc-400 hover:text-white transition-colors px-3.5 py-2"
              >
                Sign in
              </Link>
              <Link
                to="/start-trial"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-white text-zinc-950 text-[15px] font-medium hover:bg-zinc-200 transition-colors"
              >
                Start 14-day trial
              </Link>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={nextThemeLabel}
                className="p-2 rounded-md border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {theme === 'chalkboard' ? (
                  <Sun className="w-4 h-4" />
                ) : theme === 'light' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <PenLine className="w-4 h-4" />
                )}
              </button>
              <button
                className="p-2 text-zinc-400 hover:text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/[0.07] py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={(e) => handleNavClick(item, e)}
                  className="block px-3 py-2.5 text-base font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 space-y-2 border-t border-white/[0.07] mt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 text-base font-medium text-zinc-200 hover:text-white border border-white/[0.1] rounded-lg"
                >
                  Sign in
                </Link>
                <Link
                  to="/start-trial"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 text-base font-medium text-zinc-950 bg-white rounded-lg hover:bg-zinc-200"
                >
                  Start 14-day trial
                </Link>
              </div>
            </div>
          )}
        </div>
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-amber-400/70 via-white/80 to-sky-400/70 origin-left"
            style={{ scaleX }}
          />
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] bg-[#060608]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="col-span-2 sm:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-3">
                <img
                  src="/logo.jpg"
                  alt="EduPulse"
                  className="h-7 w-7 rounded-lg object-cover"
                />
                <span className="font-semibold text-base text-white">
                  EduPulse
                </span>
              </Link>
              <p className="text-sm text-gray-400 leading-relaxed">
                Institutional ERP for Indian schools and colleges.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">
                Product
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/platform" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Platform
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/security" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Security
                  </Link>
                </li>
                <li>
                  <Link to="/desktop" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Windows Desktop
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#faq"
                    onClick={(e) => {
                      if (pathname === '/') {
                        e.preventDefault();
                        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">
                Access
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/start-trial" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Start 14-day trial
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">
                Contact
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="mailto:contact@edupulseerp.in"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    contact@edupulseerp.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-zinc-400">
              © {new Date().getFullYear()} EduPulse · edupulseerp.in
            </p>
            <p className="text-sm text-zinc-400">
              Built for Indian educational institutions.
            </p>
          </div>
        </div>
      </footer>
      </div>
    </MarketingThemeContext.Provider>
  );
}
