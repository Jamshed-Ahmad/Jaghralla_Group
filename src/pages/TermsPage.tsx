import { PageBanner } from '@/components/ui/PageBanner';
import { SeoHead } from '@/components/ui/SeoHead';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Disclaimer | Jaghrala Group"
        description="Terms of use and informational disclaimer for the Jaghrala Group corporate website."
        path="/terms"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Disclaimer', path: '/terms' },
        ]}
      />

      <PageBanner
        eyebrow="Legal Information"
        title="Terms &amp; Disclaimer"
        subtitle="Informational scope, portfolio classifications, and corporate visual attribution."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Disclaimer' }]}
      />

      <section className="bg-[#F2EFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-[#171A1B]/85 bg-[#FFFFFF] border border-[#171A1B]/12 p-8 sm:p-12">
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">1. Informational Purpose</h2>
            <p className="mt-2 text-[#77766F]">
              Content on this website represents Jaghrala Group and presents the documented
              corporate profile and project records of A. A. Group for general corporate
              information. Nothing on this site constitutes an offer to sell, pricing schedule,
              unit specification, or statutory RERA prospectus.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">
              2. Portfolio Classifications &amp; Historical References
            </h2>
            <p className="mt-2 text-[#77766F]">
              Project groupings (&ldquo;Past Projects&rdquo;, &ldquo;Completed Projects&rdquo;, and
              &ldquo;Completed / Running Projects&rdquo;) follow the classifications recorded in
              A. A. Group&apos;s corporate profile document. Individual project status, unit
              availability, and sister-company historical references should be verified directly with
              Jaghrala Group / A. A. Group.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#171A1B]">3. Visual Materials</h2>
            <p className="mt-2 text-[#77766F]">
              Project elevations and renderings are sourced from the official corporate profile PDF.
              General atmospheric hero photography is illustrative and does not depict a Jaghrala
              Group development.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
