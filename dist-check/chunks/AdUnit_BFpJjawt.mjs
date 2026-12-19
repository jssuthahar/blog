import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { o as ADSENSE_CLIENT } from './config_DSK7d-Uh.mjs';
/* empty css                       */

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$AdUnit = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$AdUnit;
  const { slot, format = "in-article", layoutKey, class: className } = Astro2.props;
  const show = Boolean(slot && (format !== "in-feed" || layoutKey));
  return renderTemplate`${show && renderTemplate`<!-- \`w-full\` is load-bearing, not cosmetic: as a grid child (the /app feed)
       the \`mx-auto\` here would cancel \`justify-self: stretch\` and shrink this to
       max-content — a slot about as wide as the word "Advertisement", which
       AdSense will not fill. The explicit width keeps the margins at 0 and the
       slot the full width of the column. -->
  ${maybeRenderHead()}<aside${addAttribute(["ad-unit mx-auto my-12 w-full max-w-[68ch] text-center", className], "class:list")} aria-label="Advertisement" data-astro-cid-rhiki3z3><span class="mb-2 block text-[11px] font-medium tracking-wider text-muted uppercase" data-astro-cid-rhiki3z3>
Advertisement
</span>${format === "in-article" && renderTemplate`<ins class="adsbygoogle" style="display:block; text-align:center;" data-ad-layout="in-article" data-ad-format="fluid"${addAttribute(ADSENSE_CLIENT, "data-ad-client")}${addAttribute(slot, "data-ad-slot")} data-astro-cid-rhiki3z3></ins>`}${format === "display" && renderTemplate`<ins class="adsbygoogle" style="display:block;"${addAttribute(ADSENSE_CLIENT, "data-ad-client")}${addAttribute(slot, "data-ad-slot")} data-ad-format="auto" data-full-width-responsive="true" data-astro-cid-rhiki3z3></ins>`}${format === "in-feed" && renderTemplate`<ins class="adsbygoogle" style="display:block;" data-ad-format="fluid"${addAttribute(layoutKey, "data-ad-layout-key")}${addAttribute(ADSENSE_CLIENT, "data-ad-client")}${addAttribute(slot, "data-ad-slot")} data-astro-cid-rhiki3z3></ins>`}${format === "multiplex" && renderTemplate`<ins class="adsbygoogle" style="display:block;" data-ad-format="autorelaxed"${addAttribute(ADSENSE_CLIENT, "data-ad-client")}${addAttribute(slot, "data-ad-slot")} data-astro-cid-rhiki3z3></ins>`}</aside>`}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/AdUnit.astro", void 0);

export { $$AdUnit as $ };
