import type { Lang } from '../i18n/index.ts';

const locales: Record<Lang, string> = { id: 'id-ID', en: 'en-US' };

/** File size in megabytes, with a decimal only when it matters: 11000000 -> "11 MB", 11500000 -> "11,5 MB" / "11.5 MB". */
export function formatMb(bytes: number, lang: Lang): string {
  return `${new Intl.NumberFormat(locales[lang], { maximumFractionDigits: 1 }).format(bytes / 1_000_000)} MB`;
}

/** Long date in the page language, for example "9 Desember 2026" or "9 December 2026". */
export function formatDate(isoDate: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locales[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(isoDate),
  );
}
