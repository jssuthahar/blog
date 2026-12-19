import { b as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, a as renderTemplate, e as renderScript, r as renderComponent } from './astro/server_DTQ5GPql.mjs';
import 'piccolore';
import 'clsx';
import { k as BRAND, F as FIREBASE, N as NEWSLETTER } from './config_DSK7d-Uh.mjs';
/* empty css                          */
import { a as $$TopicPicker } from './Newsletter_Bb4VTt4K.mjs';

const $$Astro$1 = createAstro("https://blog.msdevbuild.com");
const $$ProfilePromo = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$ProfilePromo;
  const home = Astro2.site?.host === "www.msdevbuild.com";
  const { variant = "card", href = home ? "/profile/" : BRAND.myProfile, topic, certLabel = "Choose a course", pinned = false } = Astro2.props;
  const certHref = Astro2.props.certHref ?? (home ? "/courses/" : "https://www.msdevbuild.com/courses/");
  const exam = !!Astro2.props.certHref;
  const what = topic ? `your ${topic} certificates` : "your certificates";
  return renderTemplate`${variant === "path" ? renderTemplate`${maybeRenderHead()}<aside class="msdb-pp msdb-pp-path"${addAttribute(pinned ? "pinned" : "", "data-msdb-pp")} aria-label="Create your profile and earn a certificate"${addAttribute(!pinned, "hidden")}><p class="msdb-pp-t"><span data-auth-out>Create your free profile and earn ${topic ? `your ${topic}` : "a"} certificate</span><span data-auth-in>Earn ${topic ? `your ${topic}` : "a"} certificate and show it on your profile</span></p><ol class="msdb-pp-steps"><li><b><span data-auth-out>Create your profile</span><span data-auth-in>Complete your profile</span></b><span>Your skills and experience at msdevbuild.com/u/you. Private until you publish.</span></li><li><b>Earn a certificate</b><span>${exam ? "Finish the lessons and pass the exam." : "Pick a course in Azure, Python, System Design or AI and pass its exam."} Free, issued by MSDEVBUILD.</span></li><li><b>Show it</b><span>It appears on your profile by itself. Share it on LinkedIn.</span></li></ol><p class="msdb-pp-act"><a class="msdb-pp-b1"${addAttribute(href, "href")}><span data-auth-out>Create my profile</span><span data-auth-in>Open my profile</span></a><a class="msdb-pp-b2"${addAttribute(certHref, "href")}>${certLabel}</a></p>${!pinned && renderTemplate`<button type="button" class="msdb-pp-x" aria-label="Close" data-msdb-pp-x>×</button>`}</aside>` : renderTemplate`<aside${addAttribute(`msdb-pp msdb-pp-${variant}`, "class")} data-msdb-pp aria-label="Your MSDEVBUILD profile" hidden><span class="msdb-pp-ic" aria-hidden="true">🏅</span><div class="msdb-pp-tx"><p class="msdb-pp-h"><span data-auth-out>Create your free MSDEVBUILD profile and earn a certificate</span><span data-auth-in>Your profile shows ${what} automatically</span></p>${variant === "card" && renderTemplate`<p class="msdb-pp-sub">
Certificates and course progress from Azure, Python, System Design and AI appear on it by themselves.
        Share it at <b>msdevbuild.com/u/<i>you</i></b> and add it to LinkedIn. Free, and private until you publish.
</p>`}</div><a class="msdb-pp-go"${addAttribute(href, "href")}><span data-auth-out>Create my profile</span><span data-auth-in>Open my profile</span></a><button type="button" class="msdb-pp-x" aria-label="Close" data-msdb-pp-x>×</button></aside>`}${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/node_modules/@msdevbuild/config/components/ProfilePromo.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/node_modules/@msdevbuild/config/components/ProfilePromo.astro", void 0);

const $$Astro = createAstro("https://blog.msdevbuild.com");
const $$SubscribePopup = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SubscribePopup;
  const { trigger = "dwell", source = "home-popup" } = Astro2.props;
  const enabled = FIREBASE.projectId.length > 0 || NEWSLETTER.action.length > 0;
  return renderTemplate`${enabled && renderTemplate`${maybeRenderHead()}<dialog id="subscribe-popup" class="subscribe-dialog rounded-xl border border-default p-0" aria-labelledby="subscribe-title"${addAttribute(trigger, "data-trigger")}${addAttribute(source, "data-source")} data-astro-cid-lwtrqefl><form method="dialog" class="absolute right-2 top-2" data-astro-cid-lwtrqefl><button class="rounded-md p-2 text-muted transition-colors hover:bg-subtle" aria-label="Close" value="dismiss" data-astro-cid-lwtrqefl><svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-lwtrqefl><path d="M18 6 6 18M6 6l12 12" data-astro-cid-lwtrqefl></path></svg></button></form><div class="p-7" data-astro-cid-lwtrqefl><p class="eyebrow" data-astro-cid-lwtrqefl>Stay in the loop</p><h2 id="subscribe-title" class="display mt-2 text-2xl" data-astro-cid-lwtrqefl>
New articles and events, straight to your inbox
</h2><p class="mt-3 text-sm leading-relaxed text-muted" data-astro-cid-lwtrqefl>
Get notified when a new technical article goes live and when I'm speaking at an
        upcoming event. No spam — unsubscribe anytime.
</p><ul class="mt-4 space-y-1.5 text-sm" data-astro-cid-lwtrqefl>${[
    "New technical articles",
    "GitHub Copilot updates",
    "Azure AI content",
    "Upcoming events and webinars"
  ].map((item) => renderTemplate`<li class="flex items-start gap-2" data-astro-cid-lwtrqefl><svg class="mt-0.5 size-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" style="color: var(--accent);" aria-hidden="true" data-astro-cid-lwtrqefl><path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.86-9.47a.75.75 0 0 0-1.22-.86l-3.24 4.53-1.62-1.62a.75.75 0 0 0-1.06 1.06l2.24 2.24a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" data-astro-cid-lwtrqefl></path></svg>${item}</li>`)}</ul><form id="subscribe-popup-form" class="mt-6 grid gap-3" novalidate data-astro-cid-lwtrqefl><div class="flex flex-col gap-2 sm:flex-row" data-astro-cid-lwtrqefl><label for="popup-email" class="sr-only" data-astro-cid-lwtrqefl>Email address</label><input id="popup-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com" class="flex-1 rounded-lg border border-default bg-[var(--bg)] px-4 py-2.5 text-sm" data-astro-cid-lwtrqefl><button type="submit" class="btn btn-accent btn-sm" data-astro-cid-lwtrqefl>Subscribe</button></div>${renderComponent($$result, "TopicPicker", $$TopicPicker, { "id": "popup-topics", "data-astro-cid-lwtrqefl": true })}</form><p id="subscribe-popup-status" role="status" aria-live="polite" class="mt-3 min-h-5 text-sm" data-astro-cid-lwtrqefl></p><button type="button" data-dismiss class="mt-1 text-xs text-muted underline" data-astro-cid-lwtrqefl>
No thanks
</button></div></dialog>`}${renderScript($$result, "/Users/suthahar/Documents/GitHub/blog/src/components/SubscribePopup.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/suthahar/Documents/GitHub/blog/src/components/SubscribePopup.astro", void 0);

export { $$ProfilePromo as $, $$SubscribePopup as a };
