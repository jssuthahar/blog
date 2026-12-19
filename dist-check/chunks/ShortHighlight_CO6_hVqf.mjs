import { c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate, b as createAstro } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { b as getShort, s as shortUrl } from './shorts_CrtMnZ6y.mjs';
/* empty css                                                                      */

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$ShortHighlight = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ShortHighlight;
  const { shorts: given, slugs, class: className = "" } = Astro2.props;
  const shorts = (given ?? (slugs ?? []).map((slug) => getShort(slug))).filter((s) => Boolean(s));
  return renderTemplate`${shorts.length > 0 && renderTemplate`${maybeRenderHead()}<aside${addAttribute(["short-hl rounded-xl border border-default bg-subtle p-4", className], "class:list")}${addAttribute(shorts.length > 1 ? "Related short videos" : "Related short video", "aria-label")} data-astro-cid-tgwg3hr4>${shorts.map((short, i) => renderTemplate`<div${addAttribute(["short-hl-row flex flex-wrap items-center justify-between gap-3", i > 0 && "mt-3 border-t border-default pt-3"], "class:list")} data-astro-cid-tgwg3hr4><div class="flex min-w-0 items-center gap-3" data-astro-cid-tgwg3hr4><span class="shrink-0 text-2xl" aria-hidden="true" data-astro-cid-tgwg3hr4>🎥</span><div class="min-w-0" data-astro-cid-tgwg3hr4><p class="text-xs font-semibold uppercase tracking-wider text-muted" data-astro-cid-tgwg3hr4>
Watch it in ${short.seconds} seconds
</p><p class="mt-0.5 truncate font-medium leading-snug" data-astro-cid-tgwg3hr4>${short.title}</p></div></div><a${addAttribute(shortUrl(short), "href")} class="short-hl-btn btn btn-outline btn-sm shrink-0" data-astro-cid-tgwg3hr4>
Watch the short →
</a></div>`)}</aside>`}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/ShortHighlight.astro", void 0);

export { $$ShortHighlight as $ };
