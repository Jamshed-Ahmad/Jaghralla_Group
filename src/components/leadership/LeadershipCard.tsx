import { motion, useReducedMotion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import type { LeadershipMember } from '@/types';

interface LeadershipCardProps {
  member: LeadershipMember;
  variant?: 'featured' | 'grid';
  index?: number;
}

function PortraitFrame({
  member,
  variant,
}: {
  member: LeadershipMember;
  variant: 'featured' | 'grid';
}) {
  const prefersReducedMotion = useReducedMotion();
  const displayName = member.name ?? 'To Be Announced';
  const displayDesignation = member.designation ?? 'To Be Announced';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden bg-[#171A1B] text-[#F2EFE8] ${
        variant === 'featured' ? 'aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]' : 'aspect-[4/5]'
      }`}
    >
      {member.portraitPath ? (
        <img
          src={member.portraitPath}
          alt={member.portraitAlt ?? `${displayName} — ${displayDesignation}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-7 text-center">
          {/* Subtle architectural radial sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(165,139,101,0.14),transparent_65%)]"
          />
          {/* Inner architectural hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-[#A58B65]/25 transition-colors duration-300 group-hover:border-[#A58B65]/55"
          />

          <div className="relative z-10 flex h-20 w-20 items-center justify-center border border-[#A58B65]/50 bg-[#222628]/70 transition-transform duration-500 group-hover:scale-105">
            <UserRound className="h-9 w-9 text-[#A58B65] stroke-[1.2]" aria-hidden="true" />
          </div>

          <p className="relative z-10 mt-6 font-display text-2xl sm:text-[1.65rem] font-medium text-[#F2EFE8]">
            {displayName}
          </p>
          <p className="relative z-10 mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
            {displayDesignation}
          </p>

          <span className="relative z-10 mt-6 inline-block border-t border-[#F2EFE8]/15 pt-3 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE8]/55">
            Official Portrait Awaited
          </span>
        </div>
      )}
    </motion.div>
  );
}

export function LeadershipCard({
  member,
  variant = 'grid',
  index = 0,
}: LeadershipCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const displayName = member.name ?? 'To Be Announced';
  const displayDesignation = member.designation ?? 'To Be Announced';
  const hasRealName = member.name !== null;
  const hasRealDesignation = member.designation !== null;

  if (variant === 'featured') {
    return (
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="group grid grid-cols-1 lg:grid-cols-12 border border-[#171A1B]/14 bg-[#FFFFFF] transition-colors duration-300 hover:border-[#A58B65]"
      >
        <div className="lg:col-span-5 p-4 sm:p-5 bg-[#FFFFFF]">
          <PortraitFrame member={member} variant="featured" />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-[#171A1B]/10">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-[#A58B65]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A58B65]">
                  {member.roleLabel}
                </span>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#77766F]">
                Executive Leadership
              </span>
            </div>

            <h3 className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171A1B]">
              {displayName}
            </h3>

            <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#876F4C]">
              {displayDesignation} · Jaghrala Group
            </p>

            <div className="my-7 h-px bg-[#171A1B]/12" />

            {member.biography ? (
              <p className="text-base leading-relaxed text-[#77766F]">{member.biography}</p>
            ) : (
              <div className="border-l-2 border-[#A58B65]/60 bg-[#F2EFE8]/65 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#876F4C]">
                  {member.placeholderText}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#77766F]">
                  Executive biography and official photograph will be published here once
                  confirmed by the client.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-5 border-t border-[#171A1B]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#77766F]">
            <span>Jaghrala Group · Mumbai &amp; Maharashtra</span>
            <span className="uppercase tracking-[0.16em] text-[#A58B65]">
              Confirmed Designation
            </span>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col bg-[#FFFFFF] border border-[#171A1B]/12 transition-all duration-300 hover:border-[#A58B65] hover:-translate-y-0.5"
    >
      <div className="p-3.5 pb-0">
        <PortraitFrame member={member} variant="grid" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
              {member.roleLabel}
            </span>
            <span className="font-display text-base text-[#77766F]">
              {String(member.displayOrder).padStart(2, '0')}
            </span>
          </div>

          <h3
            className={`mt-3 font-display text-2xl sm:text-[1.7rem] font-medium ${
              hasRealName ? 'text-[#171A1B]' : 'text-[#171A1B]/70 italic'
            }`}
          >
            {displayName}
          </h3>

          <p
            className={`mt-1.5 text-xs uppercase tracking-[0.18em] ${
              hasRealDesignation
                ? 'font-semibold text-[#876F4C]'
                : 'font-medium text-[#77766F]'
            }`}
          >
            {displayDesignation}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#171A1B]/10">
          {member.biography ? (
            <p className="text-sm leading-relaxed text-[#77766F]">{member.biography}</p>
          ) : (
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#77766F]">
              {member.placeholderText}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
