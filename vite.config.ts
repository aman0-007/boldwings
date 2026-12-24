import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { writeBrochure } from './build/brochure';
import { courses } from './src/data/courses';
import { notFoundTitle, pages, type PageSeo } from './src/seo';
import { siteOrigin } from './src/site';

// GitHub Pages serves the site from /<repository name>/; Actions provides the name,
// so renaming the repository only needs a fresh deploy.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = repository ? `/${repository}/` : '/';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * GitHub Pages only serves files, so give every page its own index.html with its own
 * title, description and link preview. Also writes the sitemap, 404 page and brochures.
 */
const staticPages = (): Plugin => ({
  name: 'static-pages',
  apply: 'build',
  async closeBundle() {
    const dist = path.resolve('dist');
    const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
    const siteUrl = `${siteOrigin}${base}`;
    const pageUrl = (page: PageSeo) => (page.path === '/' ? siteUrl : `${siteUrl}${page.path.slice(1)}/`);

    const withHead = (title: string, tags: string[]) =>
      template
        .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
        .replace(/\s*<meta name="description"[^>]*>/, '')
        .replace('</head>', () => `${tags.map((tag) => `  ${tag}\n`).join('  ')}  </head>`);

    for (const page of pages) {
      const url = pageUrl(page);
      const title = escapeHtml(page.title);
      const description = escapeHtml(page.description);
      const image = escapeHtml(page.image ?? `${siteUrl}link-preview.jpg`);
      const html = withHead(page.title, [
        `<meta name="description" content="${description}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="BoldWings" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:type" content="image/jpeg" />`,
        `<meta property="og:image:alt" content="${title}" />`,
        `<meta property="og:locale" content="en_IN" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${title}" />`,
        `<meta name="twitter:description" content="${description}" />`,
        `<meta name="twitter:image" content="${image}" />`,
      ]);
      const folder = path.join(dist, page.path);
      fs.mkdirSync(folder, { recursive: true });
      fs.writeFileSync(path.join(folder, 'index.html'), html);
    }

    fs.writeFileSync(
      path.join(dist, '404.html'),
      withHead(notFoundTitle, ['<meta name="robots" content="noindex" />'])
    );
    fs.writeFileSync(
      path.join(dist, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
        .map((page) => `  <url><loc>${pageUrl(page)}</loc></url>\n`)
        .join('')}</urlset>\n`
    );

    fs.mkdirSync(path.join(dist, 'brochures'), { recursive: true });
    await Promise.all(
      courses.map((course) => writeBrochure(course, path.join(dist, 'brochures', `${course.slug}.pdf`)))
    );
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [react(), staticPages()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
