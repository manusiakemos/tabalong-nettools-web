import type { LegalLinkKey } from '../i18n/id.ts';

/** The app's repository. Its releases are read at build time (see releases.ts). */
export const APP_REPO = 'manusiakemos/tabalong-nettools';
export const APP_REPO_URL = `https://github.com/${APP_REPO}`;
export const APP_RELEASES_URL = `${APP_REPO_URL}/releases`;
export const APP_ISSUES_URL = `${APP_REPO_URL}/issues`;
export const APP_LICENSE_URL = `${APP_REPO_URL}/blob/main/LICENSE`;

/** This website's repository. */
export const WEB_REPO_URL = 'https://github.com/manusiakemos/tabalong-nettools-web';

/** Homebrew cask published by the app's release workflow (see the app README). */
export const HOMEBREW_INSTALL = 'brew install --cask manusiakemos/tap/tabalong-nettools';

export const CLOUDFLARE_PRIVACY_URL = 'https://www.cloudflare.com/privacypolicy/';

/** When the privacy policy and terms on this site were last changed. */
export const LEGAL_UPDATED = '2026-12-21';

/** The destinations the page texts refer to by key. */
export const linkUrl: Record<LegalLinkKey, string> = {
  cloudflare: CLOUDFLARE_PRIVACY_URL,
  webRepo: WEB_REPO_URL,
  issues: APP_ISSUES_URL,
  appRepo: APP_REPO_URL,
  license: APP_LICENSE_URL,
};

/**
 * Store listings. Keep them empty until the app is published in the stores;
 * the download page then shows "coming soon" instead of a link.
 */
export const STORE_URLS = {
  ios: 'https://apps.apple.com/id/app/tabalong-nettools/id6845354638',
  android: 'https://play.google.com/store/apps/details?id=id.go.tabalongkab.nettools',
} as const;
