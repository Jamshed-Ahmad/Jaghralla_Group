import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandMark } from '@/components/ui/BrandMark';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Legacy', to: '/legacy' },
  { label: 'Leadership & Management', to: '/leadership' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const prefersReducedMotion = useReducedMotion();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Escape closes mobile drawer + manage focus and body scroll lock
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useTransparent
          ? 'bg-gradient-to-b from-[#171A1B]/80 via-[#171A1B]/45 to-transparent border-b border-white/10'
          : 'bg-[#171A1B]/95 backdrop-blur-md border-b border-[#F2EFE8]/12 shadow-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#F2EFE8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#171A1B]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <BrandMark tone="light" size="md" />

        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-1 text-[11px] 2xl:text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? 'text-[#A58B65]'
                    : 'text-[#F2EFE8]/85 hover:text-[#FFFFFF]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#A58B65]"
                    />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 border border-[#A58B65] bg-[#A58B65]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE8] transition-all duration-200 hover:bg-[#A58B65] hover:text-[#171A1B]"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex xl:hidden items-center justify-center border border-[#F2EFE8]/20 p-2.5 text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#171A1B] text-[#F2EFE8] xl:hidden flex flex-col"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#F2EFE8]/12 px-5 sm:px-8">
              <BrandMark tone="light" size="sm" asLink={false} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="inline-flex items-center justify-center border border-[#F2EFE8]/20 p-2.5 text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65]"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
              <nav aria-label="Mobile primary navigation" className="flex flex-col divide-y divide-[#F2EFE8]/10">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-4 font-display text-2xl tracking-wide transition-colors ${
                        isActive ? 'text-[#A58B65]' : 'text-[#F2EFE8] hover:text-[#A58B65]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link
                  to="/vision-and-values"
                  className="py-4 font-display text-2xl tracking-wide text-[#F2EFE8]/80 hover:text-[#A58B65]"
                >
                  Vision &amp; Values
                </Link>
              </nav>

              <div className="pt-8 border-t border-[#F2EFE8]/12 space-y-4">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 bg-[#A58B65] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] hover:bg-[#F2EFE8] transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="text-xs text-[#F2EFE8]/55">
                  Mumbai &amp; Maharashtra, India · Real Estate &amp; Infrastructure Development
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
