import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { VISION_AND_VALUES } from '@/data/company';

export function VisionValuesSection() {
  return (
    <section className="bg-[#FFFFFF] text-[#171A1B] py-20 sm:py-24 lg:py-28 border-b border-[#171A1B]/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow={VISION_AND_VALUES.eyebrow}
              heading={VISION_AND_VALUES.heading}
              tone="light"
            />
            <Reveal delay={0.12} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#876F4C]">
                {VISION_AND_VALUES.approachSubheading}
              </p>
              <p className="text-base leading-relaxed text-[#77766F]">
                {VISION_AND_VALUES.approachStatement}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <Link
                to="/vision-and-values"
                className="inline-flex items-center gap-2 rounded-full border border-[#171A1B]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors hover:border-[#171A1B] hover:bg-[#171A1B] hover:text-[#F2EFE8]"
              >
                <span>Vision &amp; Values</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#171A1B]/12 border-y border-[#171A1B]/12">
            {VISION_AND_VALUES.principles.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="py-6 sm:py-7">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <div className="sm:col-span-5 flex items-baseline gap-4">
                    <span className="font-display text-xl text-[#A58B65]">0{idx + 1}</span>
                    <h3 className="font-display text-2xl font-medium text-[#171A1B]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-relaxed text-[#77766F]">
                    {item.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
