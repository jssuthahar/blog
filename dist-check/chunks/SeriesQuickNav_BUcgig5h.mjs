import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { g as getSeriesIndex, s as seriesUrl } from './posts_BgQ9TXSO.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$SeriesQuickNav = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SeriesQuickNav;
  const { label = "Read a series", class: className = "" } = Astro2.props;
  const series = await getSeriesIndex();
  return renderTemplate`${series.length > 0 && renderTemplate`${maybeRenderHead()}<nav${addAttribute(["flex flex-wrap items-center gap-2", className], "class:list")} aria-label="Series">${label && renderTemplate`<span class="mr-1 text-xs font-semibold tracking-wider uppercase text-muted">${label}</span>`}${series.map(({ id, title, parts }) => renderTemplate`<a${addAttribute(seriesUrl(id), "href")} class="inline-flex items-center gap-2 rounded-full border border-default px-3 py-1.5 text-sm capitalize transition-colors hover:border-[var(--accent)] hover:text-accent">${title}<span class="text-xs text-muted">${parts.length} parts</span></a>`)}<a href="/series/" class="text-sm font-semibold text-accent hover:underline">
All series →
</a></nav>`}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/SeriesQuickNav.astro", void 0);

export { $$SeriesQuickNav as $ };
