import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';

const count = 0;
const testimonials = [];
const data = {
  count,
  testimonials,
};

const testimonialIndex = data;
function allTestimonials() {
  return testimonialIndex.testimonials;
}
function featuredTestimonials(limit = 10) {
  return allTestimonials().slice(0, limit);
}
function attribution(t) {
  return [t.role, t.company].filter(Boolean).join(", ");
}
function articleLink(t) {
  return /^https?:\/\//.test(t.article) ? t.article : null;
}

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$TestimonialCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$TestimonialCard;
  const { testimonial, highlight = false } = Astro2.props;
  const who = attribution(testimonial);
  const link = articleLink(testimonial);
  const initials = testimonial.name.split(" ").map((part) => part[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
  return renderTemplate`${maybeRenderHead()}<figure${addAttribute([
    "flex h-full flex-col rounded-xl border p-6",
    highlight ? "shadow-lg" : "border-default"
  ], "class:list")}${addAttribute(highlight ? "border-color: var(--accent); background: color-mix(in oklch, var(--accent) 4%, var(--bg));" : void 0, "style")} data-testimonial${addAttribute(`${testimonial.message} ${testimonial.name} ${who} ${testimonial.article}`.toLowerCase(), "data-search")}> ${highlight && renderTemplate`<span class="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style="background: var(--accent); color: #fff;">
Featured
</span>`} <svg${addAttribute(["mb-3", highlight ? "size-8" : "size-6"], "class:list")} viewBox="0 0 24 24" fill="currentColor" style="color: var(--accent); opacity: 0.32;" aria-hidden="true"> <path d="M9.5 5C6.5 6.8 5 9.6 5 13.4V19h6.2v-6.2H8.4c0-2.4.9-4.1 2.7-5.2L9.5 5Zm9 0c-3 1.8-4.5 4.6-4.5 8.4V19h6.2v-6.2h-2.8c0-2.4.9-4.1 2.7-5.2L18.5 5Z"></path> </svg> <blockquote${addAttribute(["flex-1 leading-relaxed text-pretty", highlight ? "text-lg" : "text-sm"], "class:list")}> ${testimonial.message} </blockquote> <figcaption class="mt-5 flex items-center gap-3 border-t border-default pt-4"> <span class="flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style="background: linear-gradient(135deg, #0078d4, #005a9e);" aria-hidden="true"> ${initials} </span> <span class="min-w-0"> <span class="block text-sm font-semibold">${testimonial.name}</span> ${who && renderTemplate`<span class="block text-xs text-muted">${who}</span>`} </span> </figcaption> ${testimonial.article && renderTemplate`<p class="mt-3 truncate text-xs text-muted">
On:${" "} ${link ? renderTemplate`<a${addAttribute(link, "href")} rel="noopener nofollow" class="text-accent hover:underline"> ${testimonial.article} </a>` : testimonial.article} </p>`} </figure>`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/TestimonialCard.astro", void 0);

export { $$TestimonialCard as $, allTestimonials as a, featuredTestimonials as f, testimonialIndex as t };
