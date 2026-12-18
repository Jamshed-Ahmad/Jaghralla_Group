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

  const useTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${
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

        <div className="mx-auto flex h-18 sm:h-20 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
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

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#A58B65] bg-[#A58B65]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE8] transition-all duration-200 hover:bg-[#A58B65] hover:text-[#171A1B]"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex xl:hidden items-center justify-center rounded-full border border-[#F2EFE8]/20 p-2.5 text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            {/* Motion-blur backdrop below header behind popup */}
            <motion.div
              aria-hidden="true"
              onClick={() => {
                setMobileOpen(false);
                menuButtonRef.current?.focus();
              }}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, backdropFilter: 'blur(0px)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, backdropFilter: 'blur(10px)' }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, backdropFilter: 'blur(0px)' }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-18 sm:top-20 bottom-0 z-[45] bg-[#0D0F10]/50 backdrop-blur-md xl:hidden"
            />

            {/* Compact floating popup navigation window */}
            <motion.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.94, y: -10, filter: 'blur(6px)' }
              }
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: -6, filter: 'blur(4px)' }
              }
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-20 right-4 z-[55] w-[min(calc(100vw-2rem),310px)] max-h-[calc(100dvh-6.5rem)] flex flex-col overflow-hidden rounded-2xl border border-[#A58B65]/35 bg-[#171A1B]/92 backdrop-blur-xl text-[#F2EFE8] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] xl:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#F2EFE8]/10 px-5 py-3.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
                  Navigation
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F2EFE8]/15 text-[#F2EFE8]/80 hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto px-5 py-3">
                <nav
                  aria-label="Mobile primary navigation"
                  className="flex flex-col divide-y divide-[#F2EFE8]/10"
                >
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `py-2.5 font-display text-xl tracking-wide transition-colors ${
                          isActive ? 'text-[#CBB087]' : 'text-[#F2EFE8] hover:text-[#CBB087]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                  <Link
                    to="/vision-and-values"
                    className="py-2.5 font-display text-xl tracking-wide text-[#F2EFE8]/85 hover:text-[#CBB087] transition-colors"
                  >
                    Vision &amp; Values
                  </Link>
                </nav>

                <div className="mt-3 pt-3.5 pb-1 border-t border-[#F2EFE8]/10">
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#CBB087] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#171A1B] hover:bg-[#F2EFE8] transition-colors"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
