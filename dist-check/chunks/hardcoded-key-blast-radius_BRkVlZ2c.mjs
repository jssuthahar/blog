import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_rotation_side_by_side_png__ = new Proxy({"src":"/_astro/rotation-side-by-side.eKA-xV3f.png","width":1898,"height":812,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/images/rotation-side-by-side.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/images/rotation-side-by-side.png");
							return target[name];
						}
					});

const __1___images_leak_response_order_png__ = new Proxy({"src":"/_astro/leak-response-order.DoNUpXeT.png","width":1430,"height":934,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/images/leak-response-order.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/images/leak-response-order.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The Blast Radius of a Hardcoded API Key in a Mobile App",
  "seoTitle": "Hardcoded API Keys in Mobile Apps",
  "description": "The attacker costs you hours. Rotating a key baked into 40,000 installed apps costs you days — and that gap is the real price of a hardcoded secret.",
  "highlight": "A key hardcoded in a mobile app lives in every installed copy, so revoking it breaks every customer at once and the fix has to wait for an app store review. A secret is only a secret if you can replace it in one place, right now — which means your API holds it, in Key Vault, and the app never does.",
  "publishedAt": "2026-10-26T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Mobile Security", "Azure Key Vault", "DevSecOps", "FinOps", "Managed Identity"],
  "series": "azure-mobile-security",
  "seriesOrder": 3,
  "cover": "./images/hardcoded-key-blast-radius-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"Four hours to attack. Three days to rotate.\" and the line \"A hardcoded key cannot be replaced without breaking every install.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Key inside the app, in every installed copy\", an arrow labelled \"an attacker\" to a red box reading \"Revoke it, every copy fails at once\", and an arrow labelled \"the fix\" to a green box reading \"Key in Key Vault, rotated in minutes\".",
  "draft": false,
  "faq": [{
    "q": "What happens if you hardcode an API key in a mobile app?",
    "a": "Anyone who unzips the app can read it, and it can be used from anywhere until you revoke it. Worse, the key exists in every installed copy, so revoking it breaks every customer at the same moment, and the fix has to go through an app store release before users get it."
  }, {
    "q": "Why does rotating a hardcoded API key break a mobile app?",
    "a": "Because the key is inside the shipped binary, it exists in every installed copy. Revoking it to stop an attacker makes every one of those copies fail at the same moment — the fix for the security incident becomes an outage, and the repair has to pass an app store review."
  }, {
    "q": "How do you know if a leaked key is being actively used?",
    "a": "Check Azure Monitor logs grouped by caller IP before doing anything else. A stolen key is rarely used to delete data, since deletion gets noticed — on consumption services like Azure OpenAI, misuse usually shows up first as an unexpected line on the bill."
  }, {
    "q": "What is the safe order of operations when a key leaks?",
    "a": "Check whether it is in use, ship the version that no longer needs the key (or put an API in front of it), move traffic to the secondary key most Azure services issue, then regenerate the primary and repeat for the secondary. Regenerating the key you are actively using first is what turns an incident into an outage."
  }],
  "quiz": [{
    "q": "You revoke an API key that was hardcoded in a mobile app with 40,000 installs. What happens?",
    "options": ["Every installed copy fails at once, and the fix has to wait for an app store release", "Only the attacker loses access", "The app falls back to a cached key", "Azure rotates the key inside the app automatically"],
    "answer": "A",
    "explain": "The key lives in every installed copy, so revoking it breaks every customer at the same moment. The security fix becomes an outage, and the repair waits on an app store review. Some users never update.",
    "exam": "AZ-305",
    "skill": "Design identity, governance, and monitoring solutions"
  }, {
    "q": "In the secure design, where does the service key live?",
    "options": ["In the app, but obfuscated", "In the app's Info.plist", "In Azure Key Vault, read by your API's managed identity, so the app never has it", "In a remote config file the app downloads"],
    "answer": "C",
    "explain": "The app holds only a short-lived Entra ID user token. Your API reads the key from Key Vault at runtime. Rotation becomes one az keyvault secret set command, and customers never notice.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "How does a stolen key on a consumption service such as Azure OpenAI usually show up first?",
    "options": ["As deleted data", "As a failed deployment", "As a Defender for Cloud critical alert", "As an unexpected line on the bill"],
    "answer": "D",
    "explain": "A stolen key is rarely used to delete anything, because deletion gets noticed. It gets used quietly, and on consumption services that looks like a very large invoice. Set a budget alert and a cost anomaly alert in advance.",
    "exam": "AZ-305",
    "skill": "Design identity, governance, and monitoring solutions"
  }, {
    "q": "A key leaks. What is the safe order for rotating it?",
    "options": ["Regenerate the primary key immediately", "Delete the resource and recreate it", "Check whether it is in use, move traffic to the secondary key, then regenerate the primary", "Wait for the key to expire"],
    "answer": "C",
    "explain": "Most Azure services issue two keys. Regenerating the key you are actively using first is what turns an incident into an outage. Swap to the secondary, regenerate the primary, then repeat for the secondary.",
    "exam": "SC-500",
    "skill": "Manage and monitor security posture"
  }, {
    "q": "Which rule from the article decides whether something counts as a secret?",
    "options": ["It is encrypted at rest", "You can replace it in one place, right now, without asking anyone for permission", "Only developers can see it", "It is longer than 32 characters"],
    "answer": "B",
    "explain": "If fixing it needs an app store release, it was never a secret. A key behind your API in Key Vault meets the bar. A key in a shipped binary never can.",
    "exam": "SC-100",
    "skill": "Design solutions that align with security best practices and priorities"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-happens-when-you-hardcode-an-api-key-in-a-mobile-app",
    "text": "What happens when you hardcode an API key in a mobile app?"
  }, {
    "depth": 2,
    "slug": "hardcoded-key-vs-key-vault-the-cost-of-rotation",
    "text": "Hardcoded key vs Key Vault: the cost of rotation"
  }, {
    "depth": 2,
    "slug": "the-rule",
    "text": "The rule"
  }, {
    "depth": 2,
    "slug": "what-that-looks-like-on-azure",
    "text": "What that looks like on Azure"
  }, {
    "depth": 2,
    "slug": "better-still-no-key-at-all",
    "text": "Better still: no key at all"
  }, {
    "depth": 2,
    "slug": "how-a-stolen-key-usually-shows-up",
    "text": "How a stolen key usually shows up"
  }, {
    "depth": 2,
    "slug": "what-should-you-do-if-a-key-leaks-today",
    "text": "What should you do if a key leaks today?"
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
    blockquote: "blockquote",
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
      children: "The attacker cost four hours. Rotating the key cost three days."
    }), "\n", createVNode(_components.p, {
      children: "Everyone repeats “don’t hardcode keys.” Almost nobody explains what actually happens on the day you have to undo it, and that day is where the real damage is."
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-when-you-hardcode-an-api-key-in-a-mobile-app",
      children: "What happens when you hardcode an API key in a mobile app?"
    }), "\n", createVNode(_components.p, {
      children: "Two things, and the second one hurts more."
    }), "\n", createVNode(_components.p, {
      children: ["First, it’s public. An app package is a zip file, and anyone who unzips it can read the key (that’s ", createVNode(_components.a, {
        href: "../mobile-secret-in-apk",
        children: "the first post in this series"
      }), ")."]
    }), "\n", createVNode(_components.p, {
      children: ["Second, the part nobody warns you about: the key is now inside ", createVNode(_components.strong, {
        children: "every installed copy"
      }), ". Say 40,000 of them. The moment you revoke it to stop the attacker, all 40,000 start failing at the same second. You didn’t have a security incident and then fix it. You had a security incident, and then you caused an outage on top of it."]
    }), "\n", createVNode(_components.p, {
      children: "And the repair goes through an app store: new build, submission, review, release, then you wait for people to update. Some never will."
    }), "\n", createVNode(_components.h2, {
      id: "hardcoded-key-vs-key-vault-the-cost-of-rotation",
      children: "Hardcoded key vs Key Vault: the cost of rotation"
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two columns showing the same leaked key. Left, \"Key inside the app\": the key leaks because someone unzipped the app; in red, you switch the key off and all 40,000 installed apps stop working at the same second; in red, the fix waits for a new build, app store review and users updating, which takes days. Right, \"Key in Key Vault, behind your API\": the key leaks from a log or laptop but was never in the app; you rotate it in Key Vault with one command; in green, customers notice nothing, in minutes rather than days.",
          src: __0___images_rotation_side_by_side_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same leak, two outcomes. The difference is where the key lived."
      })]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Key hardcoded in the app"
          }), createVNode(_components.th, {
            children: "Key in Key Vault behind your API"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Who can read it"
          }), createVNode(_components.td, {
            children: "Anyone with the app"
          }), createVNode(_components.td, {
            children: "Your API’s managed identity"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "How you rotate it"
          }), createVNode(_components.td, {
            children: "New build + store review"
          }), createVNode(_components.td, {
            children: "One CLI command"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Time to fix"
          }), createVNode(_components.td, {
            children: "Days"
          }), createVNode(_components.td, {
            children: "Minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "What customers see"
          }), createVNode(_components.td, {
            children: "Broken app until they update"
          }), createVNode(_components.td, {
            children: "Nothing"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Old installs"
          }), createVNode(_components.td, {
            children: "Broken forever"
          }), createVNode(_components.td, {
            children: "Unaffected"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-rule",
      children: "The rule"
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "A secret is only a secret if you can replace it in one place, right now, without asking anyone for permission."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "If fixing it needs an app store release, it was never a secret."
    }), "\n", createVNode(_components.h2, {
      id: "what-that-looks-like-on-azure",
      children: "What that looks like on Azure"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "The app holds no service key — only a user token from Microsoft Entra ID that expires in about an hour."
      }), "\n", createVNode(_components.li, {
        children: "Your API holds the relationship with Azure and reads secrets from Azure Key Vault at runtime with a managed identity."
      }), "\n", createVNode(_components.li, {
        children: "Rotation is a Key Vault operation. New version, done. The app never knew the key existed, so it doesn’t care that it changed."
      }), "\n"]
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
            children: " keyvault"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " secret"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " set"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --vault-name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " msdev-kv"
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
            children: " OpenAiKey"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --value"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " <"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "new-ke"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "y"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ">"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["No build. No store review. No waiting. (One catch: if your API caches secrets at startup, set a ", createVNode(_components.code, {
        children: "ReloadInterval"
      }), ": details in ", createVNode(_components.a, {
        href: "../azure-key-vault-explained",
        children: "Azure Key Vault explained"
      }), ".)"]
    }), "\n", createVNode(_components.h2, {
      id: "better-still-no-key-at-all",
      children: "Better still: no key at all"
    }), "\n", createVNode(_components.p, {
      children: "For Azure-to-Azure calls, use managed identity and skip keys entirely. Azure SQL, Storage, Service Bus, Cosmos DB and Azure OpenAI all support it. A key you never created can’t leak, and never needs rotating."
    }), "\n", createVNode(_components.h2, {
      id: "how-a-stolen-key-usually-shows-up",
      children: "How a stolen key usually shows up"
    }), "\n", createVNode(_components.p, {
      children: "As a bill, not an alert. A stolen key is rarely used to delete things: deletion gets noticed. It gets used quietly, and on consumption services like Azure OpenAI, that looks like a very large invoice."
    }), "\n", createVNode($$Callout, {
      type: "warning",
      children: createVNode(_components.p, {
        children: ["Set a budget alert on the subscription ", createVNode(_components.strong, {
          children: "and"
        }), " a cost anomaly alert on the resource now, before you need them. Otherwise your first signal is the invoice."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "what-should-you-do-if-a-key-leaks-today",
      children: "What should you do if a key leaks today?"
    }), "\n", createVNode(_components.p, {
      children: "Order matters more than speed here:"
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Five steps top to bottom: check whether the key is being used in Azure Monitor logs grouped by caller IP; ship a version that no longer needs it; move traffic to the secondary key; a dashed check asking whether anything still uses the primary, with \"yes: keep moving traffic first\" beside it; and finally, in green, regenerate the primary, then the secondary.",
          src: __1___images_leak_response_order_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — swap, confirm, then regenerate. Regenerating first is what turns an incident into an outage."
      })]
    }), "\n", createVNode(_components.p, {
      children: "Write this down somewhere your team can find at 3am. You don’t want to be reconstructing it from memory during one."
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A key hardcoded in a mobile app can’t be rotated without breaking every installed copy — the fix and the outage are the same event."
      }), "\n", createVNode(_components.li, {
        children: "If replacing a secret needs an app store release, it doesn’t meet the bar for “secret”."
      }), "\n", createVNode(_components.li, {
        children: "Key Vault plus managed identity makes rotation a one-line command customers never notice."
      }), "\n", createVNode(_components.li, {
        children: "Stolen keys on consumption services usually show up on the bill first — set budget and cost anomaly alerts in advance."
      }), "\n", createVNode(_components.li, {
        children: "When a key leaks, swap to the secondary before regenerating the primary."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/key-vault/general/overview",
        children: "Azure Key Vault overview"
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

const url = "src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/hardcoded-key-blast-radius.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/hardcoded-key-blast-radius.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/hardcoded-key-blast-radius/hardcoded-key-blast-radius.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
