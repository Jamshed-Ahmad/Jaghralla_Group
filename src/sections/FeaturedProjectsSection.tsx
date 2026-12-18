import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PROJECTS } from '@/data/projects';

export function FeaturedProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="bg-[#FFFFFF] text-[#171A1B] py-20 sm:py-24 lg:py-28 border-b border-[#171A1B]/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Portfolio Highlights"
            heading="Developments Across Our Portfolio"
            description="Explore a selection of our real estate developments, reflecting Jagrala Group’s experience across residential, commercial and infrastructure projects, with an emphasis on quality construction and thoughtful development."
            tone="light"
          />

          <Reveal delay={0.12}>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#171A1B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] transition-colors hover:bg-[#A58B65] hover:text-[#171A1B]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
