import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchLatestRelease, parseRelease, type LatestRelease } from './releases.ts';

const repo = 'manusiakemos/tabalong-nettools';
const product = 'Tabalong NetTools';
const download = `https://github.com/${repo}/releases/download/v0.1.0/`;

const asset = (name: string, extra: Record<string, unknown> = {}) => ({
  name,
  browser_download_url: download + encodeURIComponent(name),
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
  html_url: `https://github.com/${repo}/releases/tag/v0.1.0`,
  assets: [
    asset(`${product}.app.tar.gz`),
    asset(`${product}.app.tar.gz.sig`),
    asset(`${product}_0.1.0_aarch64.dmg`, { size: 11_000_000, digest: 'sha256:aa' }),
    asset(`${product}_0.1.0_x64.dmg`, { size: 12_000_000, digest: null }),
    asset(`${product}_0.1.0_x64-setup.exe`, { size: 13_000_000, digest: '' }),
    asset(`${product}_0.1.0_x64-setup.nsis.zip`),
    asset(`${product}_0.1.0_x64-setup.nsis.zip.sig`),
    asset(`${product}_0.1.0_x64_en-US.msi`, { size: 14_000_000, digest: 'sha256:bb' }),
    asset('latest.json'),
  ],
});

/** The four installers of a parsed release, by name. */
const picked = (payload: unknown) => {
  const release = parseRelease(payload);
  const name = (asset: { name: string } | null | undefined) => asset?.name ?? null;
  return [
    name(release?.macArm),
    name(release?.macIntel),
    name(release?.windowsSetup),
    name(release?.windowsMsi),
  ];
};

test('parseRelease picks the four desktop installers and skips updater files', () => {
  const release = parseRelease(releasePayload());

  assert.deepEqual(picked(releasePayload()), [
    `${product}_0.1.0_aarch64.dmg`,
    `${product}_0.1.0_x64.dmg`,
    `${product}_0.1.0_x64-setup.exe`,
    `${product}_0.1.0_x64_en-US.msi`,
  ]);
  assert.equal(release?.version, 'v0.1.0');
  assert.equal(release?.publishedAt, '2026-12-09T05:00:00Z');
  assert.equal(release?.notesUrl, `https://github.com/${repo}/releases/tag/v0.1.0`);
});

test('parseRelease keeps the download URL, size and checksum of an asset', () => {
  assert.deepEqual(parseRelease(releasePayload())?.macArm, {
    name: `${product}_0.1.0_aarch64.dmg`,
    url: download + encodeURIComponent(`${product}_0.1.0_aarch64.dmg`),
    size: 11_000_000,
    digest: 'sha256:aa',
  });
});

test('parseRelease treats a missing, null or empty checksum the same way', () => {
  const release = parseRelease(releasePayload());

  assert.equal(release?.macArm?.digest, 'sha256:aa');
  assert.equal(release?.macIntel?.digest, null);
  assert.equal(release?.windowsSetup?.digest, null);
  assert.equal(release?.windowsMsi?.digest, 'sha256:bb');
});

test('parseRelease accepts asset names with dots instead of spaces', () => {
  const payload = releasePayload();
  payload.assets = payload.assets.map((entry) => ({
    ...entry,
    name: entry.name.replaceAll(' ', '.'),
  }));

  assert.deepEqual(picked(payload), [
    'Tabalong.NetTools_0.1.0_aarch64.dmg',
    'Tabalong.NetTools_0.1.0_x64.dmg',
    'Tabalong.NetTools_0.1.0_x64-setup.exe',
    'Tabalong.NetTools_0.1.0_x64_en-US.msi',
  ]);
});

test('parseRelease returns null for installers that are missing', () => {
  const release = parseRelease({ ...releasePayload(), assets: [asset('latest.json')] });

  assert.ok(release);
  assert.equal(release.version, 'v0.1.0');
  assert.deepEqual(picked({ ...releasePayload(), assets: [] }), [null, null, null, null]);
});

test('parseRelease ignores assets with a malformed entry instead of failing', () => {
  const good = asset(`${product}_0.1.0_aarch64.dmg`);

  assert.deepEqual(
    picked({
      ...releasePayload(),
      assets: [
        {
          name: `${product}_0.1.0_x64.dmg`,
          browser_download_url: 'https://example.com/a',
          size: 'big',
        },
        { name: `${product}_0.1.0_x64.dmg`, size: 1 },
        { browser_download_url: 'https://example.com/c', size: 1 },
        good,
      ],
    }),
    [`${product}_0.1.0_aarch64.dmg`, null, null, null],
  );
});

