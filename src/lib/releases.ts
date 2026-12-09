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
  /** ISO 8601 date */
  publishedAt: string;
  /** GitHub page of the release, with its notes */
  notesUrl: string;
  macArm: ReleaseAsset | null;
  macIntel: ReleaseAsset | null;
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

/** The parts of `GET /repos/{owner}/{repo}/releases/latest` that are read here. */
interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
  digest?: string | null;
}

interface GitHubRelease {
  tag_name: string;
  published_at: string | null;
  html_url: string;
  assets: GitHubAsset[];
}

const ARM = ['aarch64', 'arm64'];
const X86 = ['x64', 'x86_64', 'i386'];
const UNIVERSAL = ['universal'];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isGitHubRelease = (value: unknown): value is GitHubRelease => {
  if (!isRecord(value)) return false;
  return (
    typeof value.tag_name === 'string' &&
    typeof value.html_url === 'string' &&
    (typeof value.published_at === 'string' || value.published_at === null) &&
    Array.isArray(value.assets)
  );
};

const toAsset = (asset: GitHubAsset): ReleaseAsset => ({
  name: asset.name,
  url: asset.browser_download_url,
  size: asset.size,
  digest: typeof asset.digest === 'string' && asset.digest ? asset.digest : null,
});

const first = <T>(items: T[]): T | null => items[0] ?? null;

/** Architecture part of a Tauri bundle name: "App_0.1.0_aarch64.dmg" -> "aarch64". */
const archOf = (name: string): string => /_([^_.]+)\.[a-z]+$/i.exec(name)?.[1]?.toLowerCase() ?? '';

/** The first `.dmg` built for one of the given architectures. */
const dmgFor = (assets: ReleaseAsset[], archs: string[]): ReleaseAsset | null =>
  first(
    assets.filter(
      (asset) => asset.name.toLowerCase().endsWith('.dmg') && archs.includes(archOf(asset.name)),
    ),
  );

/**
 * Picks the desktop installers out of a GitHub release payload.
 * Returns null when the payload is not a release.
 */
export function parseRelease(payload: unknown): DesktopRelease | null {
  if (!isGitHubRelease(payload)) return null;
  const assets = payload.assets.map(toAsset);
  return {
    version: payload.tag_name,
    publishedAt: payload.published_at ?? '',
    notesUrl: payload.html_url,
    // A universal build serves both Mac architectures.
    macArm: dmgFor(assets, ARM) ?? dmgFor(assets, UNIVERSAL),
    macIntel: dmgFor(assets, X86) ?? dmgFor(assets, UNIVERSAL),
    windowsSetup: first(assets.filter((asset) => /-setup\.exe$/i.test(asset.name))),
    windowsMsi: first(assets.filter((asset) => /\.msi$/i.test(asset.name))),
  };
}

/**
 * A 404 means the app has no published release yet. Any other failure throws,
 * so the site never quietly says "not released" about an app that is.
 */
export async function fetchLatestRelease(options: FetchReleaseOptions): Promise<LatestRelease> {
  const doFetch = options.fetch ?? fetch;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  const response = await doFetch(`https://api.github.com/repos/${options.repo}/releases/latest`, {
    headers,
  });
  if (response.status === 404) return { state: 'none' };
  if (!response.ok) {
    throw new Error(
      `Could not read the latest release of ${options.repo} from GitHub ` +
        `(${response.status} ${response.statusText}). Set GITHUB_TOKEN if the anonymous rate limit was hit.`,
    );
  }

  const release = parseRelease(await response.json());
  if (!release)
    throw new Error(
      `GitHub returned the latest release of ${options.repo} in an unexpected shape.`,
    );
  return { state: 'found', release };
}

let cached: Promise<LatestRelease> | undefined;

/** Calls GitHub once per build and reuses the result for every page. */
export function getLatestRelease(): Promise<LatestRelease> {
  cached ??= fetchLatestRelease({ repo: APP_REPO, token: process.env.GITHUB_TOKEN, fetch });
  return cached;
}
