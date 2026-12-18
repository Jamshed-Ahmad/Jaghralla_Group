import { MessageCircle, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

const MOBILE_DIGITS =
  COMPANY_INFO.contactDocumented.telephone.find((num) => /^\d{10}$/.test(num.replace(/\D/g, ''))) ??
  '9820756491';
const CLEAN_MOBILE = MOBILE_DIGITS.replace(/\D/g, '');
const TEL_HREF = `tel:+91${CLEAN_MOBILE}`;
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Jagrala Group, I would like to connect regarding your developments.'
);
const WHATSAPP_HREF = `https://wa.me/91${CLEAN_MOBILE}?text=${WHATSAPP_MESSAGE}`;

export function FloatingContactActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-40 flex flex-col items-center gap-2.5 sm:gap-3.5"
    >
      <a
        href={TEL_HREF}
        aria-label={`Call Jagrala Group at +91 ${CLEAN_MOBILE}`}
        title={`Call +91 ${CLEAN_MOBILE}`}
        className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#C2A378] text-[#171A1B] shadow-[0_10px_25px_-6px_rgba(23,26,27,0.32)] transition-all duration-300 hover:scale-105 hover:bg-[#B49263] hover:shadow-[0_14px_30px_-6px_rgba(23,26,27,0.42)]"
      >
        <PhoneCall className="h-[18px] w-[18px] sm:h-5 sm:w-5 stroke-[2]" aria-hidden="true" />
      </a>

      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Jagrala Group on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#25D366] text-[#171A1B] shadow-[0_10px_25px_-6px_rgba(23,26,27,0.32)] transition-all duration-300 hover:scale-105 hover:bg-[#20BD5A] hover:shadow-[0_14px_30px_-6px_rgba(23,26,27,0.42)]"
      >
        <MessageCircle className="h-[18px] w-[18px] sm:h-5 sm:w-5 fill-[#171A1B] text-[#171A1B]" aria-hidden="true" />
      </a>
    </div>
  );
}
