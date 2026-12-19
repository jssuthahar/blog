import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_flash_sale_images_app_service_architecture_png__ = new Proxy({"src":"/_astro/flash-sale-images-app-service-architecture.B1YitKN5.png","width":1774,"height":1594,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/flash-sale-images-app-service-architecture.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/flash-sale-images-app-service-architecture.png");
							return target[name];
						}
					});

const __1___images_azure_front_door_cdn_redis_flash_sale_architecture_png__ = new Proxy({"src":"/_astro/azure-front-door-cdn-redis-flash-sale-architecture.CSXcSzNk.png","width":1858,"height":2382,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/azure-front-door-cdn-redis-flash-sale-architecture.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/azure-front-door-cdn-redis-flash-sale-architecture.png");
							return target[name];
						}
					});

const __2___images_what_to_cache_on_cdn_decision_flowchart_png__ = new Proxy({"src":"/_astro/what-to-cache-on-cdn-decision-flowchart.BZPT8KIj.png","width":1458,"height":1250,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/what-to-cache-on-cdn-decision-flowchart.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/what-to-cache-on-cdn-decision-flowchart.png");
							return target[name];
						}
					});

const __3___images_stale_cdn_image_versioned_url_fix_png__ = new Proxy({"src":"/_astro/stale-cdn-image-versioned-url-fix.BprYwGRg.png","width":1658,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/stale-cdn-image-versioned-url-fix.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/images/stale-cdn-image-versioned-url-fix.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The Flash Sale That Ran Out of Bandwidth: When to Use a CDN on Azure",
  "seoTitle": "When to Use Azure Front Door as a CDN",
  "description": "When to use a CDN on Azure, from a flash sale where one App Service served 1.6 million photo downloads. What to cache, and what never to.",
  "highlight": "If every user downloads the same bytes, those bytes should not come from your server. Put photos, scripts and styles behind a CDN like Azure Front Door, give every changed file a new URL instead of purging, and never cache anything personal or anything that changes by the second.",
  "publishedAt": "2026-09-30T00:00:00.000Z",
  "cover": "./images/azure-front-door-cdn-flash-sale-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, system design\" above the title \"The flash sale that ran out of bandwidth\" and the lines \"1.6 million downloads. One photo. Every byte from the same server.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"GET /images/biryani-99.jpg from Chennai, Mumbai and Delhi\", an arrow labelled \"no CDN\" to an amber box reading \"App Service, one region, streaming 350 KB per photo\", and an arrow labelled \"saturated\" to a red box reading \"Grey boxes and a busy API\".",
  "category": "azure",
  "categories": ["architecture", "engineering"],
  "tags": ["Azure", "Azure Front Door", "CDN", "Blob Storage", "Caching", "Flutter", "System Design", "Performance"],
  "series": "azure-production-issues",
  "seriesOrder": 3,
  "draft": false,
  "faq": [{
    "q": "When should I use a CDN?",
    "a": "Use a CDN when many people download the same bytes: product photos, JavaScript and CSS bundles, fonts, icons, banners and videos. The CDN keeps copies at edge locations near your users, so the first request in a city fetches the file once and everyone after that gets it from nearby, without touching your servers."
  }, {
    "q": "What should never be cached on a CDN?",
    "a": "Anything personal or anything that changes by the second: carts, orders, addresses, wallet balances, checkout, stock counts, live prices and any response behind a login. A CDN gives everyone the same response for the same URL, so caching one user's cart would show it to the next person."
  }, {
    "q": "How do I stop a CDN from serving an old image?",
    "a": "Give every new version of a file a new URL, for example by putting a content hash in the filename, and cache it for a year. The CDN and the phone both see a URL they have never had and download the new file. Purging fixes only the CDN, takes minutes, and does nothing for copies already cached on devices."
  }, {
    "q": "What is Azure CDN now?",
    "a": "On Azure, CDN caching is now part of Azure Front Door Standard and Premium. The classic Azure CDN from Microsoft stopped accepting new profiles in August 2025 and retires on 30 September 2027, with Front Door as the migration target. One Front Door profile does CDN caching, routing and WAF together."
  }, {
    "q": "Should I serve images from Blob Storage directly or through a CDN?",
    "a": "Through a CDN. Linking to Blob Storage directly takes your API out of the path, but every download still comes from one region and is billed as storage egress. Azure Front Door in front of the container serves repeat downloads from an edge near the user and asks Blob Storage only on a cache miss."
  }, {
    "q": "What is the difference between a CDN and Redis?",
    "a": "A CDN stores files and responses at edge locations close to your users and protects your servers and bandwidth from repeated downloads. Redis stores data your API computes, inside your Azure region, and protects your database from repeated reads. Most real systems need both, because they fix different halves of the same slow page."
  }],
  "quiz": [{
    "q": "On Azure today, which service do you use for CDN caching of photos, scripts and styles in a new design?",
    "options": ["Classic Azure CDN from Microsoft", "Azure Front Door Standard or Premium", "Azure Managed Redis", "Azure Traffic Manager"],
    "answer": "B",
    "explain": "CDN caching is now part of Azure Front Door Standard and Premium. Classic Azure CDN from Microsoft stopped taking new profiles in August 2025 and retires on 30 September 2027. Redis caches data your API computed, inside your region, not files at the edge.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }, {
    "q": "A partner replaces a dish photo but keeps the same file name, which has a seven-day cache. What fixes stale images for good, on both the CDN and the phones?",
    "options": ["Purge the Front Door endpoint after every upload", "Lower max-age to one hour", "Save each new photo under a new URL that contains its content hash", "Serve the photos straight from Blob Storage"],
    "answer": "C",
    "explain": "A hashed URL is one neither the CDN nor the phone has seen, so both download the new file, and it can safely be cached for a year with immutable. A purge only reaches the CDN. CachedNetworkImage on the phones keeps caching by URL, and you can't purge 400,000 phones.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }, {
    "q": "Flutter web keeps the same file names for main.dart.js and flutter_bootstrap.js on every build. Which Cache-Control header should those files and index.html get?",
    "options": ["public, max-age=31536000, immutable", "no-store, and keep them off the CDN", "no-cache", "public, max-age=604800"],
    "answer": "C",
    "explain": "no-cache still lets the CDN keep a copy, but it has to check for a newer one first. If nothing changed, it gets a small 304 Not Modified. A one-year cache on a file whose name never changes hides your next release until the cache expires.",
    "exam": "AI-200",
    "skill": "Secure, monitor, troubleshoot Azure solutions"
  }, {
    "q": "Which of these responses should never be cached on a CDN route?",
    "options": ["A versioned promo banner", "Fingerprinted CSS bundles", "Font files and icons", "A logged-in user's cart from /api/cart"],
    "answer": "D",
    "explain": "A CDN gives the same response to everyone who asks for the same URL, so a cached cart would be shown to the next person. Personal data, authenticated responses, live prices, stock counts and anything that writes stay off caching routes. Versioned static files are exactly what a CDN is for.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "With photos behind Front Door, the next sale brings twice as many visitors. Roughly what happens to the photo requests that reach Blob Storage?",
    "options": ["They stay about the same, because origin load is files × edge locations", "They double, because every visitor downloads each photo", "They grow by four times, because each page has four photos", "They drop to zero"],
    "answer": "A",
    "explain": "The article's rule is that origin load becomes files × edge locations, roughly once per cache lifetime. The extra visitors are served from copies already at the edge, so Blob Storage does almost the same work. It never drops to zero, because each edge still misses once per file.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "the-query-that-asked-what-the-servers-were-doing",
    "text": "The query that asked what the servers were doing"
  }, {
    "depth": 2,
    "slug": "the-real-problem-the-same-bytes-from-far-away",
    "text": "The real problem: the same bytes, from far away"
  }, {
    "depth": 2,
    "slug": "the-same-problem-every-big-sale-has",
    "text": "The same problem every big sale has"
  }, {
    "depth": 2,
    "slug": "when-should-you-use-a-cdn-on-azure",
    "text": "When should you use a CDN on Azure?"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-the-new-design",
    "text": "How efficient is the new design?"
  }, {
    "depth": 2,
    "slug": "what-should-never-be-cached-on-a-cdn",
    "text": "What should never be cached on a CDN?"
  }, {
    "depth": 2,
    "slug": "what-happens-if-the-cdn-has-an-old-image",
    "text": "What happens if the CDN has an old image?"
  }, {
    "depth": 2,
    "slug": "cdn-and-redis-side-by-side",
    "text": "CDN and Redis, side by side"
  }, {
    "depth": 2,
    "slug": "why-the-obvious-fixes-were-wrong",
    "text": "Why the obvious fixes were wrong"
  }, {
    "depth": 2,
    "slug": "the-guardrail-the-hit-ratio",
    "text": "The guardrail: the hit ratio"
  }, {
    "depth": 2,
    "slug": "system-design-interview-questions-from-this-incident",
    "text": "System design interview questions from this incident"
  }, {
    "depth": 2,
    "slug": "what-to-do-on-day-one-not-after-the-sale",
    "text": "What to do on day one, not after the sale"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "the-next-sale",
    "text": "The next sale"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    code: "code",
    h2: "h2",
    li: "li",
    ol: "ol",
    p: "p",
    pre: "pre",
    span: "span",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: "When 400,000 people open the same product page at once, the photos can hurt you more than the database. This is a flash sale where they did, and how a CDN on Azure Front Door, the replacement for classic Azure CDN, fixed it."
    }), "\n", createVNode(_components.p, {
      children: "It is 12:30 on sale day, and you are still the engineer on call. The database is no longer timing out. It has been scaled from 8 vCores to 32, the errors have stopped, and the dish page data is coming back."
    }), "\n", createVNode(_components.p, {
      children: "Then the restaurant partner sends the support team a second screenshot."
    }), "\n", createVNode(_components.p, {
      children: "The price is on the screen now. The name, the rating, the “Add” button. And above them, where four photos of the biryani should be, four grey boxes. Six seconds later, one of them fills in."
    }), "\n", createVNode(_components.p, {
      children: "“The food is not showing. People will not buy what they cannot see.”"
    }), "\n", createVNode(_components.p, {
      children: ["The partner is right, and this is the half of the incident nobody has looked at yet. The database half is in ", createVNode(_components.a, {
        href: "/blog/azure-managed-redis-flash-sale/",
        children: "the flash sale that hit the database"
      }), ": a ₹99 biryani deal, a push notification to 400,000 people at 11:59, and one SQL query run 2,200 times a second. This is the other half. The photos, and how a CDN on Azure Front Door fixes them."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can run",
      children: [createVNode(_components.p, {
        children: ["This incident is a scenario played out on MSDevBuild Eats, the open-source reference app used across this blog. The architecture, the queries and the code are real; the traffic numbers are illustrative. Every photo in the app goes through ", createVNode(_components.code, {
          children: "lib/core/widgets/app_image.dart"
        }), ", which turns out to matter near the end."]
      }), createVNode(_components.ul, {
        children: ["\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Source code"
          }), ": ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app",
            children: "github.com/jssuthahar/food-delivery-app"
          })]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Live web"
          }), ": ", createVNode(_components.a, {
            href: "https://jssuthahar.github.io/food-delivery-app/",
            children: "jssuthahar.github.io/food-delivery-app"
          })]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Android build"
          }), ": ", createVNode(_components.a, {
            href: "https://appdistribution.firebase.dev/i/00432c5aa60de58b",
            children: "download and install"
          })]
        }), "\n"]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-query-that-asked-what-the-servers-were-doing",
      children: "The query that asked what the servers were doing"
    }), "\n", createVNode(_components.p, {
      children: "The database fix has not made App Service any quieter. CPU is still high, and outbound network is flat against the top of its chart. So the next question for Application Insights is: what is App Service actually spending its time on?"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "kusto",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "requests"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "where"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " timestamp "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "between"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "datetime"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "2026"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "08"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "20"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 11"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ":"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "55"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") .. "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "datetime"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "2026"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "08"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "20"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 12"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ":"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "15"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "extend"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " kind"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "case"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(url "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "has"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"/images/\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"image\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "                     url "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "endswith"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \".js\""
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " or"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " url "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "endswith"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \".css\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"script or style\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "                     \"api\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "summarize"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " requests = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "count()"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", avgMs = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "avg"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(duration) "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "by"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " bin"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(timestamp, "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "1m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "), "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "kind"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The answer comes back in three rows, and the biggest one is not the API."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Images outnumber API calls four to one."
      }), " Every dish photo, around 350 KB, is served by the API itself, which reads it from a private Blob Storage container and streams it back byte by byte. Four photos per page view. At the peak, that is 1.6 million photo downloads in a few minutes, every one of them from the same three App Service instances in one Azure region."]
    }), "\n", createVNode(_components.p, {
      children: ["Every web visitor also downloads the Flutter web bundle, a few megabytes of ", createVNode(_components.code, {
        children: "main.dart.js"
      }), ", from the same place."]
    }), "\n", createVNode(_components.p, {
      children: "The servers are spending the biggest sale of the year as a file server."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Architecture diagram of the photo traffic before the fix. Inside a solid frame labelled \"400,000 phones across India, one dish page at 12:00\" sit three phones, in Chennai, Mumbai and Delhi. One arrow, GET /images/items/biryani-99.jpg from every city, goes into the web tier in one region: App Service with 3 instances serving the API, every photo and main.dart.js, with a red note reading \"4 photos x 350 KB per page view, streamed through the API\". An arrow labelled \"the API proxies every file\" goes down to a private Blob Storage container, noted as read by the API on every request, not by the phones. The result, in red: 1.6 million photo downloads from one server, grey boxes, 6-second images and a busy API.",
          src: __0___images_flash_sale_images_app_service_architecture_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — where every photo came from at 12:00. Three cities, one server, and the same file for all of them."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-real-problem-the-same-bytes-from-far-away",
      children: "The real problem: the same bytes, from far away"
    }), "\n", createVNode(_components.p, {
      children: "Same bytes, sent from far away, every single time."
    }), "\n", createVNode(_components.p, {
      children: "The photo of the biryani was identical for all 400,000 people. Nothing about it depended on who was asking. And yet every request travelled from a phone in Delhi to a server in one Azure region, through the API code, into Blob Storage and all the way back."
    }), "\n", createVNode(_components.p, {
      children: "Three things made it hurt:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Distance."
        }), " A photo that starts its trip 2,000 km away arrives slowly, no matter how fast the server is."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The wrong machine."
        }), " App Service instances are sized to run business logic. Streaming files ties up their threads and their outbound bandwidth, so the API calls queue behind the images."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No copy anywhere closer."
        }), " There was exactly one place in the world the photo could come from."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Scaling App Service out would have helped a little, and it would have meant paying for more servers to do a job servers should not be doing at all."
    }), "\n", createVNode(_components.h2, {
      id: "the-same-problem-every-big-sale-has",
      children: "The same problem every big sale has"
    }), "\n", createVNode(_components.p, {
      children: "On Flipkart, Amazon or Shopee, a sale page is mostly pictures. Product photos, zoom images, banners, a short video, and a JavaScript bundle to show them all. For a few million people opening the same product at midnight, almost all of those bytes are identical."
    }), "\n", createVNode(_components.p, {
      children: "No shopping site serves them from its application servers. They come from a CDN, and that is the tool this half of the incident needed."
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['azure-cdn-flash-sale-images']
    }), "\n", createVNode(_components.h2, {
      id: "when-should-you-use-a-cdn-on-azure",
      children: "When should you use a CDN on Azure?"
    }), "\n", createVNode(_components.p, {
      children: "Use a CDN whenever many people download the same bytes: photos, scripts, styles, fonts, banners, video. A CDN (content delivery network) keeps copies of your files at edge locations, data centres around the world close to the people downloading them. The first user in Chennai who asks for a photo makes the CDN fetch it once from your origin, the place the real file lives. That first request is a cache miss. The next ten thousand users in Chennai are cache hits: they get the copy from the edge, and your servers never see those requests."
    }), "\n", createVNode(_components.p, {
      children: ["On Azure, “Azure CDN” now means ", createVNode(_components.strong, {
        children: "Azure Front Door Standard or Premium"
      }), ". The classic Azure CDN from Microsoft stopped accepting new profiles in August 2025 and retires on 30 September 2027, and Front Door is the migration target. Same idea, one resource that does CDN caching, routing and WAF together. If you already put Front Door in front of your API for security, as in ", createVNode(_components.a, {
        href: "/blog/azure-mobile-app-layers/",
        children: "how Azure protects a mobile app"
      }), ", the CDN is a route on the same profile, not a new service."]
    }), "\n", createVNode(_components.p, {
      children: "Use it when the same bytes go to many people:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Content"
          }), createVNode(_components.th, {
            children: "Through the CDN?"
          }), createVNode(_components.th, {
            children: "Cache for"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Product and dish photos"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "1 year, with a versioned URL"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Fingerprinted JS and CSS bundles (a hash in the filename)"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "1 year"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Fonts, icons, logos"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "1 year"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Promo banners and sale videos"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "Hours to days, versioned"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "index.html"
            }), ", ", createVNode(_components.code, {
              children: "flutter_bootstrap.js"
            }), ", ", createVNode(_components.code, {
              children: "main.dart.js"
            })]
          }), createVNode(_components.td, {
            children: "Yes, but revalidated"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "no-cache"
            }), ", see below"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Public catalogue JSON the same for everyone"
          }), createVNode(_components.td, {
            children: "Sometimes"
          }), createVNode(_components.td, {
            children: "A few seconds at most"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The fix moves the photos and the Flutter web build to Blob Storage behind Front Door, with one route for ", createVNode(_components.code, {
        children: "/images/*"
      }), " and ", createVNode(_components.code, {
        children: "/assets/*"
      }), ". That container holds only files meant for everyone, so it allows anonymous blob reads: anyone with the URL can download a file, no key needed. On Front Door Premium the storage account is reachable only through Private Link, a private connection from Front Door to storage, so nobody can skip the CDN and pull from it directly."]
    }), "\n", createVNode(_components.p, {
      children: ["Each file is uploaded with its caching header set, so Front Door and the browser both know how long to keep it. The first version of the fix kept the original filenames, so it used a cautious seven days (", createVNode(_components.code, {
        children: "max-age"
      }), " is in seconds, and 604800 seconds is seven days):"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "bash",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "az"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " storage"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " blob"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " upload-batch"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --account-name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " stmsdevbuildassets"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --destination"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " images"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --source"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " ./out/images"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --auth-mode"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " login"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --content-cache-control"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"public, max-age=604800\""
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "That was enough for the second sale. It was also the setting that caused the next problem, a week later."
    }), "\n", createVNode($$Callout, {
      type: "mistake",
      title: "Flutter web does not fingerprint main.dart.js",
      children: createVNode(_components.p, {
        children: ["Flutter web builds produce ", createVNode(_components.code, {
          children: "main.dart.js"
        }), " and ", createVNode(_components.code, {
          children: "flutter_bootstrap.js"
        }), " with the same filenames on every build. Give them a one-year cache and your next release is invisible until the cache expires. Serve those two files and ", createVNode(_components.code, {
          children: "index.html"
        }), " with ", createVNode(_components.code, {
          children: "Cache-Control: no-cache"
        }), ", which still lets the CDN keep a copy but makes it check for a newer one first. That check is cheap: the CDN asks “has this changed?”, and if it has not, the answer is a tiny ", createVNode(_components.code, {
          children: "304 Not Modified"
        }), " instead of the whole file."]
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Architecture diagram after the fix. A solid frame of 400,000 phones with the Android and iOS app and Flutter web sends every request to one hostname: the edge tier, Azure Front Door acting as the CDN. Front Door sends /images and /assets requests to a static origin, Blob Storage, on a cache miss only, which is about 3 requests in 100. It passes /api requests through without caching to the web tier, App Service with a HybridCache L1. On an L1 miss the web tier asks the cache tier, Azure Managed Redis, which holds dish page JSON for 5 minutes, the ratings summary for 10 minutes, and the deal counter of plates left. Only a Redis miss, one caller per instance, reaches the data tier, Azure SQL Database. The result, in green: dish page in 180 ms at the peak, and Azure SQL CPU under 15%.",
          src: __1___images_azure_front_door_cdn_redis_flash_sale_architecture_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the full picture for the second sale. Files stop at the edge, repeated reads stop at Redis and the in-memory HybridCache from the database fix, and the database sees what is left."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-the-new-design",
      children: "How efficient is the new design?"
    }), "\n", createVNode(_components.p, {
      children: "Origin work stops growing with the number of visitors and starts growing with the number of files and edge locations. That is the whole gain."
    }), "\n", createVNode(_components.p, {
      children: "Here is where the 1.6 million photo downloads go once the photos sit behind Front Door:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Layer"
          }), createVNode(_components.th, {
            children: "Share of photo requests"
          }), createVNode(_components.th, {
            children: "Why"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "The phone’s own cache"
          }), createVNode(_components.td, {
            children: "every repeat view"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "CachedNetworkImage"
            }), " keeps each URL on the device"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Front Door edge"
          }), createVNode(_components.td, {
            children: "about 97 in 100"
          }), createVNode(_components.td, {
            children: "Only the first request for a file at each edge goes further"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Blob Storage, the origin"
          }), createVNode(_components.td, {
            children: "about 3 in 100"
          }), createVNode(_components.td, {
            children: "Cache misses only"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "App Service"
          }), createVNode(_components.td, {
            children: "none"
          }), createVNode(_components.td, {
            children: "Files are no longer on the API’s path at all"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Side by side, for the same page and the same 400,000 people:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "First sale, no CDN"
          }), createVNode(_components.th, {
            children: "Second sale, with Front Door"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Photo load time"
          }), createVNode(_components.td, {
            children: "6 seconds, grey boxes first"
          }), createVNode(_components.td, {
            children: "0.3 seconds"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Photo requests reaching App Service"
          }), createVNode(_components.td, {
            children: "1.6 million"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Photo bytes sent by App Service"
          }), createVNode(_components.td, {
            children: "about 560 GB (1.6 million × 350 KB)"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Where a photo travels from"
          }), createVNode(_components.td, {
            children: "one Azure region"
          }), createVNode(_components.td, {
            children: "an edge a few kilometres away"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Requests reaching the origin"
          }), createVNode(_components.td, {
            children: "every one"
          }), createVNode(_components.td, {
            children: "about 3 in 100"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "App Service during the sale"
          }), createVNode(_components.td, {
            children: "3 instances, busy moving files"
          }), createVNode(_components.td, {
            children: "3 instances, doing API work only"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule: origin load is now ", createVNode(_components.strong, {
        children: "files × edge locations"
      }), ", roughly once per cache lifetime. Double the visitors and Blob Storage does almost the same work, because the extra people are served by copies that already exist. That is why every large shop serves its pictures this way, and why the API can spend the whole sale on the one job only it can do: taking orders."]
    }), "\n", createVNode(_components.h2, {
      id: "what-should-never-be-cached-on-a-cdn",
      children: "What should never be cached on a CDN?"
    }), "\n", createVNode(_components.p, {
      children: "Anything personal, anything behind a login, and anything that changes by the second. A CDN gives the same response to everyone who asks for the same URL. That is the whole point, and it is also the danger. Do not cache at the CDN:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Anything personal."
        }), " Cart, orders, profile, addresses, wallet balance. Cache one user’s cart at the edge and the next person gets it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Authenticated responses."
        }), " Send ", createVNode(_components.code, {
          children: "Cache-Control: private"
        }), " or ", createVNode(_components.code, {
          children: "no-store"
        }), " on anything behind a token, and keep those routes off a caching route entirely. Then a mistake in one place is not enough to leak it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Stock counts and live prices."
        }), " A CDN cannot be told “this changed” fast enough for a number that changes every second."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Checkout, payment and anything that writes."
        }), " ", createVNode(_components.code, {
          children: "POST"
        }), ", ", createVNode(_components.code, {
          children: "PUT"
        }), " and ", createVNode(_components.code, {
          children: "DELETE"
        }), " are never cached, and those routes should not be on a caching route at all."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Data behind a login that is the same for everyone."
        }), " Tempting, but the CDN does not check the token. Cache it in Redis behind your API instead."]
      }), "\n"]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Flowchart that starts with one response your app serves and asks three questions in order. First, is it the same bytes for every user, with no cart, login or wallet? No leads to a red box: never on the CDN, private, no-store. Yes continues to the second question: does it change every few seconds, like stock left or a live price? Yes leads to an amber box: not on the CDN, read it from the API. No continues to the third question: is it a file with a versioned name? Yes leads to a green box: CDN, cache for a year, max-age=31536000, immutable. No leads to a green box: CDN, but revalidate with no-cache, for files like index.html and main.dart.js.",
          src: __2___images_what_to_cache_on_cdn_decision_flowchart_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 3 — three questions before anything goes on the CDN. Personal data stops at the first one."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-if-the-cdn-has-an-old-image",
      children: "What happens if the CDN has an old image?"
    }), "\n", createVNode(_components.p, {
      children: "It keeps serving the old one until its cache time runs out, and so does every phone that already downloaded it. The fix is a new URL for every new file, not a purge."
    }), "\n", createVNode(_components.p, {
      children: "The fix works for the second sale. Then, on the Monday after it, the restaurant partner replaces the biryani photo with a better one. Customers keep seeing the old photo for a week, and another screenshot arrives."
    }), "\n", createVNode(_components.p, {
      children: ["The photo is stored at ", createVNode(_components.code, {
        children: "/images/items/biryani-99.jpg"
      }), " with a seven-day cache. Uploading a new file to the same path changes Blob Storage and nothing else. Front Door keeps its copy until the seven days run out."]
    }), "\n", createVNode(_components.p, {
      children: "Purging Front Door fixes the edge in a few minutes:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "bash",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "az"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " afd"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " endpoint"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " purge"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --resource-group"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " rg-msdevbuild-prod"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --profile-name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " afd-msdevbuild"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --endpoint-name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " msdevbuild-assets"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --content-paths"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"/images/items/biryani-99.jpg\""
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The phones still show the old photo. The Flutter app renders images through ", createVNode(_components.code, {
        children: "AppImage"
      }), ", which uses ", createVNode(_components.code, {
        children: "CachedNetworkImage"
      }), ", and that caches on the device by URL. Same URL, same cached file. There is no purge command for 400,000 phones. None."]
    }), "\n", createVNode(_components.p, {
      children: "The fix is to stop reusing URLs. Every uploaded photo is now saved under its content hash, and the dish record stores the full URL:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "/images/items/biryani-99/3f9a1c.webp"
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: ["Because a hashed name never changes content, it can finally be cached for a year, and ", createVNode(_components.code, {
        children: "immutable"
      }), " tells the browser not to even ask whether a newer copy exists:"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "bash",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "az"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " storage"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " blob"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " upload"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --account-name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " stmsdevbuildassets"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --container-name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " images"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " items/biryani-99/3f9a1c.webp"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --file"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " ./biryani-99.webp"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --auth-mode"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " login"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  --content-cache-control"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"public, max-age=31536000, immutable\""
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "A new photo means a new URL in the dish JSON, and deleting the dish’s Redis key puts that new URL on the page within ten seconds. Front Door misses once, fetches the new file, and keeps it for a year. The phone has never seen that URL, so it downloads it. The old file expires on its own, and nothing ever needs a purge."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, \"Same URL for every version\", /images/items/biryani-99.jpg: the partner uploads a new photo and Blob Storage overwrites the file; Front Door keeps the old copy until its 7-day TTL runs out; the phone keeps it too because CachedNetworkImage caches by URL; you purge the CDN, which fixes the edge while the phone still shows the old one. The red outcome: two caches you cannot both reach. On the right, \"A new URL for every version\", /images/items/biryani-99/3f9a1c.webp: the partner uploads a new photo, saved under its content hash; the item JSON gets the new URL and the Redis key is deleted, like a price change; Front Door misses once, fetches the new file and caches it for a year; the phone sees a URL it never had and downloads the new photo. The green outcome: no purge, and the old file expires on its own.",
          src: __3___images_stale_cdn_image_versioned_url_fix_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 4 — the stale image, twice. Purging reaches the CDN. A new URL reaches the CDN and every phone."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "cdn-and-redis-side-by-side",
      children: "CDN and Redis, side by side"
    }), "\n", createVNode(_components.p, {
      children: "The two fixes from this sale are easy to mix up, because both are “a cache”. They cache different things, in different places, for different reasons."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Azure Front Door (CDN)"
          }), createVNode(_components.th, {
            children: "Azure Managed Redis"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "What it stores"
          }), createVNode(_components.td, {
            children: "Files and HTTP responses: images, JS, CSS, video"
          }), createVNode(_components.td, {
            children: "Data your API computed: JSON, objects, counters"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Where it runs"
          }), createVNode(_components.td, {
            children: "Edge locations, next to your users"
          }), createVNode(_components.td, {
            children: "In your Azure region, next to your API"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Who talks to it"
          }), createVNode(_components.td, {
            children: "The user’s browser or app, through your hostname"
          }), createVNode(_components.td, {
            children: "Your code"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "What it protects"
          }), createVNode(_components.td, {
            children: "Your servers and bandwidth, from repeated downloads"
          }), createVNode(_components.td, {
            children: "The database, from repeated reads"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "How you refresh it"
          }), createVNode(_components.td, {
            children: "New URL, or purge, which takes minutes"
          }), createVNode(_components.td, {
            children: "Delete the key from your code"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "How long entries live"
          }), createVNode(_components.td, {
            children: "Hours to a year"
          }), createVNode(_components.td, {
            children: "Seconds to minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Per-user data"
          }), createVNode(_components.td, {
            children: "Never"
          }), createVNode(_components.td, {
            children: "Possible, with care"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "If it fails"
          }), createVNode(_components.td, {
            children: "Front Door routes to another edge"
          }), createVNode(_components.td, {
            children: "Fall back to the database, slower"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Flash sale job"
          }), createVNode(_components.td, {
            children: "The photos and the web app bundle"
          }), createVNode(_components.td, {
            children: "The dish page JSON, the deal counter"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "why-the-obvious-fixes-were-wrong",
      children: "Why the obvious fixes were wrong"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Scale App Service up or out.”"
        }), " More servers doing a job servers should not do. The photos still travel from one region."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Make the Blob container public and link to it directly.”"
        }), " It takes the API out of the path, which helps, but every download still comes from one region and every byte is billed as storage egress, the charge for data leaving Azure."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Cache the whole dish page at the CDN.”"
        }), " It would cache the price and the stock count too, and serve “32 left” long after they were gone."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Set a one-year cache on the same filename.”"
        }), " Fast, until the photo changes. Then nobody sees the new one for a year."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Purge the CDN when a photo changes.”"
        }), " It fixes the edge and misses every phone that already has the file."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-guardrail-the-hit-ratio",
      children: "The guardrail: the hit ratio"
    }), "\n", createVNode(_components.p, {
      children: "The hit ratio is the share of requests the edge answers without going back to the origin. One query on the Front Door access logs tracks it. On a normal day the image hit ratio should stay above 90%. If it drops, somebody is uploading files without a cache header, or reusing URLs, or a route lost its caching rule:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "kusto",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "AzureDiagnostics"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "where"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Category == "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"FrontDoorAccessLog\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "where"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " requestUri_s "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "has"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"/images/\""
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " or"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " requestUri_s "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "has"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"/assets/\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "summarize"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " total = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "count()"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "            hits = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "countif"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(cacheStatus_s "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"HIT\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"REMOTE_HIT\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"PARTIAL_HIT\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "            by"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " bin"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(TimeGenerated, "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "5m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "| "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "extend"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " hitRatio = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "round"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "100.0"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " * hits / total, "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The second guardrail is a rule in code review: an upload path that overwrites an existing blob name is rejected. New content, new name."
    }), "\n", createVNode($$Callout, {
      type: "cost",
      title: "Where the bytes are billed now",
      children: createVNode(_components.p, {
        children: "Before the fix, every photo byte was App Service outbound traffic plus storage reads, and the only way to go faster was more instances. After it, 97 in 100 photo requests are served and billed at the edge, the origin sees the rest, and App Service does not grow for a sale at all. The CDN is not free, but it is the cheapest place to send a byte that everybody wants."
      })
    }), "\n", createVNode(_components.h2, {
      id: "system-design-interview-questions-from-this-incident",
      children: "System design interview questions from this incident"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A product page has four large images and a million visitors in a minute. Where should the images come from?"
        }), " A CDN in front of object storage, with long cache lifetimes and versioned URLs. Not the application servers."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Users still see an old product image after you updated it. Why, and how do you fix it for good?"
        }), " Two caches, the CDN and the device. Versioned URLs fix both; purges fix one."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "When would you not put a CDN in front of an API?"
        }), " Personal data, authenticated responses, anything that writes, and numbers that change every second."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "What is the difference between a CDN and Redis, and when do you need both?"
        }), " Files at the edge versus computed data next to the API. A sale page needs both."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Your CDN hit ratio drops from 95% to 40% after a release. What do you check first?"
        }), " Cache headers on the new files, query strings or cookies varying the cache key, and whether the build started reusing filenames."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one-not-after-the-sale",
      children: "What to do on day one, not after the sale"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Serve every file from Blob Storage behind Front Door from the first release. Moving photos later means a data migration for every dish."
      }), "\n", createVNode(_components.li, {
        children: "Name every uploaded file by its content hash. Overwriting a file in place is how stale images happen."
      }), "\n", createVNode(_components.li, {
        children: ["Send ", createVNode(_components.code, {
          children: "no-cache"
        }), " on the Flutter entry files and a year on everything fingerprinted, from the first deploy."]
      }), "\n", createVNode(_components.li, {
        children: "Watch the hit ratio, not just the error rate. A CDN that stopped caching still returns 200."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "If everybody downloads the same bytes, they should not come from your application servers."
      }), "\n", createVNode(_components.li, {
        children: "On Azure, a CDN means Azure Front Door Standard or Premium in front of Blob Storage."
      }), "\n", createVNode(_components.li, {
        children: "Cache versioned files for a year, and revalidate the files that keep their name."
      }), "\n", createVNode(_components.li, {
        children: "Never cache personal data, authenticated responses or numbers that change by the second."
      }), "\n", createVNode(_components.li, {
        children: "Change a file by giving it a new URL. Purging reaches the CDN, not the phones."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-sale",
      children: "The next sale"
    }), "\n", createVNode(_components.p, {
      children: "A month after the first sale, the next flash deal is booked for 12:00. At 9:40 that morning the restaurant partner uploads a new biryani photo. It gets a new hashed URL, and nobody purges anything."
    }), "\n", createVNode(_components.p, {
      children: "At 12:00 the partner opens the dish page and sends a screenshot. The new photo, four of them, all there, loaded before the price did."
    }), "\n", createVNode(_components.p, {
      children: ["At 12:11 another one arrives. ", createVNode(_components.strong, {
        children: "SOLD OUT"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "The servers never see most of those photo requests, and that is the whole point. The bytes everybody wants come from an edge a few kilometres from each phone, not from the API."
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}

const url = "src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/azure-front-door-cdn-flash-sale.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/azure-front-door-cdn-flash-sale.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-front-door-cdn-flash-sale/azure-front-door-cdn-flash-sale.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
