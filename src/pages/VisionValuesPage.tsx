import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SeoHead } from '@/components/ui/SeoHead';
import { VISION_AND_VALUES } from '@/data/company';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';

export function VisionValuesPage() {
  return (
    <>
      <SeoHead
        title="Jagrala Group Vision & Values | Quality & Integrity"
        description="Discover Jagrala Group’s vision for sustainable growth, ethical business practices, enduring construction quality, and client value across Mumbai projects."
        path="/vision-and-values"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Vision & Values', path: '/vision-and-values' },
        ]}
      />

      <PageBanner
        eyebrow={VISION_AND_VALUES.eyebrow}
        title={VISION_AND_VALUES.heading}
        subtitle={VISION_AND_VALUES.approachStatement}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Vision & Values' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow={VISION_AND_VALUES.approachSubheading}
                heading="Ethos Guiding Every Development"
                description="Our principles reflect an enduring commitment to ethical governance, client satisfaction, and high-quality residential and commercial infrastructure."
                tone="light"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VISION_AND_VALUES.principles.map((principle, idx) => (
                <Reveal
                  key={principle.id}
                  delay={idx * 0.06}
                  className="rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-display text-2xl text-[#A58B65]">0{idx + 1}</span>
                    <h2 className="mt-4 font-display text-2xl font-medium text-[#171A1B]">
                      {principle.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#77766F]">
                      {principle.summary}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}
