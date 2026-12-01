# lovepins.app

Landing page, support page and privacy policy for [Lovepins](https://lovepins.app), a private map for couples (iOS).

Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages (build `npm run build`, output `dist`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

- **Launch switch and prices:** `src/config.ts` (`launched: false` shows the email waitlist, `true` shows the App Store badge and the Smart App Banner; set `appStoreId` first).
- **Pages:** `/` (landing), `/support/`, `/privacy.html` (path used by the app; keep the file name, Cloudflare serves it at `/privacy` and redirects `.html`).
- **Waitlist:** the form calls the Supabase RPC `join_waitlist` with the public publishable key. The table is not readable from the site.
- **Site address:** `siteUrl` in `src/config.ts` (lovepins-site.pages.dev until lovepins.app is live) feeds canonical links, share previews, the sitemap and `robots.txt`.
- **Content-Security-Policy:** set in `astro.config.mjs` (`security.csp`), emitted as a `<meta>` tag with hashes of the site's own scripts and styles; the only outside address allowed is the Supabase API. Add any new third-party origin there. No HSTS header: `.dev` and `.app` are HTTPS-only for every browser already.
- **Icons:** `node scripts/icons.mjs` regenerates favicons from `public/favicon.svg`.
- **Old address:** `docs/` holds redirect stubs served by GitHub Pages so `guigzlsx.github.io/lovepins-site/` forwards to lovepins-site.pages.dev (lovepins.app once the domain is live).
- **Fonts:** Fraunces and Caveat, self-hosted, SIL Open Font License (`public/fonts/*-OFL.txt`).
