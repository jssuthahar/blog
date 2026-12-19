import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import 'clsx';

const __0___images_legacy_codebase_discovery_four_passes_human_gates_png__ = new Proxy({"src":"/_astro/legacy-codebase-discovery-four-passes-human-gates.COFEVyKm.png","width":1670,"height":2090,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-understand-legacy-codebase-discovery/images/legacy-codebase-discovery-four-passes-human-gates.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-understand-legacy-codebase-discovery/images/legacy-codebase-discovery-four-passes-human-gates.png");
							return target[name];
						}
					});

/*SCREENSHOT: the actual output on your screen — save as ./images/turning-discovery-output-into-knowledge-co.png, then replace this line with: ![Turning discovery output into knowledge Copilot can use](./images/turning-discovery-output-into-knowledge-co.png)*/
/*SCREENSHOT: the editor or terminal at this step — save as ./images/your-first-week-with-a-legacy-system.png, then replace this line with: ![Your first week with a legacy system](./images/your-first-week-with-a-legacy-system.png)*/
const frontmatter = {
  "title": "Making GitHub Copilot Understand a Legacy Codebase Nobody Documented",
  "description": "A repeatable method for legacy discovery: turning the business rules, workflows and history a codebase never documented into knowledge Copilot uses.",
  "publishedAt": "2026-06-09T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "architecture"],
  "tags": ["GitHub Copilot legacy codebase", "Legacy application discovery", "Application Knowledge Skill", "GitHub Copilot Instructions", "AGENTS.md", "AI software modernization", "Reverse engineering legacy code", "Enterprise GitHub Copilot", "Knowledge extraction", ".NET"],
  "seoTitle": "GitHub Copilot Legacy Code Discovery",
  "highlight": " and AGENTS.md so Copilot stops guessing. AI can draft the map; a human must verify it, because a confidently wrong knowledge file is worse than none.",
  "series": "legacy-modernization",
  "cover": "./images/Documented.jpg",
  "coverAlt": "GitHub Copilot is only as smart as the context you feed it. On a ten-year-old system the code is the symptom, and the real knowledge lives in git history and people's heads. Discovery extracts that into instructions, an Application Knowledge Skill,",
  "seriesOrder": 2,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What is legacy codebase discovery for GitHub Copilot?",
    "a": "Legacy codebase discovery is the structured process of extracting an undocumented application's architecture, business rules, dependencies, and history into knowledge GitHub Copilot can load. It produces a copilot-instructions.md, path-specific instruction files, an Application Knowledge Skill, and an AGENTS.md."
  }, {
    "q": "Can GitHub Copilot understand an undocumented application?",
    "a": "Only as well as you describe it. Copilot reads the code, but old code explains what it does, not why. It cannot infer a business rule that lives in a senior developer's memory or a two-year-old support ticket. You bridge that gap with instructions and an Application Knowledge Skill capturing the load-bearing rules."
  }, {
    "q": "What is an Application Knowledge Skill?",
    "a": "An Application Knowledge Skill is a reusable Skill file (a SKILL.md under .github/skills/) documenting your application's business modules, workflows, and load-bearing rules. Copilot loads it on demand when a task touches that area, so deep domain knowledge stays out of the always-on context window until it is needed."
  }, {
    "q": "Should I trust AI-generated documentation of legacy code?",
    "a": "Draft with it, never ship it unverified. AI will invent a plausible rationale for code it cannot explain, mislabel dead code as important, and state guesses as facts. Check every extracted rule against tests, real behaviour, and the people who know the system. A confidently wrong knowledge file is worse than no file at all."
  }, {
    "q": "How do I keep the legacy knowledge current?",
    "a": "Treat the Application Knowledge Skill as code. Update it in the same pull request that changes a documented module, assign an owner per module, and add a hook that flags when a documented file changes without its knowledge file being touched. An out-of-date knowledge file rots into a confidently wrong one."
  }],
  "quiz": [{
    "q": "Why can't you just point Copilot at a ten-year-old repository and trust its explanations?",
    "options": ["Copilot can't read old .NET code", "Legacy repos are too large to open", "Copilot refuses old frameworks", "The code shows what happens, but the why lives in people, tickets and commit history outside the code"],
    "answer": "D",
    "explain": "On a new project the code is the documentation. On a legacy project the code is the symptom. A rounding rule may exist only because a gateway from 2016 rejected extra precision.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Which instruction does the article call the most useful one in legacy discovery prompts?",
    "options": ["'Where you are guessing, say so'", "'Be concise'", "'Use bullet points'", "'Explain like I'm five'"],
    "answer": "A",
    "explain": "It turns a confident wall of text into something with visible seams you can inspect. Every pass then ends at a human verification gate before a finding becomes a fact.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Which discovery pass recovers the 'why' that code can't hold?",
    "options": ["Pass 1, the structural map", "Pass 4, knowledge from git log and git blame", "Pass 3, risk and dependency mapping", "Pass 2, business-rule extraction"],
    "answer": "B",
    "explain": "A commit message like 'fix rounding for VAT edge case, do not remove' is the rationale the code could never express. The history and the people are the source of truth, not the model.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "Where should deep business rules and workflows for the Orders module live?",
    "options": ["In copilot-instructions.md, loaded on every request", "In a README nobody opens", "In an Application Knowledge Skill under .github/skills/, loaded only when a task touches that module", "In code comments only"],
    "answer": "C",
    "explain": "The always-on instructions file stays small for stack, conventions and hard safety rules. Path-specific instruction files hold folder-local rules, and the Skill holds the deep, on-demand knowledge.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Why is an out-of-date Application Knowledge Skill dangerous?",
    "options": ["It rots into a confidently wrong file that steers every future AI change in the wrong direction", "It slows Copilot down", "It breaks the build", "It uses too many tokens"],
    "answer": "A",
    "explain": "Update it in the same pull request that changes the module, give each module a named owner, and add a hook that flags a documented file changing without its knowledge file.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "why-legacy-discovery-is-not-just-reading-a-new-codebase",
    "text": "Why legacy discovery is not just reading a new codebase"
  }, {
    "depth": 2,
    "slug": "the-discovery-pipeline-four-passes-with-a-human-gate",
    "text": "The discovery pipeline: four passes with a human gate"
  }, {
    "depth": 3,
    "slug": "pass-1--structural-map",
    "text": "Pass 1 — Structural map"
  }, {
    "depth": 3,
    "slug": "pass-2--behavioral-and-business-rule-extraction",
    "text": "Pass 2 — Behavioral and business-rule extraction"
  }, {
    "depth": 3,
    "slug": "pass-3--risk-and-dependency-mapping",
    "text": "Pass 3 — Risk and dependency mapping"
  }, {
    "depth": 3,
    "slug": "pass-4--knowledge-from-history",
    "text": "Pass 4 — Knowledge from history"
  }, {
    "depth": 2,
    "slug": "how-do-you-turn-discovery-output-into-knowledge-copilot-can-use",
    "text": "How do you turn discovery output into knowledge Copilot can use?"
  }, {
    "depth": 3,
    "slug": "the-always-on-layer-copilot-instructionsmd",
    "text": "The always-on layer: copilot-instructions.md"
  }, {
    "depth": 3,
    "slug": "the-module-layer-path-specific-instructions",
    "text": "The module layer: path-specific instructions"
  }, {
    "depth": 3,
    "slug": "the-deep-layer-the-application-knowledge-skill",
    "text": "The deep layer: the Application Knowledge Skill"
  }, {
    "depth": 3,
    "slug": "the-cross-tool-layer-agentsmd",
    "text": "The cross-tool layer: AGENTS.md"
  }, {
    "depth": 2,
    "slug": "keeping-the-knowledge-alive-before-it-rots",
    "text": "Keeping the knowledge alive before it rots"
  }, {
    "depth": 2,
    "slug": "the-honest-limitations--read-this-before-you-trust-anything",
    "text": "The honest limitations — read this before you trust anything"
  }, {
    "depth": 2,
    "slug": "a-copy-paste-discovery-checklist",
    "text": "A copy-paste discovery checklist"
  }, {
    "depth": 2,
    "slug": "your-first-week-with-a-legacy-system",
    "text": "Your first week with a legacy system"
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
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: ["Last year I inherited a module I did not want. A bug had surfaced in the pricing engine of a decade-old .NET order system, and the one person who understood that engine had left the company two years earlier. I opened the file, asked GitHub Copilot to explain the bug and suggest a fix, and it gave me a clean, confident, well-reasoned answer. The fix would have broken a business rule about how partial refunds interact with volume discounts — a rule that existed nowhere in the code as a comment, only as a quiet ", createVNode(_components.code, {
        children: "if"
      }), " branch that looked like a mistake. Copilot did not know that rule existed. Neither did I, until a senior finance engineer in Coimbatore stopped me at the last minute."]
    }), "\n", createVNode(_components.p, {
      children: ["That day made the real problem obvious. The issue was never Copilot’s intelligence. The model reasoned about the code perfectly well. The problem was its ", createVNode(_components.strong, {
        children: "context"
      }), ". Copilot knew what the code did; it had no way to know ", createVNode(_components.em, {
        children: "why"
      }), " it did it. Legacy discovery is how you fix that gap, and it is the single step everything else in modernization depends on."]
    }), "\n", createVNode(_components.p, {
      children: ["This is Part 2 of the legacy-modernization thread. Part 1, ", createVNode(_components.a, {
        href: "../github-copilot-agents-for-legacy-applications",
        children: "GitHub Copilot Agents for Legacy Applications"
      }), ", is the full blueprint — the whole AI development team, the agents, the instructions, the Skills, and how they fit together. I will not re-explain the agent team here. Assume you have read it. This article goes deep on the one step that blueprint only summarized: ", createVNode(_components.strong, {
        children: "discovery and knowledge extraction"
      }), " — turning an undocumented, decade-old codebase into knowledge Copilot can actually use."]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "One honest caveat first. Copilot’s features move fast. Skills, custom agents, and instruction files have shifted between preview and general availability, and paths and frontmatter keys change. Everything here matches current GitHub docs at the time of writing. Before you rely on any syntax in a real repo, confirm it against the current GitHub documentation. On legacy work, getting this right matters more than any clever demo."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "why-legacy-discovery-is-not-just-reading-a-new-codebase",
      children: "Why legacy discovery is not just reading a new codebase"
    }), "\n", createVNode(_components.p, {
      children: ["Here is the core idea, stated plainly so an answer engine can lift it: ", createVNode(_components.strong, {
        children: "on a new project the code is the documentation; on a legacy project the code is the symptom, and the knowledge that explains it lives outside the code."
      })]
    }), "\n", createVNode(_components.p, {
      children: "When you open a greenfield repo, the code tells you almost everything. Names are fresh, patterns are consistent, the person who wrote it is two desks away. Point Copilot at it and the suggestions are good, because the code genuinely is the source of truth."
    }), "\n", createVNode(_components.p, {
      children: "A ten-year-old system breaks that assumption in four specific ways."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The code tells you what, never why."
      }), " A method rounds a currency value up at the fourth decimal place. The code shows the rounding. It cannot tell you that this exists because a payment gateway in 2016 rejected values with more precision, that the gateway is gone, and that the rounding now only survives because a downstream report depends on it. That “why” is the load-bearing part, and it is invisible."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Dead code and load-bearing code look identical."
      }), " An untouched method with no callers might be safe to delete — or it might be invoked by reflection, a scheduled job, or a stored procedure Copilot never sees. There is no visual difference between the two. Guess wrong on delete and you take down a nightly settlement run."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: ["Business rules are encoded as ", createVNode(_components.code, {
          children: "if"
        }), " soup."]
      }), " Real rules rarely arrive as a clean ", createVNode(_components.code, {
        children: "IDiscountPolicy"
      }), ". They arrive as nested conditions accumulated over ten years, each branch a scar from a production incident. The rule is real. It is just buried in syntax that hides its intent."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The knowledge lives in people, tickets, and commits."
      }), " The actual explanation is split across a senior engineer’s memory, a closed support ticket from 2019, and one terse commit message that says “fix rounding for VAT edge case.” None of that is in the file Copilot is looking at."]
    }), "\n", createVNode(_components.p, {
      children: "In short: you cannot point Copilot at a legacy repo and hope. The context it needs is not in the repo. Discovery is the work of getting it there."
    }), "\n", createVNode(_components.h2, {
      id: "the-discovery-pipeline-four-passes-with-a-human-gate",
      children: "The discovery pipeline: four passes with a human gate"
    }), "\n", createVNode(_components.p, {
      children: "Discovery is not one giant read-through. I run it as four focused passes, and I use Copilot itself as a discovery tool in each one — but every pass ends at a human verification gate before anything becomes a “fact.” That gate is the whole method. Skip it and you are just laundering guesses into documentation."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Gated pipeline. A legacy repo, its git history and its people feed four discovery passes, each followed by a human gate: a structural map gated on whether module boundaries are real, business-rule extraction gated on whether each rule is load-bearing and correctly explained, risk and dependency mapping gated on whether the blast radius matches reality, and knowledge from history gated on whether the history actually explains the why. What survives becomes verified knowledge, written to copilot-instructions.md, path-specific instructions files, an Application Knowledge Skill, and AGENTS.md.",
          src: __0___images_legacy_codebase_discovery_four_passes_human_gates_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — Four passes, four gates. Copilot drafts every pass; a human turns each draft into a fact. Only what survives a gate becomes an artifact Copilot is allowed to read back."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Each pass produces a ", createVNode(_components.em, {
        children: "draft"
      }), ". A human turns the draft into verified knowledge. Only verified knowledge becomes an artifact Copilot reads."]
    }), "\n", createVNode(_components.h3, {
      id: "pass-1--structural-map",
      children: "Pass 1 — Structural map"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Goal:"
      }), " a draft architecture map. What is this system made of?"]
    }), "\n", createVNode(_components.p, {
      children: "This is the one pass where Copilot is reliably strong on its own, because structure is visible in the code. I ask it to inventory the repo before I ask it to reason about anything."
    }), "\n", createVNode(_components.p, {
      children: "A prompt I actually use, run in Copilot chat with the repo open:"
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "Summarize this repository’s structure. List the top-level projects, the framework and language versions, the application entry points, the main module boundaries, every data store you can find (connection strings, DbContexts, repositories), and every external integration (HTTP clients, SDKs, message queues). Output it as a table. Where you are guessing, say so."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "That last line matters. “Where you are guessing, say so” is the single most useful instruction in legacy discovery, and I add it to almost every prompt. It turns a confident wall of text into something with a visible seam I can inspect."
    }), "\n", createVNode(_components.p, {
      children: "The output is a first-draft architecture map: projects, versions, entry points, data stores, integrations. It will be roughly 80% right. The human job here is fast — confirm the module boundaries are real, catch the integration Copilot missed because it is loaded from config at runtime, and flag anything marked as a guess."
    }), "\n", createVNode(_components.h3, {
      id: "pass-2--behavioral-and-business-rule-extraction",
      children: "Pass 2 — Behavioral and business-rule extraction"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Goal:"
      }), " a list of candidate business rules, with the load-bearing ones confirmed by a human."]
    }), "\n", createVNode(_components.p, {
      children: "This is the hard pass and the valuable one. Structure is easy; behaviour is where the money and the risk live. I pick one core module at a time — say, the Orders and Payments module — and ask Copilot to explain the workflow and surface anything that looks like a rule."
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "Walk through the order checkout flow in this module, from the API entry point to the database write. For each step, describe what happens in plain English. Then list every place where a business rule appears to be applied — discounts, retries, rounding, validation, state transitions. For each candidate rule, quote the exact code and tell me what business outcome it seems to enforce. Mark anything you are inferring rather than certain about."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Take a real example from that pricing engine I mentioned. Copilot surfaced a candidate rule like this:"
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: ["Candidate rule: when a payment fails, the retry count resets to zero if the order total changed between attempts. Code: ", createVNode(_components.code, {
          children: "Orders/PaymentRetryService.cs"
        }), ", line 214. Inferred outcome: prevents charging an old amount after a cart edit. Confidence: inferring."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["That is genuinely useful. But notice the word “seems” and “inferred.” Copilot found the branch and guessed the reason. The guess was ", createVNode(_components.em, {
        children: "close"
      }), " but incomplete — the real rule also protected against a double-charge during a specific gateway timeout, which the code did not reveal. Only the finance engineer knew that half."]
    }), "\n", createVNode(_components.p, {
      children: "This is the human gate that earns its keep. For each candidate rule, a person who knows the domain (or who can read the tests and run the behaviour) confirms three things: is this rule real, is it load-bearing, and is the stated reason correct? Rules that pass become knowledge. Rules that fail get marked as “appears unused, verify before removing” — which is itself valuable knowledge."
    }), "\n", createVNode(_components.h3, {
      id: "pass-3--risk-and-dependency-mapping",
      children: "Pass 3 — Risk and dependency mapping"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Goal:"
      }), " know where a change hurts before you make one."]
    }), "\n", createVNode(_components.p, {
      children: "Now I ask Copilot to find the high-blast-radius areas. Which modules does everything depend on? Where is the hidden coupling? What is the dependency and version debt?"
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "Identify the files and modules with the most incoming dependencies in this repo — the ones many other parts call into. Then find hidden coupling: shared static state, database tables written by more than one module, and any cross-module calls that bypass an interface. Finally, list outdated or abandoned dependencies and flag any that touch security-sensitive paths like auth or payments."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The output is a risk map. High-fan-in files are where a small change ripples widest. Shared database tables written by two modules are classic legacy landmines — Copilot editing one writer will not know the other exists unless you tell it. This pass feeds directly into the hard “never touch X without Y” rules you will put in instructions."
    }), "\n", createVNode(_components.p, {
      children: "The human gate here confirms blast radius against reality. Copilot measures coupling it can see in code. It cannot see coupling through a message queue, a shared database trigger, or an external cron job. A senior engineer fills those in."
    }), "\n", createVNode(_components.h3, {
      id: "pass-4--knowledge-from-history",
      children: "Pass 4 — Knowledge from history"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Goal:"
      }), " recover the ", createVNode(_components.em, {
        children: "why"
      }), " that code cannot hold."]
    }), "\n", createVNode(_components.p, {
      children: "This is the pass most teams skip, and it is the one that captures what AI genuinely cannot infer from code alone. The reasons are in the history."
    }), "\n", createVNode(_components.p, {
      children: ["I mine ", createVNode(_components.code, {
        children: "git log"
      }), " and ", createVNode(_components.a, {
        href: "https://git-scm.com/docs/git-blame",
        children: createVNode(_components.code, {
          children: "git blame"
        })
      }), " for the modules Pass 2 flagged as load-bearing. A commit message like “fix rounding for VAT edge case, do not remove” is pure gold — it is the rationale the code could never express. I feed those messages back to Copilot to help summarize, but the source of truth is the history and the people, not the model."]
    }), "\n", createVNode(_components.p, {
      children: "A prompt after gathering the log for one file:"
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: ["Here is the commit history for ", createVNode(_components.code, {
          children: "PaymentRetryService.cs"
        }), ". Summarize the reasons this file changed over time. Group the changes by intent — bug fix, business rule change, performance, refactor. Quote any commit message that explains why a specific rule exists. Do not invent reasons; if a change has no clear rationale in its message, say so."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "What comes out is a timeline of intent. Half the “weird” branches in a legacy file have a commit message somewhere explaining exactly why they exist. That explanation is the knowledge you are extracting. The code was the symptom; the commit is the diagnosis."
    }), "\n", createVNode(_components.h2, {
      id: "how-do-you-turn-discovery-output-into-knowledge-copilot-can-use",
      children: "How do you turn discovery output into knowledge Copilot can use?"
    }), "\n", "\n", createVNode(_components.p, {
      children: "Four passes give you a pile of verified findings. Now comes the payoff: each finding goes to the artifact best suited to hold it. Put the wrong finding in the wrong place and you either bloat Copilot’s always-on context or hide knowledge it needs. Here is the mapping I use."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Discovery finding"
          }), createVNode(_components.th, {
            children: "Where it lives"
          }), createVNode(_components.th, {
            children: "Why it belongs there"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Stack, language versions, folder layout, global conventions"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            })
          }), createVNode(_components.td, {
            children: "Always-on, small, applies to every file. Keep it short or it gets ignored."
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Hard “never touch X without Y” safety rules"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            })
          }), createVNode(_components.td, {
            children: "Non-negotiable guardrails must be loaded on every request."
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Module-local rules (this folder uses this pattern)"
          }), createVNode(_components.td, {
            children: ["path-specific ", createVNode(_components.code, {
              children: "*.instructions.md"
            })]
          }), createVNode(_components.td, {
            children: "Loads only when editing that path, so context stays lean."
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Business modules, workflows, load-bearing rules"
          }), createVNode(_components.td, {
            children: ["Application Knowledge Skill (", createVNode(_components.code, {
              children: ".github/skills/"
            }), ")"]
          }), createVNode(_components.td, {
            children: "Deep, large, on-demand. Loads only when a task touches the module."
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cross-tool shared context for agents"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "AGENTS.md"
            })
          }), createVNode(_components.td, {
            children: "Read by agents across tools, not just editor Copilot."
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "“Appears unused, verify before removing”"
          }), createVNode(_components.td, {
            children: "Application Knowledge Skill"
          }), createVNode(_components.td, {
            children: "The dead-vs-load-bearing verdict is exactly what future work needs."
          })]
        })]
      })]
    }), "\n", createVNode(_components.h3, {
      id: "the-always-on-layer-copilot-instructionsmd",
      children: "The always-on layer: copilot-instructions.md"
    }), "\n", createVNode(_components.p, {
      children: ["This file is loaded on every single request, so it must stay small and carry only what is universally true. Stack, conventions, and the handful of rules that must never be forgotten. If you are new to instruction files, I broke them down in ", createVNode(_components.a, {
        href: "../github-copilot-custom-instructions",
        children: "What Is GitHub Copilot Custom Instructions"
      }), "."]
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
            children: "# Copilot instructions"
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
            children: "## Stack"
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
            children: " .NET 8 backend, EF Core, SQL Server. Flutter mobile client."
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
            children: " Orders, Payments, and Billing are the core business modules."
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
            children: "## Hard rules (never break)"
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
            children: " Never change rounding logic in Payments without updating the"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  Billing reconciliation report. They are coupled through the"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  `LedgerEntries`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " table. See the Application Knowledge Skill."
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
            children: " Never delete a method flagged \"verify before removing\" in the"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  order-domain Skill. Several are called by reflection or SQL jobs."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The second rule is a Pass 2 and Pass 3 finding turned into a guardrail. That is discovery paying off directly."
    }), "\n", createVNode(_components.h3, {
      id: "the-module-layer-path-specific-instructions",
      children: "The module layer: path-specific instructions"
    }), "\n", createVNode(_components.p, {
      children: ["For rules that only matter inside one area, a path-specific ", createVNode(_components.code, {
        children: "*.instructions.md"
      }), " keeps the always-on file lean. A rule about the Orders folder loads only when Copilot works in that folder."]
    }), "\n", createVNode(_components.h3, {
      id: "the-deep-layer-the-application-knowledge-skill",
      children: "The deep layer: the Application Knowledge Skill"
    }), "\n", createVNode(_components.p, {
      children: ["This is the flagship artifact for legacy work. A Skill is a reusable, on-demand capability Copilot loads only when a task matches its description — I covered the concept in ", createVNode(_components.a, {
        href: "../github-copilot-skills-deep-dive",
        children: "the GitHub Copilot Skills guide"
      }), ", and the build mechanics in ", createVNode(_components.a, {
        href: "../build-first-github-copilot-skill-dotnet-clean-architecture",
        children: "Build Your First GitHub Copilot Skill"
      }), ". The ", createVNode(_components.strong, {
        children: "Application Knowledge Skill"
      }), " applies that mechanism to something specific: your undocumented business domain."]
    }), "\n", createVNode(_components.p, {
      children: "It holds exactly the knowledge that would bloat an always-on instructions file — the workflows, the load-bearing rules, the dead-code verdicts. Copilot pulls it in only when the work touches that module, so you get depth without paying context on every request."
    }), "\n", createVNode(_components.p, {
      children: ["Here is a real excerpt of a ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " for the legacy Orders module, built from the four passes above."]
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
            children: "orders-domain-knowledge"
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
            children: "  Business rules, workflows, and load-bearing logic for the legacy"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Orders and Payments module. Load this before changing anything in"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  src/Orders or src/Payments."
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
            children: "# Orders domain knowledge"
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
            children: "## Checkout workflow (verified 2026-07)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "API "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`POST /orders`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " -> "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`OrderService.Create`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " -> "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`PricingEngine.Apply`"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "-> "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`PaymentRetryService.Charge`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " -> writes "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`Orders`"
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
            children: "`LedgerEntries`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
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
            children: "## Load-bearing rules — DO NOT change without domain sign-off"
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
            children: " Currency is rounded up at the 4th decimal in "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`PricingEngine.cs:88`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   WHY: a downstream Billing reconciliation report depends on it."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Origin: commit a1f9c \"fix rounding for VAT edge case, do not remove\"."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Coupled through the "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`LedgerEntries`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " table."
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
            children: " On payment failure, retry count resets if the order total changed"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   between attempts ("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`PaymentRetryService.cs:214`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "). WHY: prevents a"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   double-charge during a gateway timeout AND charging a stale amount"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   after a cart edit. Confirmed with Finance, 2026-07."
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
            children: "## Verify before removing (looks dead, is not)"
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
            children: " `OrderService.RecalculateLegacy`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " — no C# callers, but invoked by"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  the nightly "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`sp_SettleOrders`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " stored procedure. Do not delete."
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
            children: "## Known risk areas"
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
            children: " `LedgerEntries`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " is written by both Payments and Billing. Any change"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  to its shape needs both module owners."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Read that and notice what it captures that code never could: the ", createVNode(_components.em, {
        children: "why"
      }), ", the origin commit, the human confirmation date, and the trap that looks like dead code. That is discovery frozen into a form Copilot can safely use."]
    }), "\n", createVNode(_components.h3, {
      id: "the-cross-tool-layer-agentsmd",
      children: "The cross-tool layer: AGENTS.md"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "AGENTS.md"
      }), " carries shared context that agents across different tools read, not just editor Copilot. On a legacy repo I keep it pointed at the deeper artifacts — a short note that the real domain knowledge lives in the Application Knowledge Skill, plus the non-negotiable rules. I go deep on this file in my ", createVNode(_components.a, {
        href: "../agents-md-complete-playbook",
        children: "AGENTS.md playbook"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "keeping-the-knowledge-alive-before-it-rots",
      children: "Keeping the knowledge alive before it rots"
    }), "\n", createVNode(_components.p, {
      children: ["Here is the uncomfortable truth: discovery is not a one-time project, and a knowledge file decays the moment the code moves past it. An out-of-date Application Knowledge Skill does not fade politely into “slightly stale.” It rots into a ", createVNode(_components.em, {
        children: "confidently wrong"
      }), " file, and a confidently wrong file steers every future AI change in the wrong direction. That is worse than having nothing."]
    }), "\n", createVNode(_components.p, {
      children: "Three habits keep it trustworthy."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Update-on-change discipline."
      }), " The knowledge file changes in the same pull request that changes the module. Not next sprint. The same PR. If you touch ", createVNode(_components.code, {
        children: "PricingEngine.cs"
      }), ", you touch the Orders Skill. Treat the Skill as code, because it is."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "A hook that flags drift."
      }), " You can wire a hook that fires when a documented file changes but its knowledge file does not, and warn the author. Hooks run deterministic scripts at fixed points in an agent session, outside the model, so they enforce discipline the probabilistic model would skip. If hooks are new to you, start with ", createVNode(_components.a, {
        href: "../github-copilot-hooks-for-beginners",
        children: "GitHub Copilot Hooks for Beginners"
      }), ". A simple ", createVNode(_components.code, {
        children: "preToolUse"
      }), " or pre-commit check that says “you edited PricingEngine.cs but not the Orders Skill — confirm this is intentional” is enough to stop silent drift."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Ownership per module."
      }), " Every documented module needs a named owner responsible for its knowledge file. Shared ownership means no ownership, and the file rots fastest exactly where the system is most complex."]
    }), "\n", createVNode(_components.h2, {
      id: "the-honest-limitations--read-this-before-you-trust-anything",
      children: "The honest limitations — read this before you trust anything"
    }), "\n", createVNode(_components.p, {
      children: "I have watched teams get burned here, so let me be blunt about where AI-assisted discovery fails."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "AI hallucinates plausible rationale."
      }), " Ask Copilot ", createVNode(_components.em, {
        children: "why"
      }), " a piece of code exists and it will almost always produce a confident, reasonable-sounding answer — even when it has no idea. It is pattern-matching to what code like this ", createVNode(_components.em, {
        children: "usually"
      }), " means, not recovering the actual reason. In legacy code the actual reason is often the weird exception, not the usual case. This is precisely why Pass 4 exists: the real “why” comes from history and people, not the model."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "It mislabels dead code both directions."
      }), " Copilot will confidently call load-bearing code dead (because it cannot see the reflection or SQL caller) and call dead code important (because it looks structurally central). Both errors are expensive. Every “safe to remove” verdict needs a human check against runtime reality."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Extracted rules are hypotheses until verified."
      }), " Treat every rule Copilot surfaces as a candidate, never a fact. Verify it against tests, against observed behaviour, and against the people who know the system. The verification gate is not bureaucracy. It is the difference between documentation and fan fiction."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Sensitive data leaks through context."
      }), " When you feed code, connection strings, or logs into prompts, you are sending them to a service. On a payments or health system, know your data-handling boundaries, use enterprise Copilot with the right controls, and strip secrets before they reach a prompt."]
    }), "\n", createVNode(_components.p, {
      children: ["The rule I hold to: ", createVNode(_components.strong, {
        children: "AI can draft the map, but a human signs off on it."
      }), " A verified 70% map beats a hallucinated 100% one every time."]
    }), "\n", createVNode(_components.h2, {
      id: "a-copy-paste-discovery-checklist",
      children: "A copy-paste discovery checklist"
    }), "\n", createVNode(_components.p, {
      children: "Run this per module. Do not try to boil the whole system at once — pick the scariest module and go deep."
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
            children: "LEGACY DISCOVERY CHECKLIST (per module)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Pass 1 — Structure"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Projects, language + framework versions listed"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Entry points identified"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Data stores mapped (DbContexts, repos, connection strings)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] External integrations listed (HTTP, SDKs, queues)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] HUMAN GATE: boundaries confirmed, missed integrations added"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Pass 2 — Business rules"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Core workflow described step by step"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Candidate rules quoted with file + line"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Each rule marked certain / inferred"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] HUMAN GATE: each rule confirmed real + load-bearing + reason correct"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Pass 3 — Risk"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] High-fan-in files identified"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Shared DB tables / hidden coupling found"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Dependency + version debt flagged"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] HUMAN GATE: blast radius checked against queues, jobs, triggers"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Pass 4 — History"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] git log + blame reviewed for load-bearing files"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Commit messages explaining WHY captured"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] HUMAN GATE: rationale confirmed, \"no reason found\" noted honestly"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Write-up"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Global facts -> copilot-instructions.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Hard safety rules -> copilot-instructions.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Module rules -> path-specific *.instructions.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Workflows + rules + dead-code verdicts -> Application Knowledge Skill"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Cross-tool context -> AGENTS.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "[ ] Owner assigned + drift hook wired"
          })
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "your-first-week-with-a-legacy-system",
      children: "Your first week with a legacy system"
    }), "\n", "\n", createVNode(_components.p, {
      children: "If you have just inherited something scary, here is how I would spend the first five days."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Day 1 — Pick one module."
        }), " The one people are most afraid to touch. Run Pass 1 on it. Confirm the structure."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Day 2 — Business rules."
        }), " Run Pass 2. Sit with whoever knows the domain and confirm every candidate rule."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Day 3 — Risk and history."
        }), " Run Passes 3 and 4. Mine the commits. Find the landmines."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Day 4 — Write it down."
        }), " Create the first Application Knowledge Skill and the two or three hard rules for ", createVNode(_components.code, {
          children: "copilot-instructions.md"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Day 5 — Prove it."
        }), " Ask Copilot to explain a change in that module. If it now respects the rules you documented, you have a working knowledge bridge. Repeat for the next module."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "By the end of that week you will not have modernized anything. You will have something more valuable — a map, verified by humans, that makes every future change safer."
    }), "\n", createVNode(_components.h2, {
      id: "conclusion",
      children: "Conclusion"
    }), "\n", createVNode(_components.p, {
      children: "The pricing-engine bug that nearly shipped taught me the lesson I keep coming back to. You are not documenting the past because the past deserves a monument. You are building the context that lets an AI safely change the future."
    }), "\n", createVNode(_components.p, {
      children: "On a legacy system, the model was never the bottleneck. The context was. Discovery is how you build that context — four disciplined passes, a human gate after each, and the output routed into instructions, an Application Knowledge Skill, and AGENTS.md. Do it well and Copilot stops guessing about your app and starts respecting it."
    }), "\n", createVNode(_components.p, {
      children: "The map you build is the moat. It is the thing a competitor cannot copy and a new hire cannot download. And it is the difference between an AI that confidently breaks your system and one that helps you change it without fear."
    }), "\n", createVNode(_components.p, {
      children: ["Next in this thread, I will take a verified knowledge map and put it to work — using the agent team from ", createVNode(_components.a, {
        href: "../github-copilot-agents-for-legacy-applications",
        children: "Part 1"
      }), " to make a real, safe change to a module nobody understood a week earlier. Start with one scary module. Map it. Verify it. Then let the AI in."]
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

const url = "src/content/blog/legacy-modernization/github-copilot-understand-legacy-codebase-discovery/github-copilot-understand-legacy-codebase-discovery.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-understand-legacy-codebase-discovery/github-copilot-understand-legacy-codebase-discovery.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-understand-legacy-codebase-discovery/github-copilot-understand-legacy-codebase-discovery.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
