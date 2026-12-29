import { Link } from 'react-router-dom';
import { BrandMark } from '@/components/ui/BrandMark';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { COMPANY_INFO } from '@/data/company';
import { PROJECTS } from '@/data/projects';

const MAIN_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Legacy', to: '/legacy' },
  { label: 'Leadership & Management', to: '/leadership' },
  { label: 'Vision & Values', to: '/vision-and-values' },
  { label: 'Our Expertise', to: '/expertise' },
  { label: 'Contact Us', to: '/contact' },
];

export function Footer() {
  const featuredLinks = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171A1B] text-[#F2EFE8] border-t border-[#F2EFE8]/12">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Corporate Identity */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark tone="light" size="md" />
            <p className="text-sm leading-relaxed text-[#F2EFE8]/70 max-w-sm">
              A privately owned Mumbai real estate and infrastructure development group with a
              family-business heritage dating back to 1971, focused on quality construction, ethical
              stewardship, and long-term value.
            </p>
            <p className="text-xs tracking-[0.14em] uppercase text-[#A58B65]">
              Mumbai &amp; Maharashtra, India
            </p>
            <SocialLinks className="pt-1" />
          </div>

          {/* Main Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B65]">
              Corporate
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {MAIN_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#F2EFE8]/75 hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B65]">
              Selected Portfolio
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/projects"
                  className="font-medium text-[#F2EFE8] hover:text-[#A58B65] transition-colors"
                >
                  All Developments →
                </Link>
              </li>
              {featuredLinks.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-[#F2EFE8]/75 hover:text-[#FFFFFF] transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Documented Contact Block */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B65]">
              Jagrala Group
            </h3>
            <div className="space-y-3 text-sm text-[#F2EFE8]/75">
              <p className="leading-relaxed">
                {COMPANY_INFO.contactDocumented.officeAddress}
              </p>
              <p>
                <a
                  href={COMPANY_INFO.contactDocumented.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A58B65] hover:text-[#F2EFE8] transition-colors"
                >
                  View on Google Maps →
                </a>
              </p>
              <p>
                <span className="text-[#F2EFE8]/50">Tel: </span>
                <span>{COMPANY_INFO.contactDocumented.telephone.join(' / ')}</span>
              </p>
              <p>
                <span className="text-[#F2EFE8]/50">Email: </span>
                <span>{COMPANY_INFO.contactDocumented.email}</span>
              </p>
              <p className="pt-1 text-[11px] leading-relaxed text-[#F2EFE8]/50 border-t border-[#F2EFE8]/10">
                Connect with Jagrala Group for project enquiries, business opportunities and further
                information about our real estate developments.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-[#F2EFE8]/12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between text-xs text-[#F2EFE8]/55">
          <p>
            © {currentYear} Jagrala Group. All rights reserved. Real Estate &amp; Infrastructure
            Development across Mumbai &amp; Maharashtra.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#F2EFE8] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#F2EFE8] transition-colors">
              Terms &amp; Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
