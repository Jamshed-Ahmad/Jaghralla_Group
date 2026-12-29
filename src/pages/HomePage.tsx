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
        title="Jaghrala Group | Real Estate Developers"
        description="Discover Jaghrala Group, its real estate developments, projects, leadership and commitment to quality."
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
