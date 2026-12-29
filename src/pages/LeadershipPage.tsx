import { Info } from 'lucide-react';
import { LeadershipCard } from '@/components/leadership/LeadershipCard';
import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SeoHead } from '@/components/ui/SeoHead';
import { LEADERSHIP_MEMBERS, LEADERSHIP_SECTION_META } from '@/data/leadership';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';

export function LeadershipPage() {
  const members = [...LEADERSHIP_MEMBERS].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <>
      <SeoHead
        title="Jagrala Group Leadership | Chairman & Management Team"
        description="Meet Jagrala Group (Jaghrala Group) leadership in Mumbai, chaired by Mr. Munaf Jaghrala alongside Director Mr. Mansur Jagrala guiding company operations."
        path="/leadership"
        ogImage="/assets/team/munaf-jaghrala.jpg"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Leadership & Management', path: '/leadership' },
        ]}
      />

      <PageBanner
        eyebrow={LEADERSHIP_SECTION_META.eyebrow}
        title={LEADERSHIP_SECTION_META.title}
        subtitle={LEADERSHIP_SECTION_META.subtitle}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Leadership & Management' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24 border-b border-[#171A1B]/10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-12">
          <Reveal>
            <div
              role="note"
              className="flex items-start gap-3.5 rounded-2xl border border-[#A58B65]/45 bg-[#FFFFFF] px-5 py-4 text-xs sm:text-sm text-[#77766F]"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
              <p>{LEADERSHIP_SECTION_META.demoNotice}</p>
            </div>
          </Reveal>

          <div className="space-y-8">
            <SectionHeader
              eyebrow="Executive Leadership"
              heading="Chairman & Management Directory"
              tone="light"
            />
            <div
              className={`grid grid-cols-1 gap-7 items-stretch ${
                members.length === 2
                  ? 'mx-auto max-w-[940px] lg:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {members.map((member, index) => (
                <LeadershipCard key={member.id} member={member} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}
