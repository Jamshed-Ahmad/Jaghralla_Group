import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Breadcrumb {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs: Breadcrumb[];
}

export function PageBanner({ eyebrow, title, subtitle, breadcrumbs }: PageBannerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative bg-[#171A1B] text-[#F2EFE8] pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-[#F2EFE8]/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(165,139,101,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#F2EFE8]/60">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 ? (
                  <ChevronRight className="h-3.5 w-3.5 text-[#A58B65]" aria-hidden="true" />
                ) : null}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-[#F2EFE8] transition-colors duration-200"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#A58B65]">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#A58B65]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A58B65]">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#F2EFE8]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F2EFE8]/75 max-w-2xl">
              {subtitle}
            </p>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
