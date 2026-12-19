import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_bot_attack_beginner_png__ = new Proxy({"src":"/_astro/bot-attack-beginner.BFdLEdyp.png","width":1218,"height":1330,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/ai-bot-attacks-mobile-app/images/bot-attack-beginner.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/ai-bot-attacks-mobile-app/images/bot-attack-beginner.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Bot Attacks on a Mobile App: A Script Is Hitting Your Login Endpoint",
  "seoTitle": "Stop Bot Attacks on a Mobile Login API",
  "description": "A script tries 8,000 passwords a minute against your login API at 3am. Rate limiting, smart lockout and Defender for Cloud make speed the losing move.",
  "highlight": "You cannot out-watch a bot, so make the door slow. Rate-limit the login API per user or IP, let Entra ID smart lockout and MFA make a correct guess useless, and alert on the rate of 401s. A CAPTCHA does nothing here — the bot calls your API directly and never sees your UI.",
  "publishedAt": "2026-10-16T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Cybersecurity", "API Security", "Rate Limiting", "Microsoft Entra ID", "DevSecOps"],
  "series": "azure-mobile-security",
  "seriesOrder": 8,
  "cover": "./images/ai-bot-attacks-mobile-app-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"8,000 tries a minute\" and the line \"Nobody is typing. Make speed the losing move.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"A script at 3am, against your login API\", an arrow labelled \"the attack\" to an amber box reading \"Rate limit per user or IP, years, not hours\", and an arrow labelled \"the rest\" to a green box reading \"Lockout, MFA, an alert, Azure is awake instead\".",
  "draft": false,
  "faq": [{
    "q": "How do you stop a credential-stuffing bot attacking a mobile app login?",
    "a": "Three controls, in order of effect: rate-limit the login endpoint per user or IP so the attack slows from thousands of attempts a minute to ten, rely on Microsoft Entra ID smart lockout plus MFA so a correct guess is still useless, and alert on the rate of 401 and 403 responses through Defender for Cloud and Azure Monitor."
  }, {
    "q": "Why does a CAPTCHA not stop automated attacks against a mobile API?",
    "a": "A CAPTCHA protects a web form, but the bot is not using your web form — it is calling the same API your mobile app calls, directly from a server. Any control aimed at automated attacks has to live at the API layer itself, because the attacker never touches the UI."
  }, {
    "q": "What rate limit stops a credential-stuffing bot without affecting real users?",
    "a": "A low per-caller limit, such as ten attempts per minute, partitioned by user or IP rather than applied globally. At thousands of attempts a minute a password list is exhausted in hours; at ten a minute it takes years. A real user retrying a login is never affected."
  }, {
    "q": "Should a login endpoint return different responses for \"wrong password\" and \"no such user\"?",
    "a": "No, and that includes response timing, not just the message. Different responses let a script work out which accounts exist, and a confirmed list of real accounts is worth more to an attacker than the password guesses themselves."
  }],
  "quiz": [{
    "q": "A script tries 8,000 passwords a minute against your mobile login API. Which control changes the economics of the attack the most?",
    "options": ["A CAPTCHA on the login screen", "A longer password policy", "A rate limit on the login endpoint, partitioned per user or IP", "Hiding the login URL in the app"],
    "answer": "C",
    "explain": "At 8,000 tries a minute a password list runs out in hours. At 10 a minute it takes years. The limit has to be partitioned per user or IP, because a global limit lets one attacker lock out every real customer.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "Why does a CAPTCHA do nothing against this bot?",
    "options": ["Modern bots solve every CAPTCHA", "CAPTCHAs only work on iOS", "The bot calls your API directly and never renders your UI", "CAPTCHAs are blocked by Front Door WAF"],
    "answer": "C",
    "explain": "A CAPTCHA protects a web form. The bot calls the same API your app calls, straight from a server, and never draws a single pixel of your UI. Anything meant to stop automation has to live at the API layer.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "The bot finally guesses a correct password for one user. What makes that guess useless?",
    "options": ["Microsoft Entra ID smart lockout plus MFA through Conditional Access", "Returning a 404 instead of a 401", "Logging the IP address", "A shorter token lifetime"],
    "answer": "A",
    "explain": "Smart lockout is on by default and tells familiar locations from unfamiliar ones, so it can lock out the bot without locking out the real user. MFA means a right password alone is no longer enough, which makes password reuse survivable.",
    "exam": "SC-900",
    "skill": "Describe the capabilities of Microsoft Entra"
  }, {
    "q": "What should the login endpoint return for 'no such user' compared with 'wrong password'?",
    "options": ["Different messages, so users know which one to fix", "A 404 for unknown users and a 401 for wrong passwords", "Only a delay for unknown users", "The same response and the same timing for both"],
    "answer": "D",
    "explain": "If the message or the timing differs, a script can work out which accounts exist. A confirmed list of real accounts is worth more to an attacker than the guesses themselves.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "What is the earliest monitoring signal that a credential-stuffing attack is under way?",
    "options": ["CPU on the App Service plan", "A sudden rise in the rate of 401 and 403 responses", "The number of new sign-ups", "Database storage growth"],
    "answer": "B",
    "explain": "Alert on the rate of 401s and 403s, not on single errors. A spike in 401s is someone trying credentials. Send the alert to a phone, because an inbox at 3am is no alert at all.",
    "exam": "SC-500",
    "skill": "Manage and monitor security posture"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "automated-attacks-are-a-different-problem",
    "text": "Automated attacks are a different problem"
  }, {
    "depth": 2,
    "slug": "how-does-rate-limiting-stop-a-bot",
    "text": "How does rate limiting stop a bot?"
  }, {
    "depth": 2,
    "slug": "what-smart-lockout-and-mfa-add",
    "text": "What smart lockout and MFA add"
  }, {
    "depth": 2,
    "slug": "what-to-alert-on",
    "text": "What to alert on"
  }, {
    "depth": 2,
    "slug": "why-doesnt-a-captcha-help",
    "text": "Why doesn’t a CAPTCHA help?"
  }, {
    "depth": 2,
    "slug": "one-small-thing-worth-doing",
    "text": "One small thing worth doing"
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
      children: "It’s 3:12am. Nobody on your team is awake, and your login endpoint is taking 8,000 requests a minute."
    }), "\n", createVNode(_components.p, {
      children: "Nobody is typing them. A script is."
    }), "\n", createVNode(_components.h2, {
      id: "automated-attacks-are-a-different-problem",
      children: "Automated attacks are a different problem"
    }), "\n", createVNode(_components.p, {
      children: "They’re not clever. They’re fast, cheap and patient. A script downloads your app, unpacks it, lists every endpoint it can find, and starts working through password lists leaked from other companies’ breaches. It runs at 3am precisely because that’s when nobody responds."
    }), "\n", createVNode(_components.p, {
      children: "So every part of your defence has to assume nobody is awake. Three controls do that, in order of how much they change the outcome:"
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Five steps with icons. 1, in red: a bot tries 8,000 passwords a minute from a server at 3am, calling your API directly. 2, Front Door drops the obvious flood at the edge. 3, a speedometer: your API allows 10 tries a minute per person, so real users never notice. 4, a padlock: Entra ID locks the bot out and asks for MFA, so even a correct guess is not enough. 5, a bell: an alert wakes a human when failed logins spike. A green box at the end reads \"10 tries a minute: the password list now takes years.\"",
          src: __0___images_bot_attack_beginner_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — four controls that turn 8,000 guesses a minute into ten."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-does-rate-limiting-stop-a-bot",
      children: "How does rate limiting stop a bot?"
    }), "\n", createVNode(_components.p, {
      children: "It takes the speed away, and speed is the only advantage the bot has. At 8,000 tries a minute, a password list is done in hours. At 10 a minute, it takes years, and the attacker goes looking for an easier target."
    }), "\n", createVNode(_components.p, {
      children: "ASP.NET Core has this built in:"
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
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        w.Window "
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
    }), "\n", createVNode($$Callout, {
      type: "warning",
      children: createVNode(_components.p, {
        children: "Partition the limit by user or by IP, never globally. A global limit means one attacker rate-limits every real customer you have."
      })
    }), "\n", createVNode(_components.p, {
      children: ["In Azure API Management, the equivalent is ", createVNode(_components.code, {
        children: "rate-limit-by-key"
      }), " keyed on the subscription or caller IP. Front Door WAF also has a rate-limit rule, and blocking at the edge costs you nothing at all: that’s the outermost layer in ", createVNode(_components.a, {
        href: "../azure-mobile-app-layers",
        children: "the five-layer request flow"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "what-smart-lockout-and-mfa-add",
      children: "What smart lockout and MFA add"
    }), "\n", createVNode(_components.p, {
      children: "They make a correct guess useless. Microsoft Entra ID’s smart lockout is on by default and knows familiar locations from unfamiliar ones, so it can lock out the bot without locking out Priya on her usual phone. Add MFA through Conditional Access and a right password on its own stops being enough."
    }), "\n", createVNode(_components.p, {
      children: "Credential stuffing only works because people reuse passwords. MFA is what makes that reuse survivable."
    }), "\n", createVNode(_components.h2, {
      id: "what-to-alert-on",
      children: "What to alert on"
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.em, {
        children: "rate"
      }), " of 401 and 403 responses, not individual errors. A sudden spike in 401s is somebody trying credentials, and it’s the earliest signal you’ll ever get. Wire the alert to a phone, not an inbox. An inbox at 3am is no alert at all."]
    }), "\n", createVNode(_components.h2, {
      id: "why-doesnt-a-captcha-help",
      children: "Why doesn’t a CAPTCHA help?"
    }), "\n", createVNode(_components.p, {
      children: "This is the most common mistake. A CAPTCHA protects a web form. The bot isn’t using your web form. It’s calling the same API your app calls, straight from a server, and it never renders a single pixel of your UI. The control has to live at the API."
    }), "\n", createVNode(_components.h2, {
      id: "one-small-thing-worth-doing",
      children: "One small thing worth doing"
    }), "\n", createVNode(_components.p, {
      children: ["Return the same response, ", createVNode(_components.strong, {
        children: "and the same timing"
      }), ", for “no such user” and “wrong password”. If those differ, the script can work out which of your users exist, and a list of real accounts is worth more to an attacker than the guesses."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Automated attacks win on volume and persistence, not cleverness — design as if nobody is awake."
      }), "\n", createVNode(_components.li, {
        children: "Rate limiting, partitioned per user or IP, is the control that changes the economics of the attack."
      }), "\n", createVNode(_components.li, {
        children: "Entra ID smart lockout plus MFA neutralises a correct guess, which rate limiting alone can’t."
      }), "\n", createVNode(_components.li, {
        children: "Alert on the rate of 401/403s, and send it to a phone."
      }), "\n", createVNode(_components.li, {
        children: "A CAPTCHA protects a UI the bot never uses; the real control belongs at the API."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/entra/identity/authentication/howto-password-smart-lockout",
        children: "Entra smart lockout"
      }), " and ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/api-management/rate-limit-policy",
        children: "API Management rate limiting"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Earlier in this series: ", createVNode(_components.a, {
        href: "/blog/azure-key-vault-explained/",
        children: "Azure Key Vault Explained: The One Secret Tutorials Never Remove"
      }), " and ", createVNode(_components.a, {
        href: "/blog/secure-mobile-api-five-steps/",
        children: "Secure a Mobile API in Five Steps: The Order Is the Whole Point"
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

const url = "src/content/blog/azure-mobile-security/ai-bot-attacks-mobile-app/ai-bot-attacks-mobile-app.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/ai-bot-attacks-mobile-app/ai-bot-attacks-mobile-app.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/ai-bot-attacks-mobile-app/ai-bot-attacks-mobile-app.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
