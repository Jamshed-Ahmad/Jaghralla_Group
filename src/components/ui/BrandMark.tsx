import { Link } from 'react-router-dom';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  asLink?: boolean;
}

/**
 * Official Jaghrala Group brand lockup using the supplied logo from `Logo Image/Logo.png`
 * (processed solely to remove the flattened checkerboard background while preserving
 * exact proportions and artwork).
 */
export function BrandMark({ tone = 'dark', size = 'md', asLink = true }: BrandMarkProps) {
  const textColor = tone === 'light' ? 'text-[#F2EFE8]' : 'text-[#171A1B]';
  const subColor = tone === 'light' ? 'text-[#A58B65]' : 'text-[#77766F]';

  const inner = (
    <span className="inline-flex items-center gap-3 select-none">
      <img
        src="/assets/logo/Logo-transparent.png"
        alt="Jaghrala Group official logo"
        className={`${
          size === 'sm' ? 'h-10' : 'h-12'
        } w-auto shrink-0 object-contain`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.16em] uppercase ${
            size === 'sm' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          } ${textColor}`}
        >
          Jaghrala Group
        </span>
        <span
          className={`mt-1 text-[9px] font-medium tracking-[0.22em] uppercase ${subColor}`}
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
      aria-label="Jaghrala Group Home"
    >
      {inner}
    </Link>
  );
}
