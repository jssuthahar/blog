import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { F as FIREBASE } from './config_DSK7d-Uh.mjs';
import { v as viewBaseline } from './baseline_CN719dM8.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$ViewCount = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ViewCount;
  const { slug, class: className = "" } = Astro2.props;
  const enabled = FIREBASE.projectId.length > 0;
  return renderTemplate`${enabled && renderTemplate`${maybeRenderHead()}<span${addAttribute(slug, "data-view-slug")}${addAttribute(viewBaseline(slug), "data-view-base")}${addAttribute(["inline-flex items-center gap-1 tabular-nums", className], "class:list")} hidden><svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg><span data-view-value></span><span class="sr-only">views</span></span>`}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/ViewCount.astro", void 0);

export { $$ViewCount as $ };
