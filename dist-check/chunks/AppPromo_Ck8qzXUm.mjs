import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, e as renderScript, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { S as SITE } from './config_DSK7d-Uh.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$AppPromo = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$AppPromo;
  const {
    eyebrow = "Free app \xB7 no app store",
    heading = "These are built for a phone",
    body = "Every short is drawn at full portrait height, the shape a phone already is. Installed, it opens full-bleed with no address bar across the top \u2014 and the whole library reads offline.",
    class: className = ""
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section data-app-promo${addAttribute([
    "rounded-2xl border border-default bg-subtle p-6 sm:p-8",
    className
  ], "class:list")}> <div class="flex flex-col gap-6 sm:flex-row sm:items-center"> <img src="/icon-192.png" alt="" width="64" height="64" class="size-16 shrink-0 rounded-2xl border border-default bg-[var(--bg)]"> <div class="min-w-0 flex-1"> <p class="eyebrow">${eyebrow}</p> <h2 class="display mt-1 text-xl sm:text-2xl">${heading}</h2> <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted text-pretty">${body}</p> <div class="mt-4 flex flex-wrap items-center gap-3"> <button type="button" data-app-promo-install class="btn btn-accent btn-sm"> <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12 3v11"></path><path d="m8 11 4 4 4-4"></path><path d="M5 20h14"></path> </svg> <span data-app-promo-label>Install the ${SITE.title} app</span> </button> <a href="/install/" class="btn btn-outline btn-sm">How it works</a> </div> <p data-app-promo-status role="status" aria-live="polite" class="mt-3 text-sm text-muted"></p> </div> </div> </section> ${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/src/components/AppPromo.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/AppPromo.astro", void 0);

export { $$AppPromo as $ };
