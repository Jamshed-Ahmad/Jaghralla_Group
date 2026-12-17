import { ArrowUpRight, Building2, Calendar, MapPin, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const primaryImage = project.images[0];

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#171A1B]/12 transition-colors duration-300 hover:border-[#A58B65]">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#E6E1D6]"
        aria-label={`View details for ${project.name}`}
      >
        {primaryImage ? (
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A1B]/55 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65"
        />
        <span className="absolute left-4 top-4 border border-[#F2EFE8]/30 bg-[#171A1B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] backdrop-blur-sm">
          {project.sourceCategory}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-display text-2xl font-medium text-[#171A1B] group-hover:text-[#876F4C] transition-colors">
            <Link to={`/projects/${project.slug}`}>{project.name}</Link>
          </h3>

          <dl className="mt-4 space-y-2 text-sm text-[#77766F]">
            {project.location ? (
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Location</dt>
                  <dd className="text-[#171A1B]/85">{project.location}</dd>
                </div>
              </div>
            ) : null}

            {project.architect ? (
              <div className="flex items-start gap-2.5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Architect</dt>
                  <dd>Architect: {project.architect}</dd>
                </div>
              </div>
            ) : null}

            {project.ocYear ? (
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Occupation Certificate Year</dt>
                  <dd>OC: {project.ocYear}</dd>
                </div>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="mt-6 pt-5 border-t border-[#171A1B]/10 flex items-center justify-between">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] group-hover:text-[#A58B65] transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
