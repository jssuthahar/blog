import { c as createComponent, m as maybeRenderHead, d as addAttribute, k as renderSlot, a as renderTemplate, b as createAstro } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                                               */

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$Callout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Callout;
  const { type = "note", title } = Astro2.props;
  const CONFIG = {
    note: {
      hue: 252,
      label: "Note",
      icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v2h-2V7Zm0 4h2v6h-2v-6Z"
    },
    decision: {
      hue: 252,
      label: "Architecture decision",
      icon: "M6 3a3 3 0 0 0-1 5.83V15.17A3 3 0 1 0 7 15.17V13a2 2 0 0 1 2-2h3.17A3 3 0 1 0 12.17 9H9a3.98 3.98 0 0 0-2 .54V8.83A3 3 0 0 0 6 3Zm0 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm9 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2ZM6 18a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
    },
    tip: {
      hue: 252,
      label: "Tip",
      icon: "M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2ZM9 19h6v2H9v-2Z"
    },
    production: {
      hue: 252,
      label: "Production tip",
      icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.3 14.2L6.5 12l1.4-1.4 2.8 2.8 5.4-5.4 1.4 1.4-6.8 6.8Z"
    },
    cost: {
      hue: 252,
      label: "Cost optimization",
      icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm.85 15.55v1.2h-1.6v-1.2c-1.5-.2-2.6-1.05-2.75-2.65h1.7c.1.85.75 1.3 1.9 1.3 1.05 0 1.65-.4 1.65-1.05 0-.6-.4-.9-1.75-1.2-2-.45-2.95-1.15-2.95-2.55 0-1.25.9-2.15 2.2-2.4V7.2h1.6v1.15c1.35.3 2.2 1.15 2.35 2.45h-1.7c-.1-.7-.6-1.1-1.45-1.1-.95 0-1.45.4-1.45.95 0 .55.45.8 1.85 1.15 2 .5 2.85 1.2 2.85 2.6 0 1.35-.95 2.25-2.4 2.5Z"
    },
    warning: {
      hue: 60,
      label: "Warning",
      icon: "M12 2 1 21h22L12 2Zm-1 6h2v6h-2V8Zm0 8h2v2h-2v-2Z"
    },
    performance: {
      hue: 60,
      label: "Performance",
      icon: "M13 2 3 14h6l-1 8 10-12h-6l1-8Z"
    },
    security: {
      hue: 60,
      label: "Security",
      icon: "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Zm-1.2 15L7 12.2l1.4-1.4 2.4 2.4 4.8-4.8L17 9.8 10.8 16Z"
    },
    mistake: {
      hue: 22,
      label: "Common mistake",
      icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.5 12.1-1.4 1.4L12 13.4l-2.1 2.1-1.4-1.4L10.6 12 8.5 9.9l1.4-1.4L12 10.6l2.1-2.1 1.4 1.4L13.4 12l2.1 2.1Z"
    },
    // The reader-quiz box at the end of an article: a filled circle with the
    // question mark knocked out (Material Symbols "help", Apache 2.0).
    quiz: {
      hue: 252,
      label: "Test yourself",
      viewBox: "0 -960 960 960",
      icon: "M513.5-254.5Q528-269 528-290t-14.5-35.5Q499-340 478-340t-35.5 14.5Q428-311 428-290t14.5 35.5Q457-240 478-240t35.5-14.5ZM442-394h74q0-33 7.5-52t42.5-52q26-26 41-49.5t15-56.5q0-56-41-86t-97-30q-57 0-92.5 30T342-618l66 26q5-18 22.5-39t53.5-21q32 0 48 17.5t16 38.5q0 20-12 37.5T506-526q-44 39-54 59t-10 73Zm38 314q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"
    },
    "when-not": {
      hue: 22,
      label: "When not to use this",
      icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2c1.85 0 3.55.63 4.9 1.69L5.69 16.9A7.96 7.96 0 0 1 12 4Zm0 16a7.94 7.94 0 0 1-4.9-1.69L18.31 7.1A7.96 7.96 0 0 1 12 20Z"
    }
  };
  const { hue, label, icon, viewBox = "0 0 24 24" } = CONFIG[type];
  return renderTemplate`${maybeRenderHead()}<aside class="callout not-prose my-6"${addAttribute(`--cx-hue: ${hue};`, "style")} data-astro-cid-pyumqe5w> <p class="callout-label" data-astro-cid-pyumqe5w> <svg class="callout-icon"${addAttribute(viewBox, "viewBox")} fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true" data-astro-cid-pyumqe5w> <path${addAttribute(icon, "d")} data-astro-cid-pyumqe5w></path> </svg> <span data-astro-cid-pyumqe5w>${title ?? label}</span> </p> <div class="callout-body" data-astro-cid-pyumqe5w> ${renderSlot($$result, $$slots["default"])} </div> </aside> `;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/mdx/Callout.astro", void 0);

export { $$Callout as $ };
