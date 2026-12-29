import { Link } from 'react-router-dom';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  asLink?: boolean;
}

/**
 * Official Jagrala Group brand lockup using the supplied logo from `Logo Image/Logo.png`
 * (processed solely to remove the flattened checkerboard background while preserving
 * exact proportions and artwork).
 */
export function BrandMark({ tone = 'dark', size = 'md', asLink = true }: BrandMarkProps) {
  const textColor = tone === 'light' ? 'text-[#F2EFE8]' : 'text-[#171A1B]';
  const subColor = tone === 'light' ? 'text-[#A58B65]' : 'text-[#77766F]';

  const inner = (
    <span className="inline-flex min-w-0 items-center gap-2.5 sm:gap-3 select-none">
      <img
        src="/assets/logo/Logo-transparent.png"
        alt="Jagrala Group official logo"
        width={1155}
        height={1085}
        decoding="async"
        className={`${
          size === 'sm' ? 'h-9 sm:h-10' : 'h-9 sm:h-12'
        } w-auto shrink-0 object-contain`}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase ${
            size === 'sm' ? 'text-sm sm:text-lg' : 'text-[15px] sm:text-xl'
          } ${textColor}`}
        >
          Jagrala Group
        </span>
        <span
          className={`mt-1 text-[7.5px] sm:text-[9px] font-medium tracking-[0.12em] sm:tracking-[0.22em] leading-snug uppercase ${subColor}`}
        >
          Real Estate &amp; Infrastructure · Est. 1971
        </span>
      </span>
    </span>
  );

  if (!asLink) {
    return inner;
  }

  return (
    <Link
      to="/"
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#A58B65] focus-visible:outline-offset-4"
      aria-label="Jagrala Group Home"
    >
      {inner}
    </Link>
  );
}
