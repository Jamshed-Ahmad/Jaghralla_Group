import { SeoHead } from '@/components/ui/SeoHead';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';
import { ExpertiseGridSection } from '@/sections/ExpertiseGridSection';
import { FeaturedProjectsSection } from '@/sections/FeaturedProjectsSection';
import { FootprintSection } from '@/sections/FootprintSection';
import { HeroSection } from '@/sections/HeroSection';
import { IntroductionSection } from '@/sections/IntroductionSection';
import { LeadershipSection } from '@/sections/LeadershipSection';
import { LegacyTimelineSection } from '@/sections/LegacyTimelineSection';
import { VisionValuesSection } from '@/sections/VisionValuesSection';

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Jagrala Group | Real Estate & Infrastructure Development (Est. 1971)"
        description="Jagrala Group is a Mumbai-based real estate and infrastructure development group with a business history dating back to 1971."
        path="/"
        ogImage="/assets/architecture/hero-architecture.jpg"
      />
      <HeroSection />
      <IntroductionSection />
      <LegacyTimelineSection />
      <ExpertiseGridSection />
      <FeaturedProjectsSection />
      <LeadershipSection />
      <VisionValuesSection />
      <FootprintSection />
      <EnquiryCtaSection showMap />
    </>
  );
}
