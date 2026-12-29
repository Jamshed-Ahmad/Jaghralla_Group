import { Facebook, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

interface SocialLinksProps {
  className?: string;
}

const SOCIAL_ITEMS = [
  {
    name: 'Instagram',
    href: COMPANY_INFO.socialLinks.instagram,
    Icon: Instagram,
    ariaLabel: 'Follow Jagrala Group on Instagram',
  },
  {
    name: 'Facebook',
    href: COMPANY_INFO.socialLinks.facebook,
    Icon: Facebook,
    ariaLabel: 'Follow Jagrala Group on Facebook',
  },
] as const;

export function SocialLinks({ className = '' }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIAL_ITEMS.map(({ name, href, Icon, ariaLabel }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          title={name}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EFE8]/20 bg-[#222628]/80 text-[#A58B65] transition-all duration-200 hover:scale-105 hover:border-[#A58B65] hover:bg-[#A58B65] hover:text-[#171A1B]"
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
