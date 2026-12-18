import {
  ArrowUpRight,
  Building2,
  Compass,
  HardHat,
  Landmark,
  Layers,
  Map as MapIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BUSINESS_ACTIVITIES } from '@/data/company';

const ICONS = [Building2, Compass, Layers, Landmark, MapIcon, HardHat, Building2];

export function ExpertiseGridSection() {
  const coreSix = BUSINESS_ACTIVITIES.slice(0, 6);

  return (
    <section className="bg-[#F2EFE8] text-[#171A1B] py-20 sm:py-24 lg:py-28 border-b border-[#171A1B]/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Business Activities"
            heading="Areas of Development"
            description="Operating across multiple building and infrastructure sectors in Mumbai and Maharashtra with disciplined coordination."
            tone="light"
          />

          <Reveal delay={0.12}>
            <Link
              to="/expertise"
              className="inline-flex items-center gap-2 rounded-full border border-[#171A1B]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors hover:border-[#171A1B] hover:bg-[#171A1B] hover:text-[#F2EFE8]"
            >
              <span>Explore Our Expertise</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreSix.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="group rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-7 sm:p-8 transition-colors duration-300 hover:border-[#A58B65]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#A58B65]/40 bg-[#F2EFE8] text-[#876F4C]">
                    <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg text-[#77766F]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium text-[#171A1B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#77766F]">{item.summary}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
