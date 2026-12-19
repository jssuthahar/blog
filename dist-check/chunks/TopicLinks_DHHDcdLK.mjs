import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { T as TOPIC_LINKS } from './keywords_8Ej6olTm.mjs';
/* empty css                         */

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$TopicLinks = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$TopicLinks;
  const { class: className = "" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<nav${addAttribute(["topic-links", className], "class:list")} aria-label="Popular topics" data-astro-cid-56twy37g> <h2 class="topic-links-head" data-astro-cid-56twy37g>Popular topics</h2> <ul data-astro-cid-56twy37g> ${TOPIC_LINKS.map(({ term, href }) => renderTemplate`<li data-astro-cid-56twy37g><a${addAttribute(href, "href")} data-astro-cid-56twy37g>${term}</a></li>`)} </ul> </nav> `;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/TopicLinks.astro", void 0);

export { $$TopicLinks as $ };
