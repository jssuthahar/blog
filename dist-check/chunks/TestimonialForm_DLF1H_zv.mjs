import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, r as renderComponent, F as Fragment, a as renderTemplate, e as renderScript } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import { F as FIREBASE } from './config_DSK7d-Uh.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$TestimonialForm = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$TestimonialForm;
  const { compact = false, bare = false, formId = "testimonial" } = Astro2.props;
  const enabled = FIREBASE.projectId.length > 0;
  const id = (field) => `${formId}-${field}`;
  return renderTemplate`${maybeRenderHead()}<div data-msdb-feature="testimonials"${addAttribute(bare ? void 0 : "write-testimonial", "id")}${addAttribute([
    !bare && "scroll-mt-24 rounded-xl border border-default",
    !bare && (compact ? "p-6" : "p-8")
  ], "class:list")}> ${!bare && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result2) => renderTemplate` <p class="eyebrow">Your turn</p> <h2 class="display mt-2 text-2xl">How did Suthahar's articles help you?</h2> <p class="mt-2 max-w-xl text-sm leading-relaxed text-muted">
If something here saved you time or unblocked a real project, I'd love to hear
        about it. Submissions are reviewed before they appear on the site.
</p> ` })}`} <form data-testimonial-form${addAttribute([!bare && "mt-6", "space-y-4"], "class:list")} novalidate> <div> <label${addAttribute(id("message"), "for")} class="block text-sm font-medium">
Your feedback <span style="color: var(--accent);">*</span> </label> <textarea${addAttribute(id("message"), "id")} data-field="message"${addAttribute(compact ? 4 : 5, "rows")} required maxlength="1500"${addAttribute(!enabled, "disabled")} placeholder="Suthahar's article helped me complete my work faster. The explanation was clear, practical, and easy to apply in a real project." class="mt-1.5 w-full rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"></textarea> <p class="mt-1 text-xs text-muted"> <span data-count>0</span>/1500 · minimum 10 characters
</p> </div> <div class="grid gap-4 sm:grid-cols-2"> <div> <label${addAttribute(id("name"), "for")} class="block text-sm font-medium">
Name <span style="color: var(--accent);">*</span> </label> <input${addAttribute(id("name"), "id")} data-field="name" type="text" required maxlength="80" autocomplete="name"${addAttribute(!enabled, "disabled")} class="mt-1.5 w-full rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"> </div> <div> <label${addAttribute(id("email"), "for")} class="block text-sm font-medium">
Email <span style="color: var(--accent);">*</span> </label> <input${addAttribute(id("email"), "id")} data-field="email" type="email" required maxlength="254" autocomplete="email"${addAttribute(!enabled, "disabled")} class="mt-1.5 w-full rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"> <p class="mt-1 text-xs text-muted">Never published — used only to verify your feedback.</p> </div> <div> <label${addAttribute(id("company"), "for")} class="block text-sm font-medium">
Company <span class="font-normal text-muted">(optional)</span> </label> <input${addAttribute(id("company"), "id")} data-field="company" type="text" maxlength="100" autocomplete="organization"${addAttribute(!enabled, "disabled")} class="mt-1.5 w-full rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"> </div> <div> <label${addAttribute(id("role"), "for")} class="block text-sm font-medium">
Role <span class="font-normal text-muted">(optional)</span> </label> <input${addAttribute(id("role"), "id")} data-field="role" type="text" maxlength="100" autocomplete="organization-title"${addAttribute(!enabled, "disabled")} class="mt-1.5 w-full rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"> </div> <div> <label${addAttribute(id("article"), "for")} class="block text-sm font-medium">
Article name or link <span class="font-normal text-muted">(optional)</span> </label> <input${addAttribute(id("article"), "id")} data-field="article" type="text" maxlength="300"${addAttribute(!enabled, "disabled")} class="mt-1.5 w-full rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm disabled:opacity-60"> </div> </div> <div class="flex flex-wrap items-center gap-4"> <button type="submit"${addAttribute(!enabled, "disabled")} class="btn btn-accent disabled:opacity-60">
Submit feedback
</button> <p data-status role="status" aria-live="polite" class="text-sm"></p> </div> <p class="text-xs text-muted">
Your name, company, and role appear publicly if published. Nothing else is collected.
</p> ${!enabled && renderTemplate`<p class="text-sm text-muted">
Set <code>FIREBASE.projectId</code> in <code>src/config.ts</code> to enable this form.
</p>`} </form> </div> ${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/src/components/TestimonialForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/TestimonialForm.astro", void 0);

export { $$TestimonialForm as $ };
