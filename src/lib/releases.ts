import { APP_REPO } from './site.ts';

/**
 * Reads the app's latest desktop release from GitHub at build time.
 *
 * The app's release workflow uploads Tauri bundles named
 * `<product>_<version>_<arch>.<ext>`, for example
 * `Tabalong NetTools_0.1.0_aarch64.dmg`, `Tabalong NetTools_0.1.0_x64.dmg`,
 * `Tabalong NetTools_0.1.0_x64-setup.exe` and `Tabalong NetTools_0.1.0_x64_en-US.msi`.
 */

export interface ReleaseAsset {
  /** File name, for example "Tabalong NetTools_0.1.0_aarch64.dmg" */
  name: string;
  url: string;
  size: number;
  /** "sha256:<hex>" when GitHub computed it, otherwise null */
  digest: string | null;
}

export interface DesktopRelease {
  /** Tag name, for example "v0.1.0" */
  version: string;
  /** ISO 8601 date, or null for a draft (which `releases/latest` never returns) */
  publishedAt: string | null;
  /** GitHub page of the release, with its notes */
  notesUrl: string;
  macArm: ReleaseAsset | null;
  macIntel: ReleaseAsset | null;
  /** The 64-bit Windows installers; the app ships no other Windows architecture. */
  windowsSetup: ReleaseAsset | null;
  windowsMsi: ReleaseAsset | null;
}

export type LatestRelease = { state: 'none' } | { state: 'found'; release: DesktopRelease };

export interface FetchReleaseOptions {
  repo: string;
  /** The workflow's GITHUB_TOKEN or a fine-grained token; only needed to stay under the rate limit. */
  token?: string;
  fetch?: typeof fetch;
}

const ARM = ['aarch64', 'arm64'];
const X64 = ['x64', 'x86_64'];
const UNIVERSAL = ['universal'];
const TIMEOUT_MS = 15_000;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/** The parts of a release asset that are read here, each checked because one bad entry must not break the page. */
const isAsset = (value: unknown): value is ReleaseAssetSource =>
  isRecord(value) &&
  typeof value.name === 'string' &&
  value.name.length > 0 &&
  typeof value.browser_download_url === 'string' &&
  typeof value.size === 'number';

interface ReleaseAssetSource {
  name: string;
  browser_download_url: string;
  size: number;
  digest?: string | null;
}

interface GitHubRelease {
  tag_name: string;
  published_at: string | null;
  html_url: string;
  assets: unknown[];
}

const isGitHubRelease = (value: unknown): value is GitHubRelease =>
  isRecord(value) &&
  typeof value.tag_name === 'string' &&
  typeof value.html_url === 'string' &&
  (typeof value.published_at === 'string' || value.published_at === null) &&
  Array.isArray(value.assets);

const toAsset = (asset: ReleaseAssetSource): ReleaseAsset => ({
  name: asset.name,
  url: asset.browser_download_url,
  size: asset.size,
  digest: typeof asset.digest === 'string' && asset.digest ? asset.digest : null,
});

const first = <T>(items: T[]): T | null => items[0] ?? null;

/** The architecture a bundle name mentions: "App_0.1.0_aarch64.dmg" -> "aarch64", "App_0.1.0_x64_en-US.msi" -> "x64". */
const ARCH = /(?:^|_)(aarch64|arm64|x86_64|x64|i386|universal)(?=_|\.|-)/i;
const archOf = (name: string): string => ARCH.exec(name)?.[1]?.toLowerCase() ?? '';

/** The first asset whose name ends in `extension` and that is built for one of the given architectures. */
const bundleFor = (
  assets: ReleaseAsset[],
  extension: string,
  archs: string[],
): ReleaseAsset | null =>
  first(
    assets.filter(
      (asset) => asset.name.toLowerCase().endsWith(extension) && archs.includes(archOf(asset.name)),
    ),
  );

/**
 * Picks the desktop installers out of a GitHub release payload and ignores
 * everything else in it (updater archives, signatures, `latest.json`, malformed
 * entries). Returns null when the payload is not a release.
 */
export function parseRelease(payload: unknown): DesktopRelease | null {
  if (!isGitHubRelease(payload)) return null;
  const assets = payload.assets.filter(isAsset).map(toAsset);
  return {
    version: payload.tag_name,
    publishedAt: payload.published_at,
    notesUrl: payload.html_url,
    // A universal build serves both Mac architectures.
    macArm: bundleFor(assets, '.dmg', ARM) ?? bundleFor(assets, '.dmg', UNIVERSAL),
    macIntel: bundleFor(assets, '.dmg', X64) ?? bundleFor(assets, '.dmg', UNIVERSAL),
    windowsSetup: bundleFor(assets, '-setup.exe', X64),
    windowsMsi: bundleFor(assets, '.msi', X64),
  };
}

/**
 * A 404 means the app has no published release yet. Any other failure throws,
 * so the site never quietly says "not released" about an app that is.
 */
export async function fetchLatestRelease(options: FetchReleaseOptions): Promise<LatestRelease> {
  const doFetch = options.fetch ?? fetch;
  const request = (path: string) => {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (options.token) headers.Authorization = `Bearer ${options.token}`;
    return doFetch(`https://api.github.com/repos/${options.repo}${path}`, {
      headers,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  };
  const expectOk = async (response: Response, what: string): Promise<unknown> => {
    if (!response.ok) {
      throw new Error(
        `Could not read ${what} of ${options.repo} from GitHub ` +
          `(${response.status} ${response.statusText}). Set GITHUB_TOKEN if the anonymous rate limit was hit.`,
      );
    }
    return response.json();
  };

  const response = await request('/releases/latest');
  if (response.status === 404) {
    // The same answer comes back for a repository that was renamed or made private.
    const repo = await request('');
    if (repo.status === 404) {
      throw new Error(
        `GitHub reports no repository named ${options.repo}; check APP_REPO in src/lib/site.ts.`,
      );
    }
    return { state: 'none' };
  }

  const release = parseRelease(await expectOk(response, 'the latest release'));
  if (!release)
    throw new Error(
      `GitHub returned the latest release of ${options.repo} in an unexpected shape.`,
    );
  return { state: 'found', release };
}

let cached: Promise<LatestRelease> | undefined;

/** Calls GitHub once per build and reuses the result for every page. A failed call is not cached. */
export function getLatestRelease(): Promise<LatestRelease> {
  cached ??= fetchLatestRelease({ repo: APP_REPO, token: process.env.GITHUB_TOKEN }).catch(
    (error: unknown) => {
      cached = undefined;
      throw error;
    },
  );
  return cached;
}
