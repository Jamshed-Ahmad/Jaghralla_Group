import { useEffect } from 'react';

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

export function useSeoHead({ title, description, path, breadcrumbs, ogImage }: SeoConfig) {
  useEffect(() => {
    const fullTitle = title.includes('Jaghrala Group')
      ? title
      : `${title} | Jaghrala Group`;
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');

    const configuredSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(
      /\/$/,
      ''
    );

    if (configuredSiteUrl) {
      const canonicalHref = `${configuredSiteUrl}${path.startsWith('/') ? path : `/${path}`}`;
      let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalHref;
      upsertMeta('property', 'og:url', canonicalHref);
      if (ogImage) {
        upsertMeta(
          'property',
          'og:image',
          ogImage.startsWith('http') ? ogImage : `${configuredSiteUrl}${ogImage}`
        );
      }
    }

    // Verified Organization structured data (no fabricated phone, address, ratings, or prices)
    const orgSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Jaghrala Group',
      foundingDate: '1971',
      description:
        'Privately owned real estate and infrastructure development group active across Mumbai and Maharashtra, India.',
      areaServed: {
        '@type': 'Place',
        name: 'Mumbai and Maharashtra, India',
      },
    };

    if (configuredSiteUrl) {
      orgSchema.url = configuredSiteUrl;
    }

    const graph: Record<string, unknown>[] = [orgSchema];

    if (breadcrumbs && breadcrumbs.length > 0 && configuredSiteUrl) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${configuredSiteUrl}${crumb.path}`,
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
    ldScript.textContent = JSON.stringify(graph.length === 1 ? graph[0] : { '@graph': graph });
  }, [title, description, path, breadcrumbs, ogImage]);
}
