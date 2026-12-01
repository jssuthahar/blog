#!/usr/bin/env node
/**
 * Syncs the article index from the main site's Blogger feed into a local
 * JSON cache that /articles renders at build time.
 *
 * The deploy workflow runs this before every build, so the published list is
 * current without anyone committing. The result is still written to a
 * committed cache rather than fetched inside the build itself:
 *   - the build must not fail when Blogger is slow or unreachable — a failed
 *     sync leaves the last good copy in place and the build uses that
 *   - a fresh clone builds offline
 *
 * Run with `npm run sync:articles`. Commit the result when you want the diff
 * on the record; otherwise CI refreshes it in the runner and throws it away.
 */

import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

/**
 * Read from the blog's permanent Blogger address, not its custom domain.
 * www.msdevbuild.com is moving from Blogger to GitHub Pages (the new home
 * site), so the feed can't be fetched from there. msdevbuild.blogspot.com
 * always reaches the blog: it serves the feed itself, or redirects to
 * whatever custom domain Blogger is set to. The post links inside the feed
 * always use Blogger's current address, so /articles follows the posts to
 * their new home on the next sync with no further change here.
 * Override with BLOGGER_FEED=... if the blog ever moves again.
 */
const FEED = process.env.BLOGGER_FEED || 'https://msdevbuild.blogspot.com/feeds/posts/default';
const PAGE_SIZE = 150;
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'articles.json');

/** Blogger wraps every value as { $t: "..." }. */
const text = (node) => node?.$t ?? '';

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"',
  '&#39;': "'", '&apos;': "'", '&nbsp;': ' ', '&hellip;': '…',
  '&mdash;': '—', '&ndash;': '–', '&rsquo;': '’', '&lsquo;': '‘',
  '&ldquo;': '“', '&rdquo;': '”',
};

function stripHtml(html) {
  return html
    // Comments first: posts start with an SEO notes block, and a naive tag
    // strip leaves fragments of it behind wherever the comment contains '>'.
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&[a-z]+;/gi, (entity) => ENTITIES[entity.toLowerCase()] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Older posts include code samples containing real addresses (MailMessage
 * demos, for one). Excerpts are republished verbatim on this site, so any
 * address is masked before it can reach a page — and a scraper.
 */
function redactEmails(text) {
  return text.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]');
}

function excerpt(html, max = 190) {
  const plain = redactEmails(stripHtml(html));
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

/** Blogger serves thumbnails at s72-c; ask for something usable instead. */
function upscale(url) {
  return url
    .replace(/\/s\d+(-c)?\//, '/w640/')
    .replace(/=s\d+(-c)?$/, '=w640');
}

function imageFor(entry) {
  const thumb = entry.media$thumbnail?.url;
  if (thumb) return upscale(thumb);

  // Ignore images referenced inside the SEO comment block.
  const body = text(entry.content).replace(/<!--[\s\S]*?-->/g, ' ');
  const first = body.match(/<img[^>]+src=["']([^"']+)["']/i);
  return first ? upscale(first[1]) : null;
}

async function fetchPage(startIndex) {
  const url = `${FEED}?alt=json&max-results=${PAGE_SIZE}&start-index=${startIndex}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'msdevbuild-blog-sync' } });

  if (!res.ok) throw new Error(`Feed responded ${res.status} for start-index=${startIndex}`);
  return (await res.json()).feed;
}

async function main() {
  const entries = [];
  let startIndex = 1;
  let total = Infinity;
  let blogTitle = '';

  while (entries.length < total) {
    const feed = await fetchPage(startIndex);

    blogTitle ||= text(feed.title);
    total = Number(text(feed.openSearch$totalResults)) || 0;

    const page = feed.entry ?? [];
    if (page.length === 0) break;

    entries.push(...page);
    startIndex += page.length;
    process.stdout.write(`  fetched ${entries.length}/${total}\r`);
  }

  const posts = entries
    .map((entry) => {
      const href = (entry.link ?? []).find((l) => l.rel === 'alternate')?.href;
      if (!href) return null;
      // Blogger builds links from the address the request reached, and the
      // blogspot redirect lands on plain http. Every Blogger address serves
      // https, so never publish an http link.
      const url = href.replace(/^http:\/\//, 'https://');

      return {
        title: text(entry.title),
        url,
        published: text(entry.published),
        updated: text(entry.updated),
        categories: (entry.category ?? []).map((c) => c.term).filter(Boolean),
        excerpt: excerpt(text(entry.content)),
        image: imageFor(entry),
        comments: Number(entry.thr$total?.$t ?? 0),
      };
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.published) - new Date(a.published));

  const payload = {
    source: FEED,
    blogTitle,
    syncedAt: new Date().toISOString(),
    count: posts.length,
    posts,
  };

  await writeFile(OUT, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`\n✓ ${posts.length} articles → src/data/articles.json`);
}

main().catch(async (error) => {
  console.error(`\n✗ Blogger sync failed: ${error.message}`);

  // Leave the previous cache in place so a failed sync never empties the
  // article list — but exit non-zero so CI surfaces the problem.
  try {
    const existing = JSON.parse(await readFile(OUT, 'utf8'));
    console.error(`  Keeping cached copy from ${existing.syncedAt} (${existing.count} articles).`);
  } catch {
    console.error('  No cached copy exists yet.');
  }

  process.exit(1);
});
