import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, u as unescapeHTML, a as renderTemplate, e as renderScript } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { C as CATEGORIES } from './posts_BgQ9TXSO.mjs';
/* empty css                       */

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$ShortPoster = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ShortPoster;
  const { short, compact = false, preview = false, class: className = "" } = Astro2.props;
  const category = CATEGORIES[short.category];
  const escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function stepHtml(title, key) {
    const safe = escapeHtml(title);
    if (!key) return safe;
    const safeKey = escapeHtml(key);
    const at = safe.indexOf(safeKey);
    if (at < 0) return safe;
    return `${safe.slice(0, at)}<em>${safeKey}</em>${safe.slice(at + safeKey.length)}`;
  }
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(["poster", compact && "poster--compact", className], "class:list")}${addAttribute(`--poster-hue: ${category.hue};`, "style")}${addAttribute(preview ? "" : void 0, "data-poster-preview")} data-astro-cid-zqdvrjcr> <span class="poster__grid" aria-hidden="true" data-astro-cid-zqdvrjcr></span> <span class="poster__glow" aria-hidden="true" data-astro-cid-zqdvrjcr></span> <span class="poster__top" data-astro-cid-zqdvrjcr> <span class="poster__brand" data-astro-cid-zqdvrjcr>MSDEVBUILD</span> <span class="poster__cat" data-astro-cid-zqdvrjcr>${short.folderLabel}</span> </span> <!-- The headline exactly as the short's own title card renders it, <em> and
       all — that emphasis is where the idea lives. --> <span class="poster__title" data-astro-cid-zqdvrjcr>${unescapeHTML(short.titleHtml)}</span> ${preview && renderTemplate`<span class="poster__steps" aria-hidden="true" data-astro-cid-zqdvrjcr> ${short.stages.map((stage) => renderTemplate`<span class="poster__step"${addAttribute(stage.durationMs, "data-ms")} data-astro-cid-zqdvrjcr>${unescapeHTML(stepHtml(stage.title, stage.key))}</span>`)} </span>`} <span class="poster__foot" data-astro-cid-zqdvrjcr> <span class="poster__play" aria-hidden="true" data-astro-cid-zqdvrjcr> <svg viewBox="0 0 24 24" fill="currentColor" data-astro-cid-zqdvrjcr><path d="M8 5.5v13l11-6.5-11-6.5Z" data-astro-cid-zqdvrjcr></path></svg> </span> ${!compact && renderTemplate`<span class="poster__meta" data-poster-meta data-astro-cid-zqdvrjcr> ${short.stages.length} steps · ${short.seconds}s
</span>`} </span> ${preview && renderTemplate`<span class="poster__bar" aria-hidden="true" data-astro-cid-zqdvrjcr> <span class="poster__bar-fill" data-poster-bar data-astro-cid-zqdvrjcr></span> </span>`} </span>  ${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/src/components/ShortPoster.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/ShortPoster.astro", void 0);

export { $$ShortPoster as $ };
