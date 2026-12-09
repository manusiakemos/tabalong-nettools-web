import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchLatestRelease, parseRelease, type LatestRelease } from './releases.ts';

const product = 'Tabalong NetTools';

const asset = (name: string, extra: Partial<Record<string, unknown>> = {}) => ({
  name,
  browser_download_url: `https://github.com/manusiakemos/tabalong-nettools/releases/download/v0.1.0/${encodeURIComponent(name)}`,
  size: 1024,
  ...extra,
});

/** Everything the app's release workflow uploads for v0.1.0. */
const releasePayload = () => ({
  id: 1,
  tag_name: 'v0.1.0',
  name: 'Tabalong NetTools v0.1.0',
  draft: false,
  prerelease: false,
  published_at: '2026-12-09T05:00:00Z',
  html_url: 'https://github.com/manusiakemos/tabalong-nettools/releases/tag/v0.1.0',
  assets: [
    asset(`${product}.app.tar.gz`),
    asset(`${product}.app.tar.gz.sig`),
    asset(`${product}_0.1.0_aarch64.dmg`, { size: 11_000_000, digest: 'sha256:aa' }),
    asset(`${product}_0.1.0_x64.dmg`, { size: 12_000_000 }),
    asset(`${product}_0.1.0_x64-setup.exe`, { size: 13_000_000, digest: 'sha256:bb' }),
    asset(`${product}_0.1.0_x64-setup.nsis.zip`),
    asset(`${product}_0.1.0_x64-setup.nsis.zip.sig`),
    asset(`${product}_0.1.0_x64_en-US.msi`, { size: 14_000_000 }),
    asset('latest.json'),
  ],
});

test('parseRelease picks the four desktop installers and skips updater files', () => {
  const release = parseRelease(releasePayload());

  assert.deepEqual(
    {
      version: release?.version,
      publishedAt: release?.publishedAt,
      notesUrl: release?.notesUrl,
      macArm: release?.macArm?.name,
      macIntel: release?.macIntel?.name,
      windowsSetup: release?.windowsSetup?.name,
      windowsMsi: release?.windowsMsi?.name,
    },
    {
      version: 'v0.1.0',
      publishedAt: '2026-12-09T05:00:00Z',
      notesUrl: 'https://github.com/manusiakemos/tabalong-nettools/releases/tag/v0.1.0',
      macArm: `${product}_0.1.0_aarch64.dmg`,
      macIntel: `${product}_0.1.0_x64.dmg`,
      windowsSetup: `${product}_0.1.0_x64-setup.exe`,
      windowsMsi: `${product}_0.1.0_x64_en-US.msi`,
    },
  );
});

test('parseRelease keeps the download URL, size and checksum of an asset', () => {
  const macArm = parseRelease(releasePayload())?.macArm;

  assert.deepEqual(macArm, {
    name: `${product}_0.1.0_aarch64.dmg`,
    url: `https://github.com/manusiakemos/tabalong-nettools/releases/download/v0.1.0/${encodeURIComponent(`${product}_0.1.0_aarch64.dmg`)}`,
    size: 11_000_000,
    digest: 'sha256:aa',
  });
});

test('parseRelease returns null for installers that are missing', () => {
  const release = parseRelease({ ...releasePayload(), assets: [asset('latest.json')] });

  assert.ok(release);
  assert.equal(release.version, 'v0.1.0');
  assert.equal(release.macArm, null);
  assert.equal(release.macIntel, null);
  assert.equal(release.windowsSetup, null);
  assert.equal(release.windowsMsi, null);
});

test('parseRelease uses a universal build for both Macs', () => {
  const release = parseRelease({
    ...releasePayload(),
    assets: [asset(`${product}_0.1.0_universal.dmg`)],
  });

  assert.equal(release?.macArm?.name, `${product}_0.1.0_universal.dmg`);
  assert.equal(release?.macIntel?.name, `${product}_0.1.0_universal.dmg`);
});

test('parseRelease returns null for anything that is not a release', () => {
  assert.equal(parseRelease(null), null);
  assert.equal(parseRelease({ message: 'Not Found' }), null);
  assert.equal(parseRelease([{ tag_name: 'v0.1.0' }]), null);
});

/** A fetch stand-in that answers with one canned response. */
const fetchAnswering =
  (status: number, body: unknown, calls: { url: string; authorized?: string }[] = []) =>
  async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    calls.push({
      url: String(input),
      authorized: (init?.headers as Record<string, string> | undefined)?.Authorization,
    });
    return new Response(JSON.stringify(body), { status });
  };

test('fetchLatestRelease reports "none" when the app has no release yet', async () => {
  const result: LatestRelease = await fetchLatestRelease({
    repo: 'manusiakemos/tabalong-nettools',
    fetch: fetchAnswering(404, { message: 'Not Found' }),
  });

  assert.deepEqual(result, { state: 'none' });
});

test('fetchLatestRelease returns the parsed release and sends the token', async () => {
  const calls: { url: string; authorized?: string }[] = [];
  const result = await fetchLatestRelease({
    repo: 'manusiakemos/tabalong-nettools',
    token: 'secret-token',
    fetch: fetchAnswering(200, releasePayload(), calls),
  });

  assert.equal(result.state, 'found');
  assert.equal(
    result.state === 'found' && result.release.windowsSetup?.name,
    `${product}_0.1.0_x64-setup.exe`,
  );
  assert.deepEqual(calls, [
    {
      url: 'https://api.github.com/repos/manusiakemos/tabalong-nettools/releases/latest',
      authorized: 'Bearer secret-token',
    },
  ]);
});

test('fetchLatestRelease omits the Authorization header without a token', async () => {
  const calls: { url: string; authorized?: string }[] = [];
  await fetchLatestRelease({
    repo: 'manusiakemos/tabalong-nettools',
    fetch: fetchAnswering(404, { message: 'Not Found' }, calls),
  });

  assert.equal(calls[0]?.authorized, undefined);
});

test('fetchLatestRelease fails loudly on errors other than 404', async () => {
  await assert.rejects(
    fetchLatestRelease({
      repo: 'manusiakemos/tabalong-nettools',
      fetch: fetchAnswering(403, { message: 'API rate limit exceeded' }),
    }),
    /403/,
  );
  await assert.rejects(
    fetchLatestRelease({
      repo: 'manusiakemos/tabalong-nettools',
      fetch: fetchAnswering(200, { unexpected: true }),
    }),
    /unexpected shape/,
  );
});
