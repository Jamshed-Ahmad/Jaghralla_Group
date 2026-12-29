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
        title="Jaghrala Group (Jagrala Group) | Real Estate Developers"
        description="Official website of Jagrala Group (Jaghrala Group), real estate and infrastructure developers in Mumbai and Maharashtra since 1971. Explore our projects."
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
