import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_skills_token_cost_always_on_vs_on_demand_png__ = new Proxy({"src":"/_astro/copilot-skills-token-cost-always-on-vs-on-demand.hsm1kfCk.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/images/copilot-skills-token-cost-always-on-vs-on-demand.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/images/copilot-skills-token-cost-always-on-vs-on-demand.png");
							return target[name];
						}
					});

const __1___images_copilot_prompt_instructions_skill_evolution_png__ = new Proxy({"src":"/_astro/copilot-prompt-instructions-skill-evolution.D1D3nxou.png","width":1978,"height":630,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/images/copilot-prompt-instructions-skill-evolution.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/images/copilot-prompt-instructions-skill-evolution.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "GitHub Copilot Skills Deep Dive: The Missing Layer Between Prompts, Instructions, and Agents",
  "description": "GitHub Copilot Skills explained by an architect: what they are, how they differ from prompts and instructions, and how to build reusable Skills for teams.",
  "highlight": "A prompt is something you type once. Instructions are something Copilot reads on every request. A Skill is different from both: a named, reusable method that Copilot loads only when the task matches its description. Instructions tell Copilot who you are. Skills teach it how your team does a specific job, without paying for that knowledge on every request.",
  "publishedAt": "2026-05-15T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "cover": "./images/github-copilot-skills-deep-dive-cover.png",
  "coverAlt": "Share banner headed GITHUB COPILOT · AGENTS.MD with the title \"Prompt, instruction, Skill\" and the line \"Typed once, read every time, or pulled in on demand. Three different things.\" above the MSDEVBUILD wordmark and the author name. On the right, a three-step chain: a plain box reading \"Prompt\", you type it once; then a warn box reading \"Instructions\", read on every suggestion; then a good box reading \"Skill\", a named capability, loaded on demand.",
  "category": "copilot",
  "categories": ["ai", "engineering"],
  "tags": ["GitHub Copilot", "Copilot Skills", "Agent Skills", "SKILL.md", "AI-assisted development", "Enterprise", ".NET", "Flutter", "Azure"],
  "seoTitle": "GitHub Copilot Skills Deep Dive",
  "series": "agents-md-instructions",
  "seriesOrder": 4,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What are GitHub Copilot Skills?",
    "a": "GitHub Copilot Skills are reusable capability files, a SKILL.md with YAML frontmatter, that teach Copilot how to do a specific job the way your team does it. Copilot reads each Skill's short description, then loads the full Skill only when a task matches, so the knowledge is reusable without filling the context window."
  }, {
    "q": "How are Copilot Skills different from prompts?",
    "a": "A prompt is a one-time message you type and forget. A Skill is a saved, named, versioned unit of knowledge that Copilot activates when the work matches its description. You write it once and every developer on the team benefits, instead of re-typing the same instructions each session."
  }, {
    "q": "How are Copilot Skills different from custom instructions?",
    "a": "Instructions are loaded on every request, so they must stay short. A Skill is loaded only when the task matches its description, so it can hold a full method: steps, code examples and a checklist. Put rules that apply everywhere in instructions and deep, occasional methods in Skills."
  }, {
    "q": "Where do Copilot Skills live in a repository?",
    "a": "In a folder per Skill under .github/skills, each containing a SKILL.md file, for example .github/skills/flutter-feature/SKILL.md. Because they are in the repository, they are version-controlled, reviewed in pull requests and shared with everyone who clones it."
  }, {
    "q": "How do Copilot Skills work with AI agents?",
    "a": "The agent is the worker; the Skill is the playbook it reaches for. When a Copilot agent takes on a multi-step task, it checks the available Skill descriptions, loads the ones that match, and follows their steps. Agents provide autonomy; Skills provide the team's method."
  }, {
    "q": "What makes a good Copilot Skill?",
    "a": "Start from a recurring engineering problem, write a description that states exactly when to use it with trigger phrases, keep each Skill to one job, include real code, add a validation checklist, and keep it under about 500 lines. Then update it the same week the convention it describes changes."
  }],
  "quiz": [{
    "q": "What does Copilot read from each Skill on every request?",
    "options": ["The whole SKILL.md", "Nothing until you name the Skill", "Only the description, loading the full Skill when a task matches", "Only the code examples"],
    "answer": "C",
    "explain": "That is progressive disclosure. You can keep twenty detailed Skills in a repository and pay only for the one or two that apply.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "A team pastes two full methods into copilot-instructions.md. What happens to cost?",
    "options": ["Nothing changes", "Every request carries the methods, about 2,940 tokens instead of about 1,115", "Cost only rises for feature requests", "Copilot stops reading the file"],
    "answer": "B",
    "explain": "Instructions load on every request, including 'rename this variable'. As Skills, most requests carry only the short descriptions, and a request that builds a screen carries about 2,275.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Which of these should stay in the instructions file rather than become a Skill?",
    "options": ["A full method for building a feature screen", "A pull request review checklist", "A Bicep baseline with examples", "A short rule that applies everywhere, such as 'Never import lib/data from lib/features'"],
    "answer": "D",
    "explain": "Skills are for knowledge that is deep, specific and only sometimes relevant. Don't write one for an everywhere-rule, a method the team hasn't agreed, or a one-off.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "How does the article describe the relationship between agents and Skills?",
    "options": ["The agent is the worker; a Skill is the playbook it reaches for on a matching task", "Skills replace agents", "Agents write Skills automatically", "Skills only work without agents"],
    "answer": "A",
    "explain": "Instructions describe your team, Skills describe your team's methods, and agents do the work using both.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "Which section turns a Skill from 'kind of helps' into one that produces reviewable code?",
    "options": ["The validation checklist, which lets the agent check its own output", "A long history section", "An author bio", "A list of every file in the repository"],
    "answer": "A",
    "explain": "A strong Skill reads like a runbook: frontmatter, purpose, when to use, inputs, rules, workflow, real examples, a validation checklist and the expected output.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-month-of-explaining-the-same-method",
    "text": "One month of explaining the same method"
  }, {
    "depth": 2,
    "slug": "the-command-that-measured-the-cost",
    "text": "The command that measured the cost"
  }, {
    "depth": 2,
    "slug": "the-real-problem-knowledge-with-nowhere-to-live",
    "text": "The real problem: knowledge with nowhere to live"
  }, {
    "depth": 2,
    "slug": "what-are-github-copilot-skills",
    "text": "What are GitHub Copilot Skills?"
  }, {
    "depth": 2,
    "slug": "why-do-we-need-copilot-skills",
    "text": "Why do we need Copilot Skills?"
  }, {
    "depth": 2,
    "slug": "the-evolution-prompt-to-instructions-to-skills-to-agents",
    "text": "The evolution: prompt to instructions to Skills to agents"
  }, {
    "depth": 2,
    "slug": "copilot-skills-vs-prompts-instructions-agentsmd-agents-and-extensions",
    "text": "Copilot Skills vs prompts, instructions, AGENTS.md, agents and extensions"
  }, {
    "depth": 2,
    "slug": "when-not-to-write-a-skill",
    "text": "When not to write a Skill"
  }, {
    "depth": 2,
    "slug": "anatomy-of-a-professional-copilot-skill",
    "text": "Anatomy of a professional Copilot Skill"
  }, {
    "depth": 2,
    "slug": "enterprise-skill-examples-that-earn-their-place",
    "text": "Enterprise Skill examples that earn their place"
  }, {
    "depth": 3,
    "slug": "a-net-backend-skill",
    "text": "A .NET backend Skill"
  }, {
    "depth": 3,
    "slug": "a-flutter-mobile-skill",
    "text": "A Flutter mobile Skill"
  }, {
    "depth": 3,
    "slug": "an-azure-cloud-skill",
    "text": "An Azure cloud Skill"
  }, {
    "depth": 2,
    "slug": "how-to-create-effective-copilot-skills",
    "text": "How to create effective Copilot Skills"
  }, {
    "depth": 2,
    "slug": "dos-and-donts",
    "text": "Do’s and don’ts"
  }, {
    "depth": 2,
    "slug": "common-mistakes-developers-make",
    "text": "Common mistakes developers make"
  }, {
    "depth": 2,
    "slug": "how-efficient-are-skills",
    "text": "How efficient are Skills?"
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
    "slug": "the-next-new-screen",
    "text": "The next new screen"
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
    hr: "hr",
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
      children: ["GitHub Copilot Skills are named, reusable methods, one ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " file each, that Copilot loads only when the task in front of it matches their description. They fill the gap between a prompt you type once and instructions Copilot reads on every request. This is what that gap costs on a real app, and how to build Skills that close it."]
    }), "\n", createVNode(_components.p, {
      children: ["Picture a tech lead on the MSDevBuild Eats team in the last week of a month. Four times since the 1st, someone has asked Copilot for a new screen and got back a widget that calls Firestore directly, state held in ", createVNode(_components.code, {
        children: "setState"
      }), ", and no test. Four times, the tech lead has typed the same explanation into chat: domain contract first, repository in ", createVNode(_components.code, {
        children: "lib/data"
      }), ", a use case, a Cubit, a ", createVNode(_components.code, {
        children: "bloc_test"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Each explanation worked. Each one disappeared when the chat was closed."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can run",
      children: [createVNode(_components.p, {
        children: ["This month is a scenario played out on MSDevBuild Eats, the open-source Flutter food delivery app used across this blog. Its two Skills are real and committed: ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/tree/main/.github/skills/flutter-feature",
          children: createVNode(_components.code, {
            children: ".github/skills/flutter-feature"
          })
        }), " and ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/tree/main/.github/skills/pr-review-mechanical",
          children: createVNode(_components.code, {
            children: ".github/skills/pr-review-mechanical"
          })
        }), ". The sizes below are measured from them."]
      }), createVNode(_components.ul, {
        children: ["\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Source code"
          }), ": ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app",
            children: "github.com/jssuthahar/food-delivery-app"
          })]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Live web"
          }), ": ", createVNode(_components.a, {
            href: "https://jssuthahar.github.io/food-delivery-app/",
            children: "jssuthahar.github.io/food-delivery-app"
          }), " (", createVNode(_components.code, {
            children: "customer@msdevbuild.com"
          }), " / ", createVNode(_components.code, {
            children: "demo1234"
          }), ")"]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Android build"
          }), ": ", createVNode(_components.a, {
            href: "https://appdistribution.firebase.dev/i/00432c5aa60de58b",
            children: "download and install"
          })]
        }), "\n"]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "one-month-of-explaining-the-same-method",
      children: "One month of explaining the same method"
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
            children: "Week 1"
          }), createVNode(_components.td, {
            children: "Order history screen. Firestore called from the widget. The method is explained in chat"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 2"
          }), createVNode(_components.td, {
            children: "Restaurant reviews tab. Same mistake, same explanation, a different developer"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 3"
          }), createVNode(_components.td, {
            children: ["Someone pastes the whole method into ", createVNode(_components.code, {
              children: "copilot-instructions.md"
            }), ". The file triples in size"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 3"
          }), createVNode(_components.td, {
            children: "“Rename this variable” now carries the Flutter feature method with it, on every request"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 4"
          }), createVNode(_components.td, {
            children: "The method, the pull request review checklist and the rules are split: rules stay in instructions, methods become two Skills"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Week 3 is the instinct most teams follow, and it half works. The explanation stops disappearing. It also starts being paid for on every request, including the thousands that have nothing to do with building a screen."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-measured-the-cost",
      children: "The command that measured the cost"
    }), "\n", createVNode(_components.p, {
      children: ["Copilot reads the instructions file on every request and only the ", createVNode(_components.em, {
        children: "description"
      }), " of each Skill until one matches. So the cost of each approach is a character count away:"]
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
            children: "# Always loaded: the instructions file"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "wc"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -c"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .github/copilot-instructions.md"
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
            children: "# The two methods, as full Skill files"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "wc"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -c"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .github/skills/"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "/SKILL.md"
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
            children: "# What a Skill costs before it is used: its frontmatter description only"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "for"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " f "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .github/skills/*/SKILL.md"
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
            children: "do"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "  awk"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '/^description:/{on=1} on&&/^---/{exit} on'"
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
            children: "$f"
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
            children: " wc"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -c"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "done"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "On the food delivery app, at roughly four characters per token:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Characters"
          }), createVNode(_components.th, {
            children: "About tokens"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "copilot-instructions.md"
            })
          }), createVNode(_components.td, {
            children: "3,575"
          }), createVNode(_components.td, {
            children: "900"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "flutter-feature/SKILL.md"
            })
          }), createVNode(_components.td, {
            children: "4,640"
          }), createVNode(_components.td, {
            children: "1,160"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "pr-review-mechanical/SKILL.md"
            })
          }), createVNode(_components.td, {
            children: "3,536"
          }), createVNode(_components.td, {
            children: "880"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Both Skill descriptions together"
          }), createVNode(_components.td, {
            children: "about 863"
          }), createVNode(_components.td, {
            children: "215"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Pasting both methods into the instructions file, as week 3 did, makes every request carry about 2,940 tokens. Keeping them as Skills makes most requests carry about 1,115, and a request that actually builds a screen carries about 2,275. Same knowledge; you pay for it only when you use it."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, every method in the instructions file, always loaded whatever the task: step 1, copilot-instructions.md at about 900 tokens every request; step 2, plus the Flutter feature method at about 1,160 tokens every request; step 3, plus the PR review method at about 880 tokens every request; step 4, \"rename this variable\" still pays for both methods. The red outcome: about 2,940 tokens on every request. On the right, the same methods as two Skills, descriptions always and bodies on demand: step 1, copilot-instructions.md at about 900 tokens; step 2, two Skill descriptions at about 215 tokens every request; step 3, \"add a ratings screen\" matches flutter-feature and adds 1,160 tokens; step 4, \"rename this variable\" matches nothing and adds none. The green outcome: about 1,115 tokens, or 2,275 when a Skill fits.",
          src: __0___images_copilot_skills_token_cost_always_on_vs_on_demand_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same two methods, paid for on every request or only when they apply. Sizes are the reference app’s real files."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-real-problem-knowledge-with-nowhere-to-live",
      children: "The real problem: knowledge with nowhere to live"
    }), "\n", createVNode(_components.p, {
      children: "The tech lead’s explanation had two possible homes, and neither fit. A chat prompt is free but forgotten when the tab closes. The instructions file is remembered but paid for on every request, so it has to stay short, and a full method with steps, examples and a checklist is not short."
    }), "\n", createVNode(_components.p, {
      children: "Real engineering knowledge is large and only occasionally relevant. That is the shape Skills were made for."
    }), "\n", createVNode(_components.h2, {
      id: "what-are-github-copilot-skills",
      children: "What are GitHub Copilot Skills?"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "GitHub Copilot Skills are reusable, named capability files that teach Copilot how to do a specific job the way your team does it, loaded on demand, not on every request."
      })
    }), "\n", createVNode(_components.p, {
      children: ["A Skill is a short playbook: a name, a clear description of ", createVNode(_components.em, {
        children: "when"
      }), " to use it, steps, code examples, and a checklist of what “done correctly” looks like. In practice it is a ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " file, Markdown with a small YAML header, in its own folder under ", createVNode(_components.code, {
        children: ".github/skills/"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "The part most write-ups skip: Copilot does not read the full text of every Skill all the time. It reads the description of each one. When a task matches a description, it loads that Skill and follows it. When it does not, the Skill stays out of the way. That is called progressive disclosure, and it is the whole trick. You can keep twenty detailed Skills in a repository and pay only for the one or two that apply."
    }), "\n", createVNode(_components.p, {
      children: "A minimal Skill looks like this:"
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
            children: "dotnet-clean-api-feature"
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
            children: "  Use when creating or modifying a feature in the .NET Web API backend."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Covers Clean Architecture layers, CQRS handlers, API response contract,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  logging, and the required unit tests. Trigger on \"new endpoint\","
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  \"add feature\", \"controller\", \"command\", \"query\"."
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
            children: "# How we build a Web API feature"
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
            children: "## When to use this"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Any new or changed endpoint in the Backend.Api project."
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
            children: "## Steps"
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
            children: " Add the request/response DTOs in Application/Features/{Feature}."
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
            children: " Create a Command or Query record plus its handler..."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["That ", createVNode(_components.code, {
        children: "description"
      }), " field is not decoration. It is the trigger. If it is vague, Copilot never activates the Skill and you will swear the feature is broken. It is the most common mistake by a distance."]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, this month’s cost is a short video, and so is the full set of files Copilot reads:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-skills-pay-only-when-used', 'copilot-project-structure']
    }), "\n", createVNode(_components.h2, {
      id: "why-do-we-need-copilot-skills",
      children: "Why do we need Copilot Skills?"
    }), "\n", createVNode(_components.p, {
      children: "Because knowledge that lives in one person’s prompts is not knowledge the team owns."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Stop repeating yourself."
        }), " Write the method once; every developer, in every session, gets it when it applies."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Share engineering knowledge."
        }), " The way one developer handles idempotency or structures widget tests becomes a file the whole team inherits."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Keep standards consistent."
        }), " Generated code stops drifting, because the convention travels with the repository."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Onboard faster."
        }), " A new developer’s Copilot knows the team’s methods on day one."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Pay only for what applies."
        }), " The method costs tokens only on the requests that need it."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The short business version: Skills turn AI-assisted development from an individual trick into a team asset."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow comparing three ways to give Copilot context. A prompt, typed once and gone the next session, costs nothing and teaches nothing. Instructions, read before every suggestion, teach everything every time whether the task needs it or not and sit permanently in the context window. A Skill, shown in green, is a named capability loaded only when the task matches its description, so it teaches on demand.",
          src: __1___images_copilot_prompt_instructions_skill_evolution_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — three ways to give Copilot context, and what each one costs you."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-evolution-prompt-to-instructions-to-skills-to-agents",
      children: "The evolution: prompt to instructions to Skills to agents"
    }), "\n", createVNode(_components.p, {
      children: "Each layer solved a limit of the one before it."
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
            children: " PROMPT            INSTRUCTIONS          SKILLS               AGENTS"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " \"do this now\"     \"here is who          \"here is HOW we      \"go do the whole"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "                    we are, always\"       do this job,         job, and pull in"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "                                          when relevant\"       the right skills\""
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ─────────────    ─────────────────    ─────────────────    ──────────────────"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " one-off          always loaded        loaded on demand     autonomous, multi-step"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " not reusable     small by necessity   large & modular      uses skills as tools"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " per developer    per repo             per capability       per task"
          })
        })]
      })
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Prompt"
        }), ": you type it, you get an answer, it is gone. Good for exploring, useless for consistency."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Instructions"
        }), ": the always-on repository profile, ", createVNode(_components.a, {
          href: "/blog/github-copilot-custom-instructions/",
          children: createVNode(_components.code, {
            children: "copilot-instructions.md"
          })
        }), " or ", createVNode(_components.a, {
          href: "/blog/agents-md-pain-points-workload-savings/",
          children: createVNode(_components.code, {
            children: "AGENTS.md"
          })
        }), ". Top-level rules. Must stay lean because it loads every time."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Skills"
        }), ": deep, specific, reusable know-how loaded only when the task matches. The missing middle layer."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Agents"
        }), ": the autonomous worker that takes a goal, plans steps, and reaches for Skills the way an engineer reaches for a runbook."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The mental model: ", createVNode(_components.strong, {
        children: "instructions describe your team, Skills describe your team’s methods, and agents do the work using both."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "copilot-skills-vs-prompts-instructions-agentsmd-agents-and-extensions",
      children: "Copilot Skills vs prompts, instructions, AGENTS.md, agents and extensions"
    }), "\n", createVNode(_components.p, {
      children: "These terms get used interchangeably, and they should not be."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Concept"
          }), createVNode(_components.th, {
            children: "What it is"
          }), createVNode(_components.th, {
            children: "Loaded when"
          }), createVNode(_components.th, {
            children: "Reusable?"
          }), createVNode(_components.th, {
            children: "Best for"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Prompt"
            })
          }), createVNode(_components.td, {
            children: "A single message you type into chat"
          }), createVNode(_components.td, {
            children: "Only when you send it"
          }), createVNode(_components.td, {
            children: "No"
          }), createVNode(_components.td, {
            children: "Quick, one-off questions and exploration"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Copilot instructions"
            })
          }), createVNode(_components.td, {
            children: "Repository-level profile of conventions"
          }), createVNode(_components.td, {
            children: "Every request, automatically"
          }), createVNode(_components.td, {
            children: "Yes, but must stay small"
          }), createVNode(_components.td, {
            children: "Top-level rules: stack, style, hard “never do this” lines"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "AGENTS.md"
            })
          }), createVNode(_components.td, {
            children: "Cross-tool instructions file for agents"
          }), createVNode(_components.td, {
            children: "Every agent run"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "Shared rules that many AI tools read, not just Copilot"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Skill (SKILL.md)"
            })
          }), createVNode(_components.td, {
            children: "Named playbook for one specific job"
          }), createVNode(_components.td, {
            children: "Only when the task matches its description"
          }), createVNode(_components.td, {
            children: "Yes, and modular"
          }), createVNode(_components.td, {
            children: "Deep methods: how to build a feature, review, migrate"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "AI agent"
            })
          }), createVNode(_components.td, {
            children: "Autonomous worker that plans and executes"
          }), createVNode(_components.td, {
            children: "When you give it a task"
          }), createVNode(_components.td, {
            children: "It is the actor, not the knowledge"
          }), createVNode(_components.td, {
            children: "Multi-step work: implement, test, open a pull request"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Extension"
            })
          }), createVNode(_components.td, {
            children: "Connects Copilot to an external system or API"
          }), createVNode(_components.td, {
            children: "When invoked or matched"
          }), createVNode(_components.td, {
            children: "Yes"
          }), createVNode(_components.td, {
            children: "Bringing outside data or actions in"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Instructions set the baseline, Skills supply the specialised method, extensions bring in outside data, and the agent orchestrates all of it."
    }), "\n", createVNode(_components.h2, {
      id: "when-not-to-write-a-skill",
      children: "When not to write a Skill"
    }), "\n", createVNode(_components.p, {
      children: "Use a Skill for knowledge that is deep, specific and only sometimes relevant. Do not write one in three cases."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The rule is short and applies everywhere."
        }), " “Never import ", createVNode(_components.code, {
          children: "lib/data/"
        }), " from ", createVNode(_components.code, {
          children: "lib/features/"
        }), "” is one line that matters on every request. It belongs in instructions."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Nobody has agreed the method yet."
        }), " A Skill makes a method official. If the team is still arguing about it, the Skill will win the argument by default."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It is a one-off."
        }), " A migration you will run once is a prompt, or a script, not a Skill that sits in the repository forever."]
      }), "\n"]
    }), "\n", createVNode($$Callout, {
      type: "mistake",
      title: "Pasting the method into the instructions file",
      children: createVNode(_components.p, {
        children: ["Week 3’s fix is the most common one: the method is too useful to lose, so it goes into ", createVNode(_components.code, {
          children: "copilot-instructions.md"
        }), ". It works, and every request now pays for it. On the food delivery app that tripled the always-on cost. If a block of the instructions file only matters for one kind of task, it is a Skill waiting to be extracted."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "anatomy-of-a-professional-copilot-skill",
      children: "Anatomy of a professional Copilot Skill"
    }), "\n", createVNode(_components.p, {
      children: "A weak Skill reads like a saved prompt. A strong one reads like a runbook a new engineer could follow without asking questions."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Frontmatter"
        }), ": ", createVNode(_components.code, {
          children: "name"
        }), ", lowercase and hyphenated, and a sharp ", createVNode(_components.code, {
          children: "description"
        }), " naming the domain, the capabilities and the trigger phrases."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Purpose"
        }), ": one sentence on what this Skill produces."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "When to use and when not to use"
        }), ": so it activates at the right time and stays quiet otherwise."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Inputs required"
        }), ": what Copilot needs before it starts."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Rules"
        }), ": the non-negotiables. Layer boundaries, naming, security."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Workflow"
        }), ": numbered steps, in order."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Code examples"
        }), ": real, from your codebase, not ", createVNode(_components.code, {
          children: "Foo"
        }), " and ", createVNode(_components.code, {
          children: "Bar"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Validation checklist"
        }), ": how to confirm the output is correct."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Expected output"
        }), ": the file list and shape of a correct result."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The checklist is what separates a Skill that “kind of helps” from one that produces reviewable code. It gives the agent a way to check itself."
    }), "\n", createVNode(_components.h2, {
      id: "enterprise-skill-examples-that-earn-their-place",
      children: "Enterprise Skill examples that earn their place"
    }), "\n", createVNode(_components.h3, {
      id: "a-net-backend-skill",
      children: "A .NET backend Skill"
    }), "\n", createVNode(_components.p, {
      children: ["This one enforces Clean Architecture and CQRS on a Web API. The layout behind it is the same one in ", createVNode(_components.a, {
        href: "/blog/minimal-api-project-structure/",
        children: "structuring a Minimal API project"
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
            children: "dotnet-cqrs-feature"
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
            children: "  Use when adding or changing a feature in the .NET 10 Web API."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Enforces Clean Architecture layers, MediatR CQRS, FluentValidation,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  the ApiResponse<T> contract, structured logging, and xUnit tests."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Trigger: \"new endpoint\", \"add command\", \"add query\", \"feature\"."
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
            children: "# Building a Web API feature the way we build it"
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
            children: "## Rules (non-negotiable)"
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
            children: " Domain has NO dependency on Application or Infrastructure."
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
            children: " Every write is a Command; every read is a Query. No logic in controllers."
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
            children: " Validate inputs with FluentValidation, never inline "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`if`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " checks."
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
            children: " All responses use ApiResponse<T>. Never return raw entities."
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
            children: " Log with ILogger and structured properties, never string interpolation."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " DTOs in Application/Features/{Feature}/."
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
            children: " Command/Query record + Handler (implements IRequestHandler)."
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
            children: " Validator for the request."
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
            children: " Thin controller action that only sends the request via IMediator."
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
            children: " xUnit tests: one happy path, one validation failure, one not-found."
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
            children: "## Example handler"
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
      "data-language": "csharp",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "public"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " sealed"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " record"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " CreateOrderCommand"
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
            children: "Guid"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " CustomerId"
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
            children: "List"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "OrderLine"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Lines"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    : "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "IRequest"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ApiResponse"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "OrderDto"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">>;"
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
            children: "public"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " sealed"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " CreateOrderHandler"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    : "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "IRequestHandler"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "CreateOrderCommand"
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
            children: "ApiResponse"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "OrderDto"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">>"
          })]
        }), "\n", createVNode(_components.span, {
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    private"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " readonly"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " IOrderRepository"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " _repo"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    private"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " readonly"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " ILogger"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "CreateOrderHandler"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "_logger"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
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
            children: "    public"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " CreateOrderHandler"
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
            children: "IOrderRepository"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " repo"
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
            children: "ILogger"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "CreateOrderHandler"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "logger"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        _repo "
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
            children: " repo;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        _logger "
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
            children: " logger;"
          })]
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
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    public"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " async"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Task"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ApiResponse"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "OrderDto"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Handle"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "        CreateOrderCommand"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " request"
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
            children: "CancellationToken"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " ct"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " order"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Order."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Create"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(request.CustomerId, request.Lines);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " _repo."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AddAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(order, ct);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        _logger."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "LogInformation"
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
            children: "\"Order {OrderId} created for {CustomerId}\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "            order.Id, request.CustomerId);"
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
            children: "        return"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ApiResponse<"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "OrderDto"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Ok"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(order."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "ToDto"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
          })]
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
            children: "}"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Why this works in production: the handler has one job, dependencies are injected so it is testable, logging uses structured properties so it is queryable in Application Insights, and the response is wrapped in a contract the mobile app already understands. The mistake this Skill prevents is business logic leaking into the controller, the first thing that makes a codebase hard to test."
    }), "\n", createVNode(_components.h3, {
      id: "a-flutter-mobile-skill",
      children: "A Flutter mobile Skill"
    }), "\n", createVNode(_components.p, {
      children: ["This is the real ", createVNode(_components.code, {
        children: "flutter-feature"
      }), " Skill from the food delivery app, condensed. The frontmatter is exactly as committed:"]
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
            children: "flutter-feature"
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
            children: "  Use when adding or changing a feature screen in the MSDevBuild Eats Flutter"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  app. Enforces the layered structure (pure-Dart lib/domain, lib/data,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  lib/features/{feature}/{bloc,presentation}), state in a Bloc or Cubit, and"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Firebase reached only through a repository. Every bloc gets a bloc_test."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Trigger phrases: \"add screen\", \"new feature\", \"add page\", \"Firestore\","
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  \"cubit\", \"bloc\", \"list from Firebase\"."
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
            children: "# Building a Flutter feature the way we build it"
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
            children: " Layers: lib/domain (pure Dart), lib/data, lib/features/{feature}."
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
            children: " Nothing in lib/features imports from lib/data."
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
            children: " UI never calls Firebase directly. Always go through a repository."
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
            children: " Repositories and use cases return Result<T>. They never throw upward."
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
            children: " State lives in a Bloc or Cubit, not inside the widget."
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
            children: " Every bloc has a bloc_test covering loading, data, and failure."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Entity + repository interface in lib/domain. Impl in lib/data."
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
            children: " Use case in lib/domain/usecases — the bloc asks for one thing."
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
            children: " Cubit/Bloc + state class in lib/features/{feature}/bloc."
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
            children: " Screen uses BlocProvider + BlocBuilder. No logic in build()."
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
            children: " bloc_test with a mocked use case. No emulator."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Notice the description’s trigger phrases: “add screen”, “Firestore”, “list from Firebase”. Those are the words the four developers in the scenario actually typed. That is how a description is written: from the requests people make, not from the architecture’s own vocabulary."
    }), "\n", createVNode(_components.p, {
      children: ["A performance rule worth adding to any Flutter Skill: keep ", createVNode(_components.code, {
        children: "build"
      }), " methods cheap and push work into the bloc. Most “Flutter is slow” complaints are really “we rebuilt an expensive widget tree on every state change”. With BLoC, ", createVNode(_components.code, {
        children: "buildWhen"
      }), " is the lever Copilot never reaches for on its own."]
    }), "\n", createVNode(_components.h3, {
      id: "an-azure-cloud-skill",
      children: "An Azure cloud Skill"
    }), "\n", createVNode(_components.p, {
      children: "For infrastructure, the Skill is less about code and more about guardrails."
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
            children: "  Use when provisioning or reviewing Azure resources for a service."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Enforces private networking, Managed Identity over keys, cost tier"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  rules, and diagnostic logging. Trigger: \"deploy\", \"bicep\", \"azure"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  resource\", \"app service\", \"storage\"."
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
            children: "# Azure baseline for a new service"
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
            children: "## Security rules"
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
            children: " No connection strings in config. Use Managed Identity + Key Vault."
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
            children: " Storage and databases: private endpoints, public access disabled."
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
            children: " Every resource sends diagnostics to the central Log Analytics workspace."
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
            children: "## Cost rules"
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
            children: " Default App Service to B1 in non-prod; require sign-off for P-tier."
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
            children: " Turn on auto-shutdown for non-prod compute."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The cost section is the one that pays for itself. A forgotten premium-tier plan left running in a test environment for months is one of the most common cloud bills there is, and a Skill that defaults non-production to a cheap tier and flags anything higher catches it in the pull request, before the invoice does. For the AI side of Azure work, the same approach applies to the patterns in ", createVNode(_components.a, {
        href: "/blog/azure-openai-rag-dotnet/",
        children: "building RAG on .NET with Azure OpenAI"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "how-to-create-effective-copilot-skills",
      children: "How to create effective Copilot Skills"
    }), "\n", createVNode(_components.p, {
      children: "Build Skills backwards, from a real problem rather than a blank template."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Start with a recurring engineering problem."
        }), " Not “document CQRS” but “Copilot keeps putting logic in controllers”. The problem defines the scope."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Capture how your best people already solve it."
        }), " You are turning tribal knowledge into a file."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Write the description the way people ask."
        }), " Name the domain, the capability and the trigger words people actually type."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Add real examples from your codebase."
        }), " Copilot mirrors examples closely."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Define quality checks."
        }), " A validation checklist turns “looks fine” into “meets our standard”."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Keep it under about 500 lines."
        }), " Past that, move reference detail into separate files and keep ", createVNode(_components.code, {
          children: "SKILL.md"
        }), " as the map."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Maintain it."
        }), " A Skill describing an abandoned convention is worse than none; it steers new code the wrong way."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "dos-and-donts",
      children: "Do’s and don’ts"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Do"
          }), createVNode(_components.th, {
            children: "Don’t"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Write a precise, trigger-rich description"
          }), createVNode(_components.td, {
            children: "Write a vague description and wonder why it never fires"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Keep one Skill focused on one job"
          }), createVNode(_components.td, {
            children: "Cram backend, mobile and cloud into one mega-Skill"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Use real code from your repository"
          }), createVNode(_components.td, {
            children: ["Use ", createVNode(_components.code, {
              children: "Foo"
            }), "/", createVNode(_components.code, {
              children: "Bar"
            }), " snippets the AI cannot map to anything"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Add a validation checklist"
          }), createVNode(_components.td, {
            children: "Leave “correct output” undefined"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Version and review Skills in pull requests"
          }), createVNode(_components.td, {
            children: "Keep them on one laptop as personal prompts"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Update the week a convention changes"
          }), createVNode(_components.td, {
            children: "Let Skills rot until they lie about your codebase"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "common-mistakes-developers-make",
      children: "Common mistakes developers make"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Writing a Skill like a saved prompt."
      }), " A prompt says “do X”. A Skill teaches a repeatable method with steps, examples and checks. If your Skill is three sentences, it is a prompt in a costume."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "A weak description."
      }), " Copilot sees only the description until it decides to activate. “Helper for backend stuff” will never trigger reliably."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "No expected output."
      }), " Without a picture of a correct result, you get code that is confident and wrong."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "One Skill trying to do everything."
      }), " A 900-line Skill covering the whole platform triggers on the wrong tasks and costs the most when it does."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Never testing it."
      }), " Try it on a real task, read what the agent produces, and tighten the wording."]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-are-skills",
      children: "How efficient are Skills?"
    }), "\n", createVNode(_components.p, {
      children: "The instructions file is paid for on every request. A Skill’s description is paid for on every request, and its body only when it applies. That difference is the entire efficiency argument, and the food delivery app’s own files give the numbers."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Setup"
          }), createVNode(_components.th, {
            children: "Tokens on “rename this variable”"
          }), createVNode(_components.th, {
            children: "Tokens on “add a ratings screen”"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rules only, no methods"
          }), createVNode(_components.td, {
            children: "about 900"
          }), createVNode(_components.td, {
            children: "about 900, and the method is missing"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Both methods pasted into instructions"
          }), createVNode(_components.td, {
            children: "about 2,940"
          }), createVNode(_components.td, {
            children: "about 2,940"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rules in instructions, methods as Skills"
          }), createVNode(_components.td, {
            children: "about 1,115"
          }), createVNode(_components.td, {
            children: "about 2,275"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "And what the scenario month looked like once the Skills were in:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Weeks 1 to 3"
          }), createVNode(_components.th, {
            children: "Week 4 onwards"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Times the method was explained in chat"
          }), createVNode(_components.td, {
            children: "4"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "New screens with Firestore in the widget"
          }), createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Always-on tokens per request"
          }), createVNode(_components.td, {
            children: "up to 2,940"
          }), createVNode(_components.td, {
            children: "about 1,115"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "a Skill’s cost is its description on every request plus its body on the requests that need it"
      }), ". Twenty Skills with good descriptions cost less, most of the time, than one method pasted into the instructions file."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why not put everything in AGENTS.md?”"
        }), " Because it loads on every request. Rules that apply everywhere belong there; methods that apply sometimes belong in Skills."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do I know a Skill is being used?”"
        }), " Give it a task that matches the description and read what comes back. If the method is not followed, the description is wrong, not the Skill."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who owns a Skill?”"
        }), " Whoever owns the method, the same way a team owns a service. Changes go through review."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How many Skills is too many?”"
        }), " There is no hard limit, but every description is paid for on every request. Twenty sharp descriptions are fine; twenty vague ones cost tokens and trigger on the wrong work."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Can a Skill be wrong?”"
        }), " Yes, and it spreads a wrong pattern faster than any person could. That is why Skills are reviewed like code."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Find the explanation you have typed into chat more than twice. That is your first Skill."
      }), "\n", createVNode(_components.li, {
        children: "Write its description from the words people use when they ask for that work."
      }), "\n", createVNode(_components.li, {
        children: "Add real code, a validation checklist and an expected-output section."
      }), "\n", createVNode(_components.li, {
        children: "Keep one-line rules in the instructions file, not in the Skill."
      }), "\n", createVNode(_components.li, {
        children: "Try it on a real task in a fresh session before you merge it."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Skills are the missing middle layer between always-on instructions and autonomous agents."
      }), "\n", createVNode(_components.li, {
        children: "They load on demand, so deep knowledge costs tokens only on the requests that need it."
      }), "\n", createVNode(_components.li, {
        children: "The description is the trigger; write it from the way people ask for the work."
      }), "\n", createVNode(_components.li, {
        children: "One Skill, one job, under about 500 lines, with real code and a checklist."
      }), "\n", createVNode(_components.li, {
        children: "Ship Skills like code: versioned, reviewed, owned and maintained."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-new-screen",
      children: "The next new screen"
    }), "\n", createVNode(_components.p, {
      children: "The first week of the following month, a new developer on the team asks Copilot to “add a screen listing a restaurant’s reviews from Firestore”."
    }), "\n", createVNode(_components.p, {
      children: ["The request matches ", createVNode(_components.code, {
        children: "flutter-feature"
      }), "’s description word for word: “Firestore”, “add screen”. Copilot loads the Skill, adds a ", createVNode(_components.code, {
        children: "ReviewRepository"
      }), " interface in ", createVNode(_components.code, {
        children: "lib/domain"
      }), ", an implementation in ", createVNode(_components.code, {
        children: "lib/data"
      }), ", a use case, a ", createVNode(_components.code, {
        children: "ReviewsCubit"
      }), " and a ", createVNode(_components.code, {
        children: "bloc_test"
      }), " with a mocked use case. Nothing in the widget touches Firebase."]
    }), "\n", createVNode(_components.p, {
      children: "The tech lead reads the pull request and, for the first time that month, has nothing to explain. The instructions file is back to 3,575 characters."
    }), "\n", createVNode(_components.hr, {}), "\n", createVNode(_components.p, {
      children: "Sources and further reading:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: createVNode(_components.a, {
          href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills",
          children: "Adding agent skills for GitHub Copilot — GitHub Docs"
        })
      }), "\n", createVNode(_components.li, {
        children: createVNode(_components.a, {
          href: "https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-skills?view=visualstudio",
          children: "Use Agent Skills with GitHub Copilot — Microsoft Learn"
        })
      }), "\n", createVNode(_components.li, {
        children: createVNode(_components.a, {
          href: "https://github.com/github/awesome-copilot/blob/main/docs/README.skills.md",
          children: "github/awesome-copilot — Skills guide"
        })
      }), "\n"]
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

const url = "src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/github-copilot-skills-deep-dive.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/github-copilot-skills-deep-dive.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-skills-deep-dive/github-copilot-skills-deep-dive.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
