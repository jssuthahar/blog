import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_hook_pretooluse_denies_domain_import_png__ = new Proxy({"src":"/_astro/copilot-hook-pretooluse-denies-domain-import.Rsephnq-.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/images/copilot-hook-pretooluse-denies-domain-import.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/images/copilot-hook-pretooluse-denies-domain-import.png");
							return target[name];
						}
					});

const __1___images_copilot_agent_session_hook_points_png__ = new Proxy({"src":"/_astro/copilot-agent-session-hook-points.DTp5g0Sm.png","width":1520,"height":1566,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/images/copilot-agent-session-hook-points.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/images/copilot-agent-session-hook-points.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "GitHub Copilot Hooks for Beginners: Why You Need Them and What You Can Build",
  "description": "A beginner GitHub Copilot Hooks tutorial: what a hook is, why an AI agent needs deterministic guardrails, and how to write your first one in ten minutes.",
  "publishedAt": "2026-05-29T00:00:00.000Z",
  "updatedAt": "2026-10-31T00:00:00.000Z",
  "cover": "./images/github-copilot-hooks-for-beginners-cover.png",
  "coverAlt": "Share banner headed GITHUB COPILOT · AGENTS.MD with the title \"Outside the model, so it cannot drift\" and the line \"A hook is a shell script at a fixed point in the session. Deterministic, every time.\" above the MSDEVBUILD wordmark and the author name. On the right, a three-step chain: a warn box reading \"Agent proposes a command\", probabilistic. usually right.; then a plain box reading \"Hook runs, outside the model\", same input, same answer, always; then a good box reading \"Blocked before it runs\", not reviewed after the fact.",
  "category": "copilot",
  "categories": ["ai", "engineering"],
  "tags": ["GitHub Copilot", "GitHub Copilot Hooks", "Copilot CLI", "Copilot agent", "AI coding safety", "preToolUse", "Deterministic guardrails", "Automation", "DevOps"],
  "seoTitle": "GitHub Copilot Hooks for Beginners",
  "highlight": "A GitHub Copilot hook is a small shell script that runs automatically at a fixed point in an agent session, outside the AI model. Because it runs outside the model, it is deterministic: it does exactly what you told it, every time. Instructions ask the AI nicely. Hooks enforce. The checks you must never skip belong in a hook, not in a polite request to a probabilistic model.",
  "series": "agents-md-instructions",
  "seriesOrder": 10,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What are GitHub Copilot hooks?",
    "a": "GitHub Copilot hooks are shell commands or scripts that run automatically at fixed points in a Copilot agent or Copilot CLI session: when the session starts, or before the agent runs a tool. They execute outside the model, so they are deterministic: they do exactly what you configured, every time."
  }, {
    "q": "Where do Copilot hooks live in a repo?",
    "a": "In a repository, hooks live in JSON files under `.github/hooks/` and apply whenever a Copilot agent runs there. Copilot CLI also reads files in `~/.copilot/hooks/` and a \"hooks\" key in `~/.copilot/settings.json` or `.github/copilot/settings.json`. It is an evolving feature, so confirm the path against current GitHub docs."
  }, {
    "q": "What can a hook do that instructions can't?",
    "a": "Instructions are advisory: they guide a probabilistic model that may or may not follow them. A hook is deterministic code that runs every time, so it can hard-enforce a rule, block a dangerous command before it runs, log every prompt, or run a formatter after every edit. If a check must never be skipped, it belongs in a hook."
  }, {
    "q": "Can a hook block the agent from running a command?",
    "a": "Yes. The preToolUse hook runs before the agent uses a tool such as bash or edit, and it can approve or deny that tool call. That is what makes it the most powerful event: you can block a destructive command like a recursive delete or a force-push before it ever executes, no matter what the model decided to do."
  }, {
    "q": "Do I need to be an expert to write a Copilot hook?",
    "a": "No. Your first hook can be a single line that appends a log entry when a session starts. If you can write a basic shell command and a small JSON file, you can write a useful hook today. Start with a logging hook to learn the shape, then graduate to a preToolUse guard once you are comfortable."
  }, {
    "q": "What is the difference between a Copilot hook and a git pre-commit hook?",
    "a": "A git pre-commit hook runs when a person or an agent commits. A Copilot preToolUse hook runs earlier, before the agent executes any tool such as a bash command, so it can stop a bad command before it runs. The strongest setup has the Copilot hook call the same script as the git hook, so the rule exists once."
  }],
  "quiz": [{
    "q": "What makes a GitHub Copilot hook different from an instruction?",
    "options": ["A hook runs outside the model as deterministic code, so it does the same thing every time", "Hooks are written in YAML", "Hooks are only read by Copilot CLI", "Hooks cost more tokens"],
    "answer": "A",
    "explain": "Instructions ask a probabilistic model to follow a rule. A hook enforces it. If skipping a check even once would cause real harm, the check belongs in a hook.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "Which hook event can stop the agent from running a command?",
    "options": ["sessionStart", "postToolUse", "agentStop", "preToolUse"],
    "answer": "D",
    "explain": "preToolUse runs before the agent uses a tool and can approve or deny the call. Every other event observes or reacts. In the app, it blocks a commit that adds a Flutter import to lib/domain.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "How should a preToolUse script deny a call so the agent can fix the cause?",
    "options": ["Exit 0 and print an error to stderr", "Exit 1 with no output", "Exit 2 and print JSON with permissionDecision deny and a reason on stdout", "Delete the agent's working file"],
    "answer": "C",
    "explain": "Exit 0 with no output allows the call. Any other non-zero exit also denies, but the agent only sees a generic 'hook errored' message and has nothing to act on.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "A teammate makes the preToolUse hook run the full test suite before every bash command. What is wrong with that?",
    "options": ["Hooks can't run tests", "Tests always fail inside hooks", "It disables the git hook", "Slow work in a hook stalls the agent on every command; keep hooks to fast local checks such as a grep"],
    "answer": "D",
    "explain": "Hooks should be fast and deterministic. A grep for a forbidden import is fine. A full test suite belongs in CI or a pre-commit step.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "The git pre-commit hook and the Copilot hook each keep their own copy of the domain rule. How does the app avoid them drifting apart?",
    "options": ["It deletes the git hook", "Both hooks call the same guard script, so the rule exists once", "It copies the rule into AGENTS.md", "It runs the hooks in CI only"],
    "answer": "B",
    "explain": "guard-commit.sh runs the same checks as the git pre-commit hook. If two copies exist and someone updates only one, the rules disagree.",
    "exam": "AZ-400",
    "skill": "Design and implement a source control strategy"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-cleanup-task-two-ways-it-could-end",
    "text": "One cleanup task, two ways it could end"
  }, {
    "depth": 2,
    "slug": "the-command-the-hook-runs",
    "text": "The command the hook runs"
  }, {
    "depth": 2,
    "slug": "what-is-a-github-copilot-hook-in-plain-words",
    "text": "What is a GitHub Copilot hook, in plain words?"
  }, {
    "depth": 2,
    "slug": "why-do-beginners-need-hooks-at-all",
    "text": "Why do beginners need hooks at all?"
  }, {
    "depth": 2,
    "slug": "when-can-a-hook-run-the-copilot-agent-lifecycle",
    "text": "When can a hook run? The Copilot agent lifecycle"
  }, {
    "depth": 2,
    "slug": "your-first-hook-step-by-step",
    "text": "Your first hook, step by step"
  }, {
    "depth": 3,
    "slug": "where-the-hook-lives",
    "text": "Where the hook lives"
  }, {
    "depth": 3,
    "slug": "the-minimal-json-shape",
    "text": "The minimal JSON shape"
  }, {
    "depth": 2,
    "slug": "examples-of-hooks-you-can-build",
    "text": "Examples of hooks you can build"
  }, {
    "depth": 3,
    "slug": "the-safety-hook-block-a-dangerous-command",
    "text": "The safety hook: block a dangerous command"
  }, {
    "depth": 3,
    "slug": "the-audit-hook-log-every-prompt",
    "text": "The audit hook: log every prompt"
  }, {
    "depth": 2,
    "slug": "hooks-vs-instructions-vs-skills-which-layer-do-i-reach-for",
    "text": "Hooks vs Instructions vs Skills: which layer do I reach for?"
  }, {
    "depth": 2,
    "slug": "beginner-mistakes-dos-and-donts",
    "text": "Beginner mistakes: do’s and don’ts"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-a-hook",
    "text": "How efficient is a hook?"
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
    "slug": "the-next-cleanup-task",
    "text": "The next cleanup task"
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
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: "A GitHub Copilot hook is a small shell script that runs automatically at a fixed point in an agent session, outside the AI model, so it does exactly what you told it every time. Instructions ask the model to follow a rule; a hook enforces it. This is a beginner’s guide to why you need hooks and how to write your first one in about ten minutes, shown on a real hook from a real repository."
    }), "\n", createVNode(_components.p, {
      children: ["Picture a Copilot agent working in the MSDevBuild Eats food delivery app on a small cleanup task. It is doing well. Then it decides an entity in ", createVNode(_components.code, {
        children: "lib/domain"
      }), " would be tidier with ", createVNode(_components.code, {
        children: "@immutable"
      }), ", adds ", createVNode(_components.code, {
        children: "import 'package:flutter/foundation.dart';"
      }), " to get it, and asks to run ", createVNode(_components.code, {
        children: "git commit"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["That one import breaks the app’s most important rule: ", createVNode(_components.code, {
        children: "lib/domain"
      }), " is pure Dart and never imports Flutter. The rule is in ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), ". The rule is in ", createVNode(_components.code, {
        children: "copilot-instructions.md"
      }), ". The model read both, and on this task it weighed them against a tidy annotation and moved on."]
    }), "\n", createVNode(_components.p, {
      children: ["In this repository, the commit never happens. A ", createVNode(_components.code, {
        children: "preToolUse"
      }), " hook runs before the agent’s bash command, finds the import, prints why, and denies the call. The agent reads the reason and removes the import."]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: ["One caveat up front: Copilot hooks are an evolving feature. Parts of it have moved between preview and general availability, and the exact config keys can shift, and differ between Copilot CLI and the cloud agent. Before you rely on a hook in a real repo, confirm the syntax against the current ", createVNode(_components.a, {
          href: "https://docs.github.com/en/copilot",
          children: "GitHub Copilot documentation"
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["If custom instructions and Skills are new to you, start with ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "why Copilot Skills exist"
      }), ". This article is also the practical follow-through on ", createVNode(_components.a, {
        href: "/blog/github-copilot-automate-code-review-limits/",
        children: "the limits of AI code review"
      }), ": the checks you must never skip do not belong in a polite request to the AI. They belong in a hook."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A real hook, in a real repo",
      children: createVNode(_components.p, {
        children: ["The hook in this scenario is committed in the food delivery app: ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/hooks/copilot-hooks.json",
          children: createVNode(_components.code, {
            children: ".github/hooks/copilot-hooks.json"
          })
        }), " wires a ", createVNode(_components.code, {
          children: "preToolUse"
        }), " hook to ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/hooks/scripts/guard-commit.sh",
          children: createVNode(_components.code, {
            children: ".github/hooks/scripts/guard-commit.sh"
          })
        }), ". The script runs the same checks as the repository’s git ", createVNode(_components.code, {
          children: "pre-commit"
        }), " hook, so the rule exists once, not twice."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "one-cleanup-task-two-ways-it-could-end",
      children: "One cleanup task, two ways it could end"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Step"
          }), createVNode(_components.th, {
            children: "Instructions only"
          }), createVNode(_components.th, {
            children: "With the preToolUse hook"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: ["The agent adds ", createVNode(_components.code, {
              children: "package:flutter/foundation.dart"
            }), " to an entity"]
          }), createVNode(_components.td, {
            children: "The same"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: ["It asks to run ", createVNode(_components.code, {
              children: "git commit"
            })]
          }), createVNode(_components.td, {
            children: ["It asks to run ", createVNode(_components.code, {
              children: "git commit"
            }), "; the hook runs first"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "The commit goes through"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "guard-commit.sh"
            }), " greps ", createVNode(_components.code, {
              children: "lib/domain"
            }), ", finds the import, exits 2"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "4"
          }), createVNode(_components.td, {
            children: "The push triggers CI; the dependency rule fails twenty minutes later"
          }), createVNode(_components.td, {
            children: "The denial reaches the agent with its reason, and the agent fixes it"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-command-the-hook-runs",
      children: "The command the hook runs"
    }), "\n", createVNode(_components.p, {
      children: "The heart of the app’s hook is one line anybody can run by hand:"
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
        children: createVNode(_components.span, {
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
            children: " -rn"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"package:flutter/\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/domain/"
          })]
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "On the clean repository it prints nothing and the hook allows the command. With the agent’s import added, it finds the offending line, and the script turns that into a denial with a reason attached:"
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
            children: "# from .github/hooks/scripts/guard-commit.sh"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "deny"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "() {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  printf"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '{\"permissionDecision\":\"deny\",\"permissionDecisionReason\":\"%s\"}\\n'"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \""
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "$1"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 2"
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
            children: "if"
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
            children: " -rn"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"package:flutter/\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/domain/"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " >&2"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " 2>"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "/dev/null"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "  deny"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"lib/domain must stay pure Dart. Remove the package:flutter import before running another command.\""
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
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Try it yourself: clone the app, add a Flutter import to any file in ", createVNode(_components.code, {
        children: "lib/domain/entities/"
      }), ", and run ", createVNode(_components.code, {
        children: "bash .github/hooks/scripts/guard-commit.sh; echo \"exit $?\""
      }), ". You get the JSON denial and ", createVNode(_components.code, {
        children: "exit 2"
      }), ". Remove the import and you get no output and ", createVNode(_components.code, {
        children: "exit 0"
      }), "."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side for the same agent mistake. On the left, instructions only, where the rule is a request the model may drop: step 1, the agent adds a Flutter import for @immutable in lib/domain/entities; step 2, AGENTS.md says pure Dart, and the model weighed it and moved on; step 3, the agent runs git commit and nothing stands in the way; step 4, CI fails twenty minutes later, after the push. The red outcome: the rule held only when the model remembered. On the right, a preToolUse hook, where the rule is code that runs every time: step 1, the agent adds a Flutter import, the same mistake; step 2, the agent asks to run a bash command and the hook runs first; step 3, guard-commit.sh greps lib/domain, finds package:flutter, and exits 2; step 4, denied with the reason, and the agent fixes the import. The green outcome: caught before the commit, every time.",
          src: __0___images_copilot_hook_pretooluse_denies_domain_import_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same mistake, with and without a hook. The model made the same choice both times; only one repository could refuse it."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-hooks-deny-before-it-runs']
    }), "\n", createVNode(_components.h2, {
      id: "what-is-a-github-copilot-hook-in-plain-words",
      children: "What is a GitHub Copilot hook, in plain words?"
    }), "\n", createVNode(_components.p, {
      children: "A GitHub Copilot hook is a small script that runs automatically at a specific moment in the agent’s work, and it runs outside the AI model."
    }), "\n", createVNode(_components.p, {
      children: "That last part is the whole idea. When you chat with a Copilot agent, the model is guessing the next best action based on probability. It is brilliant, but it is not guaranteed. Ask it the same thing twice and you might get two different answers. That is fine for writing code. It is not fine for a rule like “never delete files outside the build folder”."
    }), "\n", createVNode(_components.p, {
      children: "A hook is the opposite. It is plain code that you wrote. It runs every time, and it does exactly what you told it. No guessing."
    }), "\n", createVNode(_components.p, {
      children: "Here is the analogy I use with beginners. Think of an airport security checkpoint. The passengers (the AI’s ideas) can be anything. Some are fine, some are not. The checkpoint (the hook) does not negotiate. It has one fixed rule, it applies that rule to everyone, and it does the same thing every single time. The AI is the creative traveller. The hook is the guard who follows the rulebook."
    }), "\n", createVNode(_components.p, {
      children: "In short: the model is probabilistic and creative. The hook is deterministic and boring. You want both, doing the jobs they are each good at."
    }), "\n", createVNode(_components.h2, {
      id: "why-do-beginners-need-hooks-at-all",
      children: "Why do beginners need hooks at all?"
    }), "\n", createVNode(_components.p, {
      children: "The honest answer: because the AI is probabilistic, and some things in your project must not be left to chance. A hook is the deterministic guardrail you control. Here are the five reasons that matter most when you are starting out."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Safety."
        }), " The AI can suggest a destructive command. A ", createVNode(_components.code, {
          children: "preToolUse"
        }), " hook can inspect that command and deny it before it runs. A recursive delete on a mistyped path, or a Flutter import in the domain layer, stopped before it runs."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Consistency."
        }), " You want every AI-written file to pass the formatter and the linter. A hook can run the formatter after each edit, so nobody has to remember."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Auditing."
        }), " For a team or anything with compliance rules, you often need a record of what the AI did and why. A hook can log every prompt and every tool call to a file. No trust required, because it is a fact on disk."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Setup and teardown."
        }), " A hook can prepare the environment when a session starts (check the branch, warm a cache) and clean it up when the session ends (delete temp files, archive logs)."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Control without changing the agent."
        }), " You cannot rewrite how Copilot’s model thinks. You can wrap it in hooks. Same agent, your rules."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "This is the point from the code review article, made concrete: an advisory instruction is a request the model may drop. A hook is enforcement that runs no matter what the model decided. If skipping a check would be a real problem, that check is a hook."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Gated pipeline of a Copilot agent session. You give the agent a task, then a hook runs before the session starts to load context and check the branch is clean. The agent proposes a command, described as probabilistic and usually but not always right. A second hook runs before the tool executes, deterministic and giving the same answer every time, and a blocked command never executes. The command then runs, a third hook runs after the session ends to format, lint, test and log, and the result is a change you can review.",
          src: __1___images_copilot_agent_session_hook_points_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the three points a hook can run, and the one that actually blocks."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "when-can-a-hook-run-the-copilot-agent-lifecycle",
      children: "When can a hook run? The Copilot agent lifecycle"
    }), "\n", createVNode(_components.p, {
      children: ["A hook is only useful if you know ", createVNode(_components.em, {
        children: "when"
      }), " it fires. Copilot gives you a set of lifecycle events, and each one is a moment where your script can run. Here is a session as a timeline:"]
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
            children: " session begins"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ┌─────────────┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " │ sessionStart│   init environment, log start, validate project state"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " └─────────────┘"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ┌────────────────────┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " │ userPromptSubmitted│   log the prompt for audit / usage analysis"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " └────────────────────┘"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ┌─────────────┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " │  preToolUse │   ★ APPROVE or DENY the tool (e.g. block a bad command)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " └─────────────┘"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   [ the tool actually runs: bash, edit, view, ... ]"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ┌─────────────┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " │ postToolUse │   after the tool ran (e.g. run the formatter on the edit)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " └─────────────┘"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ┌─────────────┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " │  agentStop  │   the agent finished its response"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " └─────────────┘"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      │"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      ▼"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " ┌─────────────┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " │ sessionEnd  │   cleanup temp files, archive logs, send a notification"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: " └─────────────┘"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Two more events sit off the main line: ", createVNode(_components.code, {
        children: "preCompact"
      }), " runs before Copilot compacts the conversation context to save room, and ", createVNode(_components.code, {
        children: "errorOccurred"
      }), " runs when a recoverable error happens. You will not need those on day one."]
    }), "\n", createVNode(_components.p, {
      children: "Here is each event with a one-line “use it for” so you can scan and remember:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Event"
          }), createVNode(_components.th, {
            children: "Fires when"
          }), createVNode(_components.th, {
            children: "Use it for"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "sessionStart"
            })
          }), createVNode(_components.td, {
            children: "A session begins or resumes"
          }), createVNode(_components.td, {
            children: "Init the environment, log the start, validate project state"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "userPromptSubmitted"
            })
          }), createVNode(_components.td, {
            children: "You submit a prompt"
          }), createVNode(_components.td, {
            children: "Log the request for auditing and usage analysis"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "preToolUse"
            })
          }), createVNode(_components.td, {
            children: "Before the agent uses a tool"
          }), createVNode(_components.td, {
            children: [createVNode(_components.strong, {
              children: "Approve or deny"
            }), " the tool — block dangerous actions"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "postToolUse"
            })
          }), createVNode(_components.td, {
            children: "After a tool runs"
          }), createVNode(_components.td, {
            children: "Run a formatter, run tests, react to the result"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "agentStop"
            })
          }), createVNode(_components.td, {
            children: "The agent finishes its response"
          }), createVNode(_components.td, {
            children: "Final gate before it hands back to you"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "sessionEnd"
            })
          }), createVNode(_components.td, {
            children: "The session completes or ends"
          }), createVNode(_components.td, {
            children: "Cleanup temp resources, archive reports, notify a channel"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "preCompact"
            })
          }), createVNode(_components.td, {
            children: "Before context is compacted"
          }), createVNode(_components.td, {
            children: "Preserve or snapshot state you care about"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "errorOccurred"
            })
          }), createVNode(_components.td, {
            children: "A recoverable error happens"
          }), createVNode(_components.td, {
            children: "Log the error, alert, or record context"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The one to remember is ", createVNode(_components.code, {
        children: "preToolUse"
      }), ". It is the only event that can stop the agent. Every other event observes or reacts; ", createVNode(_components.code, {
        children: "preToolUse"
      }), " decides."]
    }), "\n", createVNode(_components.h2, {
      id: "your-first-hook-step-by-step",
      children: "Your first hook, step by step"
    }), "\n", createVNode(_components.p, {
      children: ["Now to a working hook of your own. We will start with the safest possible one: a ", createVNode(_components.code, {
        children: "sessionStart"
      }), " hook that just writes a line to a log. It cannot break anything, and it teaches you the shape."]
    }), "\n", createVNode(_components.h3, {
      id: "where-the-hook-lives",
      children: "Where the hook lives"
    }), "\n", createVNode(_components.p, {
      children: ["In a repository, hooks live in JSON files under ", createVNode(_components.code, {
        children: ".github/hooks/"
      }), ". Any hook file you put there applies whenever a Copilot agent runs in that repo. So create the folder and a file:"]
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
            children: "your-repo/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└── .github/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    └── hooks/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "        └── session-log.json"
          })
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "the-minimal-json-shape",
      children: "The minimal JSON shape"
    }), "\n", createVNode(_components.p, {
      children: ["Every hook file needs two things: a ", createVNode(_components.code, {
        children: "version"
      }), " field set to ", createVNode(_components.code, {
        children: "1"
      }), ", and a ", createVNode(_components.code, {
        children: "hooks"
      }), " object. Inside ", createVNode(_components.code, {
        children: "hooks"
      }), ", you add an array keyed by the event name. Here is the complete, copy-pasteable first hook:"]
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
            children: "    \"sessionStart\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          })]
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"command\""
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
            children: "\"echo "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "[$(date -u +%FT%TZ)] Copilot session started"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " >> .copilot-session.log\""
          })]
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
      children: "That is a real, working hook. Every part matters, because understanding these four things is 90% of hooks."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "\"version\": 1"
        }), ": the format version. It must be present and set to ", createVNode(_components.code, {
          children: "1"
        }), ". Think of it as telling Copilot which rulebook to read."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "\"hooks\""
        }), ": the container object. Everything else lives inside it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "\"sessionStart\""
        }), ": the event name. It is an ", createVNode(_components.strong, {
          children: "array"
        }), ", because you can attach more than one hook to the same event. They run in order."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "\"command\""
        }), ": the shell command that runs. Here it appends a timestamped line to ", createVNode(_components.code, {
          children: ".copilot-session.log"
        }), ". The ", createVNode(_components.code, {
          children: "$(date -u ...)"
        }), " gives you a UTC timestamp so the log is sortable."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Start your next Copilot agent session in that repo, and a line appears in ", createVNode(_components.code, {
        children: ".copilot-session.log"
      }), ". That is it. You wrote a hook."]
    }), "\n", createVNode(_components.p, {
      children: ["One beginner tip from experience: add ", createVNode(_components.code, {
        children: ".copilot-session.log"
      }), " to your ", createVNode(_components.code, {
        children: ".gitignore"
      }), " unless you actually want the log committed. I have seen a first hook accidentally turn every session into a noisy commit."]
    }), "\n", createVNode(_components.h2, {
      id: "examples-of-hooks-you-can-build",
      children: "Examples of hooks you can build"
    }), "\n", createVNode(_components.p, {
      children: "Once the shape clicks, the question becomes “what should I build?” Here is a practical menu. Scan the table first, then I will show two fuller snippets."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Event"
          }), createVNode(_components.th, {
            children: "Example hook"
          }), createVNode(_components.th, {
            children: "Why you’d build it"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "preToolUse"
            })
          }), createVNode(_components.td, {
            children: ["Deny ", createVNode(_components.code, {
              children: "rm -rf"
            }), ", force-push, or writes outside allowed paths"]
          }), createVNode(_components.td, {
            children: "Safety — stop a destructive command before it runs"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "postToolUse"
            })
          }), createVNode(_components.td, {
            children: "Run the formatter/linter after an edit"
          }), createVNode(_components.td, {
            children: "Consistency — AI code matches team style automatically"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "userPromptSubmitted"
            })
          }), createVNode(_components.td, {
            children: "Append prompt + time + user to an audit file"
          }), createVNode(_components.td, {
            children: "Compliance and usage analysis"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "sessionStart"
            })
          }), createVNode(_components.td, {
            children: "Check the branch, deps, and that no secrets are staged"
          }), createVNode(_components.td, {
            children: "Catch a bad starting state early"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "sessionEnd"
            })
          }), createVNode(_components.td, {
            children: "Archive the session log, ping a Slack/Teams channel"
          }), createVNode(_components.td, {
            children: "Record-keeping and team visibility"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "preToolUse"
            }), " (on commit)"]
          }), createVNode(_components.td, {
            children: "Run tests before letting a commit through"
          }), createVNode(_components.td, {
            children: "Deterministic quality gate"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h3, {
      id: "the-safety-hook-block-a-dangerous-command",
      children: "The safety hook: block a dangerous command"
    }), "\n", createVNode(_components.p, {
      children: ["This is the general form of the app’s guard. A ", createVNode(_components.code, {
        children: "preToolUse"
      }), " hook can inspect what the agent is about to run and deny it. Copilot passes the tool call to your script as JSON on stdin, with fields including ", createVNode(_components.code, {
        children: "toolName"
      }), " and ", createVNode(_components.code, {
        children: "toolArgs"
      }), ", so your script reads the proposed command and answers with a decision. Field names can change, so check the docs for your Copilot surface."]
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"command\""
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
            children: "\".github/hooks/deny-dangerous.sh\""
          })]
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
      children: "And the script it points to:"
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
            children: "# .github/hooks/deny-dangerous.sh"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# Reads the proposed tool input and denies obviously destructive commands."
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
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
            children: "   # the tool call payload Copilot passes on stdin"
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
            children: "# Exit 2 denies the call. The JSON gives the agent a reason it can act on."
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " echo"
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
            children: " -Eq"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'rm[[:space:]]+-rf|git[[:space:]]+push[[:space:]]+--force|:>[[:space:]]*/'"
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
            children: " '{\"permissionDecision\":\"deny\",\"permissionDecisionReason\":\"Destructive command denied by hook policy.\"}'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 2"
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
          class: "line"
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
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "   # zero = allow the tool to run"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The parts that matter: exit ", createVNode(_components.code, {
        children: "0"
      }), " with no output allows the command, and exit ", createVNode(_components.code, {
        children: "2"
      }), " denies it. Copilot reads stdout as the hook’s decision, so the reason goes there as JSON and anything meant for a person goes to stderr. Any other non-zero exit also denies, but the agent only gets a generic “hook errored” message and has nothing to fix. And keep the rule simple and readable, because a guard you cannot read is a guard you will eventually disable."]
    }), "\n", createVNode(_components.p, {
      children: "A common mistake here: writing an over-clever regex that also blocks harmless commands. If your guard cries wolf, people turn it off, and then it protects nobody. Start narrow. Block the two or three commands you truly never want, and widen only when you have a real reason. To harden it for production, keep the deny list in a small config the team reviews, and log every block so you can tune the rules from real data."
    }), "\n", createVNode(_components.h3, {
      id: "the-audit-hook-log-every-prompt",
      children: "The audit hook: log every prompt"
    }), "\n", createVNode(_components.p, {
      children: ["For teams, this one earns its keep fast. A ", createVNode(_components.code, {
        children: "userPromptSubmitted"
      }), " hook records what people asked the AI to do."]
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"command\""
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
            children: "\"jq -r --arg user "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "${USER:-unknown}"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '[.timestamp, $user, .prompt] | @tsv' >> .github/hooks/audit.tsv\""
          })]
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
      children: ["It writes a tab-separated line: the timestamp in Unix milliseconds, the user, and the prompt. Copilot passes the prompt as the ", createVNode(_components.code, {
        children: "prompt"
      }), " field in the JSON on stdin, and ", createVNode(_components.code, {
        children: "jq"
      }), " pulls it out, so ", createVNode(_components.code, {
        children: "jq"
      }), " has to be installed wherever the hook runs. Now you have a factual record of AI usage. Not a guess, not a “I think someone asked it to refactor auth”, a log. For anything touching compliance, that record is the difference between “we believe” and “we can show you”."]
    }), "\n", createVNode(_components.p, {
      children: "One production note: an audit log can contain sensitive text people typed into prompts. Treat that file like any other sensitive artifact. Restrict who can read it, and never commit it to a public repo."
    }), "\n", createVNode(_components.h2, {
      id: "hooks-vs-instructions-vs-skills-which-layer-do-i-reach-for",
      children: "Hooks vs Instructions vs Skills: which layer do I reach for?"
    }), "\n", createVNode(_components.p, {
      children: "Beginners get these three confused, so here is the clean split. Copilot gives you layers, and each does a different job:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Layer"
          }), createVNode(_components.th, {
            children: "What it is"
          }), createVNode(_components.th, {
            children: "When you reach for it"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Instructions"
            })
          }), createVNode(_components.td, {
            children: "Advisory guidance in plain language"
          }), createVNode(_components.td, {
            children: "You want to shape the AI’s default behaviour and tone"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Skills"
            })
          }), createVNode(_components.td, {
            children: "A reusable, packaged method the agent can invoke"
          }), createVNode(_components.td, {
            children: "You have a repeatable task with a known-good recipe"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Hooks"
            })
          }), createVNode(_components.td, {
            children: "Deterministic code that runs outside the model"
          }), createVNode(_components.td, {
            children: ["You must ", createVNode(_components.strong, {
              children: "enforce"
            }), " a rule that can never be skipped"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The mental test is one question: ", createVNode(_components.em, {
        children: "can this rule be occasionally ignored without harm?"
      }), " If yes, an instruction is fine. If no (skipping it once means a deleted folder, a broken build, or a missing audit trail), it is a hook. Instructions ask. Hooks enforce."]
    }), "\n", createVNode(_components.p, {
      children: ["For the deeper story on Skills, ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "why Copilot Skills exist"
      }), " covers where that layer fits. Here, just remember: hooks are the layer that does not negotiate."]
    }), "\n", createVNode(_components.h2, {
      id: "beginner-mistakes-dos-and-donts",
      children: "Beginner mistakes: do’s and don’ts"
    }), "\n", createVNode(_components.p, {
      children: "The potholes people hit with their first hooks:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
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
            children: "Keep hooks fast and deterministic"
          }), createVNode(_components.td, {
            children: "Put slow or network-heavy work in a hook — it stalls the agent"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Fail loud, and give the agent the reason in the deny JSON"
          }), createVNode(_components.td, {
            children: "Swallow errors silently, so a broken guard looks like a passing one"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Version hooks in the repo (", createVNode(_components.code, {
              children: ".github/hooks/"
            }), ")"]
          }), createVNode(_components.td, {
            children: "Keep them only on your machine, where teammates never get them"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Start with logging, then graduate to blocking"
          }), createVNode(_components.td, {
            children: "Block everything on day one and frustrate the whole team"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Keep secrets out; read them from the environment"
          }), createVNode(_components.td, {
            children: "Hardcode a token or key inside a hook script"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The one I feel strongest about is ", createVNode(_components.em, {
        children: "start with logging before blocking"
      }), ". When you begin by logging, you learn what the agent actually does before you decide what to forbid. Half the rules people think they need turn out to be unnecessary, and the other half turn out to need a slightly different shape than they guessed. Watch first, then enforce."]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-a-hook",
      children: "How efficient is a hook?"
    }), "\n", createVNode(_components.p, {
      children: "A hook costs milliseconds of shell time and no tokens at all, because it runs outside the model. What it saves depends on how late the mistake would otherwise have been caught."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Where the Flutter import is caught"
          }), createVNode(_components.th, {
            children: "Cost"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "By the preToolUse hook, before the command runs"
          }), createVNode(_components.td, {
            children: "a few milliseconds; the agent fixes it in the same session"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "By the git pre-commit hook"
          }), createVNode(_components.td, {
            children: "seconds, if the developer has hooks installed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "By CI after the push"
          }), createVNode(_components.td, {
            children: "a pipeline run, about twenty minutes, and a context switch"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "By a reviewer"
          }), createVNode(_components.td, {
            children: "review time, and only if they notice"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "In production"
          }), createVNode(_components.td, {
            children: "a layering break that makes the domain untestable without Flutter"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "a rule enforced in a hook costs the same on the millionth run as the first, and it never forgets"
      }), ". An instruction costs tokens on every request and works most of the time."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“We already have a git pre-commit hook. Why a Copilot hook too?”"
        }), " Because an agent can run many commands before it commits, and not every developer installs git hooks. The Copilot hook runs the same script earlier."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Won’t the agent just work around a denial?”"
        }), " It reads the reason and usually fixes the cause. If it tries a different command, the hook runs again."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What should the first hook be?”"
        }), " A logging hook, to learn what the agent actually does. Then one ", createVNode(_components.code, {
          children: "preToolUse"
        }), " guard for the rule that hurts most."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we stop hooks slowing the agent down?”"
        }), " Keep them to fast, local checks. A ", createVNode(_components.code, {
          children: "grep"
        }), " is fine; a full test suite on every command is not."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Where does the rule live?”"
        }), " Once, in a script both the Copilot hook and the git hook call."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Add a ", createVNode(_components.code, {
          children: "sessionStart"
        }), " logging hook and read the log after a week."]
      }), "\n", createVNode(_components.li, {
        children: "Pick the one rule a broken build would cost you most for, and write it as a script that exits 2 with a reason."
      }), "\n", createVNode(_components.li, {
        children: ["Wire that script to ", createVNode(_components.code, {
          children: "preToolUse"
        }), ", and to your git ", createVNode(_components.code, {
          children: "pre-commit"
        }), " hook too."]
      }), "\n", createVNode(_components.li, {
        children: "Keep the denial message specific enough that the agent can fix the cause."
      }), "\n", createVNode(_components.li, {
        children: "Confirm the hook JSON keys against the current GitHub docs for your Copilot surface."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["A GitHub Copilot hook is a shell script that runs automatically at a lifecycle point in an agent session, ", createVNode(_components.strong, {
          children: "outside"
        }), " the model, so it is deterministic."]
      }), "\n", createVNode(_components.li, {
        children: ["Hooks live in ", createVNode(_components.code, {
          children: ".github/hooks/*.json"
        }), " in a repo (also in Copilot CLI config), with ", createVNode(_components.code, {
          children: "version: 1"
        }), " and a ", createVNode(_components.code, {
          children: "hooks"
        }), " object keyed by event name."]
      }), "\n", createVNode(_components.li, {
        children: ["The lifecycle: ", createVNode(_components.code, {
          children: "sessionStart"
        }), " → ", createVNode(_components.code, {
          children: "userPromptSubmitted"
        }), " → ", createVNode(_components.code, {
          children: "preToolUse"
        }), " → tool runs → ", createVNode(_components.code, {
          children: "postToolUse"
        }), " → ", createVNode(_components.code, {
          children: "agentStop"
        }), " → ", createVNode(_components.code, {
          children: "sessionEnd"
        }), ", plus ", createVNode(_components.code, {
          children: "preCompact"
        }), " and ", createVNode(_components.code, {
          children: "errorOccurred"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "preToolUse"
        }), " is the powerful one: it can approve or ", createVNode(_components.strong, {
          children: "deny"
        }), " a tool call, so it can block dangerous commands before they run."]
      }), "\n", createVNode(_components.li, {
        children: "Use hooks for safety, consistency, auditing, and setup/teardown: the checks that must never be skipped."
      }), "\n", createVNode(_components.li, {
        children: ["Start with a logging hook, then graduate to a ", createVNode(_components.code, {
          children: "preToolUse"
        }), " guard. It is an evolving feature, so confirm syntax against current GitHub docs."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-cleanup-task",
      children: "The next cleanup task"
    }), "\n", createVNode(_components.p, {
      children: ["A week later, an agent in the same repository is asked to “move the price formatting helper somewhere shared”. It picks ", createVNode(_components.code, {
        children: "lib/domain/"
      }), ", because the helper has no state. The helper also picks a text colour from the theme, so it imports ", createVNode(_components.code, {
        children: "package:flutter/material.dart"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["The agent asks to run ", createVNode(_components.code, {
        children: "flutter test"
      }), ". The hook runs first, the ", createVNode(_components.code, {
        children: "grep"
      }), " finds the import, and the reply is the same two lines as before: denied, and why. The agent moves the helper to ", createVNode(_components.code, {
        children: "lib/core/utils/"
      }), " instead and runs the tests again. They pass."]
    }), "\n", createVNode(_components.p, {
      children: "Nobody on the team saw it happen. That is the point."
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

const url = "src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/github-copilot-hooks-for-beginners.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/github-copilot-hooks-for-beginners.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-hooks-for-beginners/github-copilot-hooks-for-beginners.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
