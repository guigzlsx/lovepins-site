import type { APIRoute } from 'astro';
import { config } from '../config';

// Generated so the sitemap address follows config.siteUrl.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', config.siteUrl).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
