import { g as getCollection } from './_astro_content_DBXB17aM.mjs';
import { T as TOPIC_GROUPS } from './taxonomy_CDdilWs9.mjs';

const CATEGORIES = Object.fromEntries(
  TOPIC_GROUPS.map((g) => [g.slug, { label: g.label, description: g.description, hue: g.hue }])
);
function coverArt(slug, category) {
  const { hue } = CATEGORIES[category];
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = hash * 31 + slug.charCodeAt(i) >>> 0;
  }
  const drift = hash % 34 - 17;
  const angle = 115 + hash % 130;
  return {
    from: `oklch(0.62 0.17 ${hue + drift})`,
    to: `oklch(0.42 0.15 ${hue + drift})`,
    angle,
    // Two decorative circles, placed deterministically within the panel.
    blobs: [
      { x: 15 + hash % 45, y: 20 + (hash >> 4) % 40, r: 26 + (hash >> 8) % 18 },
      { x: 55 + (hash >> 6) % 35, y: 45 + (hash >> 10) % 40, r: 16 + (hash >> 12) % 14 }
    ]
  };
}
function isLive(data, now = Date.now()) {
  return !data.draft && data.publishedAt.getTime() <= now;
}
async function getPublishedPosts() {
  const posts = await getCollection("blog", ({ data }) => isLive(data));
  return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}
async function getDraftPosts() {
  const posts = await getCollection("blog", ({ data }) => data.draft || !isLive(data));
  return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}
function postCategories(post) {
  return [.../* @__PURE__ */ new Set([post.data.category, ...post.data.categories])];
}
async function getSeriesIndex() {
  const [definitions, posts] = await Promise.all([
    getCollection("series"),
    getPublishedPosts()
  ]);
  const ids = [...new Set(posts.map((p) => p.data.series).filter((s) => Boolean(s)))];
  return ids.map((id) => {
    const meta = definitions.find((d) => d.id === id);
    const parts = posts.filter((p) => p.data.series === id).sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
    return {
      id,
      title: meta?.data.title ?? id.replace(/-/g, " "),
      description: meta?.data.description ?? "",
      order: meta?.data.order ?? 99,
      parts,
      // getPublishedPosts is newest-first, so the first match is the newest part.
      latest: posts.find((p) => p.data.series === id)
    };
  }).sort((a, b) => a.order - b.order);
}
function seriesUrl(id) {
  return `/series/${id}/`;
}
async function getPostsInSeries(seriesId) {
  const posts = await getPublishedPosts();
  return posts.filter((p) => p.data.series === seriesId).sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}
async function getAllTags() {
  const posts = await getPublishedPosts();
  const counts = /* @__PURE__ */ new Map();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugifyTag(tag);
      const existing = counts.get(slug);
      if (existing) existing.count++;
      else counts.set(slug, { label: tag, count: 1 });
    }
  }
  return [...counts.entries()].map(([slug, v]) => ({ slug, ...v })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}
function slugifyTag(tag) {
  return tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
async function getRelatedPosts(post, limit = 3) {
  const all = (await getPublishedPosts()).filter((p) => p.id !== post.id);
  const tags = new Set(post.data.tags.map(slugifyTag));
  return all.map((candidate) => {
    let score = 0;
    if (post.data.series && candidate.data.series === post.data.series) score += 100;
    score += candidate.data.tags.filter((t) => tags.has(slugifyTag(t))).length * 10;
    if (candidate.data.category === post.data.category) score += 3;
    return { candidate, score };
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score || b.candidate.data.publishedAt.getTime() - a.candidate.data.publishedAt.getTime()).slice(0, limit).map(({ candidate }) => candidate);
}
async function getAdjacentPosts(post) {
  const posts = await getPublishedPosts();
  const i = posts.findIndex((p) => p.id === post.id);
  return {
    newer: i > 0 ? posts[i - 1] : void 0,
    older: i >= 0 && i < posts.length - 1 ? posts[i + 1] : void 0
  };
}
async function getNextRead(post) {
  let next;
  let prev;
  if (post.data.series) {
    const parts = await getPostsInSeries(post.data.series);
    const i = parts.findIndex((p) => p.id === post.id);
    if (i >= 0) {
      const after = parts[i + 1];
      const before = parts[i - 1];
      if (after) {
        next = {
          post: after,
          kind: "series",
          label: `Next in this series · Part ${i + 2} of ${parts.length}`
        };
      }
      if (before) {
        prev = {
          post: before,
          kind: "series",
          label: `Part ${i} of ${parts.length}`
        };
      }
    }
  }
  if (!next) {
    const [related] = await getRelatedPosts(post, 1);
    if (related) next = { post: related, kind: "related", label: "Read next" };
  }
  const { newer, older } = await getAdjacentPosts(post);
  if (!next && older) next = { post: older, kind: "recent", label: "Read next" };
  if (!prev) {
    const back = [older, newer].find((p) => p && p.id !== next?.post.id);
    if (back) prev = { post: back, kind: "recent", label: "Previously" };
  }
  return { next, prev };
}
function stripAuthorNotes(body) {
  return body.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/\n{3,}/g, "\n\n");
}
function readingTime(body) {
  const withoutCode = body.replace(/```[\s\S]*?```/g, " ");
  const codeLines = (body.match(/```[\s\S]*?```/g) ?? []).join("\n").split("\n").length;
  const words = withoutCode.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200 + codeLines / 60));
}
function postUrl(post) {
  return `/blog/${post.id}/`;
}
function postMarkdownUrl(post) {
  return `/blog/${post.id}.md`;
}
function formatDate(date) {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export { CATEGORIES as C, getPublishedPosts as a, postUrl as b, coverArt as c, getNextRead as d, getRelatedPosts as e, formatDate as f, getSeriesIndex as g, getPostsInSeries as h, stripAuthorNotes as i, postMarkdownUrl as j, slugifyTag as k, getDraftPosts as l, getAllTags as m, postCategories as p, readingTime as r, seriesUrl as s };
