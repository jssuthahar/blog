import { f as SOCIAL, g as ADSENSE_LAYOUT_KEY_IN_FEED, h as ADSENSE_SLOT_IN_FEED, b as ADSENSE_SLOT_DISPLAY } from './config_DSK7d-Uh.mjs';
import { a as allArticles, n as normaliseCategory, p as primaryCategory } from './articles_BcEC5jq6.mjs';
import { b as postUrl, r as readingTime, C as CATEGORIES } from './posts_BgQ9TXSO.mjs';
import { g as getShorts, s as shortUrl } from './shorts_CrtMnZ6y.mjs';

const MAX_SHORTS = 6;
const MAX_POSTS = 20;
const MAX_ARTICLES = 30;
const PROMO_EVERY = 5;
const PATTERN = ["short", "blog", "short", "article"];
const FALLBACK = ["blog", "article", "short"];
const PROMO_ORDER = ["instagram", "ad", "linkedin", "newsletter", "whatsapp", "ad", "linkedin-page", "youtube"];
const adNative = Boolean(ADSENSE_LAYOUT_KEY_IN_FEED);
function adPromo() {
  const slot = adNative ? ADSENSE_SLOT_IN_FEED : ADSENSE_SLOT_DISPLAY;
  return adNative ? { type: "ad", slot, format: "in-feed", layoutKey: ADSENSE_LAYOUT_KEY_IN_FEED } : { type: "ad", slot, format: "display" };
}
function promoAt(index, allowAds) {
  const id = PROMO_ORDER[index % PROMO_ORDER.length];
  if (id === "ad") {
    if (!allowAds) return null;
    return adPromo();
  }
  if (id === "newsletter") return { type: "newsletter" };
  const social = SOCIAL.find((s) => s.id === id);
  if (!social) return null;
  return {
    type: "social",
    id: social.id,
    icon: social.icon,
    label: social.label,
    handle: social.handle,
    action: social.action,
    blurb: social.blurb,
    href: social.href
  };
}
const STOPWORDS = /* @__PURE__ */ new Set([
  "about",
  "after",
  "again",
  "also",
  "because",
  "been",
  "before",
  "being",
  "both",
  "built",
  "does",
  "doing",
  "down",
  "each",
  "even",
  "ever",
  "every",
  "from",
  "gets",
  "guide",
  "have",
  "here",
  "how",
  "into",
  "inside",
  "just",
  "know",
  "like",
  "made",
  "make",
  "makes",
  "many",
  "more",
  "most",
  "much",
  "must",
  "need",
  "needs",
  "next",
  "once",
  "only",
  "other",
  "over",
  "part",
  "same",
  "should",
  "since",
  "some",
  "still",
  "take",
  "takes",
  "than",
  "that",
  "them",
  "then",
  "there",
  "these",
  "they",
  "thing",
  "things",
  "this",
  "those",
  "time",
  "times",
  "under",
  "used",
  "uses",
  "using",
  "very",
  "want",
  "were",
  "what",
  "when",
  "where",
  "which",
  "while",
  "will",
  "with",
  "without",
  "work",
  "works",
  "would",
  "your"
]);
function subjectWords(text) {
  return new Set(
    text.toLowerCase().split(/[^a-z0-9#+.]+/).filter((w) => w.length > 3 && !STOPWORDS.has(w))
  );
}
function learnMoreFor(short, posts) {
  const named = short.articleSlug ? posts.find((p) => p.id === short.articleSlug) : void 0;
  if (named) {
    return { href: postUrl(named), label: "Read the full article", context: named.data.title };
  }
  const words = subjectWords(`${short.topic} ${short.title} ${short.sub}`);
  const tags = new Set(short.tags.map((t) => t.toLowerCase()));
  let best;
  for (const post of posts) {
    if (post.data.category !== short.category) continue;
    const tagHits = (post.data.tags ?? []).filter((t) => tags.has(t.toLowerCase())).length;
    const shared = [...subjectWords(`${post.data.title} ${post.data.description}`)].filter(
      (w) => words.has(w)
    ).length;
    if (tagHits === 0 && shared < 2) continue;
    const score = tagHits * 3 + shared;
    if (!best || score > best.score) best = { post, score };
  }
  if (best) {
    return {
      href: postUrl(best.post),
      label: "Read the full article",
      context: best.post.data.title
    };
  }
  return {
    href: shortUrl(short),
    label: "Read the full explanation",
    context: `Every step written out, plus deeper reading on ${CATEGORIES[short.category].label}`
  };
}
function relatedShortsForPost(post, shorts, limit = 2) {
  const named = shorts.filter((s) => s.articleSlug === post.id);
  if (named.length >= limit) return named.slice(0, limit);
  const words = subjectWords(`${post.data.title} ${post.data.description}`);
  const tags = new Set((post.data.tags ?? []).map((t) => t.toLowerCase()));
  const scored = shorts.filter((s) => !named.includes(s) && s.category === post.data.category).map((short) => {
    const tagHits = short.tags.filter((t) => tags.has(t.toLowerCase())).length;
    const shared = [...subjectWords(`${short.topic} ${short.title} ${short.sub}`)].filter(
      (w) => words.has(w)
    ).length;
    return { short, score: tagHits * 3 + shared };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  return [...named, ...scored.map((x) => x.short)].slice(0, limit);
}
function hueForLabel(_label) {
  return 250;
}
const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
function buildFeed(posts) {
  const shorts = getShorts().slice(0, MAX_SHORTS);
  const blogs = posts.slice(0, MAX_POSTS);
  const articles = allArticles().slice(0, MAX_ARTICLES);
  const queues = {
    short: shorts.map((short) => ({ kind: "short", short, learnMore: learnMoreFor(short, posts) })),
    blog: blogs.map((post) => ({
      kind: "blog",
      post,
      minutes: readingTime(post.body ?? ""),
      url: postUrl(post)
    })),
    article: articles.map((article) => {
      const label = normaliseCategory(primaryCategory(article));
      return {
        kind: "article",
        article,
        categoryLabel: label,
        hue: hueForLabel(),
        dateLabel: DATE.format(new Date(article.published))
      };
    })
  };
  let cursor = 0;
  let newsletterPlaced = false;
  function nextPromo(shownIn, allowAds) {
    for (let guard = 0; guard < PROMO_ORDER.length * 2; guard++) {
      const promo = promoAt(cursor++, allowAds);
      if (!promo) continue;
      if (promo.type === "newsletter") {
        if (newsletterPlaced) continue;
        newsletterPlaced = true;
      }
      return { kind: "promo", shownIn, promo };
    }
    return null;
  }
  const feed = [];
  let slot = 0;
  let content = 0;
  while (queues.short.length + queues.blog.length + queues.article.length > 0) {
    const wanted = PATTERN[slot % PATTERN.length];
    slot++;
    const from = queues[wanted].length > 0 ? wanted : FALLBACK.find((k) => queues[k].length > 0);
    if (!from) break;
    feed.push(queues[from].shift());
    content++;
    if (content % PROMO_EVERY === 0) {
      const promo = nextPromo(["all"], true);
      if (promo) feed.push(promo);
    }
  }
  for (const kind of ["short", "blog", "article"]) {
    const total = feed.filter((item) => item.kind === kind).length;
    if (total === 0) continue;
    const every = total >= PROMO_EVERY ? PROMO_EVERY : total;
    const withPromos = [];
    let seen = 0;
    for (const item of feed) {
      withPromos.push(item);
      if (item.kind !== kind) continue;
      seen++;
      if (seen % every !== 0) continue;
      const promo = nextPromo([kind], false);
      if (promo) withPromos.push(promo);
    }
    feed.length = 0;
    feed.push(...withPromos);
  }
  return feed;
}
function feedCounts(feed) {
  return {
    all: feed.filter((i) => i.kind !== "promo").length,
    short: feed.filter((i) => i.kind === "short").length,
    blog: feed.filter((i) => i.kind === "blog").length,
    article: feed.filter((i) => i.kind === "article").length
  };
}

export { buildFeed as b, feedCounts as f, relatedShortsForPost as r };
