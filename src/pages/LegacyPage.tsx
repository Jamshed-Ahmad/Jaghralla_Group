import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SeoHead } from '@/components/ui/SeoHead';
import { GROUP_HISTORY_REFERENCES, HISTORICAL_MILESTONES } from '@/data/company';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';

export function LegacyPage() {
  return (
    <>
      <SeoHead
        title="Our Legacy & Heritage Since 1971 | Jaghrala Group"
        description="Explore the generational real estate heritage of Jaghrala Group from Suleman Karimad Jagrala in 1971 and Akbar Suleman Jagrala in 1989 to Chairman Munaf Jaghrala."
        path="/legacy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Legacy', path: '/legacy' },
        ]}
      />

      <PageBanner
        eyebrow="Historical Timeline"
        title="Built Through Generations"
        subtitle="Our lineage in Mumbai real estate and infrastructure stretching from 1971 to the present day."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Legacy' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24 border-b border-[#171A1B]/10">
        <div className="mx-auto max-w-[980px] px-5 sm:px-8">
          <div className="relative border-l border-[#A58B65]/50 pl-7 sm:pl-12 space-y-14">
            {HISTORICAL_MILESTONES.map((stage, index) => (
              <Reveal key={stage.id} delay={index * 0.1} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] sm:-left-[55px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#171A1B] ring-4 ring-[#F2EFE8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A58B65]" />
                </span>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-7 sm:p-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <span className="font-display text-4xl sm:text-5xl font-medium text-[#876F4C]">
                      {stage.era}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77766F]">
                      Stage 0{index + 1}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-medium text-[#171A1B]">
                    {stage.title}
                  </h2>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A58B65]">
                    {stage.person}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-[#171A1B]/85">
                    {stage.summary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#77766F]">{stage.details}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <SectionHeader
            eyebrow="Archival Record"
            heading="Developments Referenced in Group History"
            description="Alongside our main portfolio, our heritage includes the following projects associated with the group and sister-company concerns."
            tone="light"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {GROUP_HISTORY_REFERENCES.map((refName, idx) => (
              <Reveal
                key={refName}
                delay={idx * 0.03}
                className="rounded-xl border border-[#171A1B]/12 bg-[#F2EFE8]/65 p-5"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A58B65]">
                  Ref. {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-display text-xl text-[#171A1B]">{refName}</p>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#77766F]">
            Note: These listings are preserved as historical group-history references and are not
            represented as independently owned by a single legal entity.
          </p>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}
