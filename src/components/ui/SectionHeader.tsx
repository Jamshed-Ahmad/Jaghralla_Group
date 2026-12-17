import { Reveal } from '@/components/ui/Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  tone = 'light',
  align = 'left',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <Reveal className={alignClass}>
      <div
        className={`inline-flex items-center gap-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-8 shrink-0 bg-[#A58B65]" aria-hidden="true" />
        <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.24em] uppercase text-[#A58B65]">
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] ${
          isDark ? 'text-[#F2EFE8]' : 'text-[#171A1B]'
        }`}
      >
        {heading}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-[#F2EFE8]/75' : 'text-[#77766F]'
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
