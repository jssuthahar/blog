import { b as createAstro, c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, d as addAttribute } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$CoverArt = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$CoverArt;
  const { post, large = false, class: className = "", eager = false } = Astro2.props;
  const { data } = post;
  const thumb = (w) => `/og/w${w}/${post.id}.webp`;
  return renderTemplate`${data.cover ? renderTemplate`${renderComponent($$result, "Image", $$ResponsiveImage, { "src": data.cover, "alt": data.coverAlt ?? "", "widths": large ? [480, 800, 1200] : [320, 480, 800], "sizes": large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 640px) 100vw, 33vw", "loading": eager ? "eager" : "lazy", "class:list": ["size-full object-cover", className] })}` : renderTemplate`${maybeRenderHead()}<img${addAttribute(thumb(large ? 1200 : 800), "src")}${addAttribute(`${thumb(800)} 800w, ${thumb(1200)} 1200w`, "srcset")}${addAttribute(large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 640px) 100vw, 33vw", "sizes")}${addAttribute(large ? 1200 : 800, "width")}${addAttribute(large ? 630 : 420, "height")}${addAttribute(eager ? "eager" : "lazy", "loading")} decoding="async"${addAttribute(eager ? "high" : void 0, "fetchpriority")} alt="" aria-hidden="true"${addAttribute(["size-full object-cover", className], "class:list")}>`}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/CoverArt.astro", void 0);

export { $$CoverArt as $ };
