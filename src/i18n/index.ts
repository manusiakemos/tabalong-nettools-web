import type { LegalDoc, LegalLinkKey, LegalSection, ToolKey } from './id';
import idDictionary from './id';
import en from './en';

export type { LegalDoc, LegalLinkKey, LegalSection, ToolKey };

/** The Indonesian dictionary's shape, which every other language must match. */
export type Dictionary = typeof idDictionary;
export type Lang = 'id' | 'en';

export const languages: Record<Lang, string> = { id: 'Bahasa Indonesia', en: 'English' };

export const dictionaries: Record<Lang, Dictionary> = { id: idDictionary, en };

export const useDictionary = (lang: Lang): Dictionary => dictionaries[lang];

/** The other language, for the language switch link. */
export const otherLang = (lang: Lang): Lang => (lang === 'id' ? 'en' : 'id');

/** Language tags for og:locale. hreflang uses the plain `id` and `en`. */
export const localeTag: Record<Lang, string> = { id: 'id_ID', en: 'en_US' };

/**
 * Every page, with its localised path. Indonesian has no prefix and uses
 * Indonesian slugs; English lives under /en/.
 */
export const routes = {
  home: { id: '/', en: '/en/' },
  download: { id: '/unduh/', en: '/en/download/' },
  privacy: { id: '/privasi/', en: '/en/privacy/' },
  terms: { id: '/ketentuan/', en: '/en/terms/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteName = keyof typeof routes;

export const pathFor = (route: RouteName, lang: Lang): string => routes[route][lang];

/** The page's own path and the same page in every language, for canonical and hreflang links. */
export function headFor(
  route: RouteName,
  lang: Lang,
): { path: string; alternates: { lang: Lang; path: string }[] } {
  return {
    path: pathFor(route, lang),
    alternates: (Object.keys(routes[route]) as Lang[]).map((code) => ({
      lang: code,
      path: pathFor(route, code),
    })),
  };
}

/** `<title>` of a page: the page name, then the site name, unless the name already contains it. */
export function pageTitle(pageTitle: string, lang: Lang): string {
  const siteName = dictionaries[lang].meta.siteName;
  return pageTitle.includes(siteName) ? pageTitle : `${pageTitle} · ${siteName}`;
}
