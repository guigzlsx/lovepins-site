# Lovepins website

Landing page, support page and privacy policy for [Lovepins](https://lovepins-site.pages.dev), a private map for couples (iOS).

Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages (build `npm run build`, output `dist`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

- **Launch switch and prices:** `src/config.ts` (`launched: false` shows the email waitlist, `true` shows the App Store badge and the Smart App Banner; set `appStoreId` first).
- **Pages:** `/` (landing), `/support/`, `/privacy.html` (path used by the app; keep the file name, Cloudflare serves it at `/privacy` and redirects `.html`).
- **Contact:** lovepins.app@gmail.com (`contactEmail` in `src/config.ts`; the support page and the privacy policy write it out too).
- **Waitlist:** the form calls the Supabase RPC `join_waitlist` with the public publishable key. The table is not readable from the site.
- **Site address:** `siteUrl` in `src/config.ts` (lovepins-site.pages.dev; no custom domain, lovepins.app was dropped on 2026-12-08) feeds canonical links, share previews, the sitemap and `robots.txt`.
- **Content-Security-Policy:** set in `astro.config.mjs` (`security.csp`), emitted as a `<meta>` tag with hashes of the site's own scripts and styles; the only outside address allowed is the Supabase API. Add any new third-party origin there. No HSTS header: `.dev` and `.app` are HTTPS-only for every browser already.
- **Icons:** `node scripts/icons.mjs` regenerates favicons from `public/favicon.svg`.
- **Old address:** `docs/` holds redirect stubs served by GitHub Pages so `guigzlsx.github.io/lovepins-site/` forwards to lovepins-site.pages.dev.
- **Fonts:** Newsreader (roman + italic), self-hosted, SIL Open Font License (`public/fonts/Newsreader-OFL.txt`). Files come from `@fontsource-variable/newsreader` (latin), with the weight pinned (roman 500, italic 400) and the optical-size axis kept, ~60 KB each: `fonttools varLib.instancer <file> wght=500 -o newsreader-roman.woff2`. Body text uses the system font.
- **Design:** "Atlas à deux", the app's identity (two inks on map paper: red for memories, blue for what's coming). Tokens at the top of `src/styles/site.css` mirror the app's `Theme`. The hero map and the closing band are MapKit snapshots of New York (`src/assets/landing/`, credited "Map: Apple Maps"); pins, stamps and notes are drawn on top (`HeartPin.astro`, `WishStamp.astro`). Motion is CSS only and off with `prefers-reduced-motion`: hero title words, map settling, pins dropping in date order with a ripple, notes and scale bar; when a section comes into view, its animations play in full at their own pace (a tiny inline script in `Layout.astro` adds `.in` with an IntersectionObserver; without it or with reduced motion nothing is hidden): phones rising, the monthly recap's three pages rising one after the other, legend pin and stamp, rules drawing, stamps striking, the trial bar drawing, a pin dropping above "Start your map."; tied to the scroll on purpose: the sticky header's paper band and the closing band's map drift; FAQ answers unfold (`interpolate-size`). Only transform and opacity are animated (no blur, clip-path or backdrop-filter: they cost Lighthouse up to 30 points). `animation-timeline` lives in its own block in `site.css`: the CSS minifier would otherwise fold it into the `animation` shorthand, which browsers reject.
- **App screenshots:** `src/assets/screens/` (map, journal, Us tab with "Our route", Ideas, recap pages 1-3), light and dark, taken on 2026-12-08 from the app's `main` (`852f71e`) on an iPhone 18 Pro simulator: demo account, US English, New York time zone, status bar at 9:41. The 7 oldest memories carry stock photos (Unsplash license) stored on that simulator only, standing in for the couple's own photos; the others show the app's own place photos. Retake them the same way when the app's screens change.
- **Performance:** CSS is inlined in each page (`build.inlineStylesheets`), hashed by the CSP. Lighthouse mobile on 2026-12-02: performance 99, accessibility 100, best practices 100, SEO 100. On 2026-12-08 (build served by a local static server): 97/100/100/100 on 3 runs; the previous version built and served the same way also scores 97 with the same LCP (the hero map), so the 2 points come from the measuring setup, not the new sections (page weight 331 KB vs 327 KB).
