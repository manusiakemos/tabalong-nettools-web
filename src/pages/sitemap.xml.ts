import type { APIRoute } from 'astro';
import { pathFor, routes, type Lang } from '../i18n';

const languages: Lang[] = ['id', 'en'];

/**
 * Every page with a link to each of its languages. It is written by hand
 * instead of with @astrojs/sitemap because the two languages use different
 * slugs (/unduh/ and /en/download/), which that integration cannot pair up.
 */
export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;
  const url = (path: string) => new URL(path, site).href;

  const entries = (Object.keys(routes) as (keyof typeof routes)[]).map((route) => {
    const links = languages
      .map(
        (lang) =>
          `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url(pathFor(route, lang))}" />`,
      )
      .join('\n');
    return `  <url>\n    <loc>${url(pathFor(route, 'id'))}</loc>\n${links}\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
