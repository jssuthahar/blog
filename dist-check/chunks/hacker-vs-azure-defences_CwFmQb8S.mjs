import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_five_doors_beginner_png__ = new Proxy({"src":"/_astro/five-doors-beginner.CeyDDNaD.png","width":1218,"height":1550,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hacker-vs-azure-defences/images/five-doors-beginner.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hacker-vs-azure-defences/images/five-doors-beginner.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Hacker vs Azure: Five Attacks and the Five Defences That Stop Them",
  "seoTitle": "Hacker vs Azure: Five Attacks",
  "description": "Five real attacks on a mobile backend, matched one-for-one to the Azure service that stops each — and the default setting that quietly undoes the last one.",
  "highlight": "Front Door WAF stops junk traffic, Entra ID stops calls with no token, an owner check in your API stops a real token asking for someone else's data, Key Vault stops key hunting, and a private endpoint stops direct database access. \"Allow Azure services\" undoes that last one: it means any Azure subscription in the world, not yours.",
  "publishedAt": "2026-10-24T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Cybersecurity", "Azure Front Door", "Microsoft Entra ID", "OWASP", "Azure Key Vault", "Private Endpoint"],
  "series": "azure-mobile-security",
  "seriesOrder": 4,
  "cover": "./images/hacker-vs-azure-defences-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"Five attacks, five defences\" and the line \"One Azure backend, and the named control that stops each attack.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Junk, no token, wrong id, keys in a repo, a direct DB dial\", an arrow labelled \"five attacks\" to an amber box reading \"Each needs its own door, one missing door is enough\", and an arrow labelled \"five controls\" to a green box reading \"WAF, Entra ID, owner check, Key Vault, private endpoint\".",
  "draft": false,
  "faq": [{
    "q": "Which Azure services protect a mobile app backend from attackers?",
    "a": "One per attack: Azure Front Door with WAF filters injection traffic at the edge, Entra ID rejects calls without a valid token, an owner check in your API stops a token reading someone else's data, Key Vault with a managed identity keeps keys out of your repo, and a private endpoint removes the database's public address."
  }, {
    "q": "What stops a flood of junk traffic and injection attempts against an Azure API?",
    "a": "Azure Front Door with the Web Application Firewall running the OWASP managed ruleset at the edge. Traffic blocked there costs nothing — no container starts, no database connection opens. But WAF ships in Detection mode, which only logs, so it must be switched to Prevention."
  }, {
    "q": "Why is a valid token from a real, logged-in attacker still dangerous?",
    "a": "Because authentication only proves who is calling, not what they may see. An attacker who signs in as themselves and then requests another user's record has a perfectly valid token. Only an owner check inside your API stops them — this is broken object level authorization, number one on the OWASP API Security Top 10."
  }, {
    "q": "Does the \"allow Azure services and resources\" firewall setting only allow my own resources?",
    "a": "No, and it is one of the most misread settings in Azure. It allows any resource in any Azure subscription worldwide, not just resources in your tenant. Leave it off and use a private endpoint or explicit firewall rules instead."
  }],
  "quiz": [{
    "q": "Front Door WAF runs the OWASP managed ruleset, but injection attempts still reach the API. What is the likely cause?",
    "options": ["OWASP rules don't cover injection", "The WAF policy is still in Detection mode, which only logs", "WAF only works on Premium App Service", "The API is missing CORS"],
    "answer": "B",
    "explain": "WAF ships in Detection mode, which logs matches but blocks nothing. Switch it to Prevention. Traffic blocked at the edge costs nothing, because no container starts and no database connection opens.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "A signed-in user calls GET /orders/1043, which belongs to someone else, with a valid token. What stops this?",
    "options": ["Entra ID token validation", "Front Door WAF", "A private endpoint on Azure SQL", "An owner check in your API that filters by the user ID from the validated token"],
    "answer": "D",
    "explain": "Authentication proves who is calling, not what they may see. This is broken object level authorization, number one on the OWASP API Security Top 10. Take the user ID from the validated token, never from the body, query string or a header.",
    "exam": "SC-500",
    "skill": "Secure compute"
  }, {
    "q": "What does the Azure SQL setting 'Allow Azure services and resources to access this server' actually allow?",
    "options": ["Only resources in your own subscription", "Only resources in your own tenant", "Any resource in any Azure subscription in the world", "Only App Service apps in the same region"],
    "answer": "C",
    "explain": "It sounds like it means your resources. It means any Azure resource anywhere, including one an attacker creates in five minutes on a free trial. Leave it off and use a private endpoint or explicit firewall rules.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "Beyond the signature, which token claim must the API validate so a token issued for a different app is rejected?",
    "options": ["The audience (aud) claim", "The name claim", "The nonce claim", "The iat claim"],
    "answer": "A",
    "explain": "A valid token issued for a different app is still a valid token. Validating aud makes sure it was issued for this API. The API checks signature, issuer and audience against Microsoft's published keys, locally.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "Which control removes the database's internet-facing address entirely?",
    "options": ["A WAF custom rule", "Transparent data encryption", "GitHub secret scanning", "A private endpoint, with public network access set to Disabled"],
    "answer": "D",
    "explain": "A private endpoint gives the server a private IP inside your VNet. Setting public network access to Disabled means there is no address on the internet to dial at all.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "attack-1-a-flood-of-junk-and-injection-strings",
    "text": "Attack 1: A flood of junk and injection strings"
  }, {
    "depth": 2,
    "slug": "attack-2-calls-with-no-token",
    "text": "Attack 2: Calls with no token"
  }, {
    "depth": 2,
    "slug": "attack-3-a-real-token-asking-for-someone-elses-data",
    "text": "Attack 3: A real token asking for someone else’s data"
  }, {
    "depth": 2,
    "slug": "attack-4-someone-searching-your-repo-for-keys",
    "text": "Attack 4: Someone searching your repo for keys"
  }, {
    "depth": 2,
    "slug": "attack-5-someone-dialling-the-database-directly",
    "text": "Attack 5: Someone dialling the database directly"
  }, {
    "depth": 2,
    "slug": "which-default-setting-undoes-door-5",
    "text": "Which default setting undoes door 5?"
  }, {
    "depth": 2,
    "slug": "which-azure-defences-should-you-check-this-week",
    "text": "Which Azure defences should you check this week?"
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
    ol: "ol",
    p: "p",
    pre: "pre",
    span: "span",
    strong: "strong",
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: "One attacker. One food delivery backend on Azure. Five different ways in."
    }), "\n", createVNode(_components.p, {
      children: "For each one, there’s a specific, named Azure control that shuts it. Miss one, and the other four don’t cover for it. Each door guards a different thing."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "An attacker at the top, in red, with five doors below. Door 1, Front Door WAF asks \"Is this junk?\" and must be in Prevention mode. Door 2, Entra ID asks \"Who are you?\": no valid signed pass, no entry. Door 3, your API asks \"Is this yours?\": you only get your own orders. Door 4, Key Vault: nothing in the code or repo to steal. Door 5, a private endpoint asks \"Can you reach me?\": the database has no internet address. A green box at the bottom reads \"Customer data: reachable only through all five doors.\"",
          src: __0___images_five_doors_beginner_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — five attacks, five doors. Each one guards something the others don’t."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "attack-1-a-flood-of-junk-and-injection-strings",
      children: "Attack 1: A flood of junk and injection strings"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Stopped by:"
      }), " Azure Front Door WAF, running the OWASP managed ruleset at the edge. Traffic dropped here costs you nothing. No container spins up, no database connection opens."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The catch:"
      }), " WAF ships in ", createVNode(_components.strong, {
        children: "Detection"
      }), " mode, which only logs. Switch it to ", createVNode(_components.strong, {
        children: "Prevention"
      }), ", or it’s a very expensive diary."]
    }), "\n", createVNode(_components.h2, {
      id: "attack-2-calls-with-no-token",
      children: "Attack 2: Calls with no token"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Stopped by:"
      }), " Microsoft Entra ID. Your API validates the token’s signature, issuer and audience against Microsoft’s published keys. Locally, in microseconds."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The catch:"
      }), " validate the ", createVNode(_components.code, {
        children: "aud"
      }), " claim, not just the signature. A valid token issued for a different app is still a valid token."]
    }), "\n", createVNode(_components.h2, {
      id: "attack-3-a-real-token-asking-for-someone-elses-data",
      children: "Attack 3: A real token asking for someone else’s data"
    }), "\n", createVNode(_components.p, {
      children: ["This is the one people miss. The attacker signs in, legitimately, as themselves. Then they call ", createVNode(_components.code, {
        children: "GET /orders/1043"
      }), ", which belongs to someone else. Authentication passed. There’s nothing wrong with their token."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Stopped by:"
      }), " an owner check in your own API. This bug is called ", createVNode(_components.strong, {
        children: "broken object level authorization"
      }), ", and it’s number one on the OWASP API Security Top 10."]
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
      children: "Take the user id from the validated token, never from the body, the query string or a header, because the moment the client can tell you who it is, the check is decoration."
    }), "\n", createVNode(_components.h2, {
      id: "attack-4-someone-searching-your-repo-for-keys",
      children: "Attack 4: Someone searching your repo for keys"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Stopped by:"
      }), " Azure Key Vault plus a managed identity, so the repo holds a vault URI and nothing else. Turn on GitHub secret scanning too, and scan history, not just the latest commit: a key deleted in a later commit is still sitting in the repo."]
    }), "\n", createVNode(_components.h2, {
      id: "attack-5-someone-dialling-the-database-directly",
      children: "Attack 5: Someone dialling the database directly"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Stopped by:"
      }), " a private endpoint, with public network access set to ", createVNode(_components.code, {
        children: "Disabled"
      }), ", so the server gets a private IP inside your VNet and no internet-facing address at all."]
    }), "\n", createVNode(_components.h2, {
      id: "which-default-setting-undoes-door-5",
      children: "Which default setting undoes door 5?"
    }), "\n", createVNode($$Callout, {
      type: "warning",
      title: "“Allow Azure services and resources to access this server”",
      children: createVNode(_components.p, {
        children: ["It sounds like it means ", createVNode(_components.em, {
          children: "your"
        }), " Azure resources. It doesn’t. It means ", createVNode(_components.strong, {
          children: "any resource in any Azure subscription in the world"
        }), ". Including one an attacker creates in five minutes with a free trial. Leave it off. Use a private endpoint or explicit firewall rules."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "which-azure-defences-should-you-check-this-week",
      children: "Which Azure defences should you check this week?"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "Is WAF in Prevention or Detection?"
      }), "\n", createVNode(_components.li, {
        children: "Can you fetch another user’s record with your own valid token?"
      }), "\n", createVNode(_components.li, {
        children: ["Is public network access ", createVNode(_components.code, {
          children: "Disabled"
        }), " on SQL, Storage and Key Vault?"]
      }), "\n", createVNode(_components.li, {
        children: "Is “allow Azure services” off?"
      }), "\n", createVNode(_components.li, {
        children: "Is Microsoft Defender for Cloud on, so you hear about trouble before the invoice does?"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The same five layers, seen as a request flow rather than as attacks, are in ", createVNode(_components.a, {
        href: "../azure-mobile-app-layers",
        children: "the full request-flow walkthrough"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Five common attacks map onto five named controls: WAF, Entra ID, an owner check in your code, Key Vault, and a private endpoint."
      }), "\n", createVNode(_components.li, {
        children: "Owner checks are the one control authentication can’t provide — a real, valid token is exactly what BOLA uses."
      }), "\n", createVNode(_components.li, {
        children: "WAF’s default Detection mode only logs; switch it to Prevention."
      }), "\n", createVNode(_components.li, {
        children: "“Allow Azure services and resources” means every Azure tenant, not yours — keep it off."
      }), "\n", createVNode(_components.li, {
        children: "Run the five-question audit regularly, not once."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/web-application-firewall/overview",
        children: "Azure Web Application Firewall"
      }), " and ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/private-link/private-endpoint-overview",
        children: "private endpoints"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Earlier in this series: ", createVNode(_components.a, {
        href: "/blog/hardcoded-key-blast-radius/",
        children: "The Blast Radius of a Hardcoded API Key in a Mobile App"
      }), " and ", createVNode(_components.a, {
        href: "/blog/azure-mobile-app-layers/",
        children: "How Azure Protects a Mobile App: The Full Request Flow, Layer by Layer"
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

const url = "src/content/blog/azure-mobile-security/hacker-vs-azure-defences/hacker-vs-azure-defences.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hacker-vs-azure-defences/hacker-vs-azure-defences.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hacker-vs-azure-defences/hacker-vs-azure-defences.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
