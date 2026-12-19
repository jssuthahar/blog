import { b as createAstro, c as createComponent, m as maybeRenderHead, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$PostHighlight = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostHighlight;
  const { text } = Astro2.props;
  return renderTemplate`<!--
  Every post opens with this. It gives a scanning reader the answer before they
  commit to the article, and it is the passage retrieval systems most often
  lift when quoting the page.
-->${maybeRenderHead()}<aside class="rounded-lg border border-default p-5" style="border-left: 3px solid var(--accent); background: var(--bg-subtle);" aria-labelledby="post-highlight"> <p id="post-highlight" class="text-xs font-bold tracking-[0.12em] uppercase" style="color: var(--accent-deep);">
Highlight
</p> <p class="mt-2 leading-relaxed text-pretty">${text}</p> </aside>`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/PostHighlight.astro", void 0);

export { $$PostHighlight as $ };
