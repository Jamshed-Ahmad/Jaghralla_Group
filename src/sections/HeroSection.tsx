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
      className="relative flex min-h-[100svh] sm:min-h-screen flex-col justify-between overflow-hidden bg-[#171A1B] text-[#F2EFE8]"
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
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          className="h-[112%] w-full object-cover object-[60%_center] sm:object-center -top-[4%] relative"
        />
      </motion.div>

      {/* Architectural dark gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#171A1B]/30 sm:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171A1B] via-[#171A1B]/72 to-[#171A1B]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171A1B]/85 via-[#171A1B]/45 to-transparent"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-10 sm:pt-32 sm:pb-12">
        <div className="my-auto max-w-2xl py-6 sm:py-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#A58B65]/30 bg-[#171A1B]/75 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#CBB087]" aria-hidden="true" />
            <span className="font-sans text-[9.5px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#F2EFE8]/90">
              {COMPANY_INFO.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[2.35rem] sm:text-6xl lg:text-[4.4rem] font-medium leading-[1.08] sm:leading-[1.04] tracking-tight text-[#FFFFFF]"
          >
            Building on a Legacy.{' '}
            <span className="block bg-gradient-to-r from-[#E2CAA2] via-[#CBB087] to-[#A58B65] bg-clip-text text-transparent">
              Developing for the Future.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-5 max-w-xl font-sans text-[13.5px] sm:text-base leading-[1.65] text-[#F2EFE8]/82"
          >
            {COMPANY_INFO.hero.subheadline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#CBB087] px-5 py-3 sm:px-7 sm:py-3.5 font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#171A1B] transition-colors duration-200 hover:bg-[#F2EFE8]"
            >
              <span>{COMPANY_INFO.hero.primaryCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/legacy"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F2EFE8]/20 bg-[#171A1B]/65 px-5 py-3 sm:px-7 sm:py-3.5 font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#F2EFE8] backdrop-blur-sm transition-colors duration-200 hover:border-[#CBB087] hover:text-[#CBB087]"
            >
              <span>{COMPANY_INFO.hero.secondaryCta}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="pt-5 pr-14 sm:pr-0 border-t border-[#F2EFE8]/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 text-[11px] text-[#F2EFE8]/55">
          <a
            href="#company-introduction"
            className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-[#F2EFE8]/75 hover:text-[#CBB087] transition-colors"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            <span>{COMPANY_INFO.hero.scrollLabel}</span>
          </a>
          <p className="tracking-[0.06em]">{COMPANY_INFO.hero.imageCaption}</p>
        </div>
      </div>
    </section>
  );
}
