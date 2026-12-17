import { Mail, MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { PageBanner } from '@/components/ui/PageBanner';
import { Reveal } from '@/components/ui/Reveal';
import { SeoHead } from '@/components/ui/SeoHead';
import { COMPANY_INFO } from '@/data/company';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProject = searchParams.get('project') ?? '';

  return (
    <>
      <SeoHead
        title="Contact Us | Jaghrala Group"
        description="Contact Jaghrala Group for business enquiries, project information, and development partnerships across Mumbai and Maharashtra."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <PageBanner
        eyebrow="Corporate Correspondence"
        title="Contact Us"
        subtitle="Connect with Jaghrala Group regarding our development portfolio, business partnerships, or corporate information."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Documented Office Information */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-[#171A1B] text-[#F2EFE8] p-8 sm:p-10 space-y-7">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A58B65]">
                    Documented Profile Details
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF]">
                    A. A. Group Office
                  </h2>
                  <p className="mt-1 text-xs text-[#F2EFE8]/60">
                    Documented under A. A. Group (Jaghrala Group)
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#F2EFE8]/55">
                        Address (From Company Profile)
                      </p>
                      <p className="mt-1 leading-relaxed text-[#F2EFE8]/90">
                        {COMPANY_INFO.contactDocumented.officeAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#F2EFE8]/55">
                        Telephone (From Company Profile)
                      </p>
                      <p className="mt-1 text-[#F2EFE8]/90">
                        {COMPANY_INFO.contactDocumented.telephone.join(' / ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-1 h-4 w-4 shrink-0 text-[#A58B65]" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#F2EFE8]/55">
                        Email (From Company Profile)
                      </p>
                      <p className="mt-1 text-[#F2EFE8]/90">
                        {COMPANY_INFO.contactDocumented.email}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="border-t border-[#F2EFE8]/15 pt-5 text-xs leading-relaxed text-[#F2EFE8]/60">
                  {COMPANY_INFO.contactDocumented.statusNotice}
                </p>
              </div>
            </Reveal>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm defaultProjectName={initialProject} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
