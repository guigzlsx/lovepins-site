import { defineConfig } from 'astro/config';
import { config } from './src/config.ts';

export default defineConfig({
  site: config.siteUrl,
  trailingSlash: 'ignore',
  // CSS inlined in each page (hashed by the CSP below): no render-blocking request before the hero.
  build: { format: 'preserve', inlineStylesheets: 'always' },
  security: {
    // Content-Security-Policy in a <meta> tag, with hashes of the page's own scripts and styles:
    // nothing else can run, and the page can only talk to the waitlist API.
    csp: {
      directives: [
        "default-src 'self'",
        `connect-src 'self' ${config.supabaseUrl}`,
        "img-src 'self' data:",
        "font-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
      ],
    },
  },
});
