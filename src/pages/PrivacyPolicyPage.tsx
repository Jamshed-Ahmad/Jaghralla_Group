import { PageBanner } from '@/components/ui/PageBanner';
import { SeoHead } from '@/components/ui/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Jaghrala Group"
        description="Privacy policy and enquiry data handling information for the Jaghrala Group corporate website."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <PageBanner
        eyebrow="Legal Information"
        title="Privacy Policy"
        subtitle="How Jaghrala Group handles information submitted through corporate website enquiries."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-[#171A1B]/85 bg-[#FFFFFF] border border-[#171A1B]/12 p-8 sm:p-12">
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">1. Enquiry Information</h2>
            <p className="mt-2 text-[#77766F]">
              When you submit the corporate enquiry form (when email delivery is enabled by Jaghrala
              Group), the name, email address, phone number, enquiry category, and message you
              provide are used solely to review and respond to your correspondence.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">2. Data Retention &amp; Sharing</h2>
            <p className="mt-2 text-[#77766F]">
              Jaghrala Group does not sell or distribute personal enquiry details to unrelated third
              parties. Information is retained only as long as reasonably required for business
              communication or applicable legal obligations.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">3. Policy Confirmation</h2>
            <p className="mt-2 text-[#77766F]">
              This privacy statement serves as an informational baseline pending final legal review
              and confirmation by Jaghrala Group prior to public domain launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
