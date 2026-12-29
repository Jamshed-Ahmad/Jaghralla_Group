import { createContext, useContext, useEffect } from 'react';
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

export interface ResolvedSeoData {
  title: string;
  description: string;
  robots: string;
  canonicalHref: string;
  ogImage: string;
  schemaJson: string;
}

export const SeoCollectorContext = createContext<((data: ResolvedSeoData) => void) | null>(null);

function getSiteOrigin(): string {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_SITE_URL as string | undefined)?.trim()
      : process.env.VITE_SITE_URL?.trim();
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

export function buildResolvedSeoData({
  title,
  description,
  path,
  breadcrumbs,
  ogImage,
  noIndex = false,
}: SeoConfig): ResolvedSeoData {
  const fullTitle =
    title.includes('|') || /jagh?rala group/i.test(title)
      ? title
      : `${title} | Jagrala Group`;

  const origin = getSiteOrigin();
  const canonicalHref = buildAbsoluteUrl(origin, path);
  const resolvedOgImage = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `${origin}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`
    : `${origin}${DEFAULT_OG_IMAGE_PATH}`;
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';

  const orgSchema: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'Jagrala Group',
    alternateName: ['Jaghrala Group', 'Jagralagroup', 'JaghralaGroup', 'JG Group'],
    url: `${origin}/`,
    logo: `${origin}/assets/logo/Logo-transparent.png`,
    foundingDate: String(COMPANY_INFO.establishedYear),
    description:
      'Real estate and infrastructure development group active across Mumbai and Maharashtra, India since 1971.',
    email: COMPANY_INFO.contactDocumented.email,
    telephone: ['+91-9833490858'],
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Office No. 103, Orca Heights, Gonsalves Compound, Marve Road, Malad West',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400095',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Place',
      name: COMPANY_INFO.geography,
    },
    sameAs: [COMPANY_INFO.socialLinks.instagram, COMPANY_INFO.socialLinks.facebook],
  };

  const websiteSchema: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: 'Jagrala Group Official Website',
    alternateName: ['Jaghrala Group', 'Jagrala Group'],
    url: `${origin}/`,
    publisher: {
      '@id': `${origin}/#organization`,
    },
  };

  const webpageSchema: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${canonicalHref}#webpage`,
    url: canonicalHref,
    name: fullTitle,
    description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': `${origin}/#website`,
    },
    about: {
      '@id': `${origin}/#organization`,
    },
  };

  const graph: Record<string, unknown>[] = [orgSchema, websiteSchema, webpageSchema];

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

  return {
    title: fullTitle,
    description,
    robots,
    canonicalHref,
    ogImage: resolvedOgImage,
    schemaJson: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    }),
  };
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

export function useSeoHead(config: SeoConfig) {
  const collectSeo = useContext(SeoCollectorContext);
  const resolved = buildResolvedSeoData(config);

  if (collectSeo) {
    collectSeo(resolved);
  }

  useEffect(() => {
    document.title = resolved.title;

    upsertMeta('name', 'description', resolved.description);
    upsertMeta('name', 'robots', resolved.robots);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = resolved.canonicalHref;

    // Open Graph metadata
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Jagrala Group');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', resolved.title);
    upsertMeta('property', 'og:description', resolved.description);
    upsertMeta('property', 'og:url', resolved.canonicalHref);
    upsertMeta('property', 'og:image', resolved.ogImage);

    // Twitter Card metadata
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', resolved.title);
    upsertMeta('name', 'twitter:description', resolved.description);
    upsertMeta('name', 'twitter:image', resolved.ogImage);

    let ldScript = document.head.querySelector(
      'script[data-aa-schema="true"]'
    ) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-aa-schema', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = resolved.schemaJson;
  }, [resolved]);
}
