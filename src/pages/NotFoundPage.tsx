import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageBanner } from '@/components/ui/PageBanner';
import { SeoHead } from '@/components/ui/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Jagrala Group"
        description="The requested page on the official Jagrala Group (Jaghrala Group) website could not be found."
        path="/404"
        noIndex
      />
      <PageBanner
        eyebrow="404"
        title="Page Not Found"
        subtitle="The page you requested does not exist or may have moved."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Not Found' }]}
      />
      <section className="bg-[#F2EFE8] py-20 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#171A1B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] hover:bg-[#A58B65] hover:text-[#171A1B] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </section>
    </>
  );
}
