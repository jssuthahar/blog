import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_flash_sale_without_cache_architecture_png__ = new Proxy({"src":"/_astro/flash-sale-without-cache-architecture.Mo4AGuFf.png","width":1574,"height":1754,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/flash-sale-without-cache-architecture.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/flash-sale-without-cache-architecture.png");
							return target[name];
						}
					});

const __1___images_redis_or_cdn_caching_decision_flowchart_png__ = new Proxy({"src":"/_astro/redis-or-cdn-caching-decision-flowchart.DUx4lf5N.png","width":1438,"height":1538,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/redis-or-cdn-caching-decision-flowchart.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/redis-or-cdn-caching-decision-flowchart.png");
							return target[name];
						}
					});

const __2___images_redis_cache_aside_single_flight_sequence_diagram_png__ = new Proxy({"src":"/_astro/redis-cache-aside-single-flight-sequence-diagram.D6ltoCVE.png","width":2248,"height":1318,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/redis-cache-aside-single-flight-sequence-diagram.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/redis-cache-aside-single-flight-sequence-diagram.png");
							return target[name];
						}
					});

const __3___images_azure_managed_redis_flash_sale_architecture_png__ = new Proxy({"src":"/_astro/azure-managed-redis-flash-sale-architecture.D6t0KSov.png","width":1574,"height":1942,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/azure-managed-redis-flash-sale-architecture.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/azure-managed-redis-flash-sale-architecture.png");
							return target[name];
						}
					});

const __4___images_price_change_redis_cache_invalidation_steps_png__ = new Proxy({"src":"/_astro/price-change-redis-cache-invalidation-steps.Drd4fiCq.png","width":898,"height":1010,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/price-change-redis-cache-invalidation-steps.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/price-change-redis-cache-invalidation-steps.png");
							return target[name];
						}
					});

