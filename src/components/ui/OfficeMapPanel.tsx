import { Reveal } from '@/components/ui/Reveal';
import { COMPANY_INFO } from '@/data/company';

interface OfficeMapPanelProps {
  className?: string;
}

export function OfficeMapPanel({ className = '' }: OfficeMapPanelProps) {
  return (
    <Reveal
      className={`overflow-hidden rounded-2xl border border-[#171A1B]/14 bg-[#FFFFFF] shadow-[0_14px_34px_-16px_rgba(23,26,27,0.22)] ${className}`}
    >
      <iframe
        title="Jagrala Group Office Location on Google Maps"
        src={COMPANY_INFO.contactDocumented.googleMapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[220px] sm:h-[240px] w-full border-0"
      />
    </Reveal>
  );
}
