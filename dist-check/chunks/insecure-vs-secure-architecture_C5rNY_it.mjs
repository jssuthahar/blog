import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_insecure_vs_secure_side_by_side_png__ = new Proxy({"src":"/_astro/insecure-vs-secure-side-by-side.CX6o3O_M.png","width":1898,"height":1032,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/insecure-vs-secure-architecture/images/insecure-vs-secure-side-by-side.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/insecure-vs-secure-architecture/images/insecure-vs-secure-side-by-side.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Insecure vs Secure: The Same Mobile App, Two Azure Architectures",
  "seoTitle": "Insecure vs Secure Mobile App Architecture",
  "description": "Both architectures work perfectly for a real customer. They only differ at six moments — and one of the two designs cannot be patched, only rebuilt.",
  "highlight": "An app that talks straight to Azure SQL and an app that goes through Front Door and your own API look identical to a customer — 40ms versus 52ms. The difference is that every security fix in the first design is an app store release measured in days, and in the second it is a server-side change you make in minutes.",
  "publishedAt": "2026-10-14T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Software Architecture", "System Design", "Azure SQL", "Azure Front Door", "Mobile Security"],
  "series": "azure-mobile-security",
  "seriesOrder": 9,
  "cover": "./images/insecure-vs-secure-architecture-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"Same app, two architectures\" and the line \"Both work on day one. Only one can be patched.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"App to database, a connection string inside\", an arrow labelled \"day 30\" to a red box reading \"Every fix is an app release, days, behind a review\", and an arrow labelled \"rebuilt\" to a green box reading \"App to API to private SQL, every fix is a server change\".",
  "draft": false,
  "faq": [{
    "q": "Is it safe for a mobile app to connect directly to Azure SQL?",
    "a": "No. To connect directly, the app has to carry a connection string with credentials, and the database has to be reachable from the internet. Anyone who unzips the app gets both. The app should call your own API, and the database should have public network access disabled."
  }, {
    "q": "Why does an insecure app-to-database architecture ship in the first place?",
    "a": "It is not laziness — it is genuinely the fastest way to a working prototype. Mobile SDKs make direct database access easy, there are fewer moving parts, and nothing feels wrong while you are building. The cost shows up later, as an architecture change rather than a bug fix."
  }, {
    "q": "How do you migrate from direct database access to an API-fronted architecture without downtime?",
    "a": "Stand up an API that initially just proxies the same queries, ship an app version that uses it while leaving the old path working, add authentication and then owner checks, and only once enough users have updated, turn off public network access on the database. That last step is what actually closes the hole."
  }, {
    "q": "What is the real cost difference between an insecure and a secure mobile architecture?",
    "a": "Not performance — a real customer request is within a few milliseconds in both. The real cost is how fast you can respond: in the insecure design every security fix needs an app store release gated by a reviewer, while in the secure design every fix is a server-side change under your control."
  }],
  "quiz": [{
    "q": "A mobile app connects straight to Azure SQL with a connection string. What does someone who unzips the app get?",
    "options": ["A token that expires in an hour for one user", "Nothing, because the connection string is compiled", "Only the server name", "Working database credentials, the same ones every installed copy uses"],
    "answer": "D",
    "explain": "Direct access means the app carries credentials and the database must be reachable from the internet. To the database, the attacker's login looks completely legitimate. In the secure design the app holds only a short-lived user token.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "What is the real cost difference between the two architectures?",
    "options": ["The secure design is far slower for customers", "The secure design needs a premium SQL tier", "Response time to incidents: app releases in days versus server changes in minutes", "The insecure design can't scale"],
    "answer": "C",
    "explain": "A real customer request takes 40 ms in one design and 52 ms in the other, and nobody notices. The difference is that every fix in the insecure design is an app store release gated by a reviewer, and in the secure one it's a server-side change you control.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }, {
    "q": "In a staged migration away from direct database access, which step actually closes the hole?",
    "options": ["Standing up an API that proxies the same queries", "Turning off public network access on the database, once enough users have updated", "Shipping an app version that calls the API", "Adding owner checks"],
    "answer": "B",
    "explain": "Proxy first, ship the new app, add authentication and owner checks. The hole stays open until public access is disabled, and that can only happen after the new app has rolled out widely. That wait is why doing it before launch is cheaper.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }, {
    "q": "Why is there nowhere to put an owner check in the app-to-database design?",
    "options": ["There is no API between the app and the database to enforce it", "Azure SQL doesn't support WHERE clauses", "Owner checks need Cosmos DB", "Owner checks only run in Front Door"],
    "answer": "A",
    "explain": "The owner check is a WHERE clause in your API that filters by the user ID in the token. With no API in the path, the client queries the database itself, so there is no trusted place to write that rule.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "Why does the insecure design ship so often in the first place?",
    "options": ["Teams don't know about APIs", "Azure blocks APIs on the free tier", "Direct access is required for offline support", "It's honestly the fastest way to a working prototype, and nothing feels wrong while building"],
    "answer": "D",
    "explain": "It isn't laziness. Mobile SDKs make direct database access easy and there are fewer moving parts. The cost arrives later, as an architecture change rather than a bug fix.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-do-the-two-architectures-look-like",
    "text": "What do the two architectures look like?"
  }, {
    "depth": 2,
    "slug": "where-the-two-designs-differ",
    "text": "Where the two designs differ"
  }, {
    "depth": 2,
    "slug": "the-real-cost-of-the-insecure-design",
    "text": "The real cost of the insecure design"
  }, {
    "depth": 2,
    "slug": "why-the-first-design-is-so-common",
    "text": "Why the first design is so common"
  }, {
    "depth": 2,
    "slug": "how-do-you-migrate-without-a-big-bang-rewrite",
    "text": "How do you migrate without a big-bang rewrite?"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "official-documentation",
    "text": "Official documentation"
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
    li: "li",
    ol: "ol",
    p: "p",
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
      children: "Same food delivery app. Same customers. Same Azure SQL database. Built two ways: an insecure architecture and a secure one."
    }), "\n", createVNode(_components.p, {
      children: "On launch day, both versions work perfectly. That’s the whole problem — nothing tells you which one you built until something goes wrong."
    }), "\n", createVNode(_components.h2, {
      id: "what-do-the-two-architectures-look-like",
      children: "What do the two architectures look like?"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Before"
      }), " — the app talks straight to the database. It carries a connection string and queries Azure SQL itself. It’s fast, it’s simple, and it works, which is exactly why it ships."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "After"
      }), " — the app goes through Azure Front Door to your own API, and your API talks to a database that has no public address at all."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two columns. Left, in red, \"Before: simple, but wide open\": your app carries the database password inside it, and Azure SQL sits on the internet, so anyone with that password can log straight in. Right, \"After: one extra hop, far safer\": your app carries only a one-hour pass, Front Door with WAF throws away junk and attack traffic, your API checks who you are and only returns your own orders, and Azure SQL, in green, is private with no internet address.",
          src: __0___images_insecure_vs_secure_side_by_side_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same app built two ways. The left is shorter, which is exactly why it ships."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "where-the-two-designs-differ",
      children: "Where the two designs differ"
    }), "\n", createVNode(_components.p, {
      children: "At six moments. For the first, you genuinely can’t tell them apart. By the sixth, one of them can’t be fixed without rebuilding it."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Moment"
          }), createVNode(_components.th, {
            children: "Before (app → database)"
          }), createVNode(_components.th, {
            children: "After (app → API → private SQL)"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1. A real customer orders"
          }), createVNode(_components.td, {
            children: "40ms"
          }), createVNode(_components.td, {
            children: "52ms — nobody notices"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "2. Someone unzips the app"
          }), createVNode(_components.td, {
            children: "Finds a connection string with a password"
          }), createVNode(_components.td, {
            children: "Finds a token that expires in an hour, for one user"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "3. He connects to the database directly"
          }), createVNode(_components.td, {
            children: "It answers — he has valid credentials"
          }), createVNode(_components.td, {
            children: "No address to connect to"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "4. He asks for someone else’s order"
          }), createVNode(_components.td, {
            children: "Nowhere to put an owner check"
          }), createVNode(_components.td, {
            children: "API filters by the user id in the token"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "5. You rotate the secret"
          }), createVNode(_components.td, {
            children: "New build, store review, broken old installs"
          }), createVNode(_components.td, {
            children: "One command, nobody notices"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "6. You need to change anything"
          }), createVNode(_components.td, {
            children: "An app release, measured in days"
          }), createVNode(_components.td, {
            children: "A server change, measured in minutes"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Moment 3"
      }), " is the one that surprises people. From the database’s point of view, the attacker’s login is completely legitimate — he’s using the same credentials as every installed copy. In the “after” design, ", createVNode(_components.code, {
        children: "publicNetworkAccess"
      }), " is ", createVNode(_components.code, {
        children: "Disabled"
      }), " and the server isn’t on the internet at all."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Moment 4"
      }), " is the bug that sits at number one on the OWASP API Security Top 10. The fix is a ", createVNode(_components.code, {
        children: "WHERE"
      }), " clause in your API, covered in ", createVNode(_components.a, {
        href: "../azure-mobile-app-layers",
        children: "the full request-flow post"
      }), ". In the “before” design there’s no API, so there’s nowhere to write it."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Moment 5"
      }), " gets its own post: ", createVNode(_components.a, {
        href: "../hardcoded-key-blast-radius",
        children: "what really happens when you hardcode a key"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "the-real-cost-of-the-insecure-design",
      children: "The real cost of the insecure design"
    }), "\n", createVNode(_components.p, {
      children: ["Response time. In the “before” design, every security fix is an app release, so your response to ", createVNode(_components.em, {
        children: "any"
      }), " incident is measured in days and gated by a store reviewer you don’t control. In the “after” design, every fix is a server-side change you can ship before lunch."]
    }), "\n", createVNode(_components.h2, {
      id: "why-the-first-design-is-so-common",
      children: "Why the first design is so common"
    }), "\n", createVNode(_components.p, {
      children: "It isn’t laziness. Direct database access is honestly the fastest path to a working prototype, mobile SDKs make it easy, and nothing about it feels wrong while you’re building. The bill arrives later, and it arrives as an architecture change instead of a bug fix."
    }), "\n", createVNode(_components.h2, {
      id: "how-do-you-migrate-without-a-big-bang-rewrite",
      children: "How do you migrate without a big-bang rewrite?"
    }), "\n", createVNode(_components.p, {
      children: "You don’t have to do it in one go:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "Stand up an API in front, even if at first it only proxies the same queries."
      }), "\n", createVNode(_components.li, {
        children: "Ship an app version that calls the API. Leave the old path working."
      }), "\n", createVNode(_components.li, {
        children: "Add authentication, then owner checks."
      }), "\n", createVNode(_components.li, {
        children: "When enough users have updated, turn off public network access on the database."
      }), "\n"]
    }), "\n", createVNode($$Callout, {
      type: "note",
      children: createVNode(_components.p, {
        children: "Step 4 is the one that actually closes the hole, and it can only happen after step 2 has rolled out widely. That waiting period is why doing this before launch is so much cheaper than doing it after."
      })
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Both architectures behave the same for a legitimate request; they only diverge at failure and change moments."
      }), "\n", createVNode(_components.li, {
        children: "Direct database access is a reasonable prototype — the mistake is launching with it."
      }), "\n", createVNode(_components.li, {
        children: "Migrate in stages: proxy first, add auth and owner checks, close the database’s public access last."
      }), "\n", createVNode(_components.li, {
        children: "The ongoing cost of the insecure design is response time: every fix waits on an app store review."
      }), "\n", createVNode(_components.li, {
        children: "The secure design costs more up front; the insecure one costs more later, repeatedly, at the worst possible moment."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "official-documentation",
      children: "Official documentation"
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/api-management/api-management-key-concepts",
        children: "Azure API Management key concepts"
      }), " and ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/overview",
        children: "managed identities"
      }), "."]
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

const url = "src/content/blog/azure-mobile-security/insecure-vs-secure-architecture/insecure-vs-secure-architecture.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/insecure-vs-secure-architecture/insecure-vs-secure-architecture.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/insecure-vs-secure-architecture/insecure-vs-secure-architecture.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