const __5___images_redis_unavailable_fallback_flowchart_png__ = new Proxy({"src":"/_astro/redis-unavailable-fallback-flowchart.CA9yKbI1.png","width":1398,"height":1262,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/redis-unavailable-fallback-flowchart.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/images/redis-unavailable-fallback-flowchart.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The Flash Sale That Hit the Database: When to Use Azure Managed Redis",
  "seoTitle": "When to Use Azure Managed Redis (AMR)",
  "description": "When to use Azure Managed Redis, which replaces Azure Cache for Redis, learned from a flash sale that hit Azure SQL 2,200 times a second.",
  "highlight": "A flash sale is not a lot of different work. It is the same read, repeated. Put that read in Azure Managed Redis and let the database answer it once, but keep anything that decides money, like stock left and the price at checkout, in the database. Caching the wrong thing is worse than caching nothing.",
  "publishedAt": "2026-09-29T00:00:00.000Z",
  "cover": "./images/azure-managed-redis-flash-sale-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, system design\" above the title \"The flash sale that hit the database\" and the lines \"400,000 taps. One dish page. The same answer, computed every time.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"GET /api/items/biryani-99, 2,200 times a second\", an arrow labelled \"no cache\" to an amber box reading \"Azure SQL, 12 ms of CPU each, the same query, every single time\", and an arrow labelled \"CPU 100%\" to a red box reading \"Timeouts and a 9-second page\".",
  "category": "azure",
  "categories": ["architecture", "engineering"],
  "tags": ["Azure", "Azure Managed Redis", "Azure Cache for Redis", "Redis", "Azure SQL", "SQL Server", "Caching", "ASP.NET Core", "System Design"],
  "series": "azure-production-issues",
  "seriesOrder": 2,
  "draft": false,
  "faq": [{
    "q": "When should I use Azure Managed Redis?",
    "a": "Use it when many users read the same data far more often than it changes, and the data can be a few seconds or minutes old: product details, menus, ratings summaries, category lists, session data. It turns thousands of identical database reads into one read plus fast memory lookups."
  }, {
    "q": "When should I not use Redis as a cache?",
    "a": "Do not use it as the only copy of data you cannot lose, for data that is different for every user and rarely re-read, or for values that must be exact when money moves, such as the final price at checkout. Also skip it when the database is not the bottleneck. A cache you do not need is one more thing to invalidate."
  }, {
    "q": "What happens to the cache when a product price changes?",
    "a": "Write the new price to the database first, then delete the cache key. Do not update the cached value, because two racing updates can leave the older one in Redis. The next read rebuilds the entry from the database, and checkout always reads the price from the database, never from the cache."
  }, {
    "q": "What happens if Azure Managed Redis goes down?",
    "a": "If you built it as cache-aside, requests fall back to the database and the site gets slower but stays correct. Set short Redis timeouts, keep a small in-process cache in front of Redis, and cap how many requests may reach the database at once, so a Redis outage does not turn into a database outage."
  }, {
    "q": "Why does Azure SQL hit 100% CPU during a traffic spike?",
    "a": "Usually because one cheap query runs thousands of times a second. A 12 ms query is fine once; at 2,200 runs a second it needs about 26 vCores of CPU. Find it with sys.dm_exec_query_stats ordered by execution_count, then cache its result so the database answers it once instead of scaling up to pay for the repeats."
  }, {
    "q": "Azure Managed Redis or Azure Cache for Redis: which should I use?",
    "a": "Azure Managed Redis for anything new. Azure Cache for Redis retires: Basic, Standard and Premium on 30 September 2028, Enterprise on 31 March 2027. AMR runs the Redis Enterprise stack on port 10000 with Microsoft Entra ID by default, and StackExchange.Redis code carries over with a new host name."
  }],
  "quiz": [{
    "q": "Azure SQL hit 100% CPU during the flash sale. Which DMV query found the cause in one row?",
    "options": ["sys.dm_exec_requests filtered on blocking_session_id", "sys.dm_db_index_usage_stats ordered by user_seeks", "sys.dm_exec_query_stats ordered by execution_count", "sys.dm_os_wait_stats ordered by wait_time_ms"],
    "answer": "C",
    "explain": "Ordering sys.dm_exec_query_stats by execution_count showed the dish page query running about 130,000 times a minute at 12 ms of CPU each. Nothing was blocked and no index was missing. The same cheap query was simply running far too often.",
    "exam": "DP-300",
    "skill": "Monitor, configure, and optimize database resources"
  }, {
    "q": "A partner changes the price of a dish during the sale. What should the API do with the cache?",
    "options": ["Write the new price to Redis first, then to the database", "Write the database first, then delete the cache key", "Update the cached value in place so readers see the new price at once", "Leave the cache alone and wait for the TTL to expire"],
    "answer": "B",
    "explain": "Write the source of truth first, then drop the copy. Delete, never update: if two updates race, an update can leave the older price in Redis, while a delete only ever leaves no value and the next read fetches the truth. Checkout never reads the cached price at all.",
    "exam": "AI-200",
    "skill": "Develop AI solutions by using Azure data management services"
  }, {
    "q": "Why does the fix use HybridCache instead of plain IDistributedCache in front of Azure Managed Redis?",
    "options": ["Only one request per instance rebuilds a missing key, which prevents a cache stampede", "HybridCache stores data in Azure SQL as a fallback", "IDistributedCache cannot connect to Azure Managed Redis on port 10000", "HybridCache encrypts every cached value with Microsoft Entra ID"],
    "answer": "A",
    "explain": "HybridCache lets one caller per key, per instance, build a missing entry while the others wait for that result. Without that, a key expiring at the peak sends every waiting request to the database at once, which is a cache stampede. It also adds an in-process layer in front of Redis.",
    "exam": "AI-200",
    "skill": "Develop AI solutions by using Azure data management services"
  }, {
    "q": "Which of these values should never be read from the Redis cache?",
    "options": ["The dish description and photo URLs", "The price a customer is charged at checkout", "The ratings summary and review count", "The home page category list"],
    "answer": "B",
    "explain": "The price shown on a page can be a few seconds old. The price charged cannot. Checkout runs its own query against the database and puts that number on the order. Shared, read-heavy data such as descriptions, ratings and category lists is exactly what belongs in Redis.",
    "exam": "AZ-305",
    "skill": "Design data storage solutions"
  }, {
    "q": "Compared with Azure Cache for Redis, what does Azure Managed Redis use by default?",
    "options": ["Port 6380 and access keys", "Port 6379 without TLS", "A Cosmos DB connection string", "Port 10000 and Microsoft Entra ID sign-in"],
    "answer": "D",
    "explain": "Azure Managed Redis runs the Redis Enterprise stack on port 10000, with Microsoft Entra ID as the default sign-in. Azure Cache for Redis used port 6380 over TLS with access keys, and it retires in 2027 and 2028. StackExchange.Redis code carries over with a new host and port.",
    "exam": "AI-200",
    "skill": "Develop AI solutions by using Azure data management services"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "forty-minutes-and-two-fixes-that-made-it-worse",
    "text": "Forty minutes, and two fixes that made it worse"
  }, {
    "depth": 2,
    "slug": "the-sql-query-that-showed-it-in-one-row",
    "text": "The SQL query that showed it in one row"
  }, {
    "depth": 2,
    "slug": "what-is-the-real-problem",
    "text": "What is the real problem?"
  }, {
    "depth": 2,
    "slug": "the-same-problem-every-big-sale-has",
    "text": "The same problem every big sale has"
  }, {
    "depth": 2,
    "slug": "the-post-mortem-and-the-questions-in-the-order-they-came",
    "text": "The post-mortem, and the questions in the order they came"
  }, {
    "depth": 2,
    "slug": "when-to-use-azure-managed-redis",
    "text": "When to use Azure Managed Redis"
  }, {
    "depth": 3,
    "slug": "what-data-belongs-in-redis",
    "text": "What data belongs in Redis"
  }, {
    "depth": 2,
    "slug": "azure-managed-redis-or-azure-cache-for-redis",
    "text": "Azure Managed Redis or Azure Cache for Redis?"
  }, {
    "depth": 2,
    "slug": "when-not-to-use-redis",
    "text": "When not to use Redis"
  }, {
    "depth": 2,
    "slug": "the-azure-managed-redis-fix-cache-aside-with-one-caller-per-key",
    "text": "The Azure Managed Redis fix: cache-aside with one caller per key"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-the-new-design",
    "text": "How efficient is the new design?"
  }, {
    "depth": 2,
    "slug": "what-happens-when-the-price-or-stock-changes",
    "text": "What happens when the price or stock changes?"
  }, {
    "depth": 2,
    "slug": "what-happens-if-redis-is-unavailable",
    "text": "What happens if Redis is unavailable?"
  }, {
    "depth": 2,
    "slug": "why-the-obvious-fixes-were-wrong",
    "text": "Why the obvious fixes were wrong"
  }, {
    "depth": 2,
    "slug": "the-guardrail-two-queries-and-one-rehearsal",
    "text": "The guardrail: two queries and one rehearsal"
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
    "slug": "the-second-sale",
    "text": "The second sale"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    code: "code",
    em: "em",
    h2: "h2",
    h3: "h3",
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
      children: "It is 12:01 on a Thursday afternoon, and you are the engineer on call for a food delivery app. A restaurant partner in Chennai has just sent the support team a screenshot. A spinner, then grey boxes where the biryani photos should be, then, nine seconds later, the price."
    }), "\n", createVNode(_components.p, {
      children: "The message underneath says: “Sale started. Nobody can see the dish.”"
    }), "\n", createVNode(_components.p, {
      children: "It is the app’s first flash deal. A Chettinad biryani for ₹99, 5,000 plates across Chennai, from noon. Marketing sent a push notification to about 400,000 people at 11:59, and it worked better than anyone planned. Everybody tapped it at once."
    }), "\n", createVNode(_components.p, {
      children: "You open the app on your own phone. Nine seconds, on good 4G."
    }), "\n", createVNode(_components.p, {
      children: "The strange part is that nothing is down. Every health check is green. No errors on the status page, no alerts firing. The app is simply slow for everybody, at exactly the moment everybody is looking at it."
    }), "\n", createVNode(_components.p, {
      children: "The deal was meant to sell out in fifteen minutes. At this rate it will take all afternoon."
    }), "\n", createVNode(_components.p, {
      children: "Two separate problems are hiding inside those nine seconds. This article is the one that hits the database, and how Azure Managed Redis (AMR), the successor to Azure Cache for Redis, fixes it. The photos are the other one, and they need a completely different fix."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can run",
      children: [createVNode(_components.p, {
        children: "This incident is a scenario played out on MSDevBuild Eats, the open-source reference app used across this blog. The architecture, the queries and the code are real; the traffic numbers are illustrative, sized to show exactly where this design breaks."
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
      id: "forty-minutes-and-two-fixes-that-made-it-worse",
      children: "Forty minutes, and two fixes that made it worse"
    }), "\n", createVNode(_components.p, {
      children: "Here is how the first forty minutes typically go, as the incident channel would record them:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Time"
          }), createVNode(_components.th, {
            children: "What happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "11:59"
          }), createVNode(_components.td, {
            children: "Push notification goes to 400,000 people"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:00"
          }), createVNode(_components.td, {
            children: "Deal goes live. Dish page p95 jumps from 240 ms to 9 seconds"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:01"
          }), createVNode(_components.td, {
            children: "The restaurant partner’s screenshot"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:04"
          }), createVNode(_components.td, {
            children: "300 messages in the support inbox, all some version of “app not working”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:05"
          }), createVNode(_components.td, {
            children: ["Azure SQL CPU hits 100% and stays there. The API logs fill with ", createVNode(_components.code, {
              children: "Timeout expired"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:07"
          }), createVNode(_components.td, {
            children: ["App Service is scaled out from 3 instances to 8. ", createVNode(_components.strong, {
              children: "The page gets slower"
            }), ", and SQL error 10928 appears"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:12"
          }), createVNode(_components.td, {
            children: "Azure SQL is scaled from 8 vCores to 32. The errors stop. The bill roughly quadruples"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:26"
          }), createVNode(_components.td, {
            children: "One SQL query shows the whole problem in a single row"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12:40"
          }), createVNode(_components.td, {
            children: "1,100 of 5,000 plates sold. Most people have given up and closed the app"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The first guess, at 12:07, is the natural one. App Service CPU sits at 55%, not great, and somebody says “the API is too small”. Five more instances go in."
    }), "\n", createVNode(_components.p, {
      children: "It gets worse. Much worse. Each App Service instance keeps its own pool of up to 100 SQL connections, so eight instances can hold 800 queries open at once. An Azure SQL database on the General Purpose tier with 8 vCores allows 800 concurrent workers. The API reaches that wall inside a minute, and a new error joins the timeouts:"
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
            children: "Resource ID : 1. The request limit for the database is 800 and has been reached."
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "That is SQL error 10928. The extra servers did not add capacity. They added callers to the thing that was already drowning."
    }), "\n", createVNode(_components.p, {
      children: ["The Azure SQL metrics tell the rest. CPU is pinned at 100%, and every query waits in line for a scheduler. Nothing is broken inside SQL Server; each query is fine on its own. There are just far too many of them, the same shape as the scraping load I wrote about in ", createVNode(_components.a, {
        href: "/blog/secure-api-without-login-azure/",
        children: "securing a public API with no login"
      }), ": repeated reads nobody needed."]
    }), "\n", createVNode(_components.p, {
      children: "Scaling the database to 32 vCores at 12:12 makes the errors go away. It does not make the page fast, and it does not explain anything."
    }), "\n", createVNode(_components.h2, {
      id: "the-sql-query-that-showed-it-in-one-row",
      children: "The SQL query that showed it in one row"
    }), "\n", createVNode(_components.p, {
      children: "At 12:26 somebody finally asks the database itself a simple question: which queries are running, how often, and what does each one cost?"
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
      "data-language": "sql",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "-- Top queries by execution count since the plan cache last cleared"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "SELECT"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " TOP"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "5"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "execution_count"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "total_worker_time"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "   /"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "execution_count"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " /"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1000"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " avg_cpu_ms,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "total_logical_reads"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " /"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "execution_count"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "          AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " avg_logical_reads,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "total_worker_time"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "   /"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1000000"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "                   AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " total_cpu_seconds,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    SUBSTRING"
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
            children: "st"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "text"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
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
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "120"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")                           "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " query_text"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "FROM"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "dm_exec_query_stats"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " qs"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "CROSS"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " APPLY"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "dm_exec_sql_text"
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
            children: "qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "sql_handle"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " st"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ORDER BY"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " qs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "execution_count"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " DESC"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["One row sits on top of everything else: the dish page query, about ", createVNode(_components.strong, {
        children: "130,000 executions a minute"
      }), ", at 12 ms of CPU and around 900 logical reads each."]
    }), "\n", createVNode(_components.p, {
      children: "This is the query:"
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
      "data-language": "sql",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "SELECT"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Id"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Name"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Description"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Price"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "DiscountPrice"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "ImageUrl"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "       r"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Name"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "                                AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " RestaurantName,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "       AVG"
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
            children: "CAST"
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
            children: "rv"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Rating"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " AS"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " decimal"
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
            children: "3"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "2"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))) "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Rating,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "       COUNT"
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
            children: "rv"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Id"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")                          "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ReviewCount"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "FROM"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " dbo"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "MenuItems"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " m"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "JOIN"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " dbo"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Restaurants"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "      AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " r  "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ON"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " r"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Id"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "RestaurantId"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "LEFT JOIN"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " dbo"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Reviews"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "     AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " rv "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ON"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " rv"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "MenuItemId"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "WHERE"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Id"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " @id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "GROUP BY"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Id"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Name"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Description"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Price"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "DiscountPrice"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "ImageUrl"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "r"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Name"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Nothing is wrong with it. It uses an index, it returns one row, and it takes 12 ms. The cost is the rating: the biryani has 18,000 reviews, and ", createVNode(_components.code, {
        children: "AVG"
      }), " and ", createVNode(_components.code, {
        children: "COUNT"
      }), " walk all of them on every call. Same item. Same restaurant. Same 18,000 reviews. Every time."]
    }), "\n", createVNode(_components.p, {
      children: "2,200 executions a second at 12 ms of CPU each is about 26 seconds of CPU work every second. That needs roughly 26 vCores. The database has 8."
    }), "\n", createVNode(_components.p, {
      children: "The system is not busy. It is busy repeating itself."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Architecture diagram of the flash sale before any caching. Inside a solid frame labelled \"400,000 phones, one push notification at 11:59\" sit a push notification icon for the Rs 99 biryani deal, the Android and iOS app, and Flutter web. One arrow, GET /api/items/biryani-99 at 2,200 a second, goes into the web tier: App Service with 3 instances, then 8, and a red note that scaling out added more callers to the same database. Below it an empty dashed slot is labelled \"No cache here, so every request reads the database\", and the arrow passes straight through it to the data tier, Azure SQL Database, with a red note reading \"Same query, 12 ms of CPU, 2,200 times a second, on 8 vCores\". The result, in red: CPU at 100%, connection timeouts and a 9-second dish page.",
          src: __0___images_flash_sale_without_cache_architecture_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the dish page at 12:00 on sale day. The empty slot between the API and the database is the whole story."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-is-the-real-problem",
      children: "What is the real problem?"
    }), "\n", createVNode(_components.p, {
      children: "The real problem was not traffic. It was repetition."
    }), "\n", createVNode(_components.p, {
      children: "400,000 people did not ask 400,000 different questions. They asked one question, “show me biryani-99”, and the API worked the answer out from scratch for each of them."
    }), "\n", createVNode(_components.p, {
      children: "Three things lined up:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A push notification is a starting gun."
        }), " Normal traffic arrives spread over an hour. A push sends most of its readers to one page inside two minutes."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The database was the only place the answer lived."
        }), " No copy anywhere closer. Every request paid full price."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Automatic retries multiplied the load."
        }), " A throttled read did not go away. It came back."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "That is why scaling out made it worse. It gave the same repeated work more doors into the database. Remember the pattern, because you will see it again: when adding servers makes a slow page slower, the bottleneck is behind the servers."
    }), "\n", createVNode($$Callout, {
      type: "cost",
      title: "What the wrong fix cost",
      children: createVNode(_components.p, {
        children: "The 12:12 fix, scaling Azure SQL from 8 vCores to 32, roughly quadruples what the database costs per hour, because vCore pricing is linear. It stops the errors by paying to compute the same answer 2,200 times a second. A cache costs a small fraction of that per month, and it lets the database go back to 8 vCores."
      })
    }), "\n", createVNode(_components.h2, {
      id: "the-same-problem-every-big-sale-has",
      children: "The same problem every big sale has"
    }), "\n", createVNode(_components.p, {
      children: "None of this is special to food delivery. Think about Big Billion Days on Flipkart, Prime Day on Amazon, or 11.11 on Shopee. At midnight a phone goes on sale at half price, and a few million people open the same product page in the same minute."
    }), "\n", createVNode(_components.p, {
      children: "Every one of them sees the same product name, the same description, the same star rating. Only a few numbers change: the price when the deal starts, and the stock count as it drops."
    }), "\n", createVNode(_components.p, {
      children: "So the question is not “how do we handle millions of users?” It is narrower. How do we stop the database doing the same work millions of times? That is the job Azure Managed Redis exists for. Knowing exactly what to put in it, and what to keep out, is the difference between a sale that sells out and a sale that times out."
    }), "\n", createVNode(_components.h2, {
      id: "the-post-mortem-and-the-questions-in-the-order-they-came",
      children: "The post-mortem, and the questions in the order they came"
    }), "\n", createVNode(_components.p, {
      children: "The next morning the team sits in a room with the graphs on the screen. Nobody wants to talk about the outage. Everybody wants to talk about the fix, and the questions come in roughly this order:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "Should we just have used Redis? For what, exactly?"
      }), "\n", createVNode(_components.li, {
        children: "So do we put everything in Redis?"
      }), "\n", createVNode(_components.li, {
        children: "If the price changes during the sale, what does the customer pay?"
      }), "\n", createVNode(_components.li, {
        children: "What if Redis itself goes down at 12:00?"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The rest of this article answers them in that order. If you would rather see it before you read it, the same incident is a one-minute short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['azure-redis-cache-flash-sale']
    }), "\n", createVNode(_components.h2, {
      id: "when-to-use-azure-managed-redis",
      children: "When to use Azure Managed Redis"
    }), "\n", createVNode(_components.p, {
      children: "Use Azure Managed Redis when many users read the same data far more often than it changes, and a few seconds of staleness hurts nobody. The dish page is exactly that."
    }), "\n", createVNode(_components.p, {
      children: ["“Should we just have used Redis?” is the first question in the room, and the answer is yes. But the useful answer is ", createVNode(_components.em, {
        children: "for what"
      }), ", because the wrong things in Redis cause worse outages than this one."]
    }), "\n", createVNode(_components.p, {
      children: "Azure Managed Redis is an in-memory key-value store that sits in your Azure region, next to your API. Your API asks Redis first. If the answer is there, the database never hears about it. If it is not, the API reads the database once and puts the answer in Redis for the next caller. This is called cache-aside."
    }), "\n", createVNode(_components.p, {
      children: "Reach for it when all four of these are true:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Many users read the same data."
        }), " A product page, a menu, a category list, a “top 20 dishes near you”."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It is read far more often than it changes."
        }), " A dish description changes monthly. It is read 130,000 times a minute during a sale."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Being a little out of date is acceptable."
        }), " If the rating shows 4.6 for thirty seconds after it became 4.7, nobody is harmed."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The database is the bottleneck, and you have measured it."
        }), " The query above is the measurement."]
      }), "\n"]
    }), "\n", createVNode(_components.h3, {
      id: "what-data-belongs-in-redis",
      children: "What data belongs in Redis"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Data"
          }), createVNode(_components.th, {
            children: "Put it in Redis?"
          }), createVNode(_components.th, {
            children: "Time to live"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dish or product details: name, description, photo URLs"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "5 minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Ratings summary, review count"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "10 minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Category list, home page banners, “popular now”"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "1 to 5 minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Restaurant opening hours"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "15 minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Login session and short-lived tokens"
          }), createVNode(_components.td, {
            children: "Yes, as the session store"
          }), createVNode(_components.td, {
            children: "The session length"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rate-limit counters"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "The rate window"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Deal counter: plates left"
          }), createVNode(_components.td, {
            children: "As a fast gate, not the record"
          }), createVNode(_components.td, {
            children: "Until the deal ends"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "The price a customer is charged"
          }), createVNode(_components.td, {
            children: "No"
          }), createVNode(_components.td, {
            children: "Read the database at checkout"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cart, addresses, payment details"
          }), createVNode(_components.td, {
            children: "No"
          }), createVNode(_components.td, {
            children: "Per-user, read the database"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "azure-managed-redis-or-azure-cache-for-redis",
      children: "Azure Managed Redis or Azure Cache for Redis?"
    }), "\n", createVNode(_components.p, {
      children: ["Use Azure Managed Redis for anything you build now. Azure Cache for Redis is being retired: the Basic, Standard and Premium tiers on 30 September 2028, and the Enterprise tiers on 31 March 2027, according to the ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/retirement-faq",
        children: "retirement FAQ"
      }), ". Most tutorials and Stack Overflow answers still say “Azure Cache for Redis”, so here is what actually changes:"]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Azure Cache for Redis"
          }), createVNode(_components.th, {
            children: "Azure Managed Redis (AMR)"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Status"
          }), createVNode(_components.td, {
            children: "Retiring, 2027 and 2028"
          }), createVNode(_components.td, {
            children: "Current, the target for new builds"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Engine"
          }), createVNode(_components.td, {
            children: "Redis community edition"
          }), createVNode(_components.td, {
            children: "Redis Enterprise stack"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Host name"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "name.redis.cache.windows.net"
            })
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "name.region.redis.azure.net"
            })
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Port"
          }), createVNode(_components.td, {
            children: "6380 over TLS"
          }), createVNode(_components.td, {
            children: "10000"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Default sign-in"
          }), createVNode(_components.td, {
            children: "Access keys"
          }), createVNode(_components.td, {
            children: "Microsoft Entra ID"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tiers"
          }), createVNode(_components.td, {
            children: "Basic, Standard, Premium, Enterprise"
          }), createVNode(_components.td, {
            children: "Balanced, Memory Optimized, Compute Optimized, Flash Optimized"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Scaling out"
          }), createVNode(_components.td, {
            children: "Premium clustering"
          }), createVNode(_components.td, {
            children: "Clustering built in, OSS clustering policy by default"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Your .NET code"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "StackExchange.Redis"
            })
          }), createVNode(_components.td, {
            children: "the same client, a new host and port"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["For a read-heavy cache like this dish page, the ", createVNode(_components.strong, {
        children: "Balanced"
      }), " tier is the usual starting point: it pairs memory and vCPU at 4:1, which suits many small, fast reads."]
    }), "\n", createVNode(_components.h2, {
      id: "when-not-to-use-redis",
      children: "When not to use Redis"
    }), "\n", createVNode(_components.p, {
      children: "Do not use Redis for the only copy of anything, for per-user data, or for any value that decides money. The second question comes fast. “So we put everything in Redis?” This is the point where a team that just got burned by the database overcorrects."
    }), "\n", createVNode(_components.p, {
      children: "A cache is a second copy of your data, and every second copy can be wrong. Skip Redis when:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It would be the only copy."
        }), " Redis can evict keys under memory pressure and can lose recent writes in a failover. Orders, payments and inventory records belong in the database."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Every user sees different data."
        }), " A cart is read by one person. Caching it saves nothing and adds an invalidation problem."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The value decides money."
        }), " A price shown on a product page can be a few seconds old. A price charged at checkout cannot."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Writes are as frequent as reads."
        }), " If the cache is invalidated after every read, you pay for both and gain nothing."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The database is not the problem."
        }), " If your page is slow because of a 2 MB image, Redis will not help. That is a different problem with a different fix."]
      }), "\n"]
    }), "\n", createVNode($$Callout, {
      type: "when-not",
      title: "Do not add Redis to fix a missing index",
      children: createVNode(_components.p, {
        children: "The most common misuse of Redis is hiding a slow query. The page gets fast, the query stays slow, and the first cache miss after a deploy takes the site down. Fix the query first. Cache the query that is already fast but runs too many times."
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Flowchart that starts with one piece of data on the dish page and asks four questions in order. First, is it a file such as an image, CSS, JS or font? Yes leads to CDN: Front Door, long TTL, versioned URL. Second, is it different for each user, like a cart, address or wallet? Yes leads to \"Do not share-cache it. Read it from the database.\" Third, must it be exact when money moves, like stock left or the final price? Yes leads to \"Database is the truth. Redis counter only as the gate.\" Fourth, is it read far more than written and fine if 30 seconds old? Yes leads to Redis cache-aside with a TTL of 1 to 5 minutes. A final no leads to \"Leave it in the database. Measure before caching it.\"",
          src: __1___images_redis_or_cdn_caching_decision_flowchart_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — four questions for every field on the page. Only the last green box is a Redis job; files are a CDN job, and money stays in the database."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-azure-managed-redis-fix-cache-aside-with-one-caller-per-key",
      children: "The Azure Managed Redis fix: cache-aside with one caller per key"
    }), "\n", createVNode(_components.p, {
      children: ["Here is the fix. The API is ASP.NET Core on App Service, and it uses ", createVNode(_components.code, {
        children: "HybridCache"
      }), " from ", createVNode(_components.code, {
        children: "Microsoft.Extensions.Caching.Hybrid"
      }), " with Redis behind it, for one reason more than any other: it lets only one request per instance build a missing entry, while the others wait for that result. Plain ", createVNode(_components.code, {
        children: "IDistributedCache"
      }), " does not, and without that, a key expiring at the peak sends every waiting request to the database at the same moment. That is called a cache stampede, and it is exactly what happened at 12:00."]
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
      "data-language": "csharp",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// Program.cs"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "using"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Azure"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Identity"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "using"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Microsoft"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Extensions"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Caching"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Hybrid"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "using"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " StackExchange"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Redis"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// Azure Managed Redis: \"msdevbuild-cache.centralindia.redis.azure.net:10000\""
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " redisOptions"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ConfigurationOptions."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Parse"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(builder.Configuration["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"Redis:Endpoint\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "!"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " redisOptions."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "ConfigureForAzureWithTokenCredentialAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " DefaultAzureCredential"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "redisOptions.AbortOnConnectFail "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " false"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// start the app even if Redis is not reachable"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "redisOptions.ConnectTimeout "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 2000"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "redisOptions.AsyncTimeout "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 500"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";           "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// a slow cache is worse than no cache"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "builder.Services."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AddStackExchangeRedisCache"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "o"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " =>"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " o.ConfigurationOptions "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " redisOptions);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "builder.Services."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AddHybridCache"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "o"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " =>"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    o.DefaultEntryOptions "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " HybridCacheEntryOptions"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        Expiration "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " TimeSpan."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "FromMinutes"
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
            children: "5"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "),          "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// Redis, shared by every instance"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        LocalCacheExpiration "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " TimeSpan."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "FromSeconds"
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
            children: "10"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// this instance's memory"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    };"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "});"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Azure Managed Redis uses Microsoft Entra ID by default, so the App Service managed identity signs in through ", createVNode(_components.code, {
        children: "Microsoft.Azure.StackExchangeRedis"
      }), " and there is no access key in configuration to leak or rotate. It also sits behind a private endpoint with public access off, the same way every data service does in ", createVNode(_components.a, {
        href: "/blog/azure-mobile-app-layers/",
        children: "how Azure protects a mobile app"
      }), ". The two timeouts are the part people skip. The client default is five seconds, and a five-second wait on a cache is worse than going straight to the database."]
    }), "\n", createVNode(_components.p, {
      children: "The endpoint barely changes:"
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
      "data-language": "csharp",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "app."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "MapGet"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"/api/items/{id}\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "async"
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
            children: "string"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " id, HybridCache cache,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "                                     ICatalogReader catalog, CancellationToken ct) ="
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    var page "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " cache."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetOrCreateAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "        $\"item:"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "id"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        async"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " token"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " =>"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " catalog."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetItemPageAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(id, token),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "        cancellationToken"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ct);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    return page "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "is"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " null"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ?"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Results."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "NotFound"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "() "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ":"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Results."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Ok"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(page);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "});"
          })
        })]
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "UML sequence diagram with four lifelines: 500 dish page requests on one App Service instance, HybridCache as the in-process L1, Azure Managed Redis as the shared L2, and Azure SQL Database. Step 1, the requests call GetOrCreateAsync for item:biryani-99 five hundred times. Step 2, HybridCache has an L1 miss, makes one factory call, and 499 callers wait on it. Step 3, it sends GET item:biryani-99 to Redis. Step 4, Redis returns nil because the key expired. Step 5, one query costing 12 ms of CPU goes to Azure SQL. Step 6, Azure SQL returns the dish page. Step 7, HybridCache sets the key in Redis for five minutes. Step 8, the same answer returns to all 500 callers. A red note says that without step 2, step 5 runs 500 times on this instance alone, which is exactly what happened at 12:00.",
          src: __2___images_redis_cache_aside_single_flight_sequence_diagram_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 3 — cache-aside with one caller per key. Step 2 is the whole difference between a cache and a cache stampede."
      })]
    }), "\n", createVNode(_components.p, {
      children: "The single-caller guarantee is per instance. With eight instances, a key expiring at the peak means up to eight database reads, not 2,200. Azure SQL does not even notice eight."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Architecture diagram after the fix. A solid frame of 400,000 phones with the Android and iOS app and Flutter web sends GET /api/items/biryani-99 to the web tier, App Service with a HybridCache L1 of 10 seconds, where hot keys are served from the instance's memory. On an L1 miss it asks the cache tier, Azure Managed Redis, which holds dish page JSON for 5 minutes, the ratings summary for 10 minutes, and the deal counter of plates left. Only a Redis miss, one caller per instance, reaches the data tier, Azure SQL Database, which now sees cache misses and writes, not 400,000 people. The result, in green: dish page in 180 ms at the peak, and Azure SQL CPU under 15%.",
          src: __3___images_azure_managed_redis_flash_sale_architecture_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 4 — the same push, three weeks later. The slot is filled, and the database sees misses and writes instead of people."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-the-new-design",
      children: "How efficient is the new design?"
    }), "\n", createVNode(_components.p, {
      children: "The database stops working in proportion to the number of people and starts working in proportion to the number of dishes. That is the whole gain, and the numbers show it plainly."
    }), "\n", createVNode(_components.p, {
      children: ["Here is where the 2,200 requests a second for ", createVNode(_components.code, {
        children: "biryani-99"
      }), " end up once all three layers are in place, across eight App Service instances:"]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Layer"
          }), createVNode(_components.th, {
            children: "Answers per second for this dish"
          }), createVNode(_components.th, {
            children: "Why"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "In-process memory (HybridCache L1)"
          }), createVNode(_components.td, {
            children: "about 2,199"
          }), createVNode(_components.td, {
            children: "Each instance keeps the answer for 10 seconds"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Azure Managed Redis"
          }), createVNode(_components.td, {
            children: "under 1"
          }), createVNode(_components.td, {
            children: "Each instance asks Redis once every 10 seconds: 8 instances in 10 s"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Azure SQL Database"
          }), createVNode(_components.td, {
            children: "about 0.03"
          }), createVNode(_components.td, {
            children: "One query per instance when the 5-minute Redis entry expires: 8 in 300 s, at worst"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "That is 2,200 queries a second turned into roughly two queries a minute, for exactly the same traffic."
    }), "\n", createVNode(_components.p, {
      children: "Side by side, for the same push to the same 400,000 people:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "First sale, no cache"
          }), createVNode(_components.th, {
            children: "Second sale, with the cache"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dish page p95"
          }), createVNode(_components.td, {
            children: "9 seconds"
          }), createVNode(_components.td, {
            children: "180 ms"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dish page queries on Azure SQL"
          }), createVNode(_components.td, {
            children: "2,200 a second"
          }), createVNode(_components.td, {
            children: "about 2 a minute"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "CPU that query needed"
          }), createVNode(_components.td, {
            children: "about 26 vCores"
          }), createVNode(_components.td, {
            children: "a small fraction of one"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Azure SQL size"
          }), createVNode(_components.td, {
            children: "32 vCores, scaled in a hurry"
          }), createVNode(_components.td, {
            children: "back to 8, CPU under 15%"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "App Service"
          }), createVNode(_components.td, {
            children: "scaled from 3 to 8 instances"
          }), createVNode(_components.td, {
            children: "3 instances, unchanged"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Errors"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "Timeout expired"
            }), ", error 10928"]
          }), createVNode(_components.td, {
            children: "none"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "5,000 plates"
          }), createVNode(_components.td, {
            children: "1,100 sold in the first 40 minutes"
          }), createVNode(_components.td, {
            children: "sold out in 11 minutes"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule that makes this a design and not a lucky tweak: database load is now ", createVNode(_components.strong, {
        children: "hot keys × instances ÷ cache lifetime"
      }), ". Double the visitors and Azure SQL does the same work. Put twice as many dishes on sale and it does twice a very small amount."]
    }), "\n", createVNode(_components.p, {
      children: "It protects Redis too. Under the default OSS clustering policy each key lives on one shard, so a single hot key cannot be spread across the cluster. The in-process copy is what keeps that one shard at under one read a second."
    }), "\n", createVNode(_components.p, {
      children: "It also changes what scaling out does. At 12:07, every new App Service instance was another caller hammering the database. With the cache in front, a new instance adds one query every five minutes and a lot of memory that can answer on its own, so scaling out finally adds capacity."
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-when-the-price-or-stock-changes",
      children: "What happens when the price or stock changes?"
    }), "\n", createVNode(_components.p, {
      children: "Write the database, then delete the cache key, and never let checkout read the cache. Stock is different again: Redis holds a counter as a gate, and the database keeps the record."
    }), "\n", createVNode(_components.p, {
      children: "This is the question that should worry you most, and every restaurant partner asks it before a sale: “If I change the price during the sale, what will customers pay?”"
    }), "\n", createVNode(_components.p, {
      children: "If the honest answer is “whatever was in the cache”, you have a much bigger problem than a slow page. Price and stock get different treatment, because they break in different ways."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Price."
      }), " A partner can change the price from the restaurant dashboard at any time. The rule is: write the database first, then delete the cache entry. Delete, never update. If two updates race, an update can leave the older value in Redis. A delete only ever leaves “no value”, and the next read fetches the truth."]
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
      "data-language": "csharp",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "app."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "MapPut"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"/api/partner/items/{id}/price\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "async"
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
            children: "string"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " id, PriceChange change,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ICatalogWriter catalog, HybridCache cache, CancellationToken ct) ="
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " catalog."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "UpdatePriceAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(id, change.Price, ct);  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// 1. the source of truth"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " cache."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "RemoveAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "$\"item:"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "id"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", ct);            "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// 2. then drop the copy"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    return Results."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "NoContent"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "})."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "RequireAuthorization"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"PartnerOnly\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "RemoveAsync"
      }), " clears Redis and this instance’s memory. The other instances still hold their in-memory copy for up to ten seconds, which is why ", createVNode(_components.code, {
        children: "LocalCacheExpiration"
      }), " is ten seconds and not five minutes. For a price shown on a page, ten seconds is fine. For a price charged, it is not, so checkout never uses the cache. It runs its own query, ", createVNode(_components.code, {
        children: "SELECT Price FROM dbo.MenuItems WHERE Id = @id"
      }), ", and puts that number on the order."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow for a price change. Step 1, the partner changes the price with PUT /api/partner/items/biryani-99/price. Step 2, write Azure SQL first, because the database is the source of truth. Step 3, delete the Redis key; delete, do not update, and the next read rebuilds it. Step 4, other instances drop their L1 copy within 10 seconds, the L1 lifetime. Step 5, highlighted green, checkout re-reads the price, so the order uses the database price and never the cached one.",
          src: __4___images_price_change_redis_cache_invalidation_steps_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 5 — a price change, in the order the writes have to happen. The page may lag by ten seconds. The bill never does."
      })]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Stock."
      }), " “Plates left” is the one number everybody watches and everybody changes. You cannot cache it with a TTL, because it is wrong the moment the next order lands. You also do not want 2,200 requests a second queuing for one row. SQL Server can decrement a counter safely, but every buyer waits for the same row lock, and that lock queue becomes the next outage."]
    }), "\n", createVNode(_components.p, {
      children: "So Redis holds the counter as a gate, and the database holds the record:"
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
      "data-language": "csharp",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " left"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " redis."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "StringDecrementAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "$\"deal:"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "dealId"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ":left\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " (left "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " redis."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "StringIncrementAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "$\"deal:"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "dealId"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ":left\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// give it back"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    return"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Results."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Conflict"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { reason "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"sold_out\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " });"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// Redis said yes. The database still has the final word."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " orders."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "PlaceDealOrderAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(order, dealId, ct);"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Inside ", createVNode(_components.code, {
        children: "PlaceDealOrderAsync"
      }), ", in the same transaction as the order insert, SQL Server does the real claim. The ", createVNode(_components.code, {
        children: "WHERE"
      }), " clause makes it impossible to go below zero:"]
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
      "data-language": "sql",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "UPDATE"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " dbo"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Deals"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "SET"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    PlatesLeft "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " PlatesLeft "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "WHERE"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  Id "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " @dealId"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  AND"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  PlatesLeft "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "-- 0 rows affected: sold out, roll back the order"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "DECR"
      }), " is atomic, so two requests can never both take the last plate. Redis answers the question “is it worth trying?” in under a millisecond. The ", createVNode(_components.code, {
        children: "UPDATE"
      }), " is the record. Only the requests Redis let through ever reach that row, so it sees at most 5,000 claims in total instead of 2,200 a second, and a reconciliation job every minute compares the two counts. If they disagree, the database wins. The number on the dish page reads the same counter, rounded down to “fewer than 50 left”, because an exact count that changes forty times a second is noise to a customer anyway."]
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-if-redis-is-unavailable",
      children: "What happens if Redis is unavailable?"
    }), "\n", createVNode(_components.p, {
      children: "The site gets slower but stays correct, as long as Redis is a cache-aside speed-up and not a dependency. The last question in the room turns the whole fix around. Redis now sits between 400,000 people and the database. What if Redis goes down at 12:00?"
    }), "\n", createVNode(_components.p, {
      children: "If the cache is built as cache-aside, a Redis outage makes the site slower, not wrong. The data is still in the database. The danger is that “slower” means every request now goes to the database at once, which is the exact outage this article started with."
    }), "\n", createVNode(_components.p, {
      children: "Three settings keep it contained:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Short timeouts."
        }), " 500 ms on Redis calls. A request that waits five seconds for a dead cache has already failed."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The in-process copy."
        }), " ", createVNode(_components.code, {
          children: "HybridCache"
        }), "’s memory layer keeps serving hot keys for ten seconds while Redis is away, and on a sale day the hot keys are nearly all of the traffic."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A cap on database reads."
        }), " At most 40 queries per instance go to Azure SQL at once, well under its 800-worker limit even across eight instances. Anything beyond that gets a fast ", createVNode(_components.code, {
          children: "503"
        }), " with ", createVNode(_components.code, {
          children: "Retry-After"
        }), ", and the app shows “busy, retrying” instead of a spinner."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The cap sits inside the cache’s factory, not on the endpoint. Put it on the endpoint and it throttles cache hits too, which are the requests you most want to serve:"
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
      "data-language": "csharp",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "public"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " sealed"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " CatalogReader"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "IDbConnectionFactory"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " db"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") : "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ICatalogReader"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    private"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " static"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " readonly"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " SemaphoreSlim"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " DbSlots"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " new"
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
            children: "40"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// per instance"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    public"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " async"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Task"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ItemPage"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "?> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetItemPageAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "string"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " id"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "CancellationToken"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " ct"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        if"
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
            children: "!await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " DbSlots."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "WaitAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(TimeSpan."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "FromMilliseconds"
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
            children: "250"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "), ct))"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "            throw"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " DatabaseBusyException"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// mapped to 503 + Retry-After: 2"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        try"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "return"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " await"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " QueryItemPageAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(id, ct); }   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// the SELECT from earlier"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        finally"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { DbSlots."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Release"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(); }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "}"
          })
        })]
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Flowchart for a dish page request when Redis may be unavailable. First decision: an in-process L1 copy under 10 seconds old? Yes serves from memory. No leads to the second decision: does Redis answer within 500 ms? Yes serves from Redis. No, or a timeout, leads to the third decision: is a database slot free, with a maximum of 40 reads per instance? Yes queries Azure SQL, fills L1 and returns, slower but still correct. No, drawn as a red dashed branch, returns 503 with Retry-After of 2 seconds and the app shows \"Busy, retrying\", with a note that the database stays up and a few users wait two seconds.",
          src: __5___images_redis_unavailable_fallback_flowchart_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 6 — Redis is a speed-up, not a dependency. When it goes away, the request steps down one layer at a time instead of falling straight onto the database."
      })]
    }), "\n", createVNode(_components.p, {
      children: "Test it before any sale by rebooting the Redis instance in the middle of a load test. In this setup the p95 goes from 180 ms to 1.4 seconds for about forty seconds, no errors reach the database, and nobody files a ticket. A restart is also the realistic failure: patching and scaling operations briefly drop connections, so this path runs in production whether you plan for it or not."
    }), "\n", createVNode(_components.h2, {
      id: "why-the-obvious-fixes-were-wrong",
      children: "Why the obvious fixes were wrong"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Scale out App Service.”"
        }), " It gave the repeated work more paths into the database. Eight instances were slower than three."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Scale the database up.”"
        }), " 32 vCores worked, at the price of paying for the same answer 2,200 times a second."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Raise Max Pool Size on the connection string.”"
        }), " More connections per instance only reach the 800-worker limit sooner."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Put everything in Redis.”"
        }), " Including the cart and the checkout price. Every one of those needs invalidation logic, and each one is a new way to charge someone the wrong amount."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Make the Redis TTL one hour.”"
        }), " Fewer misses, but a price change stays wrong on the page for an hour, and every partner call becomes a support ticket."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Update the cached value when the price changes.”"
        }), " Two racing updates leave the older price in Redis. Delete the key instead."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-guardrail-two-queries-and-one-rehearsal",
      children: "The guardrail: two queries and one rehearsal"
    }), "\n", createVNode(_components.p, {
      children: "The first query counts SQL calls per dish page request, from Application Insights. With the cache working, it sits well below 0.1. An alert fires above 0.5, which catches a cache that stopped working, before the next sale does:"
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
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "let"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#6CB6FF"
            },
            children: " pages "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "= requests"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    | "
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
            children: " timestamp > "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "ago"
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
            children: "15m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "and"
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
            children: "has"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"/api/items/\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    | "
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
            children: " pages = "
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
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "dependencies"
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
            children: " timestamp > "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "ago"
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
            children: "15m"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "and"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " type == "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"SQL\""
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
            children: " dbCalls = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "count()"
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
            children: " pages = "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "toscalar"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(pages)"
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
            children: " callsPerPage = "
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
            children: "1.0"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " * dbCalls / pages, "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "2"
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
      children: "The second one asks the database directly. Query Store keeps execution counts per interval, so this shows whether the dish page query is running at cache-miss rates or at traffic rates. A few hundred executions an hour is the cache doing its job. Hundreds of thousands means it is not:"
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
      "data-language": "sql",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "SELECT"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " TOP"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "5"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    q"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_id"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    SUM"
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
            children: "rs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "count_executions"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")      "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " executions_last_hour,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    AVG"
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
            children: "rs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "avg_cpu_time"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "/"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1000"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " avg_cpu_ms,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    MAX"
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
            children: "qt"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_sql_text"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")        "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " query_text"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "FROM"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_store_runtime_stats"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "          AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " rs"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "JOIN"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_store_runtime_stats_interval"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " i  "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ON"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " i"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "runtime_stats_interval_id"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " rs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "runtime_stats_interval_id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "JOIN"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_store_plan"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "                   AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " pl "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ON"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " pl"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "plan_id"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " rs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "plan_id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "JOIN"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_store_query"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "                  AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " q  "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ON"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " q"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_id"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " pl"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "JOIN"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_store_query_text"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "             AS"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " qt "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ON"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " qt"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_text_id"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " q"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_text_id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "WHERE"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " i"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "start_time"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " >"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " DATEADD"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "hour"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-"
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
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "SYSUTCDATETIME"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "())"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "GROUP BY"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " q"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "query_id"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "ORDER BY"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " executions_last_hour "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "DESC"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The rehearsal matters more. Before every flash sale, an Azure Load Testing run replays the push notification: 2,500 requests a second to one item, ramping up in thirty seconds, with a Redis reboot halfway through. If the p95 stays under a second and Azure SQL CPU stays under 50%, marketing gets the go-ahead to send the push."
    }), "\n", createVNode(_components.h2, {
      id: "system-design-interview-questions-from-this-incident",
      children: "System design interview questions from this incident"
    }), "\n", createVNode(_components.p, {
      children: "These come up in real interviews, usually phrased around Amazon or Flipkart. Each one is a section of this article."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A million users open the same product page in one minute. What do you cache, and for how long?"
        }), " They want to hear you split the page into shared data and money data, not “add Redis”."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "What is a cache stampede, and how do you prevent it?"
        }), " One key expires, every waiting request misses at once. Single-flight per key, a small in-process cache, and staggered TTLs."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A seller changes the price. How does the new price reach users, and what guarantees the customer is charged correctly?"
        }), " Write the database, delete the key, and never use the cached price at checkout."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "How do you sell exactly 5,000 units without overselling when 50,000 people click Buy?"
        }), " Atomic decrement as a gate, the database as the record, and reconciliation between them."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Your Redis cluster goes down during the sale. What happens?"
        }), " Short timeouts, in-memory fallback, and a cap on database concurrency, so a cache outage does not become a database outage."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Your cache hit ratio is 99% but the site is still slow. Where do you look?"
        }), " The 1% might be the expensive path, the hot key might sit on one Redis shard, or the slow part might not be data at all."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one-not-after-the-sale",
      children: "What to do on day one, not after the sale"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Put ", createVNode(_components.code, {
          children: "HybridCache"
        }), " in front of every read-heavy public endpoint before the first sale, not after it."]
      }), "\n", createVNode(_components.li, {
        children: "Decide, per field, whether it may be cached, and write that down beside the DTO. Price and stock needed the most care, and they were the ones nobody had thought about."
      }), "\n", createVNode(_components.li, {
        children: "Set Redis timeouts in the first commit. The five-second default is a trap you only find under load."
      }), "\n", createVNode(_components.li, {
        children: "Load test the push notification, not the average day. Average traffic never breaks anything."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A flash sale is the same read repeated, so cache the read, not the traffic."
      }), "\n", createVNode(_components.li, {
        children: "Use Azure Managed Redis for shared, read-heavy data that can be seconds old."
      }), "\n", createVNode(_components.li, {
        children: "Keep the price you charge, the cart and the only copy of anything in the database."
      }), "\n", createVNode(_components.li, {
        children: "On a change, write the database and delete the key. Never update it."
      }), "\n", createVNode(_components.li, {
        children: "Let one request per key rebuild a miss, and cap database reads so a Redis outage stays small."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-second-sale",
      children: "The second sale"
    }), "\n", createVNode(_components.p, {
      children: "Three weeks later, the second flash deal runs with the cache in place. Same biryani, same ₹99, same push to the same 400,000 people."
    }), "\n", createVNode(_components.p, {
      children: ["At 12:11 the restaurant partner sends another screenshot. It says ", createVNode(_components.strong, {
        children: "SOLD OUT"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "The dish page stays under 200 ms the whole time, and the Azure SQL CPU graph barely moves. Nobody bought a bigger database. The API just stopped asking it the same question 2,200 times a second."
    }), "\n", createVNode(_components.p, {
      children: "The grey boxes where the photos should have been are the other half of that afternoon, and they are next in this series."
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

const url = "src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/azure-managed-redis-flash-sale.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/azure-managed-redis-flash-sale.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-production-issues/azure-managed-redis-flash-sale/azure-managed-redis-flash-sale.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
