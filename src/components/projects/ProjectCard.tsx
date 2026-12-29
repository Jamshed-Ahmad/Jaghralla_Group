import { ArrowUpRight, Building2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const location = useLocation();
  const primaryImage = project.images[0];
  const badgeText = project.ocYear
    ? `Delivered ${project.ocYear}`
    : project.currentStatus === 'Running'
      ? 'Running'
      : project.sourceCategory === 'Completed / Running Projects'
        ? 'Completed / Running'
        : project.sourceCategory;

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#171A1B] shadow-[0_14px_34px_-16px_rgba(23,26,27,0.35)] transition-transform duration-300 hover:-translate-y-1">
      <Link
        to={`/projects/${project.slug}`}
        state={{ fromPath: location.pathname }}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-[#E6E1D6]"
        aria-label={`View details for ${project.name}`}
      >
        {primaryImage ? (
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            width={primaryImage.width}
            height={primaryImage.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#77766F]">
            <Building2 className="h-8 w-8 stroke-[1.25] text-[#A58B65]" aria-hidden="true" />
            <span className="mt-3 text-[11px] uppercase tracking-[0.2em]">
              Official Visual Awaited
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0F10]/92 via-[#0D0F10]/28 to-transparent"
        />

        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#FFFFFF]/95 px-3 py-1 text-[11px] font-semibold tracking-[0.02em] text-[#171A1B] shadow-sm backdrop-blur-sm">
            {badgeText}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF]/95 text-[#171A1B] shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:bg-[#A58B65] group-hover:text-[#FFFFFF]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4 text-left">
          <h3 className="font-sans text-lg font-bold leading-snug text-[#FFFFFF] drop-shadow-sm">
            {project.name}
          </h3>
          {project.location ? (
            <p className="mt-0.5 text-xs font-medium text-[#F2EFE8]/90">{project.location}</p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
