import type { APIRoute } from 'astro';
import { pathFor, routes, type Lang } from '../i18n';

const languages: Lang[] = ['id', 'en'];

/**
 * Every page in both languages, each with a link to all of its versions. It
 * is written by hand instead of with @astrojs/sitemap because the two
 * languages use different slugs (/unduh/ and /en/download/), which that
 * integration cannot pair up.
 */
export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;
  const url = (path: string) => new URL(path, site).href;

  const entries = (Object.keys(routes) as (keyof typeof routes)[]).flatMap((route) =>
    languages.map((lang) => {
      const links = languages
        .map(
          (code) =>
            `    <xhtml:link rel="alternate" hreflang="${code}" href="${url(pathFor(route, code))}" />`,
        )
        .join('\n');
      return `  <url>\n    <loc>${url(pathFor(route, lang))}</loc>\n${links}\n  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
