import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SeoHead } from '@/components/ui/SeoHead';
import {
  BUSINESS_ACTIVITIES,
  COMPANY_INFO,
  GROUP_HISTORY_REFERENCES,
  HISTORICAL_MILESTONES,
  VISION_AND_VALUES,
} from '@/data/company';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Jagrala Group | Real Estate Legacy Since 1971"
        description="Learn about Jagrala Group (Jaghrala Group), a privately owned Mumbai real estate and infrastructure development company active across Maharashtra since 1971."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <PageBanner
        eyebrow="Corporate Heritage · Jagrala Group"
        title="A Tradition of Development Since 1971"
        subtitle="Jagrala Group is a privately owned Mumbai real estate and infrastructure development group rooted in multi-generational family stewardship."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Business Identity & Overview */}
      <section className="bg-[#F2EFE8] py-16 sm:py-24 border-b border-[#171A1B]/10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="Corporate Identity"
                heading="Built on Continuity, Execution, and Trust"
                tone="light"
              />
              <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed text-[#77766F]">
                {COMPANY_INFO.introduction.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <p className="border-l-2 border-[#A58B65] pl-4 text-sm text-[#171A1B]/85">
                  {COMPANY_INFO.relationshipClarification}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-7 sm:p-8 space-y-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
                  Corporate Summary
                </span>
                <dl className="divide-y divide-[#171A1B]/10 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#77766F]">Group Name</dt>
                    <dd className="font-medium text-[#171A1B] text-right">{COMPANY_INFO.name}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#77766F]">Primary Focus</dt>
                    <dd className="font-medium text-[#171A1B] text-right">
                      Real Estate &amp; Infrastructure
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#77766F]">Ownership</dt>
                    <dd className="font-medium text-[#171A1B] text-right">Privately Owned</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#77766F]">Business Heritage</dt>
                    <dd className="font-medium text-[#171A1B] text-right">Established 1971</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#77766F]">Primary Geography</dt>
                    <dd className="font-medium text-[#171A1B] text-right">
                      {COMPANY_INFO.geography}
                    </dd>
                  </div>
                </dl>

                {/* Official supplied Jagrala Group logo displayed on dark charcoal */}
                <div className="pt-4 border-t border-[#171A1B]/12 flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 rounded-xl border border-[#171A1B]/12 bg-[#171A1B] p-1.5">
                    <img
                      src="/assets/logo/Logo-transparent.png"
                      alt="Official Jagrala Group logo"
                      width={1155}
                      height={1085}
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-[#77766F]">
                    Official Jagrala Group emblem preserved in original proportions.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#171A1B]/12 flex flex-wrap gap-5 text-xs font-semibold uppercase tracking-[0.16em]">
                  <Link
                    to="/leadership"
                    className="inline-flex items-center gap-1.5 text-[#171A1B] hover:text-[#A58B65] transition-colors"
                  >
                    <span>Our Leadership</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 text-[#171A1B] hover:text-[#A58B65] transition-colors"
                  >
                    <span>View All Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Brief History & Activities */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#171A1B]/10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Generational Continuity"
                heading="Three Defining Eras"
                tone="light"
              />
              <div className="space-y-4">
                {HISTORICAL_MILESTONES.map((stage) => (
                  <Reveal
                    key={stage.id}
                    className="rounded-2xl border border-[#171A1B]/12 bg-[#F2EFE8]/60 p-6"
                  >
                    <span className="font-display text-2xl text-[#876F4C]">{stage.era}</span>
                    <h3 className="mt-1 font-display text-xl font-medium text-[#171A1B]">
                      {stage.person}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#77766F]">{stage.summary}</p>
                  </Reveal>
                ))}
              </div>
              <Link
                to="/legacy"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] hover:text-[#A58B65] transition-colors"
              >
                <span>Explore Full Legacy</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Areas of Operation"
                heading="Our Development Activities"
                tone="light"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BUSINESS_ACTIVITIES.map((act) => (
                  <Reveal
                    key={act.id}
                    className="rounded-xl border border-[#171A1B]/12 bg-[#FFFFFF] p-5"
                  >
                    <h3 className="font-display text-xl font-medium text-[#171A1B]">{act.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#77766F]">{act.summary}</p>
                  </Reveal>
                ))}
              </div>
              <Link
                to="/expertise"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] hover:text-[#A58B65] transition-colors"
              >
                <span>View Detailed Expertise</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Group History & Values */}
      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Group History Context"
              heading="Historical & Sister-Concern References"
              description="Our heritage also includes associations with the following developments and sister-company concerns across Mumbai:"
              tone="light"
            />
            <Reveal>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#171A1B]">
                {GROUP_HISTORY_REFERENCES.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[#171A1B]/12 bg-[#FFFFFF] px-4 py-3 font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-[#77766F]">
                Presented as historical group and sister-company associations; individual society
                ownership is not implied.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Guiding Values"
              heading={VISION_AND_VALUES.heading}
              description={VISION_AND_VALUES.approachStatement}
              tone="light"
            />
            <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VISION_AND_VALUES.principles.map((p) => (
                  <div key={p.id} className="rounded-xl border border-[#171A1B]/12 bg-[#FFFFFF] p-5">
                    <h3 className="font-display text-xl text-[#171A1B]">{p.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#77766F]">{p.summary}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}
