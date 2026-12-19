import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_key_vault_beginner_png__ = new Proxy({"src":"/_astro/key-vault-beginner.CYxGn2IU.png","width":1898,"height":1032,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/azure-key-vault-explained/images/key-vault-beginner.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/azure-key-vault-explained/images/key-vault-beginner.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Azure Key Vault Explained: The One Secret Tutorials Never Remove",
  "seoTitle": "Azure Key Vault Explained",
  "description": "Moving every secret into Key Vault leaves exactly one behind — the credential that opens the vault. A managed identity is what finally gets you to zero.",
  "highlight": "Azure Key Vault stores your secrets, keys and certificates, but a ClientId and ClientSecret in appsettings.json to open it is a relocation, not a fix. Give the App Service a managed identity, grant it Key Vault Secrets User, and use DefaultAzureCredential — the secret count in your repo reaches zero.",
  "publishedAt": "2026-10-18T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Azure Key Vault", "Managed Identity", "Security", "ASP.NET Core", "DefaultAzureCredential"],
  "series": "azure-mobile-security",
  "seriesOrder": 7,
  "cover": "./images/azure-key-vault-explained-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"One secret left over\" and the line \"The credential that opens the vault. A managed identity removes it.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Six secrets into Key Vault, the tutorial ends here\", an arrow labelled \"the leftover\" to a red box reading \"A ClientSecret opens the vault, one master secret\", and an arrow labelled \"the fix\" to a green box reading \"A managed identity, nothing left to leak\".",
  "draft": false,
  "faq": [{
    "q": "What is Azure Key Vault used for?",
    "a": "Azure Key Vault is a managed service that stores secrets (connection strings, API keys), cryptographic keys that never leave the vault, and TLS certificates with auto-renewal. Your application reads what it needs at runtime, and every read is logged, so nothing sensitive has to live in config files or source control."
  }, {
    "q": "Why is a ClientSecret used to authenticate to Key Vault still a problem?",
    "a": "Because it replaces several secrets with one master secret, still stored in the same config file and the same repository. That credential eventually expires — often two years later, after whoever created it has left — and it leaks the same way any other hardcoded secret does."
  }, {
    "q": "How does DefaultAzureCredential work in both local development and Azure?",
    "a": "It tries a sequence of credential sources and uses the first one available: your az login session on your laptop, and the resource's managed identity once deployed. The same line of code authenticates in both places, with no #if DEBUG branching."
  }, {
    "q": "Should Key Vault use access policies or Azure RBAC?",
    "a": "Azure RBAC. Access policies are the older, coarser model. RBAC lets you grant a narrow role like Key Vault Secrets User — read-only, secrets-only — so the application identity cannot write, delete or list keys even if it is compromised."
  }, {
    "q": "Does a rotated Key Vault secret update a running ASP.NET Core app?",
    "a": "Not by default. AddAzureKeyVault reads secrets at startup and caches them, so the running app keeps the old value until it restarts. Pass a ReloadInterval in the options so rotation takes effect without a redeploy."
  }],
  "quiz": [{
    "q": "Every secret has moved to Key Vault, but appsettings.json still holds a ClientId and ClientSecret to open the vault. What removes that last secret?",
    "options": ["Encrypting appsettings.json", "Moving the ClientSecret to an environment variable", "A managed identity on the App Service, with DefaultAzureCredential", "A second Key Vault that stores the first vault's secret"],
    "answer": "C",
    "explain": "A managed identity gives the resource itself an identity, with no password or certificate on disk, and Azure rotates its tokens. DefaultAzureCredential uses az login on your laptop and the managed identity in Azure, so one line works in both places.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "Which Azure RBAC role should the application identity get on the vault?",
    "options": ["Key Vault Secrets User", "Key Vault Administrator", "Owner", "Key Vault Crypto Officer"],
    "answer": "A",
    "explain": "Key Vault Secrets User is read-only and secrets-only. The app has no business writing, deleting or listing keys, so it shouldn't be able to, even if it is compromised. RBAC replaces the older, coarser access policy model.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "You rotate a secret in Key Vault, but the running ASP.NET Core app keeps using the old value. Why?",
    "options": ["Key Vault keeps the old version active for 24 hours", "The managed identity token has expired", "AddAzureKeyVault reads secrets at startup and caches them unless ReloadInterval is set", "Soft delete restored the old version"],
    "answer": "C",
    "explain": "The configuration provider reads once at startup and caches. Without a ReloadInterval, the app keeps the old value until it restarts, so your 'no redeploy' rotation quietly needs one.",
    "exam": "AI-200",
    "skill": "Implement secure Azure solutions"
  }, {
    "q": "Which Key Vault setting stops a compromised identity from destroying your secrets permanently?",
    "options": ["Soft delete", "Purge protection", "Secret expiry dates", "Diagnostic logging"],
    "answer": "B",
    "explain": "Soft delete is on by default, but a deleted secret can still be purged. Purge protection blocks that permanent delete. Logging tells you who read what, and expiry dates warn you before a secret lapses.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "Your API calls Azure SQL, Storage and Azure OpenAI. What is better than storing their keys in Key Vault?",
    "options": ["Store the keys in the mobile app", "Rotate the keys every week", "Put the keys in GitHub Actions secrets", "Authenticate to those services with the managed identity directly, so no key exists"],
    "answer": "D",
    "explain": "Azure SQL, Storage, Service Bus, Cosmos DB and Azure OpenAI all accept managed identity directly. A secret you never created can't leak, expire or be rotated wrong.",
    "exam": "AZ-305",
    "skill": "Design identity, governance, and monitoring solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-is-azure-key-vault",
    "text": "What is Azure Key Vault?"
  }, {
    "depth": 2,
    "slug": "what-key-vault-tutorials-leave-out",
    "text": "What Key Vault tutorials leave out"
  }, {
    "depth": 2,
    "slug": "how-does-managed-identity-remove-the-last-secret",
    "text": "How does managed identity remove the last secret?"
  }, {
    "depth": 2,
    "slug": "access-policies-vs-rbac",
    "text": "Access policies vs RBAC"
  }, {
    "depth": 2,
    "slug": "settings-to-turn-on-before-you-need-them",
    "text": "Settings to turn on before you need them"
  }, {
    "depth": 2,
    "slug": "when-a-rotated-secret-does-not-take-effect",
    "text": "When a rotated secret does not take effect"
  }, {
    "depth": 2,
    "slug": "better-still-no-secret-at-all",
    "text": "Better still: no secret at all"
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
      children: "You moved every secret into Key Vault. The database password, the payment provider key, the Maps key, the OpenAI key — all six, gone from config. Nice work."
    }), "\n", createVNode(_components.p, {
      children: ["Now open ", createVNode(_components.code, {
        children: "appsettings.json"
      }), ". There’s still a ", createVNode(_components.code, {
        children: "ClientId"
      }), " and a ", createVNode(_components.code, {
        children: "ClientSecret"
      }), " in there. You have exactly one secret left, and it’s the worst one: it opens all the others."]
    }), "\n", createVNode(_components.h2, {
      id: "what-is-azure-key-vault",
      children: "What is Azure Key Vault?"
    }), "\n", createVNode(_components.p, {
      children: "Azure Key Vault is a managed store for the three kinds of sensitive material an app needs, with an audit log of every read:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Kind"
          }), createVNode(_components.th, {
            children: "What it holds"
          }), createVNode(_components.th, {
            children: "Can the app read the raw value?"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Secrets"
            })
          }), createVNode(_components.td, {
            children: "Connection strings, API keys — anything that’s just a string"
          }), createVNode(_components.td, {
            children: "Yes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Keys"
            })
          }), createVNode(_components.td, {
            children: "Cryptographic keys"
          }), createVNode(_components.td, {
            children: "No — you send data to be signed or wrapped"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Certificates"
            })
          }), createVNode(_components.td, {
            children: "TLS certs, with auto-renewal from an integrated CA"
          }), createVNode(_components.td, {
            children: "Yes, as a secret"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-key-vault-tutorials-leave-out",
      children: "What Key Vault tutorials leave out"
    }), "\n", createVNode(_components.p, {
      children: "The credential that opens the vault. Almost every tutorial ends at “and now your secrets are in the vault”, with the app authenticating using a client id and secret that are… in the config file."
    }), "\n", createVNode(_components.p, {
      children: "You didn’t remove a secret. You swapped six for one master secret, in the same file, in the same repo. And that one expires — usually at 2am, usually 24 months after the person who created it left the company."
    }), "\n", createVNode(_components.h2, {
      id: "how-does-managed-identity-remove-the-last-secret",
      children: "How does managed identity remove the last secret?"
    }), "\n", createVNode(_components.p, {
      children: "Azure gives the resource itself an identity. No password, no certificate, nothing on disk. The platform hands short-lived tokens to your App Service and rotates them for you."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two columns. Left, \"The tutorial way: one secret left\": appsettings.json still holds a ClientId and ClientSecret that open the vault, Key Vault opens for anyone holding that secret, and two years later the secret expires at 2am after its creator has left. Right, \"With managed identity: zero secrets\": your app starts up with an Azure identity like a staff badge, Azure vouches for it with a short-lived token it renews automatically, Key Vault checks the Key Vault Secrets User role, and the secrets arrive in config with nothing secret in your code or repo.",
          src: __0___images_key_vault_beginner_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the tutorial way leaves one secret behind; a managed identity removes it."
      })]
    }), "\n", createVNode(_components.p, {
      children: "Here’s the whole change in ASP.NET Core:"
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
            children: "builder.Configuration."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AddAzureKeyVault"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Uri"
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
            children: "\"https://msdev-kv.vault.azure.net/\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    new"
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
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["That’s it. ", createVNode(_components.code, {
        children: "DefaultAzureCredential"
      }), " uses your ", createVNode(_components.code, {
        children: "az login"
      }), " on your laptop and the managed identity once deployed, so the same line works in both places with no ", createVNode(_components.code, {
        children: "#if DEBUG"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "access-policies-vs-rbac",
      children: "Access policies vs RBAC"
    }), "\n", createVNode(_components.p, {
      children: ["RBAC. Key Vault has two permission models, and access policies are the older, all-or-nothing one. With Azure RBAC you grant ", createVNode(_components.strong, {
        children: "Key Vault Secrets User"
      }), " — read only, secrets only. Your app has no business writing, deleting or listing keys, so don’t give it the ability to."]
    }), "\n", createVNode(_components.h2, {
      id: "settings-to-turn-on-before-you-need-them",
      children: "Settings to turn on before you need them"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Soft delete and purge protection."
        }), " Soft delete is on by default now; purge protection isn’t. Purge protection is the one that stops a compromised identity from destroying your secrets permanently."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Diagnostic logging"
        }), " to Log Analytics. “Who read which secret, and when” is the whole reason to use a vault instead of an environment variable."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A firewall or private endpoint"
        }), ", so the vault isn’t reachable from the internet."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Expiry dates"
        }), " on secrets, plus the Event Grid near-expiry event wired to something that pages a human."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "when-a-rotated-secret-does-not-take-effect",
      children: "When a rotated secret does not take effect"
    }), "\n", createVNode($$Callout, {
      type: "warning",
      title: "The cache that catches everyone",
      children: createVNode(_components.p, {
        children: [createVNode(_components.code, {
          children: "AddAzureKeyVault"
        }), " reads at startup and caches. Rotate a secret and the running app keeps the old value until it restarts — unless you set a ", createVNode(_components.code, {
          children: "ReloadInterval"
        }), ". Without one, your “no redeploy” rotation quietly needs a redeploy."]
      })
    }), "\n", createVNode(_components.p, {
      children: ["That’s the exact scenario in ", createVNode(_components.a, {
        href: "../hardcoded-key-blast-radius",
        children: "what happens when a key has to be rotated fast"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "better-still-no-secret-at-all",
      children: "Better still: no secret at all"
    }), "\n", createVNode(_components.p, {
      children: "For Azure-to-Azure calls, skip the vault as well. Azure SQL, Storage, Service Bus, Cosmos DB and Azure OpenAI all accept managed identity directly. A secret you never created can’t leak, can’t expire, and can’t be rotated wrong."
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Authenticating to Key Vault with a ", createVNode(_components.code, {
          children: "ClientId"
        }), "/", createVNode(_components.code, {
          children: "ClientSecret"
        }), " just moves the problem into one master secret."]
      }), "\n", createVNode(_components.li, {
        children: ["Managed identity plus ", createVNode(_components.code, {
          children: "DefaultAzureCredential"
        }), " removes the last stored credential, and works the same locally and in Azure."]
      }), "\n", createVNode(_components.li, {
        children: ["Grant ", createVNode(_components.strong, {
          children: "Key Vault Secrets User"
        }), " through RBAC so the app can read secrets and nothing else."]
      }), "\n", createVNode(_components.li, {
        children: "Turn on purge protection and diagnostic logging before an incident, not during one."
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "AddAzureKeyVault"
        }), " caches at startup — set a ", createVNode(_components.code, {
          children: "ReloadInterval"
        }), " or rotation silently needs a redeploy."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Official documentation: ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/azure/key-vault/general/overview",
        children: "Azure Key Vault overview"
      }), " and ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/overview",
        children: "managed identities"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Earlier in this series: ", createVNode(_components.a, {
        href: "/blog/secure-mobile-api-five-steps/",
        children: "Secure a Mobile API in Five Steps: The Order Is the Whole Point"
      }), " and ", createVNode(_components.a, {
        href: "/blog/hardcoded-key-blast-radius/",
        children: "The Blast Radius of a Hardcoded API Key in a Mobile App"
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

const url = "src/content/blog/azure-mobile-security/azure-key-vault-explained/azure-key-vault-explained.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/azure-key-vault-explained/azure-key-vault-explained.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/azure-key-vault-explained/azure-key-vault-explained.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
