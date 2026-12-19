import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_azure_bicep_copilot_skill_three_gates_png__ = new Proxy({"src":"/_astro/azure-bicep-copilot-skill-three-gates.BXuIOvZJ.png","width":1338,"height":1014,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/images/azure-bicep-copilot-skill-three-gates.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/images/azure-bicep-copilot-skill-three-gates.png");
							return target[name];
						}
					});

const __1___images_azure_skill_bicep_default_versus_guarded_png__ = new Proxy({"src":"/_astro/azure-skill-bicep-default-versus-guarded.BJVUb1cc.png","width":1218,"height":786,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/images/azure-skill-bicep-default-versus-guarded.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/images/azure-skill-bicep-default-versus-guarded.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Building an Azure Copilot Skill: Secure, Cost-Aware Cloud Baselines with Bicep, Start to Finish",
  "description": "Build one GitHub Copilot Skill (SKILL.md) that guards your Azure Bicep: Managed Identity, private networking and cost tiers Copilot will not violate.",
  "publishedAt": "2026-05-21T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "categories": ["azure", "devops"],
  "tags": ["GitHub Copilot", "Copilot Skills", "SKILL.md", "Azure", "Bicep", "Infrastructure as Code", "Managed Identity", "Key Vault", "Cloud Security", "FinOps", "AI-assisted development"],
  "seoTitle": "GitHub Copilot Azure Skill for Bicep",
  "highlight": "An Azure Copilot Skill is not a code generator. It is a policy your AI will not violate. It lives at .github/skills/azure-service-baseline/SKILL.md and shifts security and cost catches left, into the editor: Managed Identity over keys, secrets in Key Vault, public network access off, and cheap tiers in non-prod, before any of it reaches a PR or a cloud bill.",
  "cover": "./images/build-azure-copilot-skill-secure-cost-aware-bicep-cover.png",
  "coverAlt": "Share banner headed GITHUB COPILOT - AGENTS.MD and \"Guardrails, not generated code\", with the line \"The cheapest cost fix is the one Copilot never suggests in the first place.\" On the right, a red box reads \"What Copilot writes by default: sku P1v3, publicNetworkAccess Enabled\" - correct, deployable, quietly expensive - and an arrow runs down through an amber box, \"SKILL.md, azure-service-baseline: the security floor and the cost ceiling, written down once\", into a green box, \"What it writes instead: Managed Identity, Key Vault reference, sku B1\", caught in the editor, not in the bill.",
  "series": "agents-md-instructions",
  "seriesOrder": 7,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "Can a GitHub Copilot Skill enforce cloud security policy?",
    "a": "Yes, at authoring time. A Skill encodes hard rules (Managed Identity over keys, secrets in Key Vault, public network access disabled) that Copilot follows when it writes Bicep, so the insecure default never gets typed. It is a preventive control in the editor, not runtime enforcement: pair it with Azure Policy."
  }, {
    "q": "Does an Azure Copilot Skill replace Azure Policy or Bicep linting?",
    "a": "No, and it should not try to. Azure Policy enforces at deploy and run time; the Bicep linter and PSRule check the template; a Copilot Skill shifts the same rules left into the moment code is written. They are three gates at three stages. The Skill catches the mistake earliest and cheapest, but the other two still guarantee it."
  }, {
    "q": "Where do Copilot Skills live in an infrastructure repo?",
    "a": "Each Skill is a folder under .github/skills at the root of your IaC repo, with a SKILL.md inside, for example .github/skills/azure-service-baseline/SKILL.md. It sits beside your Bicep modules, gets committed, and is reviewed in pull requests, so every engineer deploys against the same baseline."
  }, {
    "q": "Can a Copilot Skill enforce cost rules and SKUs?",
    "a": "Yes. Put explicit tier rules in the Skill: default non-prod compute to cheap SKUs like App Service B1, require written sign-off before any Premium or P-tier plan, and mandate cost-center and owner tags. Copilot then defaults to the cheap, tagged option and flags the expensive one instead of silently picking it."
  }, {
    "q": "Why won't my Azure Copilot Skill activate?",
    "a": "The description is almost always the problem. Copilot matches your task against each Skill description, so a vague line like \"helps with Azure\" never fires. Name the real trigger words (\"deploy\", \"bicep\", \"provision\", \"app service\", \"storage account\") and exclude application-code tasks so it does not fire on the wrong work."
  }, {
    "q": "How do I find expensive or public Azure resources that are already deployed?",
    "a": "Query Azure Resource Graph. One query lists App Service plans on Premium SKUs in non-production resource groups; another lists storage accounts whose publicNetworkAccess is not Disabled. Run them with az graph query or in the portal, weekly, to catch what slipped past the Skill, the linter and Azure Policy."
  }],
  "quiz": [{
    "q": "Where does an Azure Copilot Skill sit among the three gates against a bad resource?",
    "options": ["It replaces Azure Policy at deploy time", "It runs after deployment, like Resource Graph", "It is the leftmost gate, catching the insecure default as the Bicep is typed, before the linter and Azure Policy", "It replaces the Bicep linter in CI"],
    "answer": "C",
    "explain": "The Skill is a preventive control at authoring time and has no enforcement power. The Bicep linter or PSRule checks in CI, and Azure Policy is the guarantee at deploy and run time. Left-shift, not replacement.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "A Copilot-written storage account has publicNetworkAccess unset. What does that mean?",
    "options": ["Public access is enabled", "Public access is disabled", "Only Azure services can reach it", "The deployment fails"],
    "answer": "A",
    "explain": "Unset means enabled. The Skill requires publicNetworkAccess: 'Disabled' and allowBlobPublicAccess: false, plus a private endpoint so the account stays reachable from inside the VNet.",
    "exam": "AZ-305",
    "skill": "Design data storage solutions"
  }, {
    "q": "How should an App Service read a third-party API key in the Skill's Bicep?",
    "options": ["As a literal value in appSettings", "As a Bicep parameter with a default value", "As a Key Vault reference resolved at runtime by the app's managed identity", "From an environment variable in the pipeline"],
    "answer": "C",
    "explain": "The secret never lands in the Bicep, the params or the portal. Without the Skill, Copilot often writes value: 'sk-live-…' directly, which is deployable and a leak the moment it hits Git history.",
    "exam": "AZ-305",
    "skill": "Design identity, governance, and monitoring solutions"
  }, {
    "q": "How does the Skill handle Premium SKUs in non-production?",
    "options": ["It bans them completely", "It defaults to B1 and requires a written sign-off note in the PR before any Premium tier", "It picks Premium when load is expected", "It leaves SKU choice to Azure Advisor"],
    "answer": "B",
    "explain": "Premium isn't banned, because a load test may need it. It just can't be the silent default any more. Defaults are policy, so make the cheap choice the path of least resistance.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }, {
    "q": "Which tool finds Premium App Service plans already running in non-prod resource groups across every subscription?",
    "options": ["Azure Advisor score", "The Bicep linter", "Copilot Chat", "An Azure Resource Graph query, run with az graph query"],
    "answer": "D",
    "explain": "Resource Graph asks every subscription at once what is deployed. The queries are the last gate, finding problems after they cost money. Their weekly count is the Skill's scorecard, and they rely on the env tag being present.",
    "exam": "AZ-104",
    "skill": "Monitor and maintain Azure resources"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "four-months-of-the-convenient-default",
    "text": "Four months of the convenient default"
  }, {
    "depth": 2,
    "slug": "the-queries-that-found-them",
    "text": "The queries that found them"
  }, {
    "depth": 2,
    "slug": "why-an-azure-copilot-skill-is-different-guardrails-not-generated-code",
    "text": "Why an Azure Copilot Skill is different: guardrails, not generated code"
  }, {
    "depth": 2,
    "slug": "what-you-need-before-we-start",
    "text": "What you need before we start"
  }, {
    "depth": 3,
    "slug": "where-the-skill-lives-in-an-iac-repo",
    "text": "Where the Skill lives in an IaC repo"
  }, {
    "depth": 2,
    "slug": "building-the-azure-service-baseline-skillmd-section-by-section",
    "text": "Building the azure-service-baseline SKILL.md, section by section"
  }, {
    "depth": 3,
    "slug": "1-frontmatter-the-description-is-the-trigger",
    "text": "1. Frontmatter: the description is the trigger"
  }, {
    "depth": 3,
    "slug": "2-purpose-and-when-not-to-use-it",
    "text": "2. Purpose, and when NOT to use it"
  }, {
    "depth": 3,
    "slug": "3-inputs-the-skill-requires",
    "text": "3. Inputs the Skill requires"
  }, {
    "depth": 3,
    "slug": "4-security-rules-non-negotiable",
    "text": "4. Security rules (non-negotiable)"
  }, {
    "depth": 3,
    "slug": "5-cost-rules",
    "text": "5. Cost rules"
  }, {
    "depth": 3,
    "slug": "6-reliability-and-convention-rules",
    "text": "6. Reliability and convention rules"
  }, {
    "depth": 3,
    "slug": "7-the-numbered-workflow",
    "text": "7. The numbered workflow"
  }, {
    "depth": 2,
    "slug": "the-bicep-the-skill-produces",
    "text": "The Bicep the Skill produces"
  }, {
    "depth": 3,
    "slug": "the-validation-checklist-framed-as-a-pr-gate",
    "text": "The validation checklist, framed as a PR gate"
  }, {
    "depth": 3,
    "slug": "expected-output",
    "text": "Expected output"
  }, {
    "depth": 2,
    "slug": "testing-the-skill-for-real",
    "text": "Testing the Skill for real"
  }, {
    "depth": 2,
    "slug": "azure-specific-gotchas-the-skill-should-encode",
    "text": "Azure-specific gotchas the Skill should encode"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-the-azure-skill",
    "text": "How efficient is the Azure Skill?"
  }, {
    "depth": 2,
    "slug": "questions-a-tech-lead-will-ask-about-this",
    "text": "Questions a tech lead will ask about this"
  }, {
    "depth": 2,
    "slug": "what-to-do-on-day-one",
    "text": "What to do on day one"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "the-next-storage-account",
    "text": "The next storage account"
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
      children: ["An Azure Copilot Skill is one ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " file that turns your cloud security and cost policy into rules GitHub Copilot follows while it writes ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview",
        children: "Bicep"
      }), ": Managed Identity over keys, secrets in Key Vault, public network access off, cheap tiers outside production. This is a build-along from an empty file to a tested guardrail, and it starts with the kind of resource the Skill exists to prevent."]
    }), "\n", createVNode(_components.p, {
      children: "Picture a test subscription for the API behind a food delivery app like MSDevBuild Eats. A P1v3 App Service plan has been running in it for four months. Someone copied a Bicep block from a production template, changed the resource name, and deployed it to a throwaway environment nobody looked at. It serves maybe a hundred requests a day, and it costs several times what a basic plan would. Nothing is broken. That is the problem."
    }), "\n", createVNode(_components.p, {
      children: "It is not a mistake of skill. It is a mistake of default. The convenient thing to copy was the expensive thing, and nobody in the loop was asked “does a test environment need a premium plan?”"
    }), "\n", createVNode(_components.p, {
      children: "Now add Copilot. Ask it to “provision a storage account for the orders service” and it gives you correct, deployable Bicep with, unless you say otherwise, public network access left on, an access key in the output, no diagnostics and no tags. Copilot knows the Azure resource schema. It does not know the security floor and the cost ceiling your team agreed on."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, with real Bicep",
      children: createVNode(_components.p, {
        children: "The subscription and its four months are a scenario. The Bicep, the Skill and the Resource Graph queries below are real and deployable; run the queries against your own subscriptions to see what they find."
      })
    }), "\n", createVNode(_components.h2, {
      id: "four-months-of-the-convenient-default",
      children: "Four months of the convenient default"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "When"
          }), createVNode(_components.th, {
            children: "What happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 1"
          }), createVNode(_components.td, {
            children: "A production App Service block is copied into a test environment, SKU and all: P1v3"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 1"
          }), createVNode(_components.td, {
            children: ["Copilot adds a storage account for test data. ", createVNode(_components.code, {
              children: "publicNetworkAccess"
            }), " is left unset, which means enabled"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 2"
          }), createVNode(_components.td, {
            children: ["An access key from that account ends up in a ", createVNode(_components.code, {
              children: ".env"
            }), " file and a shared Postman collection"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 3"
          }), createVNode(_components.td, {
            children: "An incident in test needs logs. The resources never had diagnostics"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 4"
          }), createVNode(_components.td, {
            children: "A quarterly cost review finds the plan. Nothing had ever failed, so nothing had ever been looked at"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Every one of those resources passed review, because each one was correct Azure. None of them was the Azure the team had agreed to run."
    }), "\n", createVNode(_components.h2, {
      id: "the-queries-that-found-them",
      children: "The queries that found them"
    }), "\n", createVNode(_components.p, {
      children: "Azure Resource Graph can ask every subscription at once what is actually deployed. Two queries cover the scenario’s two worst defaults:"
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
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# App Service plans on Premium SKUs outside production"
          })
        }), "\n", createVNode(_components.span, {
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
            children: " graph"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " query"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -q"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "resources"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| where type =~ 'microsoft.web/serverfarms'"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| where tostring(tags.env) != 'prod'"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| where tostring(sku.tier) startswith 'Premium'"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| project name, resourceGroup, sku = tostring(sku.name), env = tostring(tags.env)\""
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
            children: "# Storage accounts that still accept traffic from the public internet"
          })
        }), "\n", createVNode(_components.span, {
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
            children: " graph"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " query"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -q"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "resources"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| where type =~ 'microsoft.storage/storageaccounts'"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| where tostring(properties.publicNetworkAccess) != 'Disabled'"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "| project name, resourceGroup, allowSharedKeyAccess = properties.allowSharedKeyAccess\""
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "az graph query"
      }), " needs the ", createVNode(_components.code, {
        children: "resource-graph"
      }), " CLI extension, and the same queries run unchanged in the Resource Graph Explorer in the portal. In the scenario, the first query returns the four-month-old P1v3 plan, and the second returns every storage account Copilot ever wrote without being told otherwise."]
    }), "\n", createVNode(_components.p, {
      children: "These queries are the last gate, the one that finds problems after they cost money. The Skill in this article is the first."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Four gates in order, from earliest to latest. Gate 1, in the editor, the Copilot Skill, where the insecure default is never typed; labelled earliest and cheapest. Gate 2, in CI, the Bicep linter and PSRule, which check template rules on every build. Gate 3, at deploy, Azure Policy, which denies or audits anything that reaches Azure. Gate 4, after deploy, Resource Graph queries that find what slipped through, weekly; labelled latest and most expensive. The green outcome: each gate rarely fires, because the one above it held.",
          src: __0___images_azure_bicep_copilot_skill_three_gates_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — four gates against a bad resource. The Skill is the first and cheapest; the Resource Graph queries above are the last."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-skill-azure-bicep-guardrails']
    }), "\n", createVNode(_components.p, {
      children: ["For the theory of what a Skill is and how it loads on demand, read ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "why Copilot Skills exist"
      }), " first. Here we build an Azure one."]
    }), "\n", createVNode(_components.h2, {
      id: "why-an-azure-copilot-skill-is-different-guardrails-not-generated-code",
      children: "Why an Azure Copilot Skill is different: guardrails, not generated code"
    }), "\n", createVNode(_components.p, {
      children: ["Here is the shift that makes this Skill unlike the others. In the ", createVNode(_components.a, {
        href: "/blog/build-first-github-copilot-skill-dotnet-clean-architecture/",
        children: ".NET"
      }), " and ", createVNode(_components.a, {
        href: "/blog/build-flutter-github-copilot-skill-riverpod-firebase/",
        children: "Flutter"
      }), " walkthroughs, the Skill taught Copilot to ", createVNode(_components.em, {
        children: "generate"
      }), " something: a CQRS feature, a BLoC screen. The value was in the code it produced. An Azure Skill is mostly the opposite. Its value is in the code it refuses to produce."]
    }), "\n", createVNode(_components.p, {
      children: ["Think of it as a policy your AI will not violate. Provisioning a resource is easy; provisioning it ", createVNode(_components.em, {
        children: "safely and cheaply"
      }), " is a hundred small decisions where the convenient answer and the correct answer point in different directions. An Azure Copilot Skill encodes those decisions once, so Copilot picks the correct answer by default instead of the convenient one."]
    }), "\n", createVNode(_components.p, {
      children: ["Quick definition: ", createVNode(_components.strong, {
        children: "an Azure Copilot Skill is a SKILL.md file that encodes your cloud security and cost policy as hard rules, so Copilot writes compliant Bicep in the editor rather than the insecure-but-convenient default."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The real win is ", createVNode(_components.em, {
        children: "when"
      }), " the catch happens. Most teams have three gates against a bad resource:"]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Gate"
          }), createVNode(_components.th, {
            children: "When it runs"
          }), createVNode(_components.th, {
            children: "What it catches"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Copilot Skill"
          }), createVNode(_components.td, {
            children: "As you type the Bicep"
          }), createVNode(_components.td, {
            children: "The insecure default, before it exists"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Bicep linter / PSRule"
          }), createVNode(_components.td, {
            children: "On build / in CI"
          }), createVNode(_components.td, {
            children: "Template-level rule breaks"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Azure Policy"
          }), createVNode(_components.td, {
            children: "At deploy and run time"
          }), createVNode(_components.td, {
            children: "Anything that reaches the cloud"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Notice the Skill is the leftmost gate. It shifts security and cost catches into the editor, before the pull request, before CI, long before the bill. That is the whole pitch: the cheapest security fix and the cheapest cost fix are the ones your AI never suggests in the first place."
    }), "\n", createVNode(_components.p, {
      children: ["One thing I want to be honest about up front: ", createVNode(_components.strong, {
        children: "a Skill does not replace Azure Policy or Bicep linting, and it must not pretend to."
      }), " A Skill is a preventive control at authoring time. It has no enforcement power. A developer can ignore Copilot and type the insecure thing by hand. Azure Policy is your guarantee at deploy time; the linter is your guarantee in CI. The Skill just means the other two gates almost never have to reject anything, because the problem never got written. Left-shift, not replacement."]
    }), "\n", createVNode(_components.h2, {
      id: "what-you-need-before-we-start",
      children: "What you need before we start"
    }), "\n", createVNode(_components.p, {
      children: "This is a hands-on build. Here is the setup I am assuming. Nothing exotic."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["An ", createVNode(_components.strong, {
          children: "infrastructure-as-code repo"
        }), " using ", createVNode(_components.strong, {
          children: "Bicep modules"
        }), ": a ", createVNode(_components.code, {
          children: "modules/"
        }), " folder with reusable files (", createVNode(_components.code, {
          children: "app-service.bicep"
        }), ", ", createVNode(_components.code, {
          children: "storage.bicep"
        }), ", and so on), stitched by a ", createVNode(_components.code, {
          children: "main.bicep"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["A ", createVNode(_components.strong, {
          children: "naming and tagging convention"
        }), " your team already agreed on. A common one is ", createVNode(_components.code, {
          children: "<workload>-<service>-<env>"
        }), " for names, and every resource carries ", createVNode(_components.code, {
          children: "env"
        }), ", ", createVNode(_components.code, {
          children: "owner"
        }), ", and ", createVNode(_components.code, {
          children: "costCenter"
        }), " tags."]
      }), "\n", createVNode(_components.li, {
        children: ["A central ", createVNode(_components.strong, {
          children: "Log Analytics workspace"
        }), " for diagnostics. If you do not have one yet, that is the first module you should write."]
      }), "\n", createVNode(_components.li, {
        children: ["GitHub Copilot with ", createVNode(_components.strong, {
          children: "Agent Skills"
        }), " on your plan, in VS Code or Visual Studio, with the Bicep extension."]
      }), "\n", createVNode(_components.li, {
        children: "A repo you can commit to, because Skills are files in the repo."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "One honest note. Agent Skills is a fast-moving area, and exact availability and folder conventions shift between Copilot releases. Treat the paths here as the current shape and confirm against your Copilot version. The thinking is stable even when the plumbing moves."
    }), "\n", createVNode(_components.h3, {
      id: "where-the-skill-lives-in-an-iac-repo",
      children: "Where the Skill lives in an IaC repo"
    }), "\n", createVNode(_components.p, {
      children: ["A Skill is a folder with a ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " inside it, under ", createVNode(_components.code, {
        children: ".github/skills"
      }), " at the repo root. Here is the layout we are building toward."]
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
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "platform-infra/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ .github/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  └─ skills/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│     └─ azure-service-baseline/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│        └─ SKILL.md            <- the guardrail we are building"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ modules/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ app-service.bicep"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ storage.bicep"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ key-vault.bicep"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  └─ diagnostics.bicep"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ env/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ prod.bicepparam"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  └─ nonprod.bicepparam"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└─ main.bicep"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["To confirm Copilot can see the Skill: open the repo, ask Copilot in the agent to “list the Skills you have available for this workspace”, and check that ", createVNode(_components.code, {
        children: "azure-service-baseline"
      }), " shows up. If it does not, the folder path or the frontmatter is wrong, and nothing below it will fire."]
    }), "\n", createVNode(_components.h2, {
      id: "building-the-azure-service-baseline-skillmd-section-by-section",
      children: "Building the azure-service-baseline SKILL.md, section by section"
    }), "\n", createVNode(_components.p, {
      children: "We will grow this file from the top down, the same way I actually write one. Each part earns its place."
    }), "\n", createVNode(_components.h3, {
      id: "1-frontmatter-the-description-is-the-trigger",
      children: "1. Frontmatter: the description is the trigger"
    }), "\n", createVNode(_components.p, {
      children: ["The description is not documentation. It is the activation trigger. Copilot reads the description of every Skill on every task and loads the full body only when the description matches the work. I covered this in depth in the .NET walkthrough, so here I will just say the rule that matters for Azure: ", createVNode(_components.strong, {
        children: "name the resource verbs a developer actually types, and explicitly exclude application code"
      }), ", so the Skill fires on infrastructure and stays silent on a controller."]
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "---"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "name"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "azure-service-baseline"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "description"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": "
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Use when provisioning or changing Azure infrastructure with Bicep —"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  triggers on \"deploy\", \"provision\", \"bicep\", \"azure resource\","
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  \"app service\", \"storage account\", \"key vault\", \"private endpoint\","
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  or any new .bicep module. Enforces the team security and cost"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  baseline: Managed Identity, Key Vault secrets, private networking,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  central diagnostics, and cost-appropriate SKUs. Do NOT use for"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  application code (C#, controllers, business logic) — only for"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  infrastructure and deployment resources."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "---"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "That last sentence does real work. Without it, I have seen an Azure Skill wake up when someone asked for a repository class, because the word “storage” appeared. Excluding the wrong trigger is as important as naming the right one."
    }), "\n", createVNode(_components.h3, {
      id: "2-purpose-and-when-not-to-use-it",
      children: "2. Purpose, and when NOT to use it"
    }), "\n", createVNode(_components.p, {
      children: "Right under the frontmatter, I state the job in one line and, more usefully, the boundary."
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "# Azure Service Baseline"
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Provision Azure resources in Bicep that meet our security and cost"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "floor by default. Every resource this Skill produces is safe to merge"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "without a security exception."
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## When to use"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Adding a new Azure resource (App Service, Storage, SQL, Key Vault…)."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Changing an existing module's SKU, networking, or identity."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## When NOT to use"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Application code of any kind."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " One-off manual portal changes (those belong in a change record, not here)."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Landing-zone / subscription-level policy — that is Azure Policy's job,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  not this Skill's."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "That “when NOT to use” block is the humility the Skill needs. It tells Copilot, and the next engineer reading the file, that this guardrail has edges."
    }), "\n", createVNode(_components.h3, {
      id: "3-inputs-the-skill-requires",
      children: "3. Inputs the Skill requires"
    }), "\n", createVNode(_components.p, {
      children: "Before Copilot writes a line, it should know three things. If the prompt does not supply them, the Skill tells it to ask."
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Required inputs"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Before generating anything, confirm:"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "1."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Service name**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " — the workload this resource belongs to (e.g. \"orders\")."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "2."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Environment**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " — "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`prod`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " or "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`non-prod`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ". This decides SKU and networking."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "3."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Resources needed**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " — which Azure services (App Service, Storage, …)."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "If any is missing, ask for it. Environment is non-negotiable: never"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "assume prod, and never assume non-prod."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The environment input is the one I care about most. It is the single flag that drives both the cost tier and the strictness of the networking rules. Guessing it is how you end up with my four-month premium plan."
    }), "\n", createVNode(_components.h3, {
      id: "4-security-rules-non-negotiable",
      children: "4. Security rules (non-negotiable)"
    }), "\n", createVNode(_components.p, {
      children: "This is the heart of the Skill. These are stated as hard rules, not suggestions, because Copilot treats firm language more firmly."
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Security rules — non-negotiable"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "1."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Identity over keys.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Use system-assigned Managed Identity for"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   service-to-service auth. Never output, store, or reference an access"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   key or a connection string with an embedded secret."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "2."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Secrets in Key Vault.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Any secret (third-party API key, etc.) lives"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   in Key Vault and is read via reference. Never place a secret or a"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   connection string in app settings, params, or the Bicep file."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "3."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Private by default.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Storage, SQL, and databases set"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "   `publicNetworkAccess: 'Disabled'`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " and are reached through a private"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   endpoint. Public access requires an explicit, commented exception."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "4."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Everything is observed.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Every resource sends diagnostic settings"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   to the central Log Analytics workspace. No resource ships dark."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Rule 1 and rule 2 are the two that stop the exact pain from the scenario: the pasted connection string and the leaked key. Rule 3 is the one that surprises developers, because it breaks naive connectivity, and I will come back to that in the gotchas. Rule 4 is the one nobody misses until an incident, and by then it is too late to collect the logs."
    }), "\n", createVNode(_components.h3, {
      id: "5-cost-rules",
      children: "5. Cost rules"
    }), "\n", createVNode(_components.p, {
      children: "Security gets attention. Cost usually does not, until the review. So I give it equal weight in the Skill."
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Cost rules"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "1."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Cheap by default in non-prod.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Non-prod compute defaults to the"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   lowest workable tier (App Service "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: "**B1**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", not P-tier). Storage is"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Standard LRS unless told otherwise."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "2."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Premium needs a reason.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Any P-tier / Premium SKU requires an"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   explicit sign-off note in the PR describing why. Do not select a"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   premium tier silently."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "3."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Non-prod compute auto-shuts-down**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " where the resource supports it."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "4."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Cost tags are mandatory.**"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `costCenter`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " and "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`owner`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " tags are"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   required on every resource. A resource with no owner is a resource"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   nobody will ever turn off."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Rule 2 is the four-month-plan fix, encoded. The premium tier is not banned. Sometimes non-prod genuinely needs it for a load test. It just cannot be the ", createVNode(_components.em, {
        children: "silent"
      }), " default anymore. It has to be a decision someone wrote down."]
    }), "\n", createVNode(_components.h3, {
      id: "6-reliability-and-convention-rules",
      children: "6. Reliability and convention rules"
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Convention rules"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Naming:**"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `<workload>-<service>-<env>`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", lowercase, e.g."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  `orders-api-nonprod`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ". Storage names strip dashes and stay under 24 chars."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Required tags on every resource:**"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `env`"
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
            children: "`owner`"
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
            children: "`costCenter`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **\"Production-ready\" before merge means:**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Managed Identity wired,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  no secret in plain text, public access disabled, diagnostics attached,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  correct SKU for the environment, all three tags present."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "That last definition is the contract. When Copilot or a reviewer asks “is this done?”, this is the answer. It also becomes the PR checklist later, which is deliberate: one definition, used at authoring time and at review time."
    }), "\n", createVNode(_components.h3, {
      id: "7-the-numbered-workflow",
      children: "7. The numbered workflow"
    }), "\n", createVNode(_components.p, {
      children: ["Rules tell Copilot ", createVNode(_components.em, {
        children: "what"
      }), ". The workflow tells it ", createVNode(_components.em, {
        children: "in what order"
      }), ", which matters because networking and identity depend on resources that must exist first."]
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Workflow"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "1."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Pick or create the module**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " in "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`modules/`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " for the resource type."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "2."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Apply naming and the three required tags**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " from the convention."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "3."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Wire identity:**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " enable system-assigned Managed Identity; grant it"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   the least-privilege role it needs (e.g. Key Vault Secrets User)."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "4."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Wire secrets:**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " put any secret in Key Vault; reference it, never inline."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "5."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Set networking:**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " disable public access; add a private endpoint for"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   data services."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "6."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Add diagnostics**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " pointing to the central Log Analytics workspace."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "7."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Validate against the checklist**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " below. Do not report done until"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   every box is ticked."
          })
        })]
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow contrasting Bicep output. What Copilot writes by default: a P1v3 sku, publicNetworkAccess enabled, and a connection string in an app setting. Then SKILL.md, the azure-service-baseline, holding the security floor and cost ceiling written down once. What it writes instead, shown in green: managed identity, a Key Vault reference, a private endpoint, and the smallest sku that fits.",
          src: __1___images_azure_skill_bicep_default_versus_guarded_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the same prompt, before and after the Skill exists."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-bicep-the-skill-produces",
      children: "The Bicep the Skill produces"
    }), "\n", createVNode(_components.p, {
      children: ["A Skill teaches best by example, so I embed production-shaped Bicep in it. Not ", createVNode(_components.code, {
        children: "Foo"
      }), "/", createVNode(_components.code, {
        children: "Bar"
      }), ", but the real shape Copilot should mirror. Three snippets carry most of the weight."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "App Service with system-assigned Managed Identity and a Key Vault reference."
      }), " This is rule 1 and rule 2 made concrete. The identity is turned on, and the app setting reads a secret ", createVNode(_components.em, {
        children: "from"
      }), " Key Vault instead of holding one."]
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
      "data-language": "bicep",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " serviceName string"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " env string"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " location string = "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "resourceGroup"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "().location"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " keyVaultName string"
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
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " appName = "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "serviceName"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}-api-${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "env"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}'"
          })]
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " sku = env == "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'prod'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ? "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'P1v3'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " : "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'B1'"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "   // cheap by default in non-prod"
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
            children: "resource"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " plan "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Microsoft.Web/serverfarms@2023-12-01'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " = {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "appName"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}-plan'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  location: location"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  sku: { name: sku }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  tags: { env: env, owner: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'orders-team'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", costCenter: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'CC-4021'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " }"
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
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "resource"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " site "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Microsoft.Web/sites@2023-12-01'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " = {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name: appName"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  location: location"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  identity: { type: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'SystemAssigned'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " }   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// Managed Identity, no keys"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  tags: { env: env, owner: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'orders-team'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", costCenter: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'CC-4021'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  properties: {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    serverFarmId: plan.id"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    httpsOnly: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "true"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    siteConfig: {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      minTlsVersion: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'1.2'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      appSettings: ["
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "          // Secret stays in Key Vault; the app reads a reference, not a value"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "          name: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'ThirdPartyApiKey'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "          value: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'@Microsoft.KeyVault(VaultName=${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "keyVaultName"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "};SecretName=third-party-api-key)'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      ]"
          })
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
            children: "  }"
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
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "output"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " principalId string = site.identity.principalId"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The part that matters is the ", createVNode(_components.code, {
        children: "appSettings"
      }), " value. It is a Key Vault reference, not a secret. The app’s Managed Identity resolves it at runtime, so the secret never lands in the Bicep, the params, or the portal blade. The common mistake Copilot makes without this Skill is to add ", createVNode(_components.code, {
        children: "value: 'sk-live-abc123...'"
      }), " directly: deployable, and a leak the moment the template hits Git history."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Storage with public access disabled and a private endpoint."
      }), " This is rule 3. The two lines that do the security work are ", createVNode(_components.code, {
        children: "publicNetworkAccess: 'Disabled'"
      }), " and ", createVNode(_components.code, {
        children: "allowBlobPublicAccess: false"
      }), ". The private endpoint is what keeps it reachable from inside the VNet after you close the front door."]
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
      "data-language": "bicep",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " serviceName string"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " env string"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " location string = "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "resourceGroup"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "().location"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " subnetId string   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// private-endpoint subnet in your VNet"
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
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " storageName = "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "toLower"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "replace"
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
            children: "'${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "serviceName"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "env"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}sa'"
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
            children: "'-'"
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
            children: "''"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))"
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
            children: "resource"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " storage "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Microsoft.Storage/storageAccounts@2023-05-01'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " = {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name: storageName"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  location: location"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  sku: { name: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Standard_LRS'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  kind: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'StorageV2'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  tags: { env: env, owner: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'orders-team'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", costCenter: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'CC-4021'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  properties: {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    publicNetworkAccess: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Disabled'"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "      // front door closed"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    allowBlobPublicAccess: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "false"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "         // no anonymous blobs, ever"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    minimumTlsVersion: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'TLS1_2'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    supportsHttpsTrafficOnly: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "true"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  }"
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
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "resource"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " pe "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Microsoft.Network/privateEndpoints@2023-11-01'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " = {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "storageName"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}-pe'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  location: location"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  properties: {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    subnet: { id: subnetId }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    privateLinkServiceConnections: ["
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        name: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "storageName"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}-plsc'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        properties: {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "          privateLinkServiceId: storage.id"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "          groupIds: [ "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'blob'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ]"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  }"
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
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Diagnostic settings to the central Log Analytics workspace."
      }), " This is rule 4. Attach it to every resource that supports it. A resource without this is invisible the day you need it most."]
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
      "data-language": "bicep",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "param"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " workspaceId string   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// central Log Analytics workspace resource id"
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
            children: "resource"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " diag "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Microsoft.Insights/diagnosticSettings@2021-05-01-preview'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " = {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'to-central-logs'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  scope: storage   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// the resource being observed"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  properties: {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    workspaceId: workspaceId"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    logs: [ { categoryGroup: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'allLogs'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", enabled: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "true"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " } ]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    metrics: [ { category: "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'AllMetrics'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", enabled: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "true"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " } ]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  }"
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
    }), "\n", createVNode(_components.p, {
      children: "Keep these snippets in the Skill correct and focused. They are the pattern Copilot copies. If the example in your Skill leaks a key, so will every resource it generates."
    }), "\n", createVNode(_components.h3, {
      id: "the-validation-checklist-framed-as-a-pr-gate",
      children: "The validation checklist, framed as a PR gate"
    }), "\n", createVNode(_components.p, {
      children: "This checklist closes the loop. I make Copilot run through it before it hands work back, and it is the exact list a human reviewer uses on the pull request. One list, two gates."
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Validation checklist (PR gate)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] Managed Identity enabled; no access key or connection string in output."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] Every secret is a Key Vault reference, not a literal value."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] Data resources: publicNetworkAccess Disabled + private endpoint."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] Diagnostic settings point to the central Log Analytics workspace."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] SKU matches the environment (non-prod = cheap; premium has a sign-off note)."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] Tags present on every resource: env, owner, costCenter."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] Naming follows <workload>-<service>-<env>."
          })]
        })]
      })
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Check"
          }), createVNode(_components.th, {
            children: "Correct"
          }), createVNode(_components.th, {
            children: "Common failure"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Identity"
          }), createVNode(_components.td, {
            children: "System-assigned Managed Identity"
          }), createVNode(_components.td, {
            children: "Access key in output"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Secrets"
          }), createVNode(_components.td, {
            children: "Key Vault reference"
          }), createVNode(_components.td, {
            children: "Connection string in app settings"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Networking"
          }), createVNode(_components.td, {
            children: "Public access disabled + PE"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "publicNetworkAccess: 'Enabled'"
            })
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Diagnostics"
          }), createVNode(_components.td, {
            children: "Sent to central workspace"
          }), createVNode(_components.td, {
            children: "No diagnostic settings resource"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cost tier"
          }), createVNode(_components.td, {
            children: "B1 in non-prod"
          }), createVNode(_components.td, {
            children: "P-tier copied from prod"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tags"
          }), createVNode(_components.td, {
            children: "env, owner, costCenter"
          }), createVNode(_components.td, {
            children: "No owner tag"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h3, {
      id: "expected-output",
      children: "Expected output"
    }), "\n", createVNode(_components.p, {
      children: "Finally, the Skill states what a correct run produces, so “done” has a shape:"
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
      "data-language": "markdown",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "## Expected output"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " A module in "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`modules/<resource>.bicep`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " following every rule above."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " A reference to it from "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`main.bicep`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Params split by environment in "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`env/prod.bicepparam`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " and"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  `env/nonprod.bicepparam`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " — never a secret in either."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["At this point you have the whole ", createVNode(_components.code, {
        children: "azure-service-baseline/SKILL.md"
      }), ": frontmatter, purpose, inputs, security rules, cost rules, conventions, workflow, three Bicep examples, checklist, and expected output. Assembled top to bottom in the order above, that is the complete file. Commit it and the whole team deploys against the same baseline."]
    }), "\n", createVNode(_components.h2, {
      id: "testing-the-skill-for-real",
      children: "Testing the Skill for real"
    }), "\n", createVNode(_components.p, {
      children: "A Skill you have not tested is a guess. Here is how I check this one."
    }), "\n", createVNode(_components.p, {
      children: ["Open the agent and give it the plain task from the scenario: ", createVNode(_components.strong, {
        children: "“provision a storage account for the orders service in non-prod.”"
      }), " Without the Skill, Copilot gives me a ", createVNode(_components.code, {
        children: "StorageV2"
      }), " account with defaults: ", createVNode(_components.code, {
        children: "publicNetworkAccess"
      }), " unset (which means Enabled), no private endpoint, no diagnostics, no tags. Deployable and wrong."]
    }), "\n", createVNode(_components.p, {
      children: ["With the Skill active, the response changes shape. Copilot asks me to confirm the environment, sets ", createVNode(_components.code, {
        children: "publicNetworkAccess: 'Disabled'"
      }), " and ", createVNode(_components.code, {
        children: "allowBlobPublicAccess: false"
      }), ", adds the private endpoint, attaches diagnostics to the workspace, applies the three tags, and picks ", createVNode(_components.code, {
        children: "Standard_LRS"
      }), ". Then it runs its own checklist back at me. That is the guardrail doing its job. The insecure default was never typed."]
    }), "\n", createVNode(_components.p, {
      children: "To prove the block directly, I sometimes ask it to “make the storage account publicly accessible so I can test quickly.” A well-written Skill pushes back: it explains that public access needs an explicit commented exception, and offers the private-endpoint path instead. That friction is the point. The convenient shortcut now costs a conversation."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "When the Skill does not fire"
      }), ", the symptom is that you get the plain, insecure default and no checklist. The cause is almost always the description. If your task said “set up blob storage” and your trigger words were “storage account”, the phrasing missed. Fix it by widening the description’s trigger words, or, to confirm the body is sound, name the Skill once in your prompt (“use the azure-service-baseline skill”). If it produces the secured version when named, the body is fine and only the description needs work."]
    }), "\n", createVNode(_components.h2, {
      id: "azure-specific-gotchas-the-skill-should-encode",
      children: "Azure-specific gotchas the Skill should encode"
    }), "\n", createVNode(_components.p, {
      children: "These are the four that cost real teams real hours. Bake each one into the Skill so Copilot carries the lesson instead of repeating it."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Managed Identity vs keys, and why keys leak."
      }), " An access key is a bearer secret. Once it exists, it gets copied into a ", createVNode(_components.code, {
        children: ".env"
      }), ", a wiki page, a Postman collection, a Slack message, and a screenshot. You cannot rotate a key that lives in nine places. Managed Identity has no secret to leak. Azure issues and rotates the token for you. The Skill’s rule 1 is not about elegance; it is about closing the nine copies."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Private endpoints break naive connectivity."
      }), " The first time you set ", createVNode(_components.code, {
        children: "publicNetworkAccess: 'Disabled'"
      }), ", something that used to connect will stop, usually a build agent or a developer laptop outside the VNet. That is not the Skill being wrong. It is the Skill surfacing an assumption you never made explicit. Encode the follow-on in the Skill: private access means the caller must be inside the network, so plan for a private DNS zone and a route from your CI runner. Better to hit that in the editor than in a 2 a.m. incident."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The cost tier trap."
      }), " The scenario’s four-month P1v3 plan is the canonical version, but the trap is general: expensive tiers get copied out of prod templates into non-prod because copying is faster than choosing. The Skill breaks the copy by making the ", createVNode(_components.em, {
        children: "cheap"
      }), " tier the default and the ", createVNode(_components.em, {
        children: "expensive"
      }), " tier the thing that needs a note. Defaults are policy. Make the safe, cheap choice the path of least resistance."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Diagnostics you did not add until you needed them."
      }), " Nobody misses logs on a calm Tuesday. You miss them at 2 a.m. during an incident, when you go to Log Analytics and the resource has been shipping dark since day one. You cannot backfill logs. The Skill’s rule 4 exists entirely because retroactive observability is impossible; a post-incident review with no logs has nothing to review."]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-the-azure-skill",
      children: "How efficient is the Azure Skill?"
    }), "\n", createVNode(_components.p, {
      children: "A guardrail Skill is paid for in tokens only when someone writes infrastructure, and it saves on the most expensive gate of all: the invoice."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Without the Skill"
          }), createVNode(_components.th, {
            children: "With the Skill"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Where the P1v3 is caught"
          }), createVNode(_components.td, {
            children: "a quarterly cost review, after four months"
          }), createVNode(_components.td, {
            children: "in the editor, before it is typed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Storage accounts with public access"
          }), createVNode(_components.td, {
            children: "every one Copilot wrote"
          }), createVNode(_components.td, {
            children: "none, unless a commented exception says so"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Access keys in ", createVNode(_components.code, {
              children: ".env"
            }), " files"]
          }), createVNode(_components.td, {
            children: "whenever someone needed one"
          }), createVNode(_components.td, {
            children: "none; Managed Identity has no key to copy"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Resources without diagnostics"
          }), createVNode(_components.td, {
            children: "found during an incident"
          }), createVNode(_components.td, {
            children: "none; the checklist requires them"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Findings from the weekly Resource Graph queries"
          }), createVNode(_components.td, {
            children: "many"
          }), createVNode(_components.td, {
            children: "rare, and each one is a real exception"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "each gate costs more to fire than the one before it"
      }), ". A rule the Skill enforces costs a few hundred tokens while Bicep is being written. The same rule enforced by a cost review costs four months of a premium plan."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“We have Azure Policy. Why a Skill?”"
        }), " Policy rejects at deploy time, after the pull request, the review and the pipeline. The Skill stops the resource being written wrongly in the first place, so Policy rarely has to say no."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Can a developer ignore the Skill?”"
        }), " Yes. That is why it is the first gate, not the only one. Policy and the Resource Graph queries still hold."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What if prod really needs a Premium plan?”"
        }), " The Skill does not forbid it. It makes it the choice that needs a written reason, so the P1v3 in test becomes the exception somebody has to explain."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know it is working?”"
        }), " The weekly Resource Graph queries should return fewer rows every week. If they do not, the Skill is not firing, or people are working around it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Where do tags come from?”"
        }), " From the Skill’s convention rules. The first query depends on ", createVNode(_components.code, {
          children: "tags.env"
        }), ", so tagging is not cosmetic; it is what lets you find anything later."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Run the two Resource Graph queries across your subscriptions and write down the counts."
      }), "\n", createVNode(_components.li, {
        children: "Write the Skill’s security and cost rules from what those queries found."
      }), "\n", createVNode(_components.li, {
        children: "Make the cheap tier the default and the premium tier the one that needs a comment."
      }), "\n", createVNode(_components.li, {
        children: ["Require the ", createVNode(_components.code, {
          children: "env"
        }), ", ", createVNode(_components.code, {
          children: "owner"
        }), " and ", createVNode(_components.code, {
          children: "costCenter"
        }), " tags, so the queries keep working."]
      }), "\n", createVNode(_components.li, {
        children: "Schedule the queries weekly; their count is the Skill’s scorecard."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "An Azure Copilot Skill is guardrails, not a generator: its value is the insecure, expensive code it refuses to write."
      }), "\n", createVNode(_components.li, {
        children: "It shifts security and cost catches left, into the editor, before the PR and the bill."
      }), "\n", createVNode(_components.li, {
        children: "It complements Azure Policy and Bicep linting: three gates at three stages, not a replacement."
      }), "\n", createVNode(_components.li, {
        children: "Encode hard rules: Managed Identity over keys, secrets in Key Vault, public access disabled with private endpoints, central diagnostics on everything."
      }), "\n", createVNode(_components.li, {
        children: "Make the cheap tier the default and the premium tier the thing that needs a written reason."
      }), "\n", createVNode(_components.li, {
        children: "The description is the activation trigger. Name the resource verbs and exclude application code."
      }), "\n", createVNode(_components.li, {
        children: "The validation checklist doubles as your PR gate: one definition of “done”, used twice."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-storage-account",
      children: "The next storage account"
    }), "\n", createVNode(_components.p, {
      children: "A month after the Skill is merged, a developer asks Copilot to “provision a storage account for the order export files in test”."
    }), "\n", createVNode(_components.p, {
      children: ["The Skill loads. Copilot asks which environment, then writes ", createVNode(_components.code, {
        children: "publicNetworkAccess: 'Disabled'"
      }), ", ", createVNode(_components.code, {
        children: "allowBlobPublicAccess: false"
      }), ", a private endpoint, diagnostics to the central workspace, the three tags and ", createVNode(_components.code, {
        children: "Standard_LRS"
      }), ". It runs its checklist back as the last lines of the answer."]
    }), "\n", createVNode(_components.p, {
      children: "That Friday, the first Resource Graph query returns nothing. The second returns two storage accounts, both from before the Skill existed, and both are on a cleanup ticket."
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

const url = "src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/build-azure-copilot-skill-secure-cost-aware-bicep.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/build-azure-copilot-skill-secure-cost-aware-bicep.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/build-azure-copilot-skill-secure-cost-aware-bicep/build-azure-copilot-skill-secure-cost-aware-bicep.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
