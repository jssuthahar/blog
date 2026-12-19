import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, u as unescapeHTML, a as renderTemplate, e as renderScript } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
/* empty css                           */

const INSTALL_PLATFORMS = [
  {
    id: "android",
    label: "Android",
    sub: "Chrome, Edge, Samsung Internet",
    steps: [
      "Tap <strong>Install app</strong> on the install page, or the ⋮ menu in the browser bar.",
      "Choose <strong>Install app</strong> / <strong>Add to Home screen</strong>.",
      "Confirm <strong>Install</strong>. The icon lands on your home screen."
    ]
  },
  {
    id: "ios",
    label: "iPhone & iPad",
    sub: "Safari only — Apple allows no install prompt",
    steps: [
      "Open the install page in <strong>Safari</strong> (not Chrome or an in-app browser).",
      "Tap the <strong>Share</strong> button — bottom bar on iPhone, top-right on iPad.",
      "Scroll down, tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>."
    ]
  },
  {
    id: "desktop",
    label: "Windows, Mac & Linux",
    sub: "Chrome, Edge, Brave, Arc",
    steps: [
      "Click <strong>Install app</strong> on the install page, or the install icon in the address bar.",
      "Confirm <strong>Install</strong> in the browser dialog.",
      "It opens in its own window and pins to the taskbar or dock."
    ]
  }
];

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$PlatformSteps = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PlatformSteps;
  const { class: className } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(["grid gap-5 md:grid-cols-3", className], "class:list")} data-astro-cid-kczbw46l> ${INSTALL_PLATFORMS.map((p) => renderTemplate`<div${addAttribute(`how-${p.id}`, "id")}${addAttribute(p.id, "data-platform")} class="platform-card scroll-mt-24 rounded-xl border border-default p-5" data-astro-cid-kczbw46l> <div class="flex items-baseline justify-between gap-2" data-astro-cid-kczbw46l> <h3 class="font-semibold tracking-tight" data-astro-cid-kczbw46l>${p.label}</h3> <span class="platform-badge hidden text-xs font-semibold text-accent" data-astro-cid-kczbw46l>You're here</span> </div> <p class="mt-0.5 text-sm text-muted" data-astro-cid-kczbw46l>${p.sub}</p> <ol class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted" data-astro-cid-kczbw46l> ${p.steps.map((step, i) => renderTemplate`<li class="flex gap-2.5" data-astro-cid-kczbw46l> <span class="mt-px flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-semibold" style="background: var(--accent-soft); color: var(--accent);" aria-hidden="true" data-astro-cid-kczbw46l> ${i + 1} </span> <span data-astro-cid-kczbw46l>${unescapeHTML(step)}</span> </li>`)} </ol> </div>`)} </div>  ${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/src/components/PlatformSteps.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/PlatformSteps.astro", void 0);

export { $$PlatformSteps as $ };
