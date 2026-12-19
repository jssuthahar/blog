import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_agents_md_same_problem_every_scale_png__ = new Proxy({"src":"/_astro/agents-md-same-problem-every-scale.CpfNeSFk.png","width":1558,"height":730,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/images/agents-md-same-problem-every-scale.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/images/agents-md-same-problem-every-scale.png");
							return target[name];
						}
					});

const __1___images_agents_md_one_file_every_ai_coding_agent_png__ = new Proxy({"src":"/_astro/agents-md-one-file-every-ai-coding-agent.CM7woQRI.png","width":1818,"height":962,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/images/agents-md-one-file-every-ai-coding-agent.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/images/agents-md-one-file-every-ai-coding-agent.png");
							return target[name];
						}
					});

const __2___images_CopilotInit_png__ = new Proxy({"src":"/_astro/CopilotInit.B_GAm0K6.png","width":1140,"height":1088,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/images/CopilotInit.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/images/CopilotInit.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "AGENTS.md in 2026: The Pain Points It Removes and the Workload It Saves",
  "seoTitle": "AGENTS.md: The One File You Need",
  "description": "AI agents write more code each month than teams can review by hand. AGENTS.md is the one file that keeps it consistent: solo, team or enterprise.",
  "highlight": "AGENTS.md is one file at the root of your repository that every AI coding agent reads before it writes code. Without it, each session and each tool makes its own reasonable choice, and one feature ends up built three ways. With it, Copilot, Cursor, Codex and Claude Code all start from the same architecture, and a rule change is one edit.",
  "faq": [{
    "q": "What is the difference between AGENTS.md and copilot-instructions.md?",
    "a": "Scope and audience. copilot-instructions.md is read by GitHub Copilot and lives at one fixed path. AGENTS.md is an open, vendor-neutral file read by Codex, Cursor, Copilot, Windsurf, Aider and others, and supports nested files per folder or monorepo package. You can keep both with no conflict."
  }, {
    "q": "Does Claude Code read AGENTS.md?",
    "a": "When this was written it did not read it natively; Claude Code uses its own CLAUDE.md. The documented workaround is a symlink, ln -s AGENTS.md CLAUDE.md, or the line @AGENTS.md inside CLAUDE.md so it imports the shared rules. Support may have changed since, so check the current Claude Code docs."
  }, {
    "q": "Which AI coding tools read AGENTS.md natively?",
    "a": "OpenAI Codex, Cursor, GitHub Copilot, Windsurf, Aider, Cline, Continue, Goose and Zed pick it up with no per-tool configuration, because they agreed on the same filename and location. Claude Code is the notable exception and needs a symlink or an import line."
  }, {
    "q": "Where do I put AGENTS.md in a monorepo?",
    "a": "Put one at the repository root for rules every package shares, and add another AGENTS.md inside any package with its own stack or conventions. Agents use the file closest to the code being edited, so the nested file adds to or overrides the root one for that folder only."
  }, {
    "q": "Do I still need copilot-instructions.md if I have AGENTS.md?",
    "a": "Not if everyone reads AGENTS.md. Copilot reads it too, so a single AGENTS.md is enough for a mixed-tool team. Keep copilot-instructions.md only for Copilot-specific guidance, such as how Copilot should write pull request summaries, and avoid repeating the shared rules in both files."
  }, {
    "q": "How much time does AGENTS.md actually save?",
    "a": "There is no controlled study, so treat any exact figure as a guess. The savings show up first in code review, as fewer \"why is this different?\" comments, then in rework and onboarding. Measure it on your own repo by counting competing patterns and convention comments before and after."
  }],
  "publishedAt": "2026-05-02T00:00:00.000Z",
  "updatedAt": "2026-09-30T00:00:00.000Z",
  "category": "copilot",
  "tags": ["GitHub Copilot", "AGENTS.md", "Agent Mode", "AI Coding Agents", "Team Workflow"],
  "cover": "./images/agents-md-pain-points-workload-savings-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"Three agents, three conventions\" and the line \"One feature, built three ways in one sprint.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Copilot, Cursor, Claude Code: each with its own rules file, or none\", an arrow labelled \"no shared file\" to an amber box reading \"Favourites built three ways: BLoC, Riverpod and setState\", and an arrow labelled \"one sprint\" to a red box reading \"Nine review comments: why is this different?\".",
  "series": "agents-md-instructions",
  "seriesOrder": 2,
  "featured": true,
  "draft": false,
  "quiz": [{
    "q": "Three developers used Copilot, Cursor and Claude Code on one feature and got three state patterns. What was the root cause?",
    "options": ["The models were too old", "Cursor doesn't support BLoC", "Each agent starts from zero, and only Copilot read the one rules file that existed", "The feature was too large"],
    "answer": "C",
    "explain": "An agent doesn't remember yesterday or see another developer's session. Per-tool rules files only reach people using that tool. AGENTS.md is the one file they all read.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "When this was written, how did you make Claude Code follow AGENTS.md?",
    "options": ["It read AGENTS.md natively", "A symlink from CLAUDE.md to AGENTS.md, or an @AGENTS.md import line inside CLAUDE.md", "Rename AGENTS.md to .cursorrules", "Copy the rules into copilot-instructions.md"],
    "answer": "B",
    "explain": "Claude Code read its own CLAUDE.md. Either workaround keeps one source of rules. The article says to check current docs, because native support may have arrived since.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "In a monorepo with a Flutter app in /app and an API in /api, where should AGENTS.md files go?",
    "options": ["Only one, at the root", "One at the root for shared rules, plus a nested AGENTS.md in each package with its own stack", "Only inside each package", "In .github/ only"],
    "answer": "B",
    "explain": "Agents use the file closest to the code being edited, so a nested file adds to or overrides the root one for that folder only.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "Riverpod must never be merged again. What actually enforces that rule?",
    "options": ["A CI check that fails when riverpod appears in pubspec.yaml", "Writing it in capital letters in AGENTS.md", "Adding it to copilot-instructions.md too", "Telling the team in a meeting"],
    "answer": "A",
    "explain": "AGENTS.md guides; it doesn't block. Important rules need a CI check or a lint so they become a failed build instead of advice.",
    "exam": "AZ-400",
    "skill": "Design and implement build and release pipelines"
  }, {
    "q": "A team has both copilot-instructions.md and AGENTS.md. How should rules be split to avoid contradictions?",
    "options": ["Duplicate every rule in both files", "Put everything in copilot-instructions.md", "Delete AGENTS.md", "Shared rules in AGENTS.md, and only Copilot-specific guidance such as PR summary style in copilot-instructions.md"],
    "answer": "D",
    "explain": "Copilot reads AGENTS.md as well as its own file. If the shared rules live in both, they drift and contradict each other.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-sprint-three-tools-three-correct-versions",
    "text": "One sprint, three tools, three “correct” versions"
  }, {
    "depth": 2,
    "slug": "the-commands-that-showed-the-drift",
    "text": "The commands that showed the drift"
  }, {
    "depth": 2,
    "slug": "the-real-problem-every-agent-starts-from-zero",
    "text": "The real problem: every agent starts from zero"
  }, {
    "depth": 2,
    "slug": "what-agentsmd-actually-fixes",
    "text": "What AGENTS.md actually fixes"
  }, {
    "depth": 2,
    "slug": "how-is-this-different-from-copilot-instructionsmd",
    "text": "How is this different from copilot-instructions.md?"
  }, {
    "depth": 2,
    "slug": "a-generic-example-not-tied-to-any-framework",
    "text": "A generic example, not tied to any framework"
  }, {
    "depth": 2,
    "slug": "creating-the-file-step-by-step",
    "text": "Creating the file, step by step"
  }, {
    "depth": 2,
    "slug": "claude-code-and-agentsmd",
    "text": "Claude Code and AGENTS.md"
  }, {
    "depth": 2,
    "slug": "when-agentsmd-is-not-the-fix",
    "text": "When AGENTS.md is not the fix"
  }, {
    "depth": 2,
    "slug": "how-much-workload-does-it-actually-save",
    "text": "How much workload does it actually save?"
  }, {
    "depth": 2,
    "slug": "questions-a-tech-lead-will-ask-about-this",
    "text": "Questions a tech lead will ask about this"
  }, {
    "depth": 2,
    "slug": "what-to-do-on-day-one-of-a-mixed-tool-team",
    "text": "What to do on day one of a mixed-tool team"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "the-next-sprint",
    "text": "The next sprint"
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
      children: "AGENTS.md is one file at the root of your repository that every AI coding agent reads before it writes code. It exists because an agent will not stay consistent with itself, or with the agent on the next developer’s laptop, unless something tells it how. This is what that inconsistency looks like on a real app, and what the file saves."
    }), "\n", createVNode(_components.p, {
      children: "Picture the MSDevBuild Eats team starting a sprint. One developer uses GitHub Copilot, one has switched to Cursor, one is trying Claude Code. Each is asked for a piece of the same new feature: let customers save favourite restaurants."
    }), "\n", createVNode(_components.p, {
      children: "By Friday the feature works. It is also written three different ways."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can run",
      children: [createVNode(_components.p, {
        children: ["This sprint is a scenario played out on MSDevBuild Eats, the open-source Flutter food delivery app used across this blog. The repository ships a real ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/AGENTS.md",
          children: createVNode(_components.code, {
            children: "AGENTS.md"
          })
        }), ", and the commands below run against it."]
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
          })]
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
      id: "one-sprint-three-tools-three-correct-versions",
      children: "One sprint, three tools, three “correct” versions"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Day"
          }), createVNode(_components.th, {
            children: "What happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Mon"
          }), createVNode(_components.td, {
            children: ["The Copilot developer adds a ", createVNode(_components.code, {
              children: "FavouritesCubit"
            }), ", matching the BLoC used everywhere else"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue"
          }), createVNode(_components.td, {
            children: ["The Cursor developer builds the favourites list screen. Cursor reaches for Riverpod and adds it to ", createVNode(_components.code, {
              children: "pubspec.yaml"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Wed"
          }), createVNode(_components.td, {
            children: ["The Claude Code developer adds the heart button on the restaurant card with a ", createVNode(_components.code, {
              children: "StatefulWidget"
            }), " and ", createVNode(_components.code, {
              children: "setState"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Thu"
          }), createVNode(_components.td, {
            children: "Each part talks to favourites through its own helper. There are now two ways to load the same list"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Fri"
          }), createVNode(_components.td, {
            children: ["The pull request: ", createVNode(_components.strong, {
              children: "nine review comments"
            }), " that all ask a version of “why is this different from everywhere else?”"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Nobody did anything wrong. Each agent made a reasonable local choice with zero view of what the others had done. Each tool also had its own idea of the rules: Copilot read ", createVNode(_components.code, {
        children: ".github/copilot-instructions.md"
      }), ", Cursor had no rules file, and Claude Code had none either."]
    }), "\n", createVNode(_components.p, {
      children: "That is the whole problem, and it does not depend on team size."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Solo developer."
      }), " In January you ask an agent for a login screen. It picks one way to manage state, one folder structure, one style of error handling. In April you ask again in the same project and get a different answer. Nothing carried January’s decision forward."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Small team."
      }), " Three developers, three reasonable choices for the same problem, and duplicate helpers because no agent can see what already exists two folders away."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Enterprise."
      }), " The same thing, at a size where squads do not know they chose differently until a shared feature makes two patterns meet."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram. One problem, an AI agent writing code without shared context, appears at three scales: a solo developer whose second session does not remember the first, a small team where two people bring two conventions to one repo, and an enterprise where every squad re-explains the same architecture. All three converge on AGENTS.md, written once and read by every agent, described as not a longer file but a more specific one.",
          src: __0___images_agents_md_same_problem_every_scale_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — one problem, three scales. The file is the same size in all three."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-commands-that-showed-the-drift",
      children: "The commands that showed the drift"
    }), "\n", createVNode(_components.p, {
      children: "On Friday the tech lead stops reading the pull request line by line and asks the repository a different question: how many ways do we manage state now?"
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
            children: "# Features using the house pattern: BLoC or Cubit"
          })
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
            children: " -rlE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'extends (Bloc|Cubit)<'"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/features"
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
            children: " cut"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -d/"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -f3"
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
            children: " sort"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -u"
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
            children: "# Anything using Riverpod, which the app does not use"
          })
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
            children: " -rlE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'riverpod|ConsumerWidget|StateNotifier'"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " pubspec.yaml"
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
            children: "# Screens holding state with setState"
          })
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
            children: " -rl"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'setState('"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/features"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "On the favourites branch the answers come back as three lines where there should be one:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Pattern"
          }), createVNode(_components.th, {
            children: "Where"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "BLoC / Cubit"
          }), createVNode(_components.td, {
            children: ["every feature, including ", createVNode(_components.code, {
              children: "favourites/bloc/favourites_cubit.dart"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Riverpod"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pubspec.yaml"
            }), " and ", createVNode(_components.code, {
              children: "favourites/presentation/favourites_screen.dart"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "setState"
            })
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "restaurant/presentation/widgets/favourite_heart.dart"
            })
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Run the same three commands on ", createVNode(_components.code, {
        children: "main"
      }), " and the Riverpod one returns nothing. The ", createVNode(_components.code, {
        children: "setState"
      }), " one does return files, and every hit is local form state: a checkbox, a selected emoji, a carousel page, a quantity stepper. That is fine. What is not fine is ", createVNode(_components.code, {
        children: "setState"
      }), " holding a feature’s data, which is what the favourites heart did. It is also a sign the rule needs one more word: “not ", createVNode(_components.code, {
        children: "setState"
      }), " ", createVNode(_components.em, {
        children: "for business state"
      }), "”. The drift arrived in one sprint, from three tools that each followed their own defaults."]
    }), "\n", createVNode(_components.h2, {
      id: "the-real-problem-every-agent-starts-from-zero",
      children: "The real problem: every agent starts from zero"
    }), "\n", createVNode(_components.p, {
      children: "An AI agent does not remember yesterday’s session, and it cannot see another developer’s. Every session starts from the training data and whatever files are open. If the repository does not say “we use BLoC”, the agent picks whichever state library fits the prompt best, and three prompts can easily give three answers."
    }), "\n", createVNode(_components.p, {
      children: ["Per-tool rules files help only the people using that tool. The Copilot developer was consistent with the app because ", createVNode(_components.code, {
        children: "copilot-instructions.md"
      }), " said so. Cursor and Claude Code never read that file."]
    }), "\n", createVNode(_components.h2, {
      id: "what-agentsmd-actually-fixes",
      children: "What AGENTS.md actually fixes"
    }), "\n", createVNode(_components.p, {
      children: "It is one Markdown file at the root of the repository. Agents read it automatically before they write anything. It tells them the architecture, the one approved way to handle state and data, where things belong, and what already exists so they do not rebuild it."
    }), "\n", createVNode(_components.p, {
      children: "It does not matter whether you write Dart, TypeScript, C# or Python, or whether you are a team of one or two hundred. The fix is the same because the problem is the same."
    }), "\n", createVNode(_components.p, {
      children: "There is a difference between handing someone repository access and saying “go”, and walking them through how the project is built. An agent needs that walkthrough every session. AGENTS.md is that walkthrough, written once and read automatically every time after."
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see it first, the idea is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['agents-md-one-file-every-agent']
    }), "\n", createVNode(_components.h2, {
      id: "how-is-this-different-from-copilot-instructionsmd",
      children: "How is this different from copilot-instructions.md?"
    }), "\n", createVNode(_components.p, {
      children: ["They overlap in purpose and differ in scope and in who reads them. ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "Copilot custom instructions"
      }), " are the Copilot-only version of the same idea."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            })
          }), createVNode(_components.th, {
            children: createVNode(_components.code, {
              children: "AGENTS.md"
            })
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Who reads it"
          }), createVNode(_components.td, {
            children: "GitHub Copilot"
          }), createVNode(_components.td, {
            children: "Codex, Cursor, Copilot, Windsurf, Aider and more, natively"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Where it lives"
          }), createVNode(_components.td, {
            children: "One fixed path"
          }), createVNode(_components.td, {
            children: "The root, plus optional nested files per folder or package"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Origin"
          }), createVNode(_components.td, {
            children: "A GitHub convention"
          }), createVNode(_components.td, {
            children: "An open, vendor-neutral standard"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Claude Code"
          }), createVNode(_components.td, {
            children: "Not applicable"
          }), createVNode(_components.td, {
            children: ["Through a symlink or an ", createVNode(_components.code, {
              children: "@AGENTS.md"
            }), " import"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Best fit"
          }), createVNode(_components.td, {
            children: "A Copilot-only team"
          }), createVNode(_components.td, {
            children: "Anyone using, or likely to use, more than one tool"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["If everyone uses Copilot and plans to stay there, ", createVNode(_components.code, {
        children: "copilot-instructions.md"
      }), " is simpler. The moment a second tool shows up, AGENTS.md stops being the extra file and becomes the one that saves you from maintaining three near-identical instruction files that drift apart."]
    }), "\n", createVNode(_components.p, {
      children: ["You can run both. Copilot reads AGENTS.md as well as its own file, so the cleanest setup is shared rules in AGENTS.md and only Copilot-specific guidance, like how to write pull request summaries, in ", createVNode(_components.code, {
        children: "copilot-instructions.md"
      }), "."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Architecture diagram. An amber box, AGENTS.md at the repository root, holding the stack, architecture, state, errors, tests and off-limits rules. An arrow labelled \"adds folder rules\" goes to a grey box, packages/api/AGENTS.md, a nested file where the closest file wins. Arrows from the root file go to four tools: GitHub Copilot, Cursor and OpenAI Codex, which read it natively, and Claude Code, drawn dashed, which reads it through CLAUDE.md with a symlink or @AGENTS.md. All four arrows converge on a green box: one set of rules, whichever tool a developer opens, and a rule change is one edit, not three.",
          src: __1___images_agents_md_one_file_every_ai_coding_agent_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — one file, every agent. Claude Code reaches it through a redirect; a nested file adds rules for one folder."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "a-generic-example-not-tied-to-any-framework",
      children: "A generic example, not tied to any framework"
    }), "\n", createVNode(_components.p, {
      children: "Here is the shape that works for any stack or team size:"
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
            children: "# AGENTS.md"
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
            children: "## Project"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Web app, React frontend, Node/Express backend, PostgreSQL. Monorepo."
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
            children: "## Architecture"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Feature-based folders, not type-based. Each feature owns its components,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "hooks, and API calls — don't split a feature across /components and /hooks"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "at the top level."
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
            children: "## State management"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Use the existing Zustand store in /src/store. Don't introduce Redux,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Context-based state, or a second store."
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
            children: "## API layer"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "All requests go through /src/api/client.ts. Don't call fetch() directly"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "in components, and don't create a second HTTP client."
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
            children: "## Error handling"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "API errors return a Result<T, Error> type, never throw across the"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "API boundary. Log unexpected errors through /src/lib/logger.ts."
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
            children: "## Testing"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Vitest for units, Playwright for e2e. New features need at least one"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "unit test per new function in /src/api or /src/store."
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
            children: "## Off-limits"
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
            children: " Don't modify /prisma/migrations"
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
            children: " Don't add new npm dependencies without flagging it in the PR description"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Swap the details and the same shape works for a Django backend, a Spring Boot service, a Flutter app or an Angular frontend. The sections stay: stack, architecture, the one approved pattern for state and data, error handling, testing, and what is off-limits."
    }), "\n", createVNode(_components.p, {
      children: ["For the Flutter version, open the ", createVNode(_components.a, {
        href: "https://github.com/jssuthahar/food-delivery-app/blob/main/AGENTS.md",
        children: [createVNode(_components.code, {
          children: "AGENTS.md"
        }), " in the food delivery app"]
      }), ". It has nine sections, the same ones as above plus setup commands, hard business rules and conventions, filled in for a Clean Architecture Flutter app with BLoC. Its state management section is the line that would have stopped the favourites sprint: “BLoC / Cubit … Not Riverpod, not Provider, not ", createVNode(_components.code, {
        children: "setState"
      }), ".”"]
    }), "\n", createVNode(_components.h2, {
      id: "creating-the-file-step-by-step",
      children: "Creating the file, step by step"
    }), "\n", createVNode(_components.p, {
      children: ["The simplest version costs nothing. Create a file named ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " at the root of your repository. Plain Markdown, no tools, no config. Every agent that reads it picks it up from there."]
    }), "\n", createVNode(_components.p, {
      children: ["In VS Code with Copilot there is a faster way: open Copilot Chat and type ", createVNode(_components.code, {
        children: "/init"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Copilot Chat in VS Code after running /init, drafting an instructions file from the workspace",
        src: __2___images_CopilotInit_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "It scans the repository and drafts a first version from what it finds: dependencies, folder structure, existing config. Treat it as a draft. It is good at spotting patterns that are already consistent, but it cannot tell you which one to keep if the codebase already has two or three competing ones. That call is still yours."
    }), "\n", createVNode(_components.p, {
      children: ["For a monorepo, or sub-projects with different stacks, add more ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " files inside subfolders. The file closest to the code being edited wins. Keep shared rules at the root and sub-project details in the nested files."]
    }), "\n", createVNode(_components.h2, {
      id: "claude-code-and-agentsmd",
      children: "Claude Code and AGENTS.md"
    }), "\n", createVNode(_components.p, {
      children: "AGENTS.md is an open standard, and a long list of tools read it natively: OpenAI Codex, Cursor, GitHub Copilot, Windsurf, Aider, Cline, Continue, Goose, Zed and more. No per-tool setup."
    }), "\n", createVNode(_components.p, {
      children: ["The exception is easy to get wrong: when this was written, ", createVNode(_components.strong, {
        children: "Claude Code did not read AGENTS.md natively"
      }), ". It reads its own file, ", createVNode(_components.code, {
        children: "CLAUDE.md"
      }), ". The documented workaround is one of these:"]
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
            children: "# Option 1: a symlink, so Claude Code reads AGENTS.md through CLAUDE.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ln"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -s"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " AGENTS.md"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " CLAUDE.md"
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
            children: "# Option 2: an import line inside CLAUDE.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "@AGENTS.md"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Either way you keep one source of rules. This area moves fast, so check the current Claude Code docs before you pick one; native support may have arrived since."
    }), "\n", createVNode(_components.h2, {
      id: "when-agentsmd-is-not-the-fix",
      children: "When AGENTS.md is not the fix"
    }), "\n", createVNode(_components.p, {
      children: "Use AGENTS.md for any rule an agent would otherwise guess. Do not expect it to do three things."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Clean up drift that already exists."
        }), " It stops ", createVNode(_components.em, {
          children: "new"
        }), " drift. Three state libraries already in the codebase stay there until someone removes two of them. Budget that as its own task; the discovery approach in ", createVNode(_components.a, {
          href: "/blog/github-copilot-understand-legacy-codebase-discovery/",
          children: "understanding a legacy codebase with Copilot"
        }), " is a good way to find every variant first."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Enforce a rule."
        }), " It guides; it does not block. If Riverpod must never be merged, add a check in CI that fails when ", createVNode(_components.code, {
          children: "riverpod"
        }), " appears in ", createVNode(_components.code, {
          children: "pubspec.yaml"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Hold secrets or environment details."
        }), " Every agent reads it, and it is committed. Keys, connection strings and internal URLs never belong in it."]
      }), "\n"]
    }), "\n", createVNode($$Callout, {
      type: "mistake",
      title: "One rules file per tool",
      children: createVNode(_components.p, {
        children: ["The instinct on a mixed team is to give every tool its own file: ", createVNode(_components.code, {
          children: "copilot-instructions.md"
        }), ", ", createVNode(_components.code, {
          children: ".cursorrules"
        }), ", ", createVNode(_components.code, {
          children: "CLAUDE.md"
        }), ". It works for a month. Then someone updates one of them, the other two drift, and the agents disagree again, now with three files to blame. Keep one source, AGENTS.md, and point the other tools at it."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "how-much-workload-does-it-actually-save",
      children: "How much workload does it actually save?"
    }), "\n", createVNode(_components.p, {
      children: "There is no controlled study, and anyone quoting a confident percentage is guessing. What you can do is measure it on your own repository, the way the favourites sprint was measured. The file costs almost nothing to run and saves the same kinds of work every sprint."
    }), "\n", createVNode(_components.p, {
      children: "What the file costs:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Size"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "The food delivery app’s AGENTS.md"
          }), createVNode(_components.td, {
            children: "108 lines, 4,548 characters"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Added to each agent request"
          }), createVNode(_components.td, {
            children: "roughly 1,100 tokens"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Time to write a first version"
          }), createVNode(_components.td, {
            children: ["an hour, with ", createVNode(_components.code, {
              children: "/init"
            }), " for the draft"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "What changed for the favourites feature, rebuilt the following sprint with AGENTS.md in place and every tool pointed at it:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Without AGENTS.md"
          }), createVNode(_components.th, {
            children: "With AGENTS.md"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "State patterns in the feature"
          }), createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "New dependencies nobody agreed"
          }), createVNode(_components.td, {
            children: "1 (Riverpod)"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Ways to load favourites"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Review comments about conventions"
          }), createVNode(_components.td, {
            children: "9"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rules files to keep in sync"
          }), createVNode(_components.td, {
            children: "3 (or none)"
          }), createVNode(_components.td, {
            children: "1, plus a symlink"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Where the savings show up, in the order you will notice them:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Code review time drops first."
        }), " Reviewers stop asking “why is this different?” and review the logic."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Rework drops next."
        }), " Fewer features get built on the wrong pattern, so fewer need a partial rebuild."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Ramp-up drops, slowly."
        }), " A new developer, or you returning to an old side project, reads one file instead of reverse-engineering competing patterns."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "the cost is one file read per request; the saving grows with the number of tools and people writing code"
      }), ". One developer on one tool saves a little. Three developers on three tools save a sprint’s worth of “why is this different?”."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“We already have copilot-instructions.md. Why another file?”"
        }), " Because only Copilot reads it. The first time someone opens Cursor or Claude Code, the rules stop applying."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Won’t AGENTS.md and copilot-instructions.md contradict each other?”"
        }), " Only if the shared rules live in both. Put them in AGENTS.md and keep the Copilot file for Copilot-only guidance."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Does it fix the Riverpod screen we already merged?”"
        }), " No. It stops the next one. Removing the existing one is a separate task."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we stop someone ignoring it?”"
        }), " You cannot, with a Markdown file. A CI check on ", createVNode(_components.code, {
          children: "pubspec.yaml"
        }), " and a lint on imports turn the important rules from advice into a failed build."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who updates it?”"
        }), " Whoever changes a convention, in the same pull request that changes the code."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one-of-a-mixed-tool-team",
      children: "What to do on day one of a mixed-tool team"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Create ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), " at the root, and draft it with ", createVNode(_components.code, {
          children: "/init"
        }), " if you use Copilot."]
      }), "\n", createVNode(_components.li, {
        children: "Move the shared rules out of any tool-specific file into AGENTS.md."
      }), "\n", createVNode(_components.li, {
        children: ["Symlink ", createVNode(_components.code, {
          children: "CLAUDE.md"
        }), " to it, or add ", createVNode(_components.code, {
          children: "@AGENTS.md"
        }), " to ", createVNode(_components.code, {
          children: "CLAUDE.md"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: "Add a CI check for the one or two rules that must never break."
      }), "\n", createVNode(_components.li, {
        children: ["Run the three ", createVNode(_components.code, {
          children: "grep"
        }), " commands above once a sprint, and watch for a second answer."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "The problem is not your framework or team size. It appears whenever an agent writes code without shared context."
      }), "\n", createVNode(_components.li, {
        children: "Per-tool rules files only reach the people using that tool. AGENTS.md reaches every agent."
      }), "\n", createVNode(_components.li, {
        children: "Copilot, Codex, Cursor and many others read AGENTS.md natively; Claude Code needs a symlink or an import line."
      }), "\n", createVNode(_components.li, {
        children: "AGENTS.md stops new drift. Existing drift needs its own cleanup, and critical rules need a CI check."
      }), "\n", createVNode(_components.li, {
        children: "Measure the savings on your own repo: count competing patterns and convention comments before and after."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-sprint",
      children: "The next sprint"
    }), "\n", createVNode(_components.p, {
      children: ["Two weeks later, the same three developers pick up the next feature: order notes for the rider. The repository now has an ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), ", a ", createVNode(_components.code, {
        children: "CLAUDE.md"
      }), " symlinked to it, and a CI check that fails if ", createVNode(_components.code, {
        children: "riverpod"
      }), " appears in ", createVNode(_components.code, {
        children: "pubspec.yaml"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Copilot, Cursor and Claude Code each build their part. All three reach for a Cubit. All three load order data through the existing ", createVNode(_components.code, {
        children: "GetOrderById"
      }), " use case."]
    }), "\n", createVNode(_components.p, {
      children: ["The pull request gets one comment about conventions, a missing ", createVNode(_components.code, {
        children: "const"
      }), ". The ", createVNode(_components.code, {
        children: "grep"
      }), " commands return one line each, and the favourites cleanup ticket is the only place Riverpod still appears."]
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

const url = "src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/agents-md-pain-points-workload-savings.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/agents-md-pain-points-workload-savings.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-pain-points-workload-savings/agents-md-pain-points-workload-savings.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
