import type { Dictionary, Lang } from '../i18n/index.ts';
import { formatMb } from './format.ts';
import type { DesktopRelease, ReleaseAsset } from './releases.ts';

/** An installer file that belongs to a release. */
export interface Installer {
  url: string;
  /** Size in megabytes, ready to show. */
  size: string;
}

/** One line of a platform's download list. */
export interface InstallerRow {
  label: string;
  kind: string;
  /** Null while the release that should contain this file is not out. */
  file: Installer | null;
}

/** A checksum as `shasum -a 256` and Get-FileHash print it, without the "sha256:" prefix. */
export interface Checksum {
  name: string;
  sha256: string;
}

const toInstaller = (asset: ReleaseAsset | null, lang: Lang): Installer | null =>
  asset ? { url: asset.url, size: formatMb(asset.size, lang) } : null;

/** The macOS and Windows download lists of a release, or of no release at all. */
export function installerRows(
  release: DesktopRelease | null,
  platforms: Dictionary['download']['platforms'],
  lang: Lang,
): { macos: InstallerRow[]; windows: InstallerRow[] } {
  const file = (asset: ReleaseAsset | null) => toInstaller(asset, lang);
  return {
    macos: [
      {
        label: platforms.macos.arm,
        kind: platforms.macos.kind,
        file: file(release?.macArm ?? null),
      },
      {
        label: platforms.macos.intel,
        kind: platforms.macos.kind,
        file: file(release?.macIntel ?? null),
      },
    ],
    windows: [
      {
        label: platforms.windows.setup,
        kind: platforms.windows.kindExe,
        file: file(release?.windowsSetup ?? null),
      },
      {
        label: platforms.windows.msi,
        kind: platforms.windows.kindMsi,
        file: file(release?.windowsMsi ?? null),
      },
    ],
  };
}

/** One checksum per installer that GitHub computed one for. */
export function releaseChecksums(release: DesktopRelease | null): Checksum[] {
  return [release?.macArm, release?.macIntel, release?.windowsSetup, release?.windowsMsi].flatMap(
    (asset) =>
      asset?.digest ? [{ name: asset.name, sha256: asset.digest.replace(/^sha256:/i, '') }] : [],
  );
}
