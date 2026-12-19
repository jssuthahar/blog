import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import 'clsx';

const __0___images_ai_development_support_evolution_stages_png__ = new Proxy({"src":"/_astro/ai-development-support-evolution-stages.DjKZVG1B.png","width":738,"height":1142,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/images/ai-development-support-evolution-stages.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/images/ai-development-support-evolution-stages.png");
							return target[name];
						}
					});

const __1___images_single_developer_legacy_change_workflow_png__ = new Proxy({"src":"/_astro/single-developer-legacy-change-workflow.Bq0tz7kq.png","width":738,"height":1142,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/images/single-developer-legacy-change-workflow.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/images/single-developer-legacy-change-workflow.png");
							return target[name];
						}
					});

const __2___images_copilot_multi_agent_orchestration_legacy_team_png__ = new Proxy({"src":"/_astro/copilot-multi-agent-orchestration-legacy-team.DSqL7hkq.png","width":998,"height":1702,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/images/copilot-multi-agent-orchestration-legacy-team.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/images/copilot-multi-agent-orchestration-legacy-team.png");
							return target[name];
						}
					});

/*SCREENSHOT: the editor or terminal at this step — save as ./images/section-4-recommended-repository-setup.png, then replace this line with: ![Section 4 — Recommended repository setup](./images/section-4-recommended-repository-setup.png)*/
const frontmatter = {
  "title": "GitHub Copilot Agents for Legacy Applications: A Complete Guide to Building an AI-Powered Development Team",
  "description": "A handbook for GitHub Copilot Agents on legacy code: what is a real feature, what is a pattern, and how to build an AI development team around it.",
  "publishedAt": "2026-06-07T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "architecture"],
  "tags": ["GitHub Copilot Agents", "Legacy Applications", "Copilot Agent Mode", "Multi Agent Architecture", "AI Software Modernization", "GitHub Copilot Skills", "GitHub Copilot Instructions", "Enterprise AI", ".NET", "Flutter", "Azure"],
  "seoTitle": "GitHub Copilot Agents for Legacy Apps",
  "highlight": "A team of specialized Copilot agents is not a switch you turn on. GitHub ships the real primitives: custom agents in .github/agents, AGENTS.md, copilot-instructions.md, Skills, and Hooks. The developer/tester/security/architecture \"AI team\" is a pattern you compose on top of them. The highest-value asset for a legacy app is an Application Knowledge Skill that captures behaviour nobody documented.",
  "series": "legacy-modernization",
  "cover": "./images/github-copilot-agents-for-legacy-applications-cover.jpg",
  "coverAlt": "A team of specialized Copilot agents is not a switch you turn on. GitHub ships the real primitives: custom agents in .github/agents, AGENTS.md, copilot-instructions.md, Skills, and Hooks. The developer/tester/security/architecture \"AI team\" is a pattern you compose on top of them. The highest-value asset",
  "seriesOrder": 1,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What are GitHub Copilot Agents?",
    "a": "GitHub Copilot Agents are AI workers that take on a task and carry it through multiple steps — reading code, editing files, running tools — rather than autocompleting a line. Custom agents are .agent.md files in .github/agents/, each with YAML frontmatter (name, description, tools) and Markdown instructions."
  }, {
    "q": "How can GitHub Copilot understand a legacy application?",
    "a": "Only as well as you describe it. Copilot reads the code, but old code rarely explains its own business rules. You bridge that gap with a copilot-instructions.md and AGENTS.md stating conventions, and an Application Knowledge Skill capturing the modules, workflows, and rules nobody ever wrote down."
  }, {
    "q": "What is the difference between GitHub Copilot Skills and Agents?",
    "a": "An agent is the worker; a Skill is the playbook it reaches for. The agent decides what to do and executes multi-step work. A Skill is a reusable folder of instructions (a SKILL.md) Copilot loads only when a task matches its description. On a legacy app you want both: role agents calling a shared Application Knowledge Skill."
  }, {
    "q": "Can GitHub Copilot help modernize old applications?",
    "a": "Yes, but its biggest value is understanding, not rewriting. Before Copilot can safely change a 10-year-old system, someone has to explain how that system behaves. It accelerates discovery and knowledge extraction — mapping dependencies, explaining flows, drafting the documentation that never existed."
  }, {
    "q": "What files should be created before using Copilot agents?",
    "a": "Start with .github/copilot-instructions.md for repo-wide conventions, path-specific *.instructions.md for per-area rules, and an AGENTS.md for how agents should operate. Then add role agents under .github/agents/, Skills under .github/skills/, prompt files, and hooks. Write the documentation before you expect good output."
  }, {
    "q": "How do Hooks improve AI development workflows?",
    "a": "Hooks run deterministic scripts at fixed points in an agent session, outside the AI model. They enforce rules the probabilistic model might skip: a preToolUse hook can block a destructive command, a pre-commit gate can run tests and secret scans, a post-development hook can generate docs. On legacy code, hooks are the guardrails."
  }],
  "quiz": [{
    "q": "According to the guide, what is the real challenge when changing a legacy application?",
    "options": ["Writing new code fast enough", "Understanding what the existing code already does before you dare to change it", "Choosing a new framework", "Getting cloud budget approved"],
    "answer": "B",
    "explain": "It is a knowledge problem, not a coding problem. No linter tells you that a nullable SettlementDate means 'offline transaction, settle next business day'. Copilot's biggest value is as a knowledge bridge.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "Is the five-role 'AI team' (orchestrator, developer, tester, security, architecture) a feature GitHub ships?",
    "options": ["No. GitHub ships custom agents as .agent.md files in .github/agents/; the team structure is a pattern you design", "Yes, it is enabled in Copilot Enterprise settings", "Yes, it comes with agent mode", "No, it only exists in Copilot CLI"],
    "answer": "A",
    "explain": "Custom agents, AGENTS.md, copilot-instructions.md, Skills and Hooks are the real primitives. Who exists, what each owns and how they hand off is your design, shaped around your system.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "Which single asset does the guide call the highest-value one for a legacy app?",
    "options": ["A longer copilot-instructions.md", "A new CI pipeline", "A code formatter", "An Application Knowledge Skill capturing modules, workflows and business rules nobody wrote down"],
    "answer": "D",
    "explain": "All the role agents read from it. Take it away and the shape survives but the value doesn't: agents confidently guessing about a system nobody has described to them.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Which rule in the orchestrator definition prevents more incidents on legacy code than any clever generation?",
    "options": ["Always use the largest model", "Commit after every file change", "State the current behaviour before proposing a change", "Generate tests last"],
    "answer": "C",
    "explain": "On legacy code, describing what the system does today is what catches the business rule a change would break, such as the retry flow that already exists with a 3-attempt cap.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Where should a 'tests must pass and no secrets staged' gate live so it can't be skipped?",
    "options": ["In copilot-instructions.md", "In a preToolUse hook that denies the commit, backed by required checks", "In a code comment", "In the Application Knowledge Skill"],
    "answer": "B",
    "explain": "Instructions ask nicely; hooks enforce. Hooks run outside the model, so the never-skip rules belong there. Keep deny rules narrow, because a guard that cries wolf gets disabled.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "how-development-support-evolved",
    "text": "How development support evolved"
  }, {
    "depth": 2,
    "slug": "why-are-legacy-applications-so-hard-to-change",
    "text": "Why are legacy applications so hard to change?"
  }, {
    "depth": 2,
    "slug": "section-2--what-changes-after-copilot-agent-integration",
    "text": "Section 2 — What changes after Copilot agent integration"
  }, {
    "depth": 2,
    "slug": "section-3--preparing-a-legacy-app-application-discovery",
    "text": "Section 3 — Preparing a legacy app: application discovery"
  }, {
    "depth": 2,
    "slug": "section-4--recommended-repository-setup",
    "text": "Section 4 — Recommended repository setup"
  }, {
    "depth": 2,
    "slug": "section-5--the-main-orchestrator-agent-the-ai-team-lead",
    "text": "Section 5 — The main orchestrator agent (the AI team lead)"
  }, {
    "depth": 2,
    "slug": "section-6--the-specialized-agents",
    "text": "Section 6 — The specialized agents"
  }, {
    "depth": 2,
    "slug": "section-7--the-skills-that-make-it-work",
    "text": "Section 7 — The Skills that make it work"
  }, {
    "depth": 3,
    "slug": "the-application-knowledge-skill-the-key-one",
    "text": "The Application Knowledge Skill (the key one)"
  }, {
    "depth": 2,
    "slug": "section-8--hooks-strategy-the-deterministic-guardrails",
    "text": "Section 8 — Hooks strategy: the deterministic guardrails"
  }, {
    "depth": 2,
    "slug": "section-9--enterprise-reusable-prompts-copy-paste",
    "text": "Section 9 — Enterprise reusable prompts (copy-paste)"
  }, {
    "depth": 2,
    "slug": "section-10--real-workflow-examples",
    "text": "Section 10 — Real workflow examples"
  }, {
    "depth": 3,
    "slug": "add-payment-retry-functionality",
    "text": "“Add payment retry functionality”"
  }, {
    "depth": 3,
    "slug": "how-does-customer-authentication-work",
    "text": "“How does customer authentication work?”"
  }, {
    "depth": 2,
    "slug": "section-11--the-modernization-roadmap",
    "text": "Section 11 — The modernization roadmap"
  }, {
    "depth": 2,
    "slug": "section-12--common-mistakes",
    "text": "Section 12 — Common mistakes"
  }, {
    "depth": 2,
    "slug": "section-13--troubleshooting",
    "text": "Section 13 — Troubleshooting"
  }, {
    "depth": 2,
    "slug": "section-14--the-point-of-all-this",
    "text": "Section 14 — The point of all this"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "conclusion",
    "text": "Conclusion"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    blockquote: "blockquote",
    code: "code",
    em: "em",
    h2: "h2",
    h3: "h3",
    input: "input",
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
      children: ["A few years ago I was pulled into a system that scared everyone who touched it. A payments-heavy application, more than ten years old, millions of lines across a .NET backend, a SQL Server database nobody fully mapped, and a Flutter mobile app bolted on later. The original developers had long left the company. The design documents were three rewrites out of date. Adding one small feature took weeks — not because writing the code was hard, but because ", createVNode(_components.em, {
        children: "understanding what the existing code already did"
      }), " was hard."]
    }), "\n", createVNode(_components.p, {
      children: "That project taught me the real problem with legacy software. The challenge is almost never writing new code. It is understanding existing behaviour before you dare to change it. A single field on a payment retry screen touched four modules, two stored procedures, and a business rule about currency rounding that lived only in one senior developer’s memory."
    }), "\n", createVNode(_components.p, {
      children: ["This handbook is about using ", createVNode(_components.strong, {
        children: "GitHub Copilot Agents for legacy applications"
      }), " as a knowledge bridge between your human developers and a system nobody fully understands anymore. I will show you how to compose an AI development team — a main orchestrator with developer, tester, security, and architecture roles — on top of Copilot’s real primitives. And I will be honest, section by section, about which parts are shipped features and which parts are a design pattern you assemble yourself."]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "One caveat up front, and I mean it. Copilot’s agent features are moving fast. Custom agents, Skills, and Hooks have shifted between preview and general availability, and exact paths and frontmatter keys change. Everything here matches current GitHub docs at the time of writing. Before you rely on any syntax in a real repo, confirm it against the current GitHub documentation. Getting this right matters more than any clever demo."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["If Skills and instructions are new to you, read my ", createVNode(_components.a, {
        href: "../github-copilot-skills-deep-dive",
        children: "Copilot Skills explainer"
      }), " first — it is the foundation this whole article builds on. This is Part 11 of my Copilot series and the cornerstone of the legacy-modernization thread."]
    }), "\n", createVNode(_components.h2, {
      id: "how-development-support-evolved",
      children: "How development support evolved"
    }), "\n", createVNode(_components.p, {
      children: "Before the sections, this is the arc I have watched over nineteen years. Each stage did not replace the last; it added a layer."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow of six stages of development support, each layered on the one before: traditional development where you read the code and ask a senior; documentation that is stale by the third rewrite; AI assistance with no idea what your system does; Copilot instructions applying your conventions every time; Copilot Skills carrying application knowledge; and finally a multi-agent AI development team with roles, gates and a human owner.",
          src: __0___images_ai_development_support_evolution_stages_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — Nineteen years of development support, as layers rather than replacements. Legacy modernization is the work of climbing from stage 2 to stage 6 for a system that skipped stage 2."
      })]
    }), "\n", createVNode(_components.p, {
      children: "In short: we went from “read the code and ask a senior” to “encode what the senior knows so an AI team can use it.” The systems I get called into skipped the documentation stage entirely, which is why the climb starts there and not at the tooling."
    }), "\n", createVNode(_components.h2, {
      id: "why-are-legacy-applications-so-hard-to-change",
      children: "Why are legacy applications so hard to change?"
    }), "\n", createVNode(_components.p, {
      children: "Name the real problem before any tooling. A legacy application is hard for reasons that stack on top of each other."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Large codebase."
        }), " Millions of lines nobody has read end to end."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Missing or stale documentation."
        }), " The docs describe version 2 of a system now on version 7."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Complex business logic."
        }), " Rules encoded in code and stored procedures, never written in plain language."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Mixed coding styles."
        }), " Ten years of developers, each with their own conventions."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Dependency issues."
        }), " Old framework versions, abandoned NuGet packages, transitive risks."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Senior-developer knowledge dependency."
        }), " The system runs because one or two people remember how it works."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Risky changes."
        }), " A small edit can break a flow three modules away with no test to catch it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Slow onboarding."
        }), " A new developer needs months to become productive."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Traditional approaches fall short because they treat this as a coding problem. It is a ", createVNode(_components.em, {
        children: "knowledge"
      }), " problem. Refactoring tools clean syntax; they do not tell you that a nullable ", createVNode(_components.code, {
        children: "SettlementDate"
      }), " means “offline transaction, settle next business day.” No linter recovers business intent. That intent is exactly what Copilot can help you capture and reuse — if you feed it."]
    }), "\n", createVNode(_components.h2, {
      id: "section-2--what-changes-after-copilot-agent-integration",
      children: "Section 2 — What changes after Copilot agent integration"
    }), "\n", createVNode(_components.p, {
      children: "The honest before-and-after follows. The “after” is an orchestration pattern you design, not a button."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Before — a developer working a legacy change alone:"
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow of one developer carrying a whole legacy change: a developer request, searching stale docs written for a version that no longer exists, reading unfamiliar code for hours, asking the one senior if they are still at the company, implementing carefully with an unknown blast radius, and testing manually and hoping because there is no regression suite.",
          src: __1___images_single_developer_legacy_change_workflow_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — One developer carrying the whole change. Every step depends on knowledge that lives in stale documents or in someone else’s head."
      })]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "After — the same request through an AI development team:"
      })
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram. A developer request stated in plain language reaches a main orchestrator agent, which delegates in parallel to a developer agent, a tester agent, a security agent and an architecture agent. All four report into final validation, which cross-checks every output, producing a reviewed change with tests and notes that a human still owns the merge of.",
          src: __2___images_copilot_multi_agent_orchestration_legacy_team_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 3 — The same request through an orchestrated team. The four role agents run in parallel — the orchestrator delegates only to the ones a given request actually touches, and validation will not pass until each one it called has reported back."
      })]
    }), "\n", createVNode(_components.p, {
      children: "What the picture cannot show is the thing that makes it work. All four roles read from the same Application Knowledge Skill — the one in Section 7. Take that away and the shape survives but the value does not: four agents branching off an orchestrator, each confidently guessing about a system none of them has been told anything about. The boxes are cheap. What you put behind them is not."
    }), "\n", createVNode(_components.p, {
      children: ["I want to be precise here: GitHub does not ship this five-agent team as a single feature. It ships ", createVNode(_components.strong, {
        children: "custom agents"
      }), " you define as ", createVNode(_components.code, {
        children: ".agent.md"
      }), " files, and those agents support ", createVNode(_components.strong, {
        children: "handoffs"
      }), " between them. The team structure — who exists, what each one owns, how they hand off — is your design. That is good news. It means you shape it around ", createVNode(_components.em, {
        children: "your"
      }), " legacy system, not a vendor’s generic idea of one."]
    }), "\n", createVNode(_components.h2, {
      id: "section-3--preparing-a-legacy-app-application-discovery",
      children: "Section 3 — Preparing a legacy app: application discovery"
    }), "\n", createVNode(_components.p, {
      children: "Before any agent is useful, you run discovery. This is the work I now insist on before writing a single instruction file. You are building a factual map of the system."
    }), "\n", createVNode(_components.p, {
      children: "For a typical enterprise legacy stack, discovery looks like this:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Discovery area"
          }), createVNode(_components.th, {
            children: "What to capture"
          }), createVNode(_components.th, {
            children: "Example from a real system"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Repository structure"
          }), createVNode(_components.td, {
            children: "Solutions, projects, folder layout"
          }), createVNode(_components.td, {
            children: "Legacy .NET solution, 40+ projects, no clear boundaries"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Framework versions"
          }), createVNode(_components.td, {
            children: "Runtime and library versions"
          }), createVNode(_components.td, {
            children: ".NET Framework 4.7 backend, ASP.NET Core 6 API added later"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dependencies"
          }), createVNode(_components.td, {
            children: "Packages, versions, known vulns"
          }), createVNode(_components.td, {
            children: "Two abandoned NuGet packages, one with a CVE"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Database architecture"
          }), createVNode(_components.td, {
            children: "Tables, stored procedures, relations"
          }), createVNode(_components.td, {
            children: "SQL Server, 300+ tables, business logic in 900 stored procedures"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "API structure"
          }), createVNode(_components.td, {
            children: "Endpoints, contracts, auth model"
          }), createVNode(_components.td, {
            children: "Mixed REST + legacy SOAP, JWT bolted onto older cookie auth"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Business modules"
          }), createVNode(_components.td, {
            children: "Domains and their boundaries"
          }), createVNode(_components.td, {
            children: "Payments, Settlement, Customer, Notification, Reporting"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Existing patterns"
          }), createVNode(_components.td, {
            children: "Conventions actually used"
          }), createVNode(_components.td, {
            children: "Repository pattern in new code, direct ADO.NET in old code"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cloud components"
          }), createVNode(_components.td, {
            children: "Azure services in play"
          }), createVNode(_components.td, {
            children: "Azure App Service, Service Bus, Key Vault, a legacy VM"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "In short: you cannot document what you have not mapped. Discovery is boring, unglamorous, and the single highest-return day of the whole effort. I have never regretted spending a week here. I have often regretted skipping it."
    }), "\n", createVNode(_components.h2, {
      id: "section-4--recommended-repository-setup",
      children: "Section 4 — Recommended repository setup"
    }), "\n", "\n", createVNode(_components.p, {
      children: ["Now the structure. Here is the ", createVNode(_components.code, {
        children: ".github/"
      }), " tree I recommend for a legacy app you want an AI team around. Read the caveat below it before you copy it."]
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
      "data-language": "plaintext",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".github/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── copilot-instructions.md          # repo-wide conventions Copilot reads on every task"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── agents/                          # PATTERN: role-specialized custom agents"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── main.agent.md                # orchestrator / AI team lead"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── developer.agent.md           # implements changes"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── tester.agent.md              # unit / integration / regression tests"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── security.agent.md            # secure coding, authn/authz, sensitive data"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   └── architecture.agent.md        # design review, consistency, improvements"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── skills/                          # reusable capabilities (public preview)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── application-knowledge/       # ★ the key one for legacy"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── dotnet-development/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── testing/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── security/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── azure/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   └── documentation/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── prompts/                         # reusable prompt files"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── new-feature.prompt.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── bug-fix.prompt.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   └── code-review.prompt.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└── hooks/                           # deterministic guardrails"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    ├── pre-development.json"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    ├── pre-commit.json"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    └── post-development.json"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "What each folder is for:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: createVNode(_components.code, {
            children: "copilot-instructions.md"
          })
        }), " — repo-wide rules Copilot reads on every task. Conventions, do’s and don’ts, the shape of your codebase."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: createVNode(_components.code, {
            children: "agents/"
          })
        }), " — your role-specialized custom agents. Real feature: custom agents live here as ", createVNode(_components.code, {
          children: ".agent.md"
        }), " files. The ", createVNode(_components.em, {
          children: "five-role team"
        }), " is the pattern; the file format is the shipped part."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: createVNode(_components.code, {
            children: "skills/"
          })
        }), " — reusable capabilities Copilot loads when a task matches. Skills-in-repo is public preview."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: createVNode(_components.code, {
            children: "prompts/"
          })
        }), " — copy-paste prompt files for recurring jobs."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: createVNode(_components.code, {
            children: "hooks/"
          })
        }), " — JSON hook files that run scripts at fixed events, outside the model."]
      }), "\n"]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: ["Honesty check on ", createVNode(_components.code, {
          children: "agents/"
        }), ": custom agents are a real GitHub feature, defined as ", createVNode(_components.code, {
          children: ".agent.md"
        }), " files in ", createVNode(_components.code, {
          children: ".github/agents/"
        }), ". But treating them as a fixed org-chart of five collaborators is a design I am recommending, not a product guarantee. Keep the roles, and verify handoff behaviour and frontmatter keys against current docs when you implement."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "section-5--the-main-orchestrator-agent-the-ai-team-lead",
      children: "Section 5 — The main orchestrator agent (the AI team lead)"
    }), "\n", createVNode(_components.p, {
      children: "The orchestrator is the agent that behaves like a tech lead. Its job is not to write much code itself. Its job is to route work."
    }), "\n", createVNode(_components.p, {
      children: "Responsibilities:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "Understand the developer’s request in plain language."
      }), "\n", createVNode(_components.li, {
        children: "Analyze context — pull in the Application Knowledge Skill, find the affected modules."
      }), "\n", createVNode(_components.li, {
        children: "Select which specialized agents apply."
      }), "\n", createVNode(_components.li, {
        children: "Delegate to them and coordinate handoffs."
      }), "\n", createVNode(_components.li, {
        children: "Validate the combined result against standards."
      }), "\n", createVNode(_components.li, {
        children: "Enforce the team’s non-negotiables (tests exist, security reviewed)."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Here is an example definition. The frontmatter follows the real custom-agent shape; the body is where you encode your team’s judgement."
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
            children: "main-orchestrator"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'AI team lead for the legacy payments platform. Routes a request to the right specialist agents and validates the result.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "tools"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'read'"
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
            children: "'search'"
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
            children: "'codebase'"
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
            children: "'editFiles'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# model: 'Claude Sonnet 4.5'"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# handoffs: [developer, tester, security, architecture]"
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
            children: "# Main Orchestrator — Legacy Payments Platform"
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
            children: "You are the technical lead for a 10-year-old .NET + SQL Server + Flutter payments system."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Your priority is SAFETY and UNDERSTANDING before code generation."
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
            children: "## For every request"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Load the "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`application-knowledge`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " skill and identify affected business modules."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " State, in plain English, what the current behaviour is BEFORE proposing a change."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Decide which specialists are needed and hand off:"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "   -"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `developer`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  — for code changes"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "   -"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `tester`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "     — always, when code changes"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "   -"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `security`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   — for auth, payments, or sensitive data"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "   -"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `architecture`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " — for changes that cross module boundaries"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Do not accept a change without tests and, where relevant, a security review."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Reject any change that breaks an existing pattern without explicit justification."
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
            children: "## Never"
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
            children: " Never edit a stored procedure without flagging DB impact."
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
            children: " Never assume undocumented behaviour — ask or read the code first."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The part that matters most is the sentence “state the current behaviour before proposing a change.” On legacy code, that one rule prevents more incidents than any clever generation."
    }), "\n", createVNode(_components.h2, {
      id: "section-6--the-specialized-agents",
      children: "Section 6 — The specialized agents"
    }), "\n", createVNode(_components.p, {
      children: "Each specialist owns a lane. Clear responsibilities are what keep the team from turning into one confused blob. The roster follows."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Agent"
          }), createVNode(_components.th, {
            children: "Owns"
          }), createVNode(_components.th, {
            children: "Key knowledge it needs"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Developer"
          }), createVNode(_components.td, {
            children: "Implementing the change"
          }), createVNode(_components.td, {
            children: "Existing patterns, module boundaries, the Application Knowledge Skill"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tester"
          }), createVNode(_components.td, {
            children: "Unit, integration, regression tests"
          }), createVNode(_components.td, {
            children: "Test framework, critical flows, what “regression” means here"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Security"
          }), createVNode(_components.td, {
            children: "Secure coding, authn/authz, sensitive data"
          }), createVNode(_components.td, {
            children: "Auth model, data classification, encryption rules"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cybersecurity"
          }), createVNode(_components.td, {
            children: "OWASP, dependency vulns, API security, threat analysis"
          }), createVNode(_components.td, {
            children: "OWASP Top 10, CVE feeds, API attack surface"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Architecture"
          }), createVNode(_components.td, {
            children: "Design review, consistency, improvements"
          }), createVNode(_components.td, {
            children: "The real architecture, allowed deviations, tech debt map"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "A couple of example definitions so the shape is concrete."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Tester agent:"
      })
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
            children: "tester"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Writes unit, integration, and regression tests for changes on the legacy payments platform.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "tools"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'read'"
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
            children: "'search'"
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
            children: "'codebase'"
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
            children: "'editFiles'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "---"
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
            children: "# Tester Agent"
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
            children: "When a change is proposed, you produce:"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Unit tests for new logic."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Integration tests for any flow that crosses a module or hits the database."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Regression tests for the specific legacy behaviour the change touches."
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
            children: "## Rules"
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
            children: " Every payment path change MUST include a regression test for the currency-rounding rule."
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
            children: " Prefer testing observable behaviour over implementation details."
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
            children: " If existing behaviour is unclear, write a characterization test that captures what the code does TODAY, then flag it."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Security agent:"
      })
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
            children: "security"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Reviews changes for secure coding, authentication, authorization, and sensitive-data handling.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "tools"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'read'"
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
            children: "'search'"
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
            children: "'codebase'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "---"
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
            children: "# Security Agent"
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
            children: "Review every change touching auth, payments, or personal data."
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
            children: "## Check"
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
            children: " Authentication: is the JWT validated correctly, including expiry and audience?"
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
            children: " Authorization: is the action allowed for this role? No broken object-level access."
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
            children: " Sensitive data: card and personal data encrypted at rest and never logged."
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
            children: " Input: parameterized queries only. Flag any string-concatenated SQL in old code."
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
            children: "Output findings as: Issue / Risk / Fix. Do not approve if a HIGH risk is open."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The cybersecurity agent goes a layer wider — OWASP Top 10 coverage, dependency vulnerability scanning, API security, and lightweight threat analysis on new endpoints. On a legacy payments system, I keep it separate from the security agent because the mindsets differ: one hardens the change, the other thinks like an attacker probing the whole surface. For an honest look at where AI review genuinely helps and where it does not, see my piece on ", createVNode(_components.a, {
        href: "../github-copilot-automate-code-review-limits",
        children: "the limits of automated code review"
      }), ". The security agent is an assistant, not a sign-off."]
    }), "\n", createVNode(_components.h2, {
      id: "section-7--the-skills-that-make-it-work",
      children: "Section 7 — The Skills that make it work"
    }), "\n", createVNode(_components.p, {
      children: "Agents are the workers. Skills are the playbooks. For a legacy app, one Skill matters more than all the others."
    }), "\n", createVNode(_components.h3, {
      id: "the-application-knowledge-skill-the-key-one",
      children: "The Application Knowledge Skill (the key one)"
    }), "\n", createVNode(_components.p, {
      children: "This is the Skill that captures what the departed developers knew. It is your knowledge bridge made durable. It should document:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Business modules"
        }), " — Payments, Settlement, Customer, Notification, and what each owns."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Workflows"
        }), " — the actual sequence of a payment, a retry, a settlement."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Business rules"
        }), " — the currency rounding, the retry limits, the offline-settlement logic."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Patterns"
        }), " — where the codebase uses repositories, where it still uses raw ADO.NET, and why."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Here is a trimmed shape:"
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
            children: "application-knowledge"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'Business modules, workflows, and rules of the legacy payments platform. Use whenever a task touches payments, settlement, or customer data.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "---"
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
            children: "# Application Knowledge — Payments Platform"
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
            children: "## Modules"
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
            children: " **Payments**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": authorizes and captures transactions. Entry point: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`PaymentService`"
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
            children: " **Settlement**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": nightly batch, reconciles with the bank file."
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
            children: "## Payment retry workflow"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " A failed payment is queued in "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`payment_retry`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " (see sproc "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`usp_QueueRetry`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Retry runs max 3 times, backoff 5/15/60 min."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Currency rounding: always round HALF-UP to the currency's minor unit."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   (This rule is NOT in code comments. It lives here. Do not change it.)"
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
            children: "## Known landmines"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `SettlementDate = NULL`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " means \"offline transaction, settle next business day\"."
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
            children: " Do not touch "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`usp_LegacySettle`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " without DBA review."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "In my experience this single file changes everything. It turns “weeks of code archaeology” into “the agent already knows.” Build it during discovery, keep it in the repo, and review it in pull requests so it stays true."
    }), "\n", createVNode(_components.p, {
      children: "The stack-specific Skills sit alongside it and I have written full build-alongs for each — I will not repeat them here:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [".NET, Clean Architecture conventions: ", createVNode(_components.a, {
          href: "../build-first-github-copilot-skill-dotnet-clean-architecture",
          children: "build your first .NET Copilot Skill"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Flutter mobile with BLoC and Firebase: ", createVNode(_components.a, {
          href: "../build-flutter-github-copilot-skill-riverpod-firebase",
          children: "build a Flutter Copilot Skill"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Azure, secure and cost-aware Bicep: ", createVNode(_components.a, {
          href: "../build-azure-copilot-skill-secure-cost-aware-bicep",
          children: "build an Azure Copilot Skill"
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "A Security Skill rounds out the set: your OWASP checklist, data classification, and encryption rules as a reusable capability."
    }), "\n", createVNode(_components.h2, {
      id: "section-8--hooks-strategy-the-deterministic-guardrails",
      children: "Section 8 — Hooks strategy: the deterministic guardrails"
    }), "\n", createVNode(_components.p, {
      children: ["Instructions ask the AI nicely. Hooks enforce. On legacy code, where one bad change is expensive, hooks are where I put the rules that must never be skipped. Hooks run outside the model, so they are deterministic. If you are new to them, start with my ", createVNode(_components.a, {
        href: "../github-copilot-hooks-for-beginners",
        children: "Copilot Hooks for beginners"
      }), " guide."]
    }), "\n", createVNode(_components.p, {
      children: ["Hooks live in JSON under ", createVNode(_components.code, {
        children: ".github/hooks/"
      }), ". The real shape is ", createVNode(_components.code, {
        children: "version: 1"
      }), " plus a ", createVNode(_components.code, {
        children: "hooks"
      }), " object keyed by event name (each an array). The events include ", createVNode(_components.code, {
        children: "sessionStart"
      }), ", ", createVNode(_components.code, {
        children: "sessionEnd"
      }), ", ", createVNode(_components.code, {
        children: "userPromptSubmitted"
      }), ", ", createVNode(_components.code, {
        children: "preToolUse"
      }), " (can deny a tool call), ", createVNode(_components.code, {
        children: "postToolUse"
      }), ", ", createVNode(_components.code, {
        children: "agentStop"
      }), ", ", createVNode(_components.code, {
        children: "preCompact"
      }), ", and ", createVNode(_components.code, {
        children: "errorOccurred"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Three strategic hooks for a legacy AI team:"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Before code generation"
      }), " — validate that a request is safe to act on."]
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
      "data-language": "json",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  \"version\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": "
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
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  \"hooks\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    \"userPromptSubmitted\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      { "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "\"command\""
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
            children: "\".github/hooks/pre-development.sh\""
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
      children: "The script checks the request is clear, that an existing pattern is being followed, and flags changes with wide architecture impact for extra review. It is advisory: it appends a warning, it does not block thinking."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Before commit"
      }), " — the quality and security gate. This is where I use ", createVNode(_components.code, {
        children: "preToolUse"
      }), " to actually deny."]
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
      "data-language": "json",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  \"version\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": "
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
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  \"hooks\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    \"preToolUse\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      { "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "\"command\""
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
            children: "\".github/hooks/pre-commit.sh\""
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
            children: "#!/usr/bin/env bash"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# .github/hooks/pre-commit.sh — deny a commit that fails the legacy gate."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "input"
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
            children: "\"$("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "cat"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ")\""
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "                       # tool payload on stdin"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$input"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " |"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " grep"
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
            children: " '\"command\":.*git commit'"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ||"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "   # only gate commits"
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
            children: "# 1. Tests must pass, 2. no secrets staged, 3. no string-concatenated SQL added."
          })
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " !"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " dotnet"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " test"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --nologo"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -v"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " q"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " >"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "/dev/null"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " 2>&1"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "then"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"BLOCKED: tests failing\""
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " >&2"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "fi"
          })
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " git"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " diff"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --cached"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " |"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -Eiq"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'password\\s*=|apikey\\s*=|BEGIN RSA'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "then"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"BLOCKED: possible secret staged\""
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " >&2"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "fi"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "After a feature"
      }), " — auto-document. A ", createVNode(_components.code, {
        children: "postToolUse"
      }), " or ", createVNode(_components.code, {
        children: "agentStop"
      }), " hook regenerates docs, updates change notes, and writes a test summary so knowledge does not decay again."]
    }), "\n", createVNode(_components.p, {
      children: ["In short: use ", createVNode(_components.code, {
        children: "preToolUse"
      }), " for the rules that must hold, and the softer events for documentation and audit. Keep deny rules narrow — a guard that cries wolf gets disabled, and then it protects nobody."]
    }), "\n", createVNode(_components.h2, {
      id: "section-9--enterprise-reusable-prompts-copy-paste",
      children: "Section 9 — Enterprise reusable prompts (copy-paste)"
    }), "\n", createVNode(_components.p, {
      children: ["These live in ", createVNode(_components.code, {
        children: ".github/prompts/"
      }), " and give the team one consistent way to ask for common work. Copy them, adapt the names to your system."]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "New feature:"
      })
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
            children: "# New Feature"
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
            children: "Before writing any code:"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Analyze the EXISTING behaviour in the affected modules. State it plainly."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Find a similar feature already in the codebase and follow its pattern."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Produce a short plan and list the files and stored procedures you will touch."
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
            children: "Then:"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Follow the existing architecture. Do not introduce a new pattern without justification."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Generate the code."
          })]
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Generate unit, integration, and regression tests (hand off to the tester agent)."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Run a security review for auth, payments, and sensitive data (security agent)."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Bug fix:"
      })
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
            children: "# Bug Fix"
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Reproduce and find the ROOT CAUSE — not the first symptom."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Assess impact: which modules, flows, and data does the bug touch?"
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " List affected components and any shared code the fix will change."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Propose the SAFEST fix that resolves the root cause."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Add a regression test that fails before the fix and passes after."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Code review:"
      })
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
            children: "# Code Review"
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
            children: "Review this change from four viewpoints:"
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
            children: " As a SENIOR DEVELOPER: correctness, readability, edge cases."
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
            children: " As an ARCHITECT: consistency with existing patterns, module boundaries."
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
            children: " As SECURITY: authn/authz, sensitive data, injection."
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
            children: " As PERFORMANCE: N+1 queries, unnecessary allocations, hot paths."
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
            children: "Output: Issues / Risks / Improvements / Recommendation (approve / changes needed)."
          })
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "section-10--real-workflow-examples",
      children: "Section 10 — Real workflow examples"
    }), "\n", createVNode(_components.p, {
      children: "Transcripts make the pattern land. These are the kind of exchanges I actually want to see."
    }), "\n", createVNode(_components.h3, {
      id: "add-payment-retry-functionality",
      children: "“Add payment retry functionality”"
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
      "data-language": "plaintext",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Dev: Add a payment retry feature for failed card transactions."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Orchestrator: Loading application-knowledge. A retry flow already exists"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  (payment_retry table, usp_QueueRetry, max 3 attempts, backoff 5/15/60 min)."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Current behaviour: retries only trigger for gateway timeouts, not for"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  declines. Related modules: Payments, Notification, Settlement."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Impact: touching retry limits affects settlement reconciliation. Plan:"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    - developer: extend retry eligibility, keep the 3-attempt cap"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    - tester: regression test on currency rounding + new eligibility test"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    - security: confirm no card data logged in the new retry path"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Proceeding."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Developer: [proposes change following the existing PaymentService pattern]"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Tester:    [adds eligibility unit test + HALF-UP rounding regression test]"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Security:  Issue: retry payload logged at debug includes PAN. Risk: HIGH."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "           Fix: mask PAN before logging. Not approving until fixed."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Orchestrator: Change blocked pending PAN masking. Handing back to developer."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Notice the security agent stopped the change. That is the system working. The value was not the code; it was catching a data-leak that a hurried human might have shipped."
    }), "\n", createVNode(_components.h3, {
      id: "how-does-customer-authentication-work",
      children: "“How does customer authentication work?”"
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
      "data-language": "plaintext",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Dev: How does customer authentication actually work in this app?"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Orchestrator: Searching context + application-knowledge."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Flow: Flutter app -> /api/auth/login (ASP.NET Core 6) -> validates against"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Customer table -> issues JWT (15 min) + refresh token (Service Bus not"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  involved). Older web client still uses cookie auth via a legacy handler."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Dependencies: Key Vault holds the signing key; token audience is 'pay-mobile'."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  Business logic: accounts locked after 5 failures (usp_CheckLockout), reset"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  nightly. Gotcha: the legacy cookie path bypasses lockout — known tech debt."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "No code was written. The agent acted purely as a knowledge bridge, and it surfaced a security gotcha in the process. For a new joiner, that answer replaces a day of reading and a senior’s interruption."
    }), "\n", createVNode(_components.h2, {
      id: "section-11--the-modernization-roadmap",
      children: "Section 11 — The modernization roadmap"
    }), "\n", createVNode(_components.p, {
      children: "Do not try to stand up the whole team on day one. This is the phased path I follow."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Phase"
          }), createVNode(_components.th, {
            children: "Focus"
          }), createVNode(_components.th, {
            children: "Output"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1. Discovery"
          }), createVNode(_components.td, {
            children: "Map the system"
          }), createVNode(_components.td, {
            children: "The discovery table from Section 3, filled in"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "2. Knowledge extraction"
          }), createVNode(_components.td, {
            children: "Capture what nobody wrote down"
          }), createVNode(_components.td, {
            children: "Docs, AGENTS.md, copilot-instructions.md, Application Knowledge Skill"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "3. Agent implementation"
          }), createVNode(_components.td, {
            children: "Build the roles + hooks"
          }), createVNode(_components.td, {
            children: "agents/, skills/, prompts/, hooks/"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "4. Daily AI-assisted development"
          }), createVNode(_components.td, {
            children: "Use it, refine it"
          }), createVNode(_components.td, {
            children: "Faster, safer changes; docs that stay current"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Before-you-start checklist:"
      })
    }), "\n", createVNode(_components.ul, {
      class: "contains-task-list",
      children: ["\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Discovery table complete (structure, versions, deps, DB, API, modules, patterns, cloud)."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.code, {
          children: "copilot-instructions.md"
        }), " written and reviewed."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), " describes how agents should operate here."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Application Knowledge Skill drafted with modules, workflows, rules, landmines."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Role agents defined in ", createVNode(_components.code, {
          children: ".github/agents/"
        }), "."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Pre-commit hook enforces tests + secret scan."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Security review is required for payments/auth/data changes."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " A human still signs off on every change."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "section-12--common-mistakes",
      children: "Section 12 — Common mistakes"
    }), "\n", createVNode(_components.p, {
      children: "I have made or watched most of these. They are what separate a useful AI team from a mess."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "One giant agent."
        }), " A single agent told to “do everything” gives vague, inconsistent output. Split by role."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No clear responsibility."
        }), " Two agents that overlap will contradict each other. One lane each."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No application documentation."
        }), " Without the Application Knowledge Skill, the AI guesses. On legacy code, guessing is how incidents start."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Poor Skills design."
        }), " A 2,000-line Skill that covers everything gets ignored. Focused, well-described Skills get loaded."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No validation workflow."
        }), " Generation without a gate ships bad changes faster. Hooks and review are not optional."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Trusting AI blindly."
        }), " The model is confident even when wrong. Human sign-off stays."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Skipping security review."
        }), " On a payments system this is not a mistake, it is a liability. Never skip it."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "section-13--troubleshooting",
      children: "Section 13 — Troubleshooting"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Problem"
          }), createVNode(_components.th, {
            children: "Why it happens"
          }), createVNode(_components.th, {
            children: "Solution"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "“Copilot doesn’t understand my app”"
          }), createVNode(_components.td, {
            children: "No documentation to ground it"
          }), createVNode(_components.td, {
            children: "Write better instructions, add the Application Knowledge Skill, include real examples from the code"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "“Generated code ignores our standards”"
          }), createVNode(_components.td, {
            children: "Standards live only in people’s heads"
          }), createVNode(_components.td, {
            children: "Encode them in Skills and coding rules; add a validation hook that enforces the non-negotiables"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "“Agents give inconsistent answers”"
          }), createVNode(_components.td, {
            children: "Overlapping or vague roles"
          }), createVNode(_components.td, {
            children: "Give each agent a clear, separate responsibility and better context; keep roles distinct"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "In short: almost every Copilot problem on legacy code traces back to missing context, not a weak model. Fix the context and the output improves immediately."
    }), "\n", createVNode(_components.h2, {
      id: "section-14--the-point-of-all-this",
      children: "Section 14 — The point of all this"
    }), "\n", createVNode(_components.p, {
      children: "A legacy application is not just old code. It is years of engineering decisions and business knowledge, compressed into a system that still runs the business every day. The tragedy of legacy software is that this knowledge leaves with the people, and what remains is code that works but cannot explain itself."
    }), "\n", createVNode(_components.p, {
      children: ["That is the real opportunity with GitHub Copilot agents. Not faster typing. The chance to ", createVNode(_components.em, {
        children: "capture"
      }), " the knowledge before it walks out the door, encode it into instructions and Skills, and build an AI engineering team around the system you already have. You are not replacing your engineers. You are giving them a way to preserve what they know and hand it to a system that never forgets it."]
    }), "\n", createVNode(_components.p, {
      children: "Start small. Do the discovery. Write the Application Knowledge Skill for one module. Add one orchestrator and one specialist. Prove it on a real change, with a human signing off. Then grow the team. The legacy system that scared everyone becomes the one your new joiners understand in a week."
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "The hard part of legacy work is understanding behaviour, not writing code. Copilot’s biggest value is as a knowledge bridge."
      }), "\n", createVNode(_components.li, {
        children: ["The five-role AI team (main, developer, tester, security, architecture) is a ", createVNode(_components.strong, {
          children: "design pattern"
        }), " you compose from real primitives — custom agents, Skills, hooks — not a turnkey GitHub feature."]
      }), "\n", createVNode(_components.li, {
        children: ["Real, shipped primitives: ", createVNode(_components.code, {
          children: "copilot-instructions.md"
        }), ", path-specific ", createVNode(_components.code, {
          children: "*.instructions.md"
        }), ", ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), ", custom agents (", createVNode(_components.code, {
          children: ".github/agents/*.agent.md"
        }), "), Skills (public preview), Hooks (", createVNode(_components.code, {
          children: ".github/hooks/*.json"
        }), ")."]
      }), "\n", createVNode(_components.li, {
        children: "The Application Knowledge Skill is the single highest-value asset for a legacy app. Build it during discovery."
      }), "\n", createVNode(_components.li, {
        children: ["Hooks enforce what instructions only request. Put the never-skip rules (tests, secret scans, security review) in ", createVNode(_components.code, {
          children: "preToolUse"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: "Verify exact syntax and paths against current GitHub docs — the agent features are evolving fast."
      }), "\n", createVNode(_components.li, {
        children: "Keep a human signing off every change. The AI assists; it does not approve."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "conclusion",
      children: "Conclusion"
    }), "\n", createVNode(_components.p, {
      children: "I have spent a good part of my career being the person who “knows how the old system works.” It is a fragile way to run software. What excites me about Copilot agents is not the demos; it is the chance to make that knowledge durable and shared. Build the map, capture the rules, give your team a set of specialized agents grounded in your real system, and keep the guardrails on."
    }), "\n", createVNode(_components.p, {
      children: ["If you want the foundations next, start with the ", createVNode(_components.a, {
        href: "../github-copilot-skills-deep-dive",
        children: "Skills explainer"
      }), " and the ", createVNode(_components.a, {
        href: "../github-copilot-hooks-for-beginners",
        children: "Hooks beginner guide"
      }), ", then build your first stack Skill. That is where the AI development team stops being a diagram and starts doing real work on your codebase."]
    }), "\n", createVNode(_components.p, {
      children: ["If you maintain a legacy system and the 2026 layoffs worry you, the ", createVNode(_components.a, {
        href: "/blog/tech-layoffs-2026-legacy-developer-ai-roadmap/",
        children: "2027 AI roadmap for legacy developers"
      }), " shows what to learn, month by month."]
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

const url = "src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/github-copilot-agents-for-legacy-applications.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/github-copilot-agents-for-legacy-applications.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-agents-for-legacy-applications/github-copilot-agents-for-legacy-applications.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
