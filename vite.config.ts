import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { enquiryApiPlugin } from './vite-plugin-enquiry-api';

const PRODUCTION_SITE_URL = 'https://jagralagroup.com';

const STATIC_SITEMAP_ROUTES: Array<{
  path: string;
  changefreq: string;
  priority: string;
}> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/legacy', changefreq: 'monthly', priority: '0.8' },
  { path: '/leadership', changefreq: 'monthly', priority: '0.8' },
  { path: '/vision-and-values', changefreq: 'monthly', priority: '0.7' },
  { path: '/expertise', changefreq: 'monthly', priority: '0.8' },
  { path: '/projects', changefreq: 'weekly', priority: '0.9' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
];

function extractPublicProjectSlugs(projectsFilePath: string): Array<{
  slug: string;
  featured: boolean;
}> {
  if (!fs.existsSync(projectsFilePath)) return [];
  const source = fs.readFileSync(projectsFilePath, 'utf8');
  const results: Array<{ slug: string; featured: boolean }> = [];
  const seen = new Set<string>();

  const blockRegex = /slug:\s*'([^']+)'[\s\S]*?featured:\s*(true|false)[\s\S]*?visibility:\s*'([^']+)'/g;
  for (const match of source.matchAll(blockRegex)) {
    const [, slug, featuredRaw, visibility] = match;
    if (visibility === 'public' && slug && !seen.has(slug)) {
      seen.add(slug);
      results.push({ slug, featured: featuredRaw === 'true' });
    }
  }
  return results;
}

function buildSitemapXml(): string {
  const siteOrigin = (process.env.VITE_SITE_URL?.trim() || PRODUCTION_SITE_URL).replace(/\/+$/, '');
  const projectsPath = path.resolve(__dirname, './src/data/projects.ts');
  const projectEntries = extractPublicProjectSlugs(projectsPath).map((project) => ({
    path: `/projects/${project.slug}`,
    changefreq: 'monthly',
    priority: project.featured ? '0.8' : '0.7',
  }));

  const beforeProjects = STATIC_SITEMAP_ROUTES.slice(0, 7);
  const afterProjects = STATIC_SITEMAP_ROUTES.slice(7);
  const allEntries = [...beforeProjects, ...projectEntries, ...afterProjects];

  const urlsXml = allEntries
    .map(
      (entry) =>
        `  <url>\n    <loc>${siteOrigin}${entry.path}</loc>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
}

function sitemapGeneratorPlugin(): Plugin {
  return {
    name: 'jagrala-sitemap-generator',
    buildStart() {
      const xml = buildSitemapXml();
      fs.writeFileSync(path.resolve(__dirname, './public/sitemap.xml'), xml, 'utf8');
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, './dist');
      if (fs.existsSync(distDir)) {
        fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), enquiryApiPlugin(), sitemapGeneratorPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
