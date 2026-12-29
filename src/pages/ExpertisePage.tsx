import { Building2, Compass, HardHat, Landmark, Layers, Map as MapIcon } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SeoHead } from '@/components/ui/SeoHead';
import { BUSINESS_ACTIVITIES, COMPANY_INFO } from '@/data/company';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';

const ACTIVITY_ICONS = [Building2, MapIcon, Layers, Landmark, Compass, HardHat, Building2];

export function ExpertisePage() {
  return (
    <>
      <SeoHead
        title="Jagrala Group Services | Real Estate & Infrastructure"
        description="Explore Jagrala Group services covering land banking, land development, residential and commercial building construction, and infrastructure in Maharashtra."
        path="/expertise"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Expertise', path: '/expertise' },
        ]}
      />

      <PageBanner
        eyebrow="Business Activities"
        title="Areas of Development"
        subtitle="Our experience across land banking, land development, building construction, and residential, commercial, and infrastructure sectors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Expertise' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionHeader
            eyebrow="Sector Capabilities"
            heading="Seven Pillars of Experience"
            description={COMPANY_INFO.collectiveExperienceNote}
            tone="light"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_ACTIVITIES.map((activity, idx) => {
              const Icon = ACTIVITY_ICONS[idx % ACTIVITY_ICONS.length];
              return (
                <Reveal
                  key={activity.id}
                  delay={idx * 0.05}
                  className="rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#A58B65]/45 bg-[#F2EFE8] text-[#876F4C]">
                        <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xl text-[#77766F]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h2 className="mt-6 font-display text-2xl sm:text-3xl font-medium text-[#171A1B]">
                      {activity.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#77766F]">
                      {activity.summary}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2} className="mt-12 rounded-2xl border border-[#171A1B]/12 bg-[#FFFFFF] p-6 sm:p-8">
            <p className="text-xs leading-relaxed text-[#77766F]">
              Scope Clarification: The areas listed above reflect Jagrala Group’s experience across
              Mumbai and Maharashtra and should not be construed as an offer of standalone
              third-party contracting services unless confirmed directly.
            </p>
          </Reveal>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}
