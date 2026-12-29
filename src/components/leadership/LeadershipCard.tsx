import { motion, useReducedMotion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import type { LeadershipMember } from '@/types';

interface LeadershipCardProps {
  member: LeadershipMember;
  variant?: 'featured' | 'grid';
  index?: number;
}

function PortraitFrame({ member }: { member: LeadershipMember }) {
  const prefersReducedMotion = useReducedMotion();
  const displayName = member.name ?? 'To Be Announced';
  const displayDesignation = member.designation ?? 'To Be Announced';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[290px] sm:h-[320px] overflow-hidden rounded-xl bg-gradient-to-b from-[#1F2325] via-[#151819] to-[#0D0F10] text-[#F2EFE8]"
    >
      <div className="relative flex h-full w-full flex-col items-center justify-center p-5 sm:p-6 text-center">
        {/* Layered architectural champagne-bronze ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(200,174,132,0.28),rgba(165,139,101,0.08)_46%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(200,174,132,0.06)_0%,transparent_38%,transparent_62%,rgba(200,174,132,0.05)_100%)]"
        />

        {/* Double architectural bronze hairline frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-[#A58B65]/35 transition-colors duration-500 group-hover:border-[#C8AE84]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[18px] rounded-md border border-[#A58B65]/15"
        />

        {/* Architectural bronze corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-[1.5px] border-l-[1.5px] border-[#C8AE84]/85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-[1.5px] border-r-[1.5px] border-[#C8AE84]/85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-[1.5px] border-l-[1.5px] border-[#C8AE84]/85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-[1.5px] border-r-[1.5px] border-[#C8AE84]/85"
        />

        {member.portraitPath ? (
          <div className="relative z-10 h-40 w-32 sm:h-44 sm:w-36 rounded-xl border border-[#C8AE84]/85 bg-gradient-to-b from-[#2B261E] to-[#171A1B] p-1 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out group-hover:scale-[1.025]">
            <div className="h-full w-full overflow-hidden rounded-lg border border-[#A58B65]/45 bg-[#F6F2EA] p-1">
              <div className="h-full w-full overflow-hidden rounded-md border border-[#171A1B]/10">
                <img
                  src={member.portraitPath}
                  alt={member.portraitAlt ?? `${displayName} — ${displayDesignation}`}
                  width={member.portraitWidth}
                  height={member.portraitHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-xl border border-[#A58B65]/55 bg-[#222628]/80 transition-transform duration-500 group-hover:scale-105">
            <UserRound className="h-10 w-10 text-[#A58B65] stroke-[1.2]" aria-hidden="true" />
          </div>
        )}

        <p className="relative z-10 mt-3.5 font-display text-xl sm:text-2xl font-medium tracking-[0.015em] text-[#F5F1E9]">
          {displayName}
        </p>

        <div aria-hidden="true" className="relative z-10 mt-1.5 flex items-center gap-2">
          <span className="h-px w-6 bg-[#C8AE84]/65" />
          <span className="h-1 w-1 rotate-45 bg-[#C8AE84]" />
          <span className="h-px w-6 bg-[#C8AE84]/65" />
        </div>

        <p className="relative z-10 mt-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4B88C]">
          {displayDesignation}
        </p>

        {!member.portraitPath && (
          <span className="relative z-10 mt-5 inline-block border-t border-[#F2EFE8]/15 pt-3 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE8]/55">
            Official Portrait Awaited
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function LeadershipCard({
  member,
  index = 0,
}: LeadershipCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const displayName = member.name ?? 'To Be Announced';
  const displayDesignation = member.designation ?? 'To Be Announced';
  const hasRealName = member.name !== null;
  const hasRealDesignation = member.designation !== null;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#A58B65]/30 shadow-[0_24px_60px_-22px_rgba(23,26,27,0.22)] transition-all duration-500 hover:border-[#A58B65] hover:shadow-[0_32px_70px_-20px_rgba(165,139,101,0.32)] hover:-translate-y-1"
    >
      <div className="p-3 sm:p-3.5 bg-gradient-to-b from-[#FAF8F4] to-[#F3EFE6] border-b border-[#A58B65]/25">
        <PortraitFrame member={member} />
      </div>

      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6 bg-gradient-to-b from-[#FFFFFF] to-[#FCFBF8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#A58B65]/45 to-transparent"
        />

        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="h-px w-6 bg-[#A58B65]" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#876F4C]">
                {member.roleLabel}
              </span>
            </div>
            <span className="font-display text-xl font-medium text-[#A58B65]">
              {String(member.displayOrder).padStart(2, '0')}
            </span>
          </div>

          <h3
            className={`mt-2.5 font-display text-2xl sm:text-[1.75rem] font-medium leading-tight ${
              hasRealName ? 'text-[#171A1B]' : 'text-[#171A1B]/70 italic'
            }`}
          >
            {displayName}
          </h3>

          <p
            className={`mt-1 text-[10.5px] uppercase tracking-[0.22em] ${
              hasRealDesignation
                ? 'font-semibold text-[#876F4C]'
                : 'font-medium text-[#77766F]'
            }`}
          >
            {displayDesignation} · Jagrala Group
          </p>

          <div className="my-4 h-px bg-gradient-to-r from-[#A58B65]/60 via-[#171A1B]/12 to-transparent" />

          {member.biography ? (
            <div className="border-l-2 border-[#A58B65]/60 pl-4 py-0.5">
              <p className="text-xs sm:text-[13.5px] leading-[1.65] text-[#56554F]">{member.biography}</p>
            </div>
          ) : (
            <dl className="overflow-hidden rounded-xl border border-[#A58B65]/30 bg-gradient-to-br from-[#F7F4ED] to-[#EFEAE0]/70 divide-y divide-[#A58B65]/20">
              <div className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs">
                <dt className="flex items-center gap-2 uppercase tracking-[0.16em] text-[#77766F]">
                  <span className="h-1 w-1 rotate-45 bg-[#A58B65]" aria-hidden="true" />
                  Designation
                </dt>
                <dd className="font-semibold uppercase tracking-[0.12em] text-[#171A1B]">
                  {displayDesignation}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs">
                <dt className="flex items-center gap-2 uppercase tracking-[0.16em] text-[#77766F]">
                  <span className="h-1 w-1 rotate-45 bg-[#A58B65]" aria-hidden="true" />
                  Leadership
                </dt>
                <dd className="font-semibold uppercase tracking-[0.12em] text-[#171A1B]">
                  {member.roleLabel}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs">
                <dt className="flex items-center gap-2 uppercase tracking-[0.16em] text-[#77766F]">
                  <span className="h-1 w-1 rotate-45 bg-[#A58B65]" aria-hidden="true" />
                  Region
                </dt>
                <dd className="font-semibold uppercase tracking-[0.12em] text-[#171A1B]">
                  Mumbai &amp; Maharashtra
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#A58B65]/20 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em]">
          <span className="text-[#77766F]">Jagrala Group · Mumbai &amp; Maharashtra</span>
          <span className="font-semibold text-[#876F4C]">Executive Leadership</span>
        </div>
      </div>
    </motion.article>
  );
}
