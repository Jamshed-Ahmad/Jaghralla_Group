import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  Expand,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { LightboxModal } from '@/components/projects/LightboxModal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SeoHead } from '@/components/ui/SeoHead';
import { PROJECTS } from '@/data/projects';

export function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const cameFromProjects =
    (location.state as { fromPath?: string } | null)?.fromPath === '/projects';
  const project = PROJECTS.find((p) => p.slug === slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Project Not Found | Jagrala Group"
          description="The requested development record could not be located on the official Jagrala Group website."
          path={`/projects/${slug ?? ''}`}
          noIndex
        />
        <PageBanner
          eyebrow="Portfolio"
          title="Project Not Found"
          subtitle="The requested development could not be located in our portfolio."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Projects', to: '/projects' },
            { label: 'Not Found' },
          ]}
        />
        <section className="bg-[#F2EFE8] py-20 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#171A1B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </section>
      </>
    );
  }

  const related = PROJECTS.filter(
    (p) => p.id !== project.id && p.sourceCategory === project.sourceCategory
  ).slice(0, 3);

  const titleLocation =
    project.location && !project.location.toLowerCase().includes(project.name.toLowerCase())
      ? `${project.name} (${project.location})`
      : project.location
        ? `${project.location} Development`
        : project.name;

  const baseDesc =
    project.description ||
    `${project.name} is a real estate development in the Jagrala Group portfolio.`;
  const seoDescription =
    baseDesc.length >= 115
      ? baseDesc
      : `${baseDesc} Explore development details on Jagrala Group (Jaghrala Group).`;

  return (
    <>
      <SeoHead
        title={`${titleLocation} | Jagrala Group`}
        description={seoDescription}
        path={`/projects/${project.slug}`}
        ogImage={project.images[0]?.src}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.name, path: `/projects/${project.slug}` },
        ]}
      />

      <PageBanner
        eyebrow={project.sourceCategory}
        title={project.name}
        subtitle={
          project.location
            ? `Located in ${project.location}`
            : 'Jagrala Group Development Portfolio'
        }
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.name },
        ]}
      />

      <section className="bg-[#F2EFE8] py-14 sm:py-20 border-b border-[#171A1B]/10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            {cameFromProjects ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#77766F] hover:text-[#171A1B] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Projects</span>
              </button>
            ) : (
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#77766F] hover:text-[#171A1B] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Projects</span>
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Gallery */}
            <div className="lg:col-span-7 space-y-5">
              {project.images.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {project.images.map((img, idx) => (
                    <div
                      key={img.src}
                      className={`group relative overflow-hidden rounded-2xl border border-[#171A1B]/12 bg-[#FFFFFF] p-3 ${
                        project.images.length === 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="relative block w-full overflow-hidden rounded-xl bg-[#F2EFE8] text-left focus-visible:outline-2 focus-visible:outline-[#A58B65]"
                        aria-label={`Open ${project.name} image ${idx + 1} in lightbox`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          decoding="async"
                          className="h-auto max-h-[540px] w-full object-contain bg-[#F2EFE8] transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#F2EFE8]/30 bg-[#171A1B]/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2EFE8]">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Enlarge</span>
                        </span>
                      </button>
                      {img.caption ? (
                        <p className="mt-2.5 px-1 text-xs text-[#77766F]">{img.caption}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-[#171A1B]/12 bg-[#FFFFFF] p-10 text-center text-[#77766F]">
                  <Building2 className="h-10 w-10 text-[#A58B65]" aria-hidden="true" />
                  <p className="mt-3 text-xs uppercase tracking-[0.18em]">
                    Official Image Pending
                  </p>
                </div>
              )}
            </div>

            {/* Metadata Panel — Only documented fields */}
            <Reveal className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-7 sm:p-9 space-y-7">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
                  Project Record
                </span>
                <h2 className="mt-2 font-display text-3xl font-medium text-[#171A1B]">
                  {project.name}
                </h2>
              </div>

              <dl className="divide-y divide-[#171A1B]/10 text-sm">
                <div className="py-3.5 flex items-start justify-between gap-4">
                  <dt className="text-[#77766F]">Developer</dt>
                  <dd className="font-medium text-[#171A1B] text-right">Jagrala Group</dd>
                </div>
                <div className="py-3.5 flex items-start justify-between gap-4">
                  <dt className="text-[#77766F]">Category</dt>
                  <dd className="font-medium text-[#171A1B] text-right">
                    {project.sourceCategory}
                  </dd>
                </div>

                {project.location ? (
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="inline-flex items-center gap-2 text-[#77766F]">
                      <MapPin className="h-4 w-4 text-[#A58B65]" aria-hidden="true" />
                      <span>Location</span>
                    </dt>
                    <dd className="font-medium text-[#171A1B] text-right">{project.location}</dd>
                  </div>
                ) : null}

                {project.ocYear ? (
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="inline-flex items-center gap-2 text-[#77766F]">
                      <Calendar className="h-4 w-4 text-[#A58B65]" aria-hidden="true" />
                      <span>Delivered</span>
                    </dt>
                    <dd className="font-medium text-[#171A1B] text-right">{project.ocYear}</dd>
                  </div>
                ) : null}

                {project.currentStatus ? (
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-[#77766F]">Verification Status</dt>
                    <dd className="font-medium text-[#171A1B] text-right">
                      {project.currentStatus}
                    </dd>
                  </div>
                ) : null}
              </dl>

              {project.description ? (
                <div className="pt-2">
                  <p className="text-sm leading-relaxed text-[#77766F]">{project.description}</p>
                </div>
              ) : null}

              <div className="pt-2">
                <Link
                  to={`/contact?project=${encodeURIComponent(project.name)}`}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#171A1B] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] transition-colors hover:bg-[#A58B65] hover:text-[#171A1B]"
                >
                  <span>Enquire About This Development</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-[#FFFFFF] py-16 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <h2 className="font-display text-3xl font-medium text-[#171A1B]">
              More in {project.sourceCategory}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <LightboxModal
        images={project.images}
        currentIndex={lightboxIndex}
        projectName={project.name}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
