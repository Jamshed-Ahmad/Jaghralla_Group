import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '../src/App';
import { PROJECTS } from '../src/data/projects';
import { SeoCollectorContext, type ResolvedSeoData } from '../src/utils/seo';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

const STATIC_ROUTES = [
  '/',
  '/about',
  '/legacy',
  '/leadership',
  '/vision-and-values',
  '/expertise',
  '/projects',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/404',
];

function escapeHtmlText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function escapeHtmlAttr(value: string): string {
  return escapeHtmlText(value).replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function injectRouteIntoTemplate(
  template: string,
  appHtml: string,
  seo: ResolvedSeoData
): string {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(seo.title)}</title>`);

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalHref)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalHref)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );

  const safeJsonLd = seo.schemaJson.replaceAll('</script', '<\\/script');
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+data-aa-schema="true">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-aa-schema="true">${safeJsonLd}</script>`
  );

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

function writeRouteHtml(routePath: string, html: string) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf8');
    return;
  }

  const relative = routePath.replace(/^\/+/, '');
  const outPath = path.join(DIST_DIR, `${relative}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build before prerendering.');
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');
  const projectRoutes = PROJECTS.filter((p) => p.visibility === 'public').map(
    (p) => `/projects/${p.slug}`
  );
  const allRoutes = [...STATIC_ROUTES, ...projectRoutes];

  for (const routePath of allRoutes) {
    let capturedSeo: ResolvedSeoData | null = null;
    const appHtml = renderToString(
      <StaticRouter location={routePath}>
        <SeoCollectorContext.Provider
          value={(data) => {
            capturedSeo = data;
          }}
        >
          <AppRoutes />
        </SeoCollectorContext.Provider>
      </StaticRouter>
    );

    if (!capturedSeo) {
      throw new Error(`No SEO metadata collected for prerendered route: ${routePath}`);
    }

    const renderedHtml = injectRouteIntoTemplate(template, appHtml, capturedSeo);
    writeRouteHtml(routePath, renderedHtml);
  }

  console.log(`Prerendered ${allRoutes.length} routes into dist/.`);
}

main();
