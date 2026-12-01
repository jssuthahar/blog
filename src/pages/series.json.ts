/**
 * /series.json: every multi-part series as data, for other MSDEVBUILD sites.
 * www.msdevbuild.com reads it at build time for its catalog ("Blog series").
 * Keep field names stable; the home site depends on them.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { getSeriesIndex, postUrl, seriesUrl } from '../lib/posts';
import { seriesMinutes } from '../lib/carousels';

export const GET: APIRoute = async () => {
  const series = await getSeriesIndex();
  const body = series.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    url: new URL(seriesUrl(s.id), SITE.url).href,
    parts: s.parts.length,
    minutes: seriesMinutes(s),
    updated: s.latest.data.publishedAt.toISOString(),
    first: s.parts[0] ? { title: s.parts[0].data.title, url: new URL(postUrl(s.parts[0]), SITE.url).href } : null,
    partTitles: s.parts.slice(0, 6).map((p) => p.data.title),
  }));
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json' } });
};
