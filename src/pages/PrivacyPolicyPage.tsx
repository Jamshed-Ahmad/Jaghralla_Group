import { PageBanner } from '@/components/ui/PageBanner';
import { SeoHead } from '@/components/ui/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Jagrala Group Official Website"
        description="Read the Jagrala Group (Jaghrala Group) privacy policy detailing how enquiry form contact details are handled for corporate business correspondence."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <PageBanner
        eyebrow="Legal Information"
        title="Privacy Policy"
        subtitle="How Jagrala Group handles information submitted through corporate website enquiries."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-[#171A1B]/85 rounded-2xl bg-[#FFFFFF] border border-[#171A1B]/12 p-8 sm:p-12">
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">1. Enquiry Information</h2>
            <p className="mt-2 text-[#77766F]">
              When you submit the corporate enquiry form (when email delivery is enabled by Jagrala
              Group), the name, email address, phone number, enquiry category, and message you
              provide are used solely to review and respond to your correspondence.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">2. Data Retention &amp; Sharing</h2>
            <p className="mt-2 text-[#77766F]">
              Jagrala Group does not sell or distribute personal enquiry details to unrelated third
              parties. Information is retained only as long as reasonably required for business
              communication or applicable legal obligations.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">3. Policy Confirmation</h2>
            <p className="mt-2 text-[#77766F]">
              This privacy statement serves as an informational baseline pending final legal review
              and confirmation by Jagrala Group prior to public domain launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
