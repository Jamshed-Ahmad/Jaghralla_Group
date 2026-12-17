import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { PageBanner } from '@/components/ui/PageBanner';
import { SeoHead } from '@/components/ui/SeoHead';
import { GROUP_HISTORY_REFERENCES } from '@/data/company';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectFilterOption } from '@/data/projects';
import { EnquiryCtaSection } from '@/sections/EnquiryCtaSection';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterOption>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (project.visibility !== 'public') return false;
      const matchesCategory =
        selectedCategory === 'All Projects' || project.sourceCategory === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        (project.location && project.location.toLowerCase().includes(q)) ||
        (project.architect && project.architect.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SeoHead
        title="Our Projects | Jaghrala Group"
        description="Explore Jaghrala Group’s documented development portfolio across Jogeshwari, Jankalyan Nagar, Powai, Marol, and Taloja, Navi Mumbai."
        path="/projects"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ]}
      />

      <PageBanner
        eyebrow="Development Portfolio · A. A. Group"
        title="Our Projects"
        subtitle="A structured catalog of developments documented for A. A. Group across Past Projects, Completed Projects, and Completed / Running Projects."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      <section className="bg-[#F2EFE8] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Controls bar */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-[#171A1B]/14 pb-8">
            <div
              role="group"
              aria-label="Filter projects by source category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors duration-200 ${
                      active
                        ? 'border-[#171A1B] bg-[#171A1B] text-[#F2EFE8]'
                        : 'border-[#171A1B]/18 bg-[#FFFFFF] text-[#171A1B] hover:border-[#A58B65]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="project-search" className="sr-only">
                Search projects by name, location, or architect
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77766F]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project, location, architect..."
                className="w-full border border-[#171A1B]/18 bg-[#FFFFFF] pl-10 pr-9 py-2.5 text-sm text-[#171A1B] placeholder:text-[#77766F]/70 focus:border-[#A58B65] focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#77766F] hover:text-[#171A1B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Count & Category Note */}
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#77766F]">
            <p>
              Showing <span className="font-semibold text-[#171A1B]">{visibleProjects.length}</span>{' '}
              {visibleProjects.length === 1 ? 'development' : 'developments'}
              {selectedCategory !== 'All Projects' ? ` in ${selectedCategory}` : ''}
            </p>
            <p>
              Note: &ldquo;Completed / Running Projects&rdquo; reflects the source PDF grouping;
              individual current statuses remain subject to client confirmation.
            </p>
          </div>

          {/* Grid */}
          {visibleProjects.length > 0 ? (
            <motion.div
              layout={!prefersReducedMotion}
              className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-12 border border-[#171A1B]/15 bg-[#FFFFFF] p-12 text-center">
              <p className="font-display text-2xl text-[#171A1B]">No Matching Developments</p>
              <p className="mt-2 text-sm text-[#77766F]">
                No documented projects match your current filter or search term.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Projects');
                  setSearchQuery('');
                }}
                className="mt-6 border border-[#171A1B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171A1B] hover:bg-[#171A1B] hover:text-[#F2EFE8] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Group History Disclaimer */}
          <div className="mt-16 border-t border-[#171A1B]/14 pt-10">
            <h2 className="font-display text-2xl font-medium text-[#171A1B]">
              Additional Group &amp; Sister-Concern References
            </h2>
            <p className="mt-2 text-sm text-[#77766F] max-w-3xl">
              The introduction to the A. A. Group corporate profile also references the following
              historical and sister-company developments across Mumbai:{' '}
              <span className="text-[#171A1B]">{GROUP_HISTORY_REFERENCES.join(' · ')}</span>.
            </p>
          </div>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}
