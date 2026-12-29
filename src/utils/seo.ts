import { useEffect } from 'react';
import { COMPANY_INFO } from '@/data/company';

export const DEFAULT_SITE_URL = 'https://jagralagroup.com';
const DEFAULT_OG_IMAGE_PATH = '/assets/architecture/hero-architecture.jpg';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
  ogImage?: string;
  noIndex?: boolean;
}

function getSiteOrigin(): string {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  const base = configured && /^https?:\/\//i.test(configured) ? configured : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, '');
}

function buildAbsoluteUrl(origin: string, rawPath: string): string {
  const cleanPath = rawPath.split('?')[0].split('#')[0];
  if (!cleanPath || cleanPath === '/') {
    return `${origin}/`;
  }
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${origin}${normalized.replace(/\/+$/, '')}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeoHead({
  title,
  description,
  path,
  breadcrumbs,
  ogImage,
  noIndex = false,
}: SeoConfig) {
  useEffect(() => {
    const fullTitle =
      title.includes('|') || /jagh?rala group/i.test(title)
        ? title
        : `${title} | Jaghrala Group`;
    document.title = fullTitle;

    const origin = getSiteOrigin();
    const canonicalHref = buildAbsoluteUrl(origin, path);
    const resolvedOgImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${origin}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`
      : `${origin}${DEFAULT_OG_IMAGE_PATH}`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    // Open Graph metadata
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Jaghrala Group');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalHref);
    upsertMeta('property', 'og:image', resolvedOgImage);

    // Twitter Card metadata
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    const orgSchema: Record<string, unknown> = {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'Jaghrala Group',
      alternateName: 'Jagrala Group',
      url: `${origin}/`,
      logo: `${origin}/assets/logo/Logo-transparent.png`,
      foundingDate: String(COMPANY_INFO.establishedYear),
      description:
        'Real estate and infrastructure development group active across Mumbai and Maharashtra, India since 1971.',
      email: COMPANY_INFO.contactDocumented.email,
      telephone: ['+91-22-26797243', '+91-9820756491'],
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          '109, 1st Floor, Abba Residency, Opp. Railway Station, Jogeshwari (West)',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400102',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Place',
        name: COMPANY_INFO.geography,
      },
    };

    const websiteSchema: Record<string, unknown> = {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'Jaghrala Group',
      alternateName: 'Jagrala Group',
      url: `${origin}/`,
      publisher: {
        '@id': `${origin}/#organization`,
      },
    };

    const graph: Record<string, unknown>[] = [orgSchema, websiteSchema];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: buildAbsoluteUrl(origin, crumb.path),
        })),
      });
    }

    let ldScript = document.head.querySelector(
      'script[data-aa-schema="true"]'
    ) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-aa-schema', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, breadcrumbs, ogImage, noIndex]);
}
