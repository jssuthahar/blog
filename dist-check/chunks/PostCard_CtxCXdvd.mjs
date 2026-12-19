import { b as createAstro, c as createComponent, m as maybeRenderHead, r as renderComponent, a as renderTemplate, d as addAttribute } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import { $ as $$CoverArt } from './CoverArt_Cw8IWlLn.mjs';
import { $ as $$ViewCount } from './ViewCount_BSXCVI8X.mjs';
import { r as readingTime, C as CATEGORIES, b as postUrl, f as formatDate } from './posts_BgQ9TXSO.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$PostCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostCard;
  const { post, eager = false } = Astro2.props;
  const { data } = post;
  const minutes = readingTime(post.body ?? "");
  const category = CATEGORIES[data.category];
  return renderTemplate`${maybeRenderHead()}<article class="tile reveal-in group"> <!-- The share-card ratio, so a post's own OG art fills the panel with no crop. --> <div class="tile-media"> ${renderComponent($$result, "CoverArt", $$CoverArt, { "post": post, "eager": eager })} </div> <div class="tile-body"> <div class="tile-meta"> <span class="tile-topic">${category.label}</span> <span>${minutes} min read</span> ${data.series && renderTemplate`<span>Part ${data.seriesOrder}</span>`} </div> <h3 class="tile-title line-clamp-3"> <a${addAttribute(postUrl(post), "href")} class="after:absolute after:inset-0"> ${data.title} </a> </h3> <p class="tile-text line-clamp-2">${data.description}</p> <div class="tile-foot"> ${data.updatedAt ? renderTemplate`<span>Updated <time${addAttribute(data.updatedAt.toISOString(), "datetime")}>${formatDate(data.updatedAt)}</time></span>` : renderTemplate`<time${addAttribute(data.publishedAt.toISOString(), "datetime")}>${formatDate(data.publishedAt)}</time>`} ${renderComponent($$result, "ViewCount", $$ViewCount, { "slug": post.id })} <span class="tile-cta" aria-hidden="true">Read <span>→</span></span> </div> </div> </article>`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/PostCard.astro", void 0);

export { $$PostCard as $ };
