import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_five_steps_beginner_png__ = new Proxy({"src":"/_astro/five-steps-beginner.n8wDvzHE.png","width":1246,"height":1386,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-mobile-api-five-steps/images/five-steps-beginner.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-mobile-api-five-steps/images/five-steps-beginner.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Secure a Mobile API in Five Steps: The Order Is the Whole Point",
  "seoTitle": "Secure a Mobile API in Five Steps",
  "description": "HTTPS, authentication, authorization, secrets, then monitoring — five layers for a mobile API on Azure, and why doing them out of order defeats the point.",
  "highlight": "Secure a mobile API on Azure in this order: HTTPS only, authentication with Entra ID, authorization in your own code, secrets in Key Vault, then monitoring. You can add monitoring last. You cannot add HTTPS last — everything you build in the meantime travels in the clear.",
  "publishedAt": "2026-10-20T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "ASP.NET Core", "API Security", "Microsoft Entra ID", "Azure Key Vault", "Application Insights"],
  "series": "azure-mobile-security",
  "seriesOrder": 6,
  "cover": "./images/secure-mobile-api-five-steps-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"Five steps, in this order\" and the line \"Secure a mobile API on Azure. The order carries the value.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"HTTPS only, then who are you\", an arrow labelled \"then\" to an amber box reading \"Then what may you do, an owner check\", and an arrow labelled \"last\" to a green box reading \"Secrets, then monitoring, you find out in an hour\".",
  "draft": false,
  "faq": [{
    "q": "What are the steps to secure a mobile API on Azure?",
    "a": "Five, in order: enforce HTTPS only at the platform level, authenticate callers with Microsoft Entra ID tokens, authorize every request in your own code (for example, filtering to rows the caller owns), keep secrets in Azure Key Vault behind a managed identity, and monitor with Application Insights and Defender for Cloud."
  }, {
    "q": "Is redirecting HTTP to HTTPS enough for a mobile API?",
    "a": "No. A redirect still lets the first request go out in the clear, and on a mobile app that first request often carries the token. Turn HTTPS Only on and set a minimum TLS version at the platform level, then add HSTS, rather than relying on an application redirect alone."
  }, {
    "q": "What is the difference between authentication and authorization in an API?",
    "a": "Authentication answers \"who are you\" — Microsoft Entra ID issues a token and your API validates its signature, issuer and audience. Authorization answers \"what may you do\", and is enforced in your own code, typically by filtering a query to rows the caller owns."
  }, {
    "q": "Why does secrets management come after authentication and authorization?",
    "a": "HTTPS, authentication and authorization are what an attacker has to get through to reach data at all, so they close off access first. Secrets management decides how much damage a separate failure causes, and monitoring decides how quickly you find out — both matter, but neither blocks an attacker on its own."
  }],
  "quiz": [{
    "q": "What is the right order for the five security layers of a new mobile API?",
    "options": ["Monitoring, secrets, HTTPS, authentication, authorization", "HTTPS only, authentication, authorization, secrets, monitoring", "Authentication, monitoring, HTTPS, secrets, authorization", "Secrets, authorization, authentication, HTTPS, monitoring"],
    "answer": "B",
    "explain": "Steps 1 to 3 are the doors an attacker walks through. Secrets decide how bad a separate failure is, and monitoring decides how fast you find out. You can add monitoring last. You can't add HTTPS last, because everything before it travels in the clear.",
    "exam": "AZ-305",
    "skill": "Design identity, governance, and monitoring solutions"
  }, {
    "q": "Why isn't an HTTP-to-HTTPS redirect enough for a mobile API?",
    "options": ["The first request still goes out in the clear, and on mobile it often carries the token", "Redirects break JSON responses", "Mobile clients can't follow redirects", "Redirects disable HSTS"],
    "answer": "A",
    "explain": "Turn HTTPS Only on at the App Service level, set a minimum TLS of 1.2, and add HSTS. An application redirect alone still lets that first request leak.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "Entra ID has said the caller is Priya. Which step decides that Priya sees only Priya's orders?",
    "options": ["Authentication", "Front Door WAF", "Authorization in your own code, filtering rows by the user ID from the token", "Monitoring"],
    "answer": "C",
    "explain": "Authentication answers 'who are you'. Authorization answers 'what may you do', and it lives in your API, for example db.Orders.Where(o => o.UserId == me.GetObjectId()). A valid token says nothing about which rows the caller may see.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "Where does rate limiting fit among the five layers?",
    "options": ["It replaces authentication", "It's step 1, before HTTPS", "It's not one of the five, because it isn't a security boundary on its own, but it turns a credential-stuffing bot into a nuisance", "It belongs only in the mobile app"],
    "answer": "C",
    "explain": "ASP.NET Core has it built in. A fixed-window limit of 10 login attempts a minute, partitioned by user or IP, slows a bot to nothing without touching real customers.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "Which pair of services does the monitoring step use?",
    "options": ["Azure Advisor and Azure Policy", "Log Analytics and Azure Backup", "GitHub Actions and Dependabot", "Application Insights for what the API sees, and Microsoft Defender for Cloud for what Azure sees"],
    "answer": "D",
    "explain": "Application Insights watches your API's requests. Defender for Cloud watches the Azure resources. Alert on the rate of 401s and 403s, which is the earliest warning of an attack.",
    "exam": "SC-500",
    "skill": "Manage and monitor security posture"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "step-1--how-do-you-enforce-https-on-a-mobile-api",
    "text": "Step 1 — How do you enforce HTTPS on a mobile API?"
  }, {
    "depth": 2,
    "slug": "step-2--authentication-proving-who-is-calling",
    "text": "Step 2 — Authentication: proving who is calling"
  }, {
    "depth": 2,
    "slug": "step-3--authorization-what-the-caller-may-do",
    "text": "Step 3 — Authorization: what the caller may do"
  }, {
    "depth": 2,
    "slug": "step-4--secrets-nothing-in-config",
    "text": "Step 4 — Secrets: nothing in config"
  }, {
    "depth": 2,
    "slug": "step-5--monitoring-you-find-out-first",
    "text": "Step 5 — Monitoring: you find out first"
  }, {
    "depth": 2,
    "slug": "why-does-the-order-matter",
    "text": "Why does the order matter?"
  }, {
    "depth": 2,
    "slug": "where-rate-limiting-fits",
    "text": "Where rate limiting fits"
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
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: "Every list of “API security advice” has the same items on it. What almost none of them tell you is that the order matters as much as the items do."
    }), "\n", createVNode(_components.p, {
      children: "Here are the five layers for a mobile API on Azure, in the order I’d add them to a brand-new ASP.NET Core API, and why."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Five steps with icons, in order. 1, a padlock: HTTPS only, so nothing travels in plain text. 2, a shield: authentication, Entra ID gives the user a signed pass and your API checks it. 3, a filter: authorization, Priya only gets Priya's orders, checked in your own code. A red dashed line after step 3 reads \"1-3: the doors an attacker must pass\". 4, Key Vault: secrets live in Key Vault, not your code. 5, Application Insights: monitoring alerts you when failed logins spike. A green box reads \"Do them in this order. You can add monitoring last. You can't add HTTPS last.\"",
          src: __0___images_five_steps_beginner_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the five layers, in the order to add them."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "step-1--how-do-you-enforce-https-on-a-mobile-api",
      children: "Step 1 — How do you enforce HTTPS on a mobile API?"
    }), "\n", createVNode(_components.p, {
      children: ["Turn HTTP off, don’t just redirect it. On App Service, set ", createVNode(_components.strong, {
        children: "HTTPS Only = On"
      }), " and a minimum TLS version of 1.2, then add HSTS. A redirect still lets the first request go out in the clear. On a mobile app, that first request usually carries the token."]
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
            children: "UseHsts"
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
            children: "app."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "UseHttpsRedirection"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();"
          })]
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "step-2--authentication-proving-who-is-calling",
      children: "Step 2 — Authentication: proving who is calling"
    }), "\n", createVNode(_components.p, {
      children: ["Entra ID issues the token. Your API validates it. It’s a local check against cached signing keys. Microseconds, not a round trip. Validate the audience too. A valid token for a different app is still a valid token. The whole sign-in journey is in ", createVNode(_components.a, {
        href: "../secure-login-journey",
        children: "what actually happens when you tap Sign in"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "step-3--authorization-what-the-caller-may-do",
      children: "Step 3 — Authorization: what the caller may do"
    }), "\n", createVNode(_components.p, {
      children: "A different question, and the one teams skip. Entra ID says she’s Priya. Your API decides that Priya gets Priya’s orders, and nobody else’s."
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
        children: createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "db.Orders."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Where"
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
            children: " o.UserId "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " me."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetObjectId"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "())"
          })]
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "Then make it fail closed, so an endpoint you forget about is protected by default:"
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
    }), "\n", createVNode(_components.h2, {
      id: "step-4--secrets-nothing-in-config",
      children: "Step 4 — Secrets: nothing in config"
    }), "\n", createVNode(_components.p, {
      children: ["Azure Key Vault holds them, a managed identity fetches them, and ", createVNode(_components.code, {
        children: "appsettings.json"
      }), " holds a vault URI at most. For Azure-to-Azure calls, skip keys entirely. SQL, Storage, Service Bus, Cosmos DB and Azure OpenAI all accept managed identity. The full case is in ", createVNode(_components.a, {
        href: "../azure-key-vault-explained",
        children: "Azure Key Vault, explained properly"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "step-5--monitoring-you-find-out-first",
      children: "Step 5 — Monitoring: you find out first"
    }), "\n", createVNode(_components.p, {
      children: ["Application Insights for what your API sees, Microsoft Defender for Cloud for what Azure sees. Alert on the ", createVNode(_components.em, {
        children: "rate"
      }), " of 401s and 403s, not just on errors: a spike in 401s is somebody trying credentials, and it’s the earliest warning you’ll get."]
    }), "\n", createVNode(_components.h2, {
      id: "why-does-the-order-matter",
      children: "Why does the order matter?"
    }), "\n", createVNode($$Callout, {
      type: "tip",
      children: createVNode(_components.p, {
        children: "You can do step 5 last. You can’t do step 1 last. Everything you added in the meantime travelled in the clear while you waited."
      })
    }), "\n", createVNode(_components.p, {
      children: ["Steps 1 to 3 are the doors an attacker walks through, step 4 decides how bad the day is when something ", createVNode(_components.em, {
        children: "else"
      }), " goes wrong, and step 5 decides whether you find out in an hour or on the invoice."]
    }), "\n", createVNode(_components.h2, {
      id: "where-rate-limiting-fits",
      children: "Where rate limiting fits"
    }), "\n", createVNode(_components.p, {
      children: "It’s not one of the five. On its own it isn’t a security boundary. But ASP.NET Core has it built in, and it turns a credential-stuffing bot from a real threat into a nuisance:"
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
            children: "AddRateLimiter"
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
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    o."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AddFixedWindowLimiter"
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
            children: "\"login\""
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
            children: "w"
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
            children: " {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        w.PermitLimit "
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
            children: " 10"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; w.Window "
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
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    }));"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Partition by user or IP, never globally, or one attacker rate-limits your real customers. The reasoning is in ", createVNode(_components.a, {
        href: "../ai-bot-attacks-mobile-app",
        children: "the post on automated attackers"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Five layers, in order: HTTPS only, authentication, authorization, secrets, monitoring."
      }), "\n", createVNode(_components.li, {
        children: "HTTPS Only has to be a platform setting, not just an app redirect, or the first request still leaks."
      }), "\n", createVNode(_components.li, {
        children: "Authentication and authorization are separate steps — a valid token says nothing about which rows the caller may see."
      }), "\n", createVNode(_components.li, {
        children: ["Secrets live in Key Vault, fetched by a managed identity, never in ", createVNode(_components.code, {
          children: "appsettings.json"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: "Monitor the rate of 401/403s; it’s the earliest sign of an attack in progress."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/api-management/api-management-key-concepts",
        children: "Azure API Management key concepts"
      }), " and ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/entra/identity-platform/access-tokens",
        children: "access tokens in the Microsoft identity platform"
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

const url = "src/content/blog/azure-mobile-security/secure-mobile-api-five-steps/secure-mobile-api-five-steps.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-mobile-api-five-steps/secure-mobile-api-five-steps.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-mobile-api-five-steps/secure-mobile-api-five-steps.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
