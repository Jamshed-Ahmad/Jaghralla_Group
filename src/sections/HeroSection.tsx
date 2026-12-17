import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current || !bgImageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgImageRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[92vh] sm:min-h-screen items-end overflow-hidden bg-[#171A1B] text-[#F2EFE8]"
    >
      {/* Background image with smooth scale reveal */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          ref={bgImageRef}
          src={COMPANY_INFO.hero.image}
          alt={COMPANY_INFO.hero.imageAlt}
          className="h-[112%] w-full object-cover object-center -top-[4%] relative"
        />
      </motion.div>

      {/* Architectural dark gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171A1B] via-[#171A1B]/65 to-[#171A1B]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171A1B]/85 via-[#171A1B]/40 to-transparent"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-36 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-px w-8 sm:w-10 shrink-0 bg-[#A58B65]" aria-hidden="true" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.24em] leading-relaxed uppercase text-[#A58B65]">
              {COMPANY_INFO.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-4xl sm:text-6xl lg:text-[4.4rem] font-medium leading-[1.04] tracking-tight text-[#FFFFFF]"
          >
            {COMPANY_INFO.hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F2EFE8]/82"
          >
            {COMPANY_INFO.hero.subheadline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2.5 bg-[#A58B65] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors duration-200 hover:bg-[#F2EFE8]"
            >
              <span>{COMPANY_INFO.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/legacy"
              className="inline-flex items-center justify-center gap-2.5 border border-[#F2EFE8]/35 bg-[#171A1B]/40 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] backdrop-blur-sm transition-colors duration-200 hover:border-[#A58B65] hover:text-[#A58B65]"
            >
              <span>{COMPANY_INFO.hero.secondaryCta}</span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom bar: scroll indicator + transparent visual attribution */}
        <div className="mt-14 pt-6 border-t border-[#F2EFE8]/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <a
            href="#company-introduction"
            className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2EFE8]/70 hover:text-[#A58B65] transition-colors"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            <span>{COMPANY_INFO.hero.scrollLabel}</span>
          </a>
          <p className="text-[11px] tracking-[0.08em] text-[#F2EFE8]/50">
            {COMPANY_INFO.hero.imageCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
