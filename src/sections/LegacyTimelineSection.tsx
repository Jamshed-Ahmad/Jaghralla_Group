import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HISTORICAL_MILESTONES } from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

export function LegacyTimelineSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'center 45%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#171A1B] text-[#F2EFE8] py-20 sm:py-24 lg:py-28 border-b border-[#F2EFE8]/10"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Generational Heritage"
            heading="Built Through Generations"
            description="Discover the journey of Jagrala Group through three defining chapters, from its entrepreneurial beginnings in 1971 to the evolution of a family enterprise rooted in real estate, construction and enduring business values."
            tone="dark"
          />

          <Reveal delay={0.15}>
            <Link
              to="/legacy"
              className="inline-flex items-center gap-2 rounded-full border border-[#F2EFE8]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] transition-colors hover:border-[#A58B65] hover:text-[#A58B65]"
            >
              <span>Full Heritage Timeline</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* Animated progress rule on desktop */}
        <div className="relative mt-14 hidden lg:block h-px bg-[#F2EFE8]/15">
          <div
            ref={progressRef}
            className="h-px w-full origin-left bg-[#A58B65]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {HISTORICAL_MILESTONES.map((stage, index) => (
            <Reveal
              key={stage.id}
              delay={index * 0.12}
              className="relative flex flex-col justify-between rounded-2xl border border-[#F2EFE8]/12 bg-[#222628]/55 p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl sm:text-4xl font-medium text-[#A58B65]">
                    {stage.era}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2EFE8]/45">
                    Stage 0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-[#FFFFFF]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A58B65]">
                  {stage.person}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#F2EFE8]/78">
                  {stage.summary}
                </p>
              </div>
              <p className="mt-6 pt-5 border-t border-[#F2EFE8]/10 text-xs leading-relaxed text-[#F2EFE8]/60">
                {stage.details}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
