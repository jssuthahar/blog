import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_coding_agent_team_one_agent_vs_team_release_weeks_png__ = new Proxy({"src":"/_astro/ai-coding-agent-team-one-agent-vs-team-release-weeks.Drts2z8R.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/images/ai-coding-agent-team-one-agent-vs-team-release-weeks.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/images/ai-coding-agent-team-one-agent-vs-team-release-weeks.png");
							return target[name];
						}
					});

const __1___images_ai_coding_agent_team_agent_or_hook_decision_png__ = new Proxy({"src":"/_astro/ai-coding-agent-team-agent-or-hook-decision.Czp0mZ9c.png","width":1278,"height":1138,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/images/ai-coding-agent-team-agent-or-hook-decision.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/images/ai-coding-agent-team-agent-or-hook-decision.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The AI Coding Agent Team Every Software Project Needs",
  "seoTitle": "The AI Coding Agent Team",
  "description": "One AI coding agent is not a team. The 30 agent roles a real software project needs, what each one owns, and the four worth building first.",
  "highlight": "An AI coding agent is one developer, not a team. A project can be code-complete in nine weeks and still need five more to ship, because the work around the code (security rules, licences, release notes, crash reporting, accessibility) has no owner. Give each job a role, turn every yes-or-no rule into a hook, and start with four agents: architecture, code review, testing and security.",
  "publishedAt": "2026-09-16T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "tags": ["GitHub Copilot", "AI Coding Agents", "Copilot Skills", "AGENTS.md", "Hooks", "Flutter", "Firebase", "BLoC", "Architecture"],
  "series": "ai-agent-team",
  "seriesOrder": 1,
  "cover": "./images/ai-coding-agent-team-software-project-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"One agent is not a team\" and the line \"Code done in week nine. Released in week fourteen.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"One coding agent, code-complete in week nine\", an arrow labelled \"the rest of the work\" to an amber box reading \"Rules, licences, crashes, labels, five weeks nobody owned\", and an arrow labelled \"the fix\" to a green box reading \"Four agents, fourteen hook checks, every job owned by a role\".",
  "draft": true,
  "faq": [{
    "q": "What is the difference between an AI agent and a Copilot Skill?",
    "a": "A Skill is knowledge: a file describing how your team does one job, loaded when a task matches it. An agent is a role: a scope of work, the skills it loads, the tools it may use and a definition of done. One agent can use several skills, and the same skill can be shared by several agents."
  }, {
    "q": "Do I need 30 AI agents on a small project?",
    "a": "No. A small team needs about four: architecture, code review, testing and security. The other roles are still real work, but do them by hand until doing them by hand hurts more than writing the agent. Many of them turn out to be hooks rather than agents anyway."
  }, {
    "q": "Can one AI agent do all of these jobs?",
    "a": "It can attempt them, and that is the trap. An agent with thirty responsibilities has no clear definition of done, so it returns a broad answer that covers everything shallowly. A narrow scope, with a written list of what the agent must not do, is what makes its output reviewable."
  }, {
    "q": "Where do AI agent files live in a repository?",
    "a": "Shared context goes in AGENTS.md at the repo root and tool-specific instructions where the tool reads them, such as .github/copilot-instructions.md and .github/agents/. Saved prompts can live in a .ai/ folder, but a folder wires up nothing on its own, so check what your tool actually loads."
  }, {
    "q": "When should you not use an AI agent for a task?",
    "a": "When a script can answer it yes or no. Licence deny lists, secret detection and dependency checks are deterministic, so a hook that exits 1 is faster, cheaper and cannot be talked out of a finding. Use agents for judgement and hooks for rules, and pair them when a job needs both."
  }, {
    "q": "Which AI agents should a team build first?",
    "a": "Solution architect, code review, testing and security, in that order. The architect decides the structure every other agent inherits, review turns repeated comments into a file, testing becomes practical once the structure is enforced, and security has real structure to reason about by then."
  }],
  "quiz": [{
    "q": "The code was finished in week nine but the app shipped in week fourteen. What held the release?",
    "options": ["Slow code generation", "App store review delays", "Work around the code with no owner: open Firestore rules, a denied licence, no changelog or crash reporting, analytics and accessibility gaps", "A failing test suite"],
    "answer": "C",
    "explain": "When coding speeds up and nothing else does, everything else becomes the schedule. The fix is giving each job a role and turning every yes-or-no rule into a hook.",
    "exam": "AZ-400",
    "skill": "Design and implement processes and communications"
  }, {
    "q": "What is the key difference between a prompt and a hook?",
    "options": ["Prompts are longer", "A prompt runs when someone remembers to run it; a hook runs automatically and can block", "Hooks only run in CI", "Hooks need a model"],
    "answer": "B",
    "explain": "The week-eleven licence problem wasn't a knowledge gap. Someone knew about licences; nobody checked on the Tuesday the package was added. Only a hook fixes that class of failure.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "Which four agents does the article say to build first, in order?",
    "options": ["Security, DevOps, analytics, SEO", "Solution architect, code review, testing, security", "Flutter, backend, database, Firebase", "Prompt engineer, skill builder, hooks generator, AGENTS.md generator"],
    "answer": "B",
    "explain": "The architect decides the structure every other agent inherits. Review turns repeated comments into a file, testing becomes practical once structure is enforced, and security then has real structure to reason about. Use them for a month before adding a fifth.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "You save prompts in a .ai/ folder. Why doesn't Copilot use them automatically?",
    "options": ["A folder is organisation, not wiring; Copilot reads specific paths such as AGENTS.md, .github/copilot-instructions.md and .github/agents/", "The folder must be named .copilot/", "Prompts need a YAML header", "Copilot reads only README files"],
    "answer": "A",
    "explain": "Git hooks fire because core.hooksPath points at .githooks, not because they sit in a folder. Wire each prompt up on purpose and check what your tool version loads.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "Which kind of task should never be given to an AI agent?",
    "options": ["Reviewing architecture trade-offs", "Writing release notes", "Listing open questions in a requirement", "Anything a script can answer yes or no, such as a licence deny list or secret detection"],
    "answer": "D",
    "explain": "A hook that exits 1 is faster, cheaper and can't be talked out of a finding. Use agents for judgement and hooks for rules, and pair them when a job needs both.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "five-weeks-after-code-complete",
    "text": "Five weeks after code-complete"
  }, {
    "depth": 2,
    "slug": "the-command-that-counts-the-jobs",
    "text": "The command that counts the jobs"
  }, {
    "depth": 2,
    "slug": "what-is-an-ai-agent-and-how-is-it-different-from-a-prompt",
    "text": "What is an AI agent, and how is it different from a prompt?"
  }, {
    "depth": 2,
    "slug": "the-thirty-roles-grouped-by-when-you-need-them",
    "text": "The thirty roles, grouped by when you need them"
  }, {
    "depth": 2,
    "slug": "agent-or-hook-decide-before-you-write-either",
    "text": "Agent or hook? Decide before you write either"
  }, {
    "depth": 2,
    "slug": "where-these-files-actually-go",
    "text": "Where these files actually go"
  }, {
    "depth": 2,
    "slug": "which-four-agents-should-you-build-first",
    "text": "Which four agents should you build first?"
  }, {
    "depth": 2,
    "slug": "mistakes-worth-skipping",
    "text": "Mistakes worth skipping"
  }, {
    "depth": 2,
    "slug": "what-changes-with-a-team-of-agents",
    "text": "What changes with a team of agents?"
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
    "slug": "the-next-release",
    "text": "The next release"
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
      children: "An AI coding agent is one developer, not a team. A project can be code-complete in nine weeks and still need five more to ship, because the work around the code (security rules, licences, release notes, crash reporting, accessibility) has no owner. The fix is to give each of those jobs a role, turn every rule a script can check into a hook, and start with four agents rather than thirty."
    }), "\n", createVNode(_components.p, {
      children: "Picture a small team building MSDevBuild Eats, a Flutter and Firebase food delivery app, with one coding agent doing a good share of the typing. The build is green. Every test passes. The code is finished in week nine, which everyone is pleased about."
    }), "\n", createVNode(_components.p, {
      children: "The app ships in week fourteen."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can open",
      children: [createVNode(_components.p, {
        children: ["The weeks below are a scenario. The repository is not. ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), " is an open-source Flutter food delivery app, and the agents, prompts and hooks this series describes are committed in it, so every path in this article is real."]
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
      }), createVNode(_components.p, {
        children: "It runs with no API keys and no Firebase project, so you can point an agent at it this afternoon."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "five-weeks-after-code-complete",
      children: "Five weeks after code-complete"
    }), "\n", createVNode(_components.p, {
      children: "None of the five weeks went on code."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Week"
          }), createVNode(_components.th, {
            children: "What held the release"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "10"
          }), createVNode(_components.td, {
            children: "A review of the Firestore rules, written in week two and never read again, finds that any signed-in user can read any other user’s orders"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "11"
          }), createVNode(_components.td, {
            children: ["A package under a licence the store build cannot ship turns up in ", createVNode(_components.code, {
              children: "pubspec.yaml"
            }), ". It was added to save two hours and has spread into three features. Removing it takes four days"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12"
          }), createVNode(_components.td, {
            children: ["There is no changelog, because there have been no releases. Nobody has wired up crash reporting, and several ", createVNode(_components.code, {
              children: "catch"
            }), " blocks swallow errors silently"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "13"
          }), createVNode(_components.td, {
            children: "The analytics events the kickoff asked for exist in two screens out of eleven, under three different naming styles"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "14"
          }), createVNode(_components.td, {
            children: "Someone turns on TalkBack a week before launch. Half the icon buttons announce themselves only as “button”. Fixed, then shipped"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Every one of these is normal. They have appeared on projects since long before AI wrote any code. What changes is the ratio. When the coding half moves three times faster and the other half moves at its old speed, the other half becomes the whole schedule."
    }), "\n", createVNode(_components.p, {
      children: "That is the honest case for an AI engineering team. Agents do not write better code than the coding agent already does. When code stops being the bottleneck, the same automation has to point at everything else."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-counts-the-jobs",
      children: "The command that counts the jobs"
    }), "\n", createVNode(_components.p, {
      children: "Here is what MSDevBuild Eats looks like after the team takes that lesson seriously. Each week of the table above now has a file that owns it:"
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
            children: "# The non-code jobs, each with an owner in the repo"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ls"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " firebase/firestore.rules"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " analytics/events.yaml"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " privacy/data-inventory.md"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "   docs/security/permissions.md"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " docs/dependencies.md"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " ATTRIBUTIONS.md"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " CHANGELOG.md"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ls"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .github/agents/"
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
            children: ".agent.md"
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
            children: " -l"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "      # role agents"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ls"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .ai/prompts/"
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
            children: ".md"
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
            children: " -l"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "               # saved agent prompts"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "grep"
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
            children: " '^# --- '"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .githooks/pre-commit"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .githooks/pre-push"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "   # hook checks"
          })]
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
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "       5"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      15"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".githooks/pre-commit:10"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".githooks/pre-push:4"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Five role agents, fifteen saved prompts and fourteen hook checks, in a repository with 154 Dart files. The hooks cover the weeks that hurt most: a new package needs a line in ", createVNode(_components.code, {
        children: "docs/dependencies.md"
      }), ", a denied licence fails the push, an asset without an ", createVNode(_components.code, {
        children: "ATTRIBUTIONS.md"
      }), " entry fails the commit, an empty ", createVNode(_components.code, {
        children: "catch"
      }), " fails the commit, and an analytics event the spec does not define fails the commit."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, one coding agent, code-complete in week nine and then nobody owns the rest: weeks 1 to 9, the code, fast, green and reviewed; week 10, the Firestore rules, any signed-in user reads any order; week 11, a licence problem, one package spread into three features; weeks 12 to 14, the rest, no changelog, no crash signal, no labels. The red outcome: released five weeks after code-complete. On the right, four agents and fourteen hook checks, each job owned the week it appears: architecture agent in week 1, layers decided before screen one; security agent on every rules diff, reading the deployed rules and not a copy; a pre-push licence deny list that fails the day the package is added; pre-commit checks for empty catch blocks, analytics events and assets, ten checks, each one a script. The green outcome: each blocker caught when it was introduced.",
          src: __0___images_ai_coding_agent_team_one_agent_vs_team_release_weeks_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same fourteen weeks, with one coding agent and with a small team of agents and hooks."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-agent-team-one-agent-not-a-team']
    }), "\n", createVNode(_components.h2, {
      id: "what-is-an-ai-agent-and-how-is-it-different-from-a-prompt",
      children: "What is an AI agent, and how is it different from a prompt?"
    }), "\n", createVNode(_components.p, {
      children: "An AI agent is a role with a narrow scope, its own knowledge, the tools it may use and a clear definition of done. Everything else in this series is the machinery that makes a role repeatable."
    }), "\n", createVNode(_components.p, {
      children: "These seven words get used interchangeably and they are not the same thing. Here they are, with MSDevBuild Eats as the example."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Thing"
          }), createVNode(_components.th, {
            children: "What it is"
          }), createVNode(_components.th, {
            children: "Where it lives"
          }), createVNode(_components.th, {
            children: "In MSDevBuild Eats"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Prompt"
            })
          }), createVNode(_components.td, {
            children: "One instruction you run when you remember to"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: ".ai/prompts/"
            }), " once you save it"]
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "security-review.md"
            }), ": exploit paths in a diff"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Skill"
            })
          }), createVNode(_components.td, {
            children: "Reusable knowledge loaded when a task matches"
          }), createVNode(_components.td, {
            children: ["A ", createVNode(_components.code, {
              children: "SKILL.md"
            }), " file"]
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "flutter-feature"
            }), ": domain, repository, use case, Cubit, test"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Agent"
            })
          }), createVNode(_components.td, {
            children: "A role: scope, skills, tools, done criteria"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: ".github/agents/*.agent.md"
            })
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "tester"
            }), ": writes ", createVNode(_components.code, {
              children: "bloc_test"
            }), ", never edits ", createVNode(_components.code, {
              children: "lib/"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Hook"
            })
          }), createVNode(_components.td, {
            children: "A script that fires automatically and can block"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: ".githooks/"
            }), ", ", createVNode(_components.code, {
              children: ".github/hooks/"
            }), ", CI"]
          }), createVNode(_components.td, {
            children: ["Fail the commit if ", createVNode(_components.code, {
              children: "lib/domain"
            }), " imports Flutter"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "AGENTS.md"
            })
          }), createVNode(_components.td, {
            children: "Repo-wide context every agent reads first"
          }), createVNode(_components.td, {
            children: "Repo root"
          }), createVNode(_components.td, {
            children: "Layers, naming, the dependency rule"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Custom instructions"
            })
          }), createVNode(_components.td, {
            children: "Always-on preferences for Copilot"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            })
          }), createVNode(_components.td, {
            children: "“Not Riverpod, not Provider, not setState”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "MCP"
            })
          }), createVNode(_components.td, {
            children: "A protocol that lets an agent call outside tools and data"
          }), createVNode(_components.td, {
            children: "Server config"
          }), createVNode(_components.td, {
            children: "Read the real Firestore schema instead of guessing"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The row that matters most is the hook. ", createVNode(_components.strong, {
        children: "A prompt is something you remember to run. A hook runs whether you remember or not."
      }), " The licence problem in week eleven was not a knowledge gap. Somebody on the team knew about licences. Nobody checked on the Tuesday the package was added, and only a hook fixes that class of failure."]
    }), "\n", createVNode(_components.p, {
      children: "Model Context Protocol, if it is new to you, is a standard way for an AI tool to reach live systems (your database, your issue tracker, your cloud) instead of working from the text you paste in. It matters because several of these agents are far more useful when they see real data rather than a guess about it."
    }), "\n", createVNode(_components.p, {
      children: ["Three of these layers already have long versions on this blog: ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "custom instructions"
      }), " for the always-on layer, the ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "Copilot Skills guide"
      }), " for skills, and ", createVNode(_components.a, {
        href: "/blog/agents-md-complete-playbook/",
        children: "the AGENTS.md playbook"
      }), " for what belongs in that file."]
    }), "\n", createVNode(_components.h2, {
      id: "the-thirty-roles-grouped-by-when-you-need-them",
      children: "The thirty roles, grouped by when you need them"
    }), "\n", createVNode(_components.p, {
      children: "This is the map for the whole series. Each phase gets three or four agents, and each agent gets its scope, a real prompt, a working hook where a rule is checkable, and the failure it would have caught in the fourteen weeks above."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Phase"
          }), createVNode(_components.th, {
            children: "Agents"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Plan"
            })
          }), createVNode(_components.td, {
            children: "Project Planning · Business Analyst · Solution Architect"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Build"
            })
          }), createVNode(_components.td, {
            children: "Mobile Developer (Flutter) · Backend API · Database · Firebase"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Verify"
            })
          }), createVNode(_components.td, {
            children: "UI/UX Review · Testing · Code Review · Performance Optimization"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Ship"
            })
          }), createVNode(_components.td, {
            children: "DevOps · Release Management · Monitoring & Observability · Analytics"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Defend"
            })
          }), createVNode(_components.td, {
            children: "Security · Cybersecurity · Penetration Testing"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Supply chain"
            })
          }), createVNode(_components.td, {
            children: "Dependency Management · Open Source Licence Compliance · Copyright Compliance · Privacy & Compliance"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Reach"
            })
          }), createVNode(_components.td, {
            children: "Accessibility · Localization · Documentation · SEO/AEO"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Meta"
            })
          }), createVNode(_components.td, {
            children: "Prompt Engineering · Skill Builder · Hooks Generator · AGENTS.md Generator"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Three groupings usually raise an eyebrow, so here are the answers up front."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Security, Cybersecurity and Penetration Testing are three agents, not one."
      }), " The Security agent reviews your code and your rules. The Cybersecurity agent thinks about the system around the code: identity, secrets, network, blast radius. The Penetration Testing agent tries to break what the other two approved. They have different inputs and they disagree with each other, which is the point."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Copyright is separate from licences."
      }), " A licence agent asks whether you may ship a dependency. A copyright agent asks whether an asset, or a block of generated code, is substantially somebody else’s. Different question, different evidence, and the second one usually gets asked properly only after it has gone wrong once."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The last four are agents that build agents."
      }), " They feel indulgent until you have twenty-six of the others and no consistent way to write the twenty-seventh."]
    }), "\n", createVNode(_components.h2, {
      id: "agent-or-hook-decide-before-you-write-either",
      children: "Agent or hook? Decide before you write either"
    }), "\n", createVNode(_components.p, {
      children: "Most of the thirty jobs contain at least one rule a script can check. That part should never be an agent."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Flowchart. A job the release needs. Can a script answer it yes or no? If no, it is an agent: judgement, advisory. If yes, write it as a hook that exits 1. Then: does it still need judgement after? If no, the hook alone is enough. If yes, pair them: the agent advises, the hook enforces.",
          src: __1___images_ai_coding_agent_team_agent_or_hook_decision_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the routing question. A rule a script can check becomes a hook first; the agent keeps only the judgement."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The licence job shows the split well. “Is any resolved package under a denied licence?” is yes or no, so in MSDevBuild Eats it is a ", createVNode(_components.code, {
        children: "pre-push"
      }), " check. “What do the remaining licences oblige us to do in the store listing?” needs reading and judgement, so it is the ", createVNode(_components.code, {
        children: "license-review.md"
      }), " prompt. The agent advises. The hook enforces. Neither does the other’s job."]
    }), "\n", createVNode(_components.h2, {
      id: "where-these-files-actually-go",
      children: "Where these files actually go"
    }), "\n", createVNode(_components.p, {
      children: "Here is the layout MSDevBuild Eats uses, trimmed to the parts that matter:"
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
            children: "."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ AGENTS.md                      # repo-wide context, read by every agent"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ .ai/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ README.md                   # the roster: each prompt and its paired hook"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  └─ prompts/                    # fifteen saved agent prompts, reviewed like code"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ .github/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ copilot-instructions.md     # always-on preferences for Copilot"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ agents/                     # architecture, feature, orchestrator, security, tester"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ skills/                     # flutter-feature, pr-review-mechanical"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ hooks/copilot-hooks.json    # the Copilot preToolUse guard"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  └─ workflows/                  # pr-checks, deploy-web, android-distribute"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└─ .githooks/                     # pre-commit (10 checks), pre-push (4 checks)"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Now the honest part, because people copy a tree like this and wonder why nothing happens. ", createVNode(_components.strong, {
        children: "A folder is organisation, not wiring."
      }), " Copilot reads ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), ", ", createVNode(_components.code, {
        children: ".github/copilot-instructions.md"
      }), " and ", createVNode(_components.code, {
        children: ".github/agents/"
      }), " because those paths are conventions the tool supports. It does not scan ", createVNode(_components.code, {
        children: ".ai/"
      }), " looking for work. The git hooks fire because ", createVNode(_components.code, {
        children: "git config core.hooksPath .githooks"
      }), " points at them, not because they sit in a folder."]
    }), "\n", createVNode(_components.p, {
      children: ["Treat ", createVNode(_components.code, {
        children: ".ai/"
      }), " as the human-readable home for prompts you version and review, and wire each one up on purpose. Check the ", createVNode(_components.a, {
        href: "https://docs.github.com/en/copilot",
        children: "GitHub Copilot documentation"
      }), " for what your version loads today, because these paths have moved more than once."]
    }), "\n", createVNode(_components.h2, {
      id: "which-four-agents-should-you-build-first",
      children: "Which four agents should you build first?"
    }), "\n", createVNode(_components.p, {
      children: ["If you have never written one, build these four in this order: ", createVNode(_components.strong, {
        children: "Solution Architect, Code Review, Testing, Security."
      }), " Two weeks part-time, not a quarter."]
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Solution Architect first"
        }), ", because every other agent inherits the structure it decides. Getting this after forty screens means retrofitting."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Code Review second."
        }), " It is the fastest to show value, and it turns review comments typed twenty times a month into a file."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Testing third."
        }), " Once review enforces structure, tests become writable, because the code is finally testable."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Security fourth."
        }), " By now the agent has real structure to reason about, so its findings are specific rather than a printout of OWASP."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats has exactly this shape in ", createVNode(_components.code, {
        children: ".github/agents/"
      }), ": ", createVNode(_components.code, {
        children: "architecture"
      }), ", ", createVNode(_components.code, {
        children: "tester"
      }), " and ", createVNode(_components.code, {
        children: "security"
      }), ", with ", createVNode(_components.code, {
        children: "feature"
      }), " as the only agent allowed to edit ", createVNode(_components.code, {
        children: "lib/"
      }), " and ", createVNode(_components.code, {
        children: "orchestrator"
      }), " sequencing the handoffs. Code review lives in the ", createVNode(_components.code, {
        children: "pr-review-mechanical"
      }), " skill."]
    }), "\n", createVNode(_components.p, {
      children: "Then stop and use them for a month before adding a fifth. The common failure is defining fifteen agents in one enthusiastic weekend; most are never invoked again, because nobody can remember which one does what. Four agents everyone uses beat fifteen nobody trusts."
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "One giant agent."
        }), " A single “senior engineer” agent with everything in it gives a broad answer to every question and has no definition of done, so its output is never finished."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Prompts living in chat history."
        }), " The good review prompt exists, in one developer’s chat window, on one laptop. That is not a process. Save it in ", createVNode(_components.code, {
          children: ".ai/prompts/"
        }), " and review it like code."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "An agent where a script belongs."
        }), " An agent scanning licences is slower, costs tokens and can be talked out of a finding. A hook cannot."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No AGENTS.md."
        }), " Every agent rediscovers the folder conventions, slightly differently, every session."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Trusting a clean report on stale inputs."
        }), " A security agent that says the Firestore rules are fine is only as right as the rules file it was given. If the deployed rules are four commits older, the agent is right and the app is still open. That is why the ", createVNode(_components.code, {
          children: "security"
        }), " agent in MSDevBuild Eats is scoped to the deployed rules in ", createVNode(_components.code, {
          children: "firebase/"
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-changes-with-a-team-of-agents",
      children: "What changes with a team of agents?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Blocker from the scenario"
          }), createVNode(_components.th, {
            children: "With one coding agent"
          }), createVNode(_components.th, {
            children: "With agents and hooks"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Open Firestore rules"
          }), createVNode(_components.td, {
            children: "Found in week 10"
          }), createVNode(_components.td, {
            children: ["Security agent reviews every diff that touches ", createVNode(_components.code, {
              children: "firebase/firestore.rules"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Denied licence"
          }), createVNode(_components.td, {
            children: "Found in week 11, four days to remove"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pre-push"
            }), " fails the day the package is added"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "No changelog"
          }), createVNode(_components.td, {
            children: "Written in week 12"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pre-push"
            }), " fails a tag without a ", createVNode(_components.code, {
              children: "CHANGELOG.md"
            }), " entry"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Swallowed errors"
          }), createVNode(_components.td, {
            children: "Found in week 12"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pre-commit"
            }), " fails an empty ", createVNode(_components.code, {
              children: "catch"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Analytics in 2 of 11 screens"
          }), createVNode(_components.td, {
            children: "Found in week 13"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "analytics/events.yaml"
            }), " first; ", createVNode(_components.code, {
              children: "pre-commit"
            }), " fails an undefined event"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Unlabelled buttons"
          }), createVNode(_components.td, {
            children: "Found in week 14"
          }), createVNode(_components.td, {
            children: "Accessibility agent in UI review, before the screen merges"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The work does not disappear. It moves to the day it is created, when it is small."
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is this thirty more things to maintain?”"
        }), " No. Most teams need four agents and a handful of hooks. The thirty is a map of the work, not a shopping list."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do agents replace the people in those roles?”"
        }), " No. Every agent in MSDevBuild Eats is advisory or narrowly scoped, and every handoff has a human in it. Agents draft; people decide."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Which of these should be a hook instead?”"
        }), " Anything a script can answer yes or no: licences, secrets, credentials, permissions, empty catches, undefined events."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we stop agents stepping on each other?”"
        }), " Write what each one must not do. In the reference app only ", createVNode(_components.code, {
          children: "feature"
        }), " may edit ", createVNode(_components.code, {
          children: "lib/"
        }), ", and that one line prevents most collisions."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Where do we start on Monday?”"
        }), " The solution architect agent, and one hook for the rule your reviews repeat most often."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "List the non-code jobs your last release waited on."
      }), "\n", createVNode(_components.li, {
        children: "Mark each one: can a script answer it yes or no?"
      }), "\n", createVNode(_components.li, {
        children: "Write the first hook for the most frequent yes-or-no rule."
      }), "\n", createVNode(_components.li, {
        children: "Write the solution architect agent with a “must not do” list."
      }), "\n", createVNode(_components.li, {
        children: ["Put ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), " at the root before you write a second agent."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "An AI coding agent is one developer, not a team. When coding speeds up and nothing else does, everything else becomes the schedule."
      }), "\n", createVNode(_components.li, {
        children: "Prompts run when you remember them. Hooks run anyway. Most release blockers are the second kind of problem."
      }), "\n", createVNode(_components.li, {
        children: "Narrow scope, with a written “must not do”, is what makes an agent’s output reviewable."
      }), "\n", createVNode(_components.li, {
        children: "Start with four agents (architecture, code review, testing, security) and let real pain justify the fifth."
      }), "\n", createVNode(_components.li, {
        children: "A folder wires up nothing. Check what your tool actually loads."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-release",
      children: "The next release"
    }), "\n", createVNode(_components.p, {
      children: ["The same team starts the next version of MSDevBuild Eats with the four agents and the hooks in place. In week three someone adds a package to save an afternoon. The push fails before lunch with the licence name and a pointer to ", createVNode(_components.code, {
        children: "docs/dependencies.md"
      }), ", and the package is swapped for one the store build can ship while it is still used in one file."]
    }), "\n", createVNode(_components.p, {
      children: "Code-complete in week nine again. This time it ships in week ten."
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

const url = "src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/ai-coding-agent-team-software-project.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/ai-coding-agent-team-software-project.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-coding-agent-team-software-project/ai-coding-agent-team-software-project.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
