## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project notes

This is the website of Tabalong NetTools (app: manusiakemos/tabalong-nettools). It is a static Astro site deployed to Cloudflare; see README.md for deploy setup, release data and brand assets.

- **Two languages, different slugs.** Indonesian is the default locale without a prefix (`/unduh/`), English lives under `/en/` (`/en/download/`). Every page's path is listed in `src/i18n/index.ts` (`routes`); add a page there and create one thin file per language in `src/pages/` that renders a template from `src/templates/`.
- **Strings.** `src/i18n/id.ts` is the source dictionary. `en.ts` is typed as `typeof id`, so a new string fails `npm run check` until it is translated.
- **Design tokens.** `src/styles/antigravity/tokens.css` is a byte-for-byte copy of the app's token file. Copy it over again from the app instead of editing it here. Don't write hex values in components: use the token classes (`bg-surface-container`, `text-on-surface-variant`, ...) or the CSS variables.
- **Download links** come from the app's latest GitHub release at build time (`src/lib/releases.ts`, unit-tested with `node:test`). Unit tests import with explicit `.ts` extensions because Node runs them by stripping types.
- **Legal text** lives in the dictionaries (`privacyPolicy`, `terms`); bump `LEGAL_UPDATED` in `src/lib/site.ts` when it changes.
- **CSP.** The site sends a Content Security Policy with hashes, not `'unsafe-inline'` (see `security.csp` in `astro.config.mjs`). Astro hashes inline scripts and styles it processes; a script inlined as raw text needs `Astro.csp.insertScriptHash(...)` like the theme script in `src/layouts/Base.astro`. After adding inline code, check the browser console of the built site for "Refused to ..." messages.
- **Checks before pushing:** `npm run check`, `npm test`, `npm run format:check`, `npm run build`.
