import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COMPANY_INFO } from '@/data/company';

export function IntroductionSection() {
  return (
    <section
      id="company-introduction"
      className="bg-[#F2EFE8] text-[#171A1B] py-20 sm:py-24 lg:py-28 border-b border-[#171A1B]/10"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow={COMPANY_INFO.introduction.eyebrow}
              heading={COMPANY_INFO.introduction.heading}
              tone="light"
            />

            <Reveal delay={0.12} className="space-y-4 text-base leading-relaxed text-[#77766F]">
              {COMPANY_INFO.introduction.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#171A1B]/12">
                {COMPANY_INFO.introduction.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl sm:text-4xl font-medium text-[#171A1B]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.14em] leading-snug text-[#77766F]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#171A1B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors duration-200 hover:bg-[#171A1B] hover:text-[#F2EFE8]"
              >
                <span>{COMPANY_INFO.introduction.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-3 sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#171A1B]">
                <img
                  src="/assets/projects/j-crown.jpg"
                  alt="J Crown architectural elevation in Taloja, Navi Mumbai from the Jagrala Group portfolio"
                  width={1433}
                  height={1098}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#77766F]">
                <span>J Crown — Taloja, Navi Mumbai</span>
                <span className="uppercase tracking-[0.14em] text-[#A58B65]">
                  Jagrala Group Portfolio
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
