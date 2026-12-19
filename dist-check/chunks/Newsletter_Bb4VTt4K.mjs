import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate, r as renderComponent, e as renderScript } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import { F as FIREBASE, N as NEWSLETTER } from './config_DSK7d-Uh.mjs';
import 'clsx';
/* empty css                       */

const TOPICS = [
  { id: "azure", label: "Azure certifications" },
  { id: "blog", label: "Blog articles & events" },
  { id: "ai", label: "AI Learning" }
];
TOPICS.map((t) => t.id);

const $$Astro$1 = createAstro("https://blog.msdevbuild.com");
const $$TopicPicker = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$TopicPicker;
  const { id, class: cls } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<fieldset${addAttribute(["topic-picker", cls], "class:list")} data-astro-cid-gzfpa4dd> <legend class="text-xs font-semibold text-muted" data-astro-cid-gzfpa4dd>Send me</legend> <div class="mt-1.5 flex flex-wrap gap-2" data-astro-cid-gzfpa4dd> ${TOPICS.map((t) => renderTemplate`<label class="topic-chip"${addAttribute(`${id}-${t.id}`, "for")} data-astro-cid-gzfpa4dd> <input type="checkbox"${addAttribute(`${id}-${t.id}`, "id")} name="topics"${addAttribute(t.id, "value")} checked data-astro-cid-gzfpa4dd> <span data-astro-cid-gzfpa4dd>${t.label}</span> </label>`)} </div> </fieldset> `;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/TopicPicker.astro", void 0);

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$Newsletter = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Newsletter;
  const { compact = false, source = "inline-form" } = Astro2.props;
  const enabled = FIREBASE.projectId.length > 0 || NEWSLETTER.action.length > 0;
  return renderTemplate`${maybeRenderHead()}<section data-msdb-feature="newsletterInline"${addAttribute(["rounded-xl border border-default bg-subtle", compact ? "p-6" : "p-8 md:p-12"], "class:list")}${addAttribute(`newsletter-heading-${source}`, "aria-labelledby")}> <div class="mx-auto max-w-xl text-center"> <h2${addAttribute(`newsletter-heading-${source}`, "id")}${addAttribute(["font-semibold tracking-tight", compact ? "text-lg" : "text-2xl"], "class:list")}>
Get new posts by email
</h2> <p class="mt-2 text-sm text-muted">
New technical articles, Azure AI and GitHub Copilot updates, and upcoming events.
      No spam, unsubscribe anytime.
</p> <form data-newsletter-form${addAttribute(source, "data-source")} class="mt-5 grid gap-3" novalidate> <div class="flex flex-col gap-2 sm:flex-row"> <label${addAttribute(`newsletter-email-${source}`, "for")} class="sr-only">Email address</label> <input${addAttribute(`newsletter-email-${source}`, "id")} type="email" name="email" required autocomplete="email" placeholder="you@example.com"${addAttribute(!enabled, "disabled")} class="flex-1 rounded-md border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"> <button type="submit"${addAttribute(!enabled, "disabled")} class="btn btn-accent btn-sm disabled:opacity-60">
Subscribe
</button> </div> ${renderComponent($$result, "TopicPicker", $$TopicPicker, { "id": `newsletter-topics-${source}`, "class": "justify-self-center" })} </form> <p data-newsletter-status role="status" aria-live="polite" class="mt-3 min-h-5 text-sm"></p> ${!enabled && renderTemplate`<p class="mt-1 text-xs text-muted">
Set <code>FIREBASE.projectId</code> or <code>NEWSLETTER.action</code> in
<code>src/config.ts</code> to enable this form.
</p>`} </div> </section> ${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/src/components/Newsletter.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/Newsletter.astro", void 0);

export { $$Newsletter as $, $$TopicPicker as a };
