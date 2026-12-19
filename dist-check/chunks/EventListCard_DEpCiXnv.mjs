import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { h as dateBadge, c as formatEventTime, e as eventUrl, E as EVENT_FORMAT_LABELS, f as formatEventDate } from './eventhub_DuUS-Fbh.mjs';

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$EventListCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$EventListCard;
  const { event, past = false } = Astro2.props;
  const { data } = event;
  const badge = dateBadge(event);
  const time = formatEventTime(event);
  const href = eventUrl(event);
  return renderTemplate`${maybeRenderHead()}<article${addAttribute([
    "group relative flex gap-5 rounded-xl border border-default p-5 transition-colors hover:bg-subtle",
    past && "opacity-75"
  ], "class:list")}> <!-- Calendar-style date block: scannable down a column of events. --> <div class="flex size-14 shrink-0 flex-col items-center justify-center rounded-lg border border-default bg-subtle"> <span class="text-lg leading-none font-bold tabular-nums">${badge.day}</span> <span class="mt-0.5 text-[0.65rem] font-medium tracking-wider text-muted">${badge.month}</span> </div> <div class="min-w-0 flex-1"> <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs"> <span class="rounded px-1.5 py-0.5 font-medium" style="background: var(--accent-soft); color: var(--accent);"> ${EVENT_FORMAT_LABELS[data.format]} </span> <span class="text-muted">${formatEventDate(event)}</span> ${time && renderTemplate`<span class="text-muted">· ${time}</span>`} ${data.online && renderTemplate`<span class="text-muted">· Online</span>`} </div> <h3 class="mt-1.5 leading-snug font-semibold tracking-tight"> <a${addAttribute(href, "href")} class="after:absolute after:inset-0 group-hover:text-accent"> ${data.title} </a> </h3> <p class="mt-1 text-sm text-muted line-clamp-2">${data.description}</p> <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"> ${!data.online && renderTemplate`<span>${data.venue ? `${data.venue}, ${data.location}` : data.location}</span>`} ${data.price && renderTemplate`<span>· ${data.price}</span>`} ${!past && data.registration === "open" && renderTemplate`<span class="font-medium text-accent">· Registration open</span>`} </div> ${data.topics.length > 0 && renderTemplate`<p class="mt-2 text-xs text-muted">${data.topics.join(" \xB7 ")}</p>`} </div> </article>`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/EventListCard.astro", void 0);

export { $$EventListCard as $ };
