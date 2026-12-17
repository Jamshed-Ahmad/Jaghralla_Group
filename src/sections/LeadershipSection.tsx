import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LeadershipCard } from '@/components/leadership/LeadershipCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LEADERSHIP_MEMBERS, LEADERSHIP_SECTION_META } from '@/data/leadership';

export function LeadershipSection() {
  const featuredMember = LEADERSHIP_MEMBERS.find((m) => m.isFeatured);
  const gridMembers = LEADERSHIP_MEMBERS.filter((m) => !m.isFeatured).sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  return (
    <section className="bg-[#F2EFE8] text-[#171A1B] py-20 sm:py-24 lg:py-28 border-b border-[#171A1B]/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={LEADERSHIP_SECTION_META.eyebrow}
            heading={LEADERSHIP_SECTION_META.title}
            description={LEADERSHIP_SECTION_META.subtitle}
            tone="light"
          />

          <Reveal delay={0.12}>
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2.5 border border-[#171A1B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors hover:bg-[#171A1B] hover:text-[#F2EFE8]"
            >
              <span>Leadership &amp; Management</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 space-y-8">
          {featuredMember ? (
            <LeadershipCard member={featuredMember} variant="featured" />
          ) : null}

          {gridMembers.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {gridMembers.map((member, index) => (
                <LeadershipCard
                  key={member.id}
                  member={member}
                  variant="grid"
                  index={index}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
