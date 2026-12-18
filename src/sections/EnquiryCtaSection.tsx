import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OfficeMapPanel } from '@/components/ui/OfficeMapPanel';
import { Reveal } from '@/components/ui/Reveal';

interface EnquiryCtaSectionProps {
  showMap?: boolean;
}

export function EnquiryCtaSection({ showMap = false }: EnquiryCtaSectionProps) {
  return (
    <section className="bg-[#171A1B] text-[#F2EFE8] py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {showMap ? (
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-2xl border border-[#F2EFE8]/14 bg-[#222628]/50 p-7 sm:p-10 lg:p-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A58B65]">
                  Corporate Enquiries
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
                  Let&apos;s Start a Conversation
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#F2EFE8]/75">
                  For business enquiries and information about Jagrala Group&apos;s development
                  activities, connect with our team.
                </p>
              </div>

              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[#A58B65] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors hover:bg-[#F2EFE8]"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OfficeMapPanel className="w-full max-w-[460px] lg:ml-auto border-[#F2EFE8]/15" />
            </div>
          </Reveal>
        ) : (
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-[#F2EFE8]/14 bg-[#222628]/50 p-8 sm:p-12 lg:p-16">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A58B65]">
                Corporate Enquiries
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
                Let&apos;s Start a Conversation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F2EFE8]/75">
                For business enquiries and information about Jagrala Group&apos;s development
                activities, connect with our team.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#A58B65] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#171A1B] transition-colors hover:bg-[#F2EFE8]"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
