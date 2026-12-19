import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_five_findings_fix_order_png__ = new Proxy({"src":"/_astro/five-findings-fix-order.Z-fNSGHX.png","width":1218,"height":1330,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/mobile-app-five-vulnerabilities/images/five-findings-fix-order.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/mobile-app-five-vulnerabilities/images/five-findings-fix-order.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Five Mobile App Security Vulnerabilities a Scan Finds — and Nobody Chose",
  "seoTitle": "Five Mobile App Security Vulnerabilities",
  "description": "A security scan on a perfectly working mobile app turns up five findings. Every one is a default or a testing leftover, not a mistake — here is the fix for each.",
  "highlight": "The five most common mobile app findings are a secret in the package, a token in plain storage, an endpoint with no auth, a disabled TLS check and unused permissions. Fix the open endpoint first — it is the only one that needs no access to the phone or the network. curl and a URL reach it from anywhere.",
  "publishedAt": "2026-10-22T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Mobile Security", "OWASP", "App Security", "Android", "iOS", ".NET MAUI"],
  "series": "azure-mobile-security",
  "seriesOrder": 5,
  "cover": "./images/mobile-app-five-vulnerabilities-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"Five findings, no mistakes\" and the line \"Every one is a default or a testing leftover.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"A working app, one scan, five findings\", an arrow labelled \"the scan\" to a red box reading \"An endpoint with no auth, reachable with curl\", and an arrow labelled \"the order\" to a green box reading \"Fix that one first, then the other four\".",
  "draft": false,
  "faq": [{
    "q": "What are the most common mobile app security vulnerabilities?",
    "a": "Five show up again and again: an API key or secret inside the app package, the session token stored in plain storage, a backend endpoint with no authentication, TLS certificate checking disabled after testing, and permissions the app never actually uses. Almost all of them are defaults or testing leftovers rather than deliberate choices."
  }, {
    "q": "Which mobile app security finding should be fixed first?",
    "a": "An endpoint with no authentication, because it is the only common finding that needs no access to the phone or the local network. A secret in the package, a token in plain storage and a disabled TLS check need the app or the same network. An open endpoint is reachable from anywhere with curl, and bots already scan for it."
  }, {
    "q": "What is the difference between SharedPreferences/UserDefaults and secure storage on mobile?",
    "a": "SharedPreferences on Android and UserDefaults on iOS are plain files, readable on a rooted or jailbroken device and from a device backup. Android Keystore, iOS Keychain and — in .NET MAUI — the SecureStorage API store values encrypted and tied to the device. In MAUI, Preferences is one word away from SecureStorage and very different."
  }, {
    "q": "Why does an app end up with unused permissions like contacts, camera or location?",
    "a": "Usually they were copied in from a starter template or tutorial and never removed. Unused permissions lower install rates, fail store review more often, and widen what an attacker gains if the app is compromised. Delete every permission, then add back only the ones that break something."
  }],
  "quiz": [{
    "q": "A scan finds five issues. Which one should you fix first?",
    "options": ["The secret in the app package", "The token in plain storage", "Unused permissions", "The backend endpoint with no authentication"],
    "answer": "D",
    "explain": "An open endpoint is the only finding that needs no access to the phone or the network. curl and a URL reach it from anywhere, and bots already scan for it. The others need your app, your phone or your Wi-Fi.",
    "exam": "SC-500",
    "skill": "Manage and monitor security posture"
  }, {
    "q": "In .NET MAUI, which API should store the session token?",
    "options": ["Preferences", "SecureStorage", "A JSON file in AppDataDirectory", "Application.Current.Properties"],
    "answer": "B",
    "explain": "SecureStorage uses the Android Keystore and the iOS Keychain. Preferences, like SharedPreferences and UserDefaults, writes plain files that are readable on a rooted phone or from a backup. They are one word apart and very different.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "TLS certificate checking was switched off to test against a self-signed local server, and it shipped. What is the fix?",
    "options": ["Pin the self-signed certificate in production", "Switch to HTTP for testing", "Remove the override and wrap any dev-only handler in #if DEBUG", "Add a VPN"],
    "answer": "C",
    "explain": "With the check disabled, anyone on the same coffee-shop Wi-Fi can read every request. Wrapping the dev handler in #if DEBUG means it can't end up in a release build.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "Which ASP.NET Core setting makes a forgotten /debug route fail closed instead of open?",
    "options": ["A fallback authorization policy that requires an authenticated user", "UseHttpsRedirection", "AllowAnonymous on the route", "AddCors with a strict policy"],
    "answer": "A",
    "explain": "SetFallbackPolicy with RequireAuthenticatedUser makes authorization the default, so a route has to opt out explicitly. A route nobody remembers stays protected.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "The app requests contacts, camera and location, but never uses them. What does the article recommend?",
    "options": ["Keep them in case a future feature needs them", "Hide them behind a settings toggle", "Ask the user at first launch", "Delete every permission, then add back only the ones that break something"],
    "answer": "D",
    "explain": "These usually come from a starter template. They lower install rates, fail store review more often, and widen what an attacker gets if the app is compromised.",
    "exam": "SC-900",
    "skill": "Describe the concepts of security, compliance, and identity"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-are-the-five-findings",
    "text": "What are the five findings?"
  }, {
    "depth": 2,
    "slug": "1-a-secret-in-the-app-package",
    "text": "1. A secret in the app package"
  }, {
    "depth": 2,
    "slug": "2-the-session-token-in-plain-storage",
    "text": "2. The session token in plain storage"
  }, {
    "depth": 2,
    "slug": "3-an-endpoint-with-no-auth",
    "text": "3. An endpoint with no auth"
  }, {
    "depth": 2,
    "slug": "4-tls-certificate-checking-disabled",
    "text": "4. TLS certificate checking disabled"
  }, {
    "depth": 2,
    "slug": "5-permissions-the-app-never-uses",
    "text": "5. Permissions the app never uses"
  }, {
    "depth": 2,
    "slug": "which-one-should-you-fix-first",
    "text": "Which one should you fix first?"
  }, {
    "depth": 2,
    "slug": "how-to-check-your-own-app-today",
    "text": "How to check your own app today"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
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
      children: "The app works. Customers are ordering. Reviews are fine. Then somebody runs a security scan, and the report comes back with five findings."
    }), "\n", createVNode(_components.p, {
      children: "Here’s the uncomfortable bit: nobody on the team made a mistake. Every one of these is a default, a leftover from testing, or a line copied from a sample. None of them would survive a code review, because nobody ever wrote them on purpose."
    }), "\n", createVNode(_components.h2, {
      id: "what-are-the-five-findings",
      children: "What are the five findings?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "#"
          }), createVNode(_components.th, {
            children: "Finding"
          }), createVNode(_components.th, {
            children: "Severity"
          }), createVNode(_components.th, {
            children: "What an attacker needs"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: "Secret in the app package"
          }), createVNode(_components.td, {
            children: "High"
          }), createVNode(_components.td, {
            children: "A copy of your app"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "Session token in plain storage"
          }), createVNode(_components.td, {
            children: "High"
          }), createVNode(_components.td, {
            children: "The phone, rooted, or a backup"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "Endpoint with no auth"
          }), createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Critical"
            })
          }), createVNode(_components.td, {
            children: "curl and a URL"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "4"
          }), createVNode(_components.td, {
            children: "TLS certificate check disabled"
          }), createVNode(_components.td, {
            children: "High"
          }), createVNode(_components.td, {
            children: "The same coffee-shop wifi"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "5"
          }), createVNode(_components.td, {
            children: "Permissions the app never uses"
          }), createVNode(_components.td, {
            children: "Medium"
          }), createVNode(_components.td, {
            children: "A compromise of the app first"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "1-a-secret-in-the-app-package",
      children: "1. A secret in the app package"
    }), "\n", createVNode(_components.p, {
      children: ["An API key in ", createVNode(_components.code, {
        children: "strings.xml"
      }), ", ", createVNode(_components.code, {
        children: "Info.plist"
      }), ", a ", createVNode(_components.code, {
        children: ".env"
      }), " bundled into assets, or a constant in your code. An ", createVNode(_components.code, {
        children: ".apk"
      }), " or ", createVNode(_components.code, {
        children: ".ipa"
      }), " is a zip file; anything inside is public."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Fix:"
      }), " the app holds a short-lived user token, your API holds the keys, and Key Vault holds them at rest. The full walkthrough is ", createVNode(_components.a, {
        href: "../mobile-secret-in-apk",
        children: "the first post in this series"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "2-the-session-token-in-plain-storage",
      children: "2. The session token in plain storage"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "SharedPreferences"
      }), " and ", createVNode(_components.code, {
        children: "UserDefaults"
      }), " are plain files. On a rooted or jailbroken phone — or straight out of a device backup — they’re readable."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Fix:"
      }), " Android Keystore or ", createVNode(_components.code, {
        children: "EncryptedSharedPreferences"
      }), ", and the iOS Keychain. In .NET MAUI, use ", createVNode(_components.code, {
        children: "SecureStorage"
      }), ", not ", createVNode(_components.code, {
        children: "Preferences"
      }), ". They’re one word apart and completely different."]
    }), "\n", createVNode(_components.h2, {
      id: "3-an-endpoint-with-no-auth",
      children: "3. An endpoint with no auth"
    }), "\n", createVNode(_components.p, {
      children: ["Usually ", createVNode(_components.code, {
        children: "/admin"
      }), ", a ", createVNode(_components.code, {
        children: "/health"
      }), " route that happily returns config, ", createVNode(_components.code, {
        children: "/debug"
      }), ", or an internal route someone added to test and never locked down."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Fix:"
      }), " make authorization the default and opt ", createVNode(_components.em, {
        children: "out"
      }), " explicitly, not the other way round:"]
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
            children: "builder.Services."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AddAuthorizationBuilder"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "SetFallbackPolicy"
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
            children: " AuthorizationPolicyBuilder"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        ."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "RequireAuthenticatedUser"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Build"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Now a route you forget about fails closed instead of open."
    }), "\n", createVNode(_components.h2, {
      id: "4-tls-certificate-checking-disabled",
      children: "4. TLS certificate checking disabled"
    }), "\n", createVNode(_components.p, {
      children: "Someone switched it off to test against a local server with a self-signed cert, and it shipped. Every request is now readable by anyone on the same network."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Fix:"
      }), " remove the override. Wrap any dev-only handler in ", createVNode(_components.code, {
        children: "#if DEBUG"
      }), " so it physically can’t end up in a release build."]
    }), "\n", createVNode(_components.h2, {
      id: "5-permissions-the-app-never-uses",
      children: "5. Permissions the app never uses"
    }), "\n", createVNode(_components.p, {
      children: "Contacts, location, camera, storage — copied in from a tutorial. They lower install rates, fail store review more often, and widen what an attacker gets if the app is ever compromised."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Fix:"
      }), " delete every permission, then add back only the ones that break."]
    }), "\n", createVNode(_components.h2, {
      id: "which-one-should-you-fix-first",
      children: "Which one should you fix first?"
    }), "\n", createVNode(_components.p, {
      children: ["Number 3, and it isn’t close. Findings 1, 2 and 4 need somebody to have your app, your phone or your network. An endpoint with no auth needs nothing — it’s reachable from anywhere on earth right now, and bots are already scanning for it (see ", createVNode(_components.a, {
        href: "../ai-bot-attacks-mobile-app",
        children: "the post on automated attacks"
      }), ")."]
    }), "\n", createVNode(_components.p, {
      children: "After that, I’d go by how little the attacker needs:"
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Five findings in fix order, each with who can attack. 1, in red, fix first: an API route with no lock, attackable by anyone on the internet with the URL. 2, a key inside the app, attackable by anyone who downloads and unzips it. 3, the HTTPS security check turned off, attackable by someone on the same wifi. 4, the login token saved in a plain file, attackable by someone holding the phone or its backup. 5, permissions the app does not use, which only help someone who has already broken in. A green box reads \"Fix in this order: least access needed first.\"",
          src: __0___images_five_findings_fix_order_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — a practical fix order: whatever the attacker can reach with the least access goes first."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-to-check-your-own-app-today",
      children: "How to check your own app today"
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A 20-minute self-scan",
      children: createVNode(_components.ul, {
        children: ["\n", createVNode(_components.li, {
          children: ["Unzip your APK and grep it for ", createVNode(_components.code, {
            children: "key"
          }), ", ", createVNode(_components.code, {
            children: "secret"
          }), ", ", createVNode(_components.code, {
            children: "password"
          }), ", ", createVNode(_components.code, {
            children: "Bearer"
          }), " and ", createVNode(_components.code, {
            children: "http://"
          }), "."]
        }), "\n", createVNode(_components.li, {
          children: "Sign in, then look at what the app wrote to disk."
        }), "\n", createVNode(_components.li, {
          children: "List your API routes and mark which ones require a token."
        }), "\n", createVNode(_components.li, {
          children: "Diff the permissions in your manifest against the ones your code actually calls."
        }), "\n"]
      })
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "The five common findings are defaults or testing leftovers, which is exactly why they reach production."
      }), "\n", createVNode(_components.li, {
        children: "An unauthenticated endpoint is the top priority because exploiting it needs no access to the device or network."
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "SharedPreferences"
        }), " and ", createVNode(_components.code, {
          children: "UserDefaults"
        }), " aren’t secure storage — use Keystore/Keychain, or ", createVNode(_components.code, {
          children: "SecureStorage"
        }), " in .NET MAUI."]
      }), "\n", createVNode(_components.li, {
        children: "A fallback authorization policy makes a forgotten route fail closed."
      }), "\n", createVNode(_components.li, {
        children: "Audit manifest permissions against what the app really uses, and remove the rest."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/dotnet/maui/platform-integration/storage/secure-storage",
        children: ".NET MAUI secure storage"
      }), " and ", createVNode(_components.a, {
        href: "https://owasp.org/www-project-mobile-top-10/",
        children: "the OWASP Mobile Top 10"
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

const url = "src/content/blog/azure-mobile-security/mobile-app-five-vulnerabilities/mobile-app-five-vulnerabilities.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/mobile-app-five-vulnerabilities/mobile-app-five-vulnerabilities.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/mobile-app-five-vulnerabilities/mobile-app-five-vulnerabilities.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