test('parseRelease takes the first of several candidates for a slot', () => {
  const payload = releasePayload();
  payload.assets = [
    asset(`${product}_0.1.0_unsigned_aarch64.dmg`),
    asset(`${product}_0.1.0_aarch64.dmg`),
  ];

  assert.equal(parseRelease(payload)?.macArm?.name, `${product}_0.1.0_unsigned_aarch64.dmg`);
});

test('parseRelease uses a universal build for both Macs', () => {
  const payload = { ...releasePayload(), assets: [asset(`${product}_0.1.0_universal.dmg`)] };

  assert.equal(parseRelease(payload)?.macArm?.name, `${product}_0.1.0_universal.dmg`);
  assert.equal(parseRelease(payload)?.macIntel?.name, `${product}_0.1.0_universal.dmg`);
});

test('parseRelease only offers 64-bit Windows installers', () => {
  const arm64 = {
    ...releasePayload(),
    assets: [asset(`${product}_0.1.0_arm64-setup.exe`), asset(`${product}_0.1.0_arm64_en-US.msi`)],
  };

  assert.deepEqual(picked(releasePayload()).slice(2), [
    `${product}_0.1.0_x64-setup.exe`,
    `${product}_0.1.0_x64_en-US.msi`,
  ]);
  assert.deepEqual(picked(arm64).slice(2), [null, null]);
});

test('parseRelease keeps a null publication date as null', () => {
  assert.equal(parseRelease({ ...releasePayload(), published_at: null })?.publishedAt, null);
});

test('parseRelease returns null for anything that is not a release', () => {
  assert.equal(parseRelease(null), null);
  assert.equal(parseRelease({ message: 'Not Found' }), null);
  assert.equal(parseRelease([{ tag_name: 'v0.1.0' }]), null);
  assert.equal(parseRelease({ ...releasePayload(), assets: 'none' }), null);
});

/** A fetch stand-in that answers each path with one canned response. */
const fetchAnswering =
  (
    answers: Record<string, { status: number; body: unknown }>,
    calls: { url: string; authorized?: string }[] = [],
  ) =>
  async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = new URL(String(input));
    const path = url.pathname.replace(`/repos/${repo}`, '');
    calls.push({
      url: String(input),
      authorized: (init?.headers as Record<string, string> | undefined)?.Authorization,
    });
    const answer = answers[path] ?? { status: 404, body: { message: 'Not Found' } };
    return new Response(JSON.stringify(answer.body), { status: answer.status });
  };

test('fetchLatestRelease reports "none" when the app has no release yet', async () => {
  const result: LatestRelease = await fetchLatestRelease({
    repo,
    fetch: fetchAnswering({ '': { status: 200, body: { full_name: repo } } }),
  });

  assert.deepEqual(result, { state: 'none' });
});

test('fetchLatestRelease returns the parsed release and sends the token', async () => {
  const calls: { url: string; authorized?: string }[] = [];
  const result = await fetchLatestRelease({
    repo,
    token: 'secret-token',
    fetch: fetchAnswering({ '/releases/latest': { status: 200, body: releasePayload() } }, calls),
  });

  assert.equal(result.state, 'found');
  assert.equal(
    result.state === 'found' && result.release.windowsSetup?.name,
    `${product}_0.1.0_x64-setup.exe`,
  );
  assert.deepEqual(calls, [
    {
      url: `https://api.github.com/repos/${repo}/releases/latest`,
      authorized: 'Bearer secret-token',
    },
  ]);
});

test('fetchLatestRelease omits the Authorization header without a token', async () => {
  const calls: { url: string; authorized?: string }[] = [];
  await fetchLatestRelease({
    repo,
    fetch: fetchAnswering({ '': { status: 200, body: {} } }, calls),
  });

  assert.equal(calls[0]?.authorized, undefined);
});

test('fetchLatestRelease fails loudly on errors other than 404', async () => {
  await assert.rejects(
    fetchLatestRelease({
      repo,
      fetch: fetchAnswering({
        '/releases/latest': { status: 403, body: { message: 'API rate limit exceeded' } },
      }),
    }),
    /403/,
  );
  await assert.rejects(
    fetchLatestRelease({
      repo,
      fetch: fetchAnswering({ '/releases/latest': { status: 200, body: { unexpected: true } } }),
    }),
    /unexpected shape/,
  );
});

test('fetchLatestRelease tells a missing repository apart from a missing release', async () => {
  await assert.rejects(
    fetchLatestRelease({ repo, fetch: fetchAnswering({}) }),
    /no repository named/,
  );
});

test('fetchLatestRelease passes on a network failure', async () => {
  await assert.rejects(
    fetchLatestRelease({
      repo,
      fetch: async () => {
        throw new TypeError('fetch failed');
      },
    }),
    /fetch failed/,
  );
});
