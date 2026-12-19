import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_five_agents_no_gates_confident_chaos_png__ = new Proxy({"src":"/_astro/copilot-five-agents-no-gates-confident-chaos.4TyB5Vbu.png","width":1218,"height":1578,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/images/copilot-five-agents-no-gates-confident-chaos.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/images/copilot-five-agents-no-gates-confident-chaos.png");
							return target[name];
						}
					});

const __1___images_copilot_handoff_vs_subagent_human_in_the_loop_png__ = new Proxy({"src":"/_astro/copilot-handoff-vs-subagent-human-in-the-loop.BtnMpmbO.png","width":1778,"height":1098,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/images/copilot-handoff-vs-subagent-human-in-the-loop.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/images/copilot-handoff-vs-subagent-human-in-the-loop.png");
							return target[name];
						}
					});

const __2___images_copilot_multi_agent_orchestrator_pipeline_gates_png__ = new Proxy({"src":"/_astro/copilot-multi-agent-orchestrator-pipeline-gates.Ddl8iFHh.png","width":1290,"height":1986,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/images/copilot-multi-agent-orchestrator-pipeline-gates.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/images/copilot-multi-agent-orchestrator-pipeline-gates.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Designing a Multi-Agent GitHub Copilot Orchestrator for Legacy Teams (Honestly)",
  "description": "How to design a GitHub Copilot multi-agent orchestrator for a legacy team: narrow roles, least-privilege tools, handoffs, hooks, CI gates and sign-off.",
  "publishedAt": "2026-10-31T00:00:00.000Z",
  "updatedAt": "2026-10-31T00:00:00.000Z",
  "cover": "./images/github-copilot-multi-agent-orchestrator-legacy-teams-cover.png",
  "coverAlt": "Share banner headed GITHUB COPILOT · LEGACY MODERNIZATION with the title \"Five agents ran. Nobody owned it.\" and the line \"An orchestrator is a design you own: narrow roles, real gates, your name on it.\" above the MSDEVBUILD wordmark and the author name. On the right, a three-step chain: a grey box reading \"Agents do the work\", one job each, least-privilege tools; an arrow labelled send: false to an amber box reading \"Hooks and CI enforce\", same input, same answer, every time; then an arrow labelled then you decide to a green box reading \"You own what ships\", a person signs off, by name.",
  "category": "copilot",
  "categories": ["ai", "architecture"],
  "tags": ["GitHub Copilot multi-agent", "Copilot orchestrator", "GitHub Copilot custom agents", "Multi-agent AI development", "GitHub Copilot agent handoffs", "GitHub Copilot subagents", "Enterprise Copilot workflow", "Agent orchestration pattern", "GitHub Copilot Hooks", "Legacy modernization"],
  "seoTitle": "GitHub Copilot Multi-Agent Orchestrator",
  "highlight": "A GitHub Copilot multi-agent setup is separation of concerns for AI, not a self-running team. Give each agent one job and only the tools that job needs, let a read-only orchestrator plan the order, and put a gate between phases that change code. Hooks and CI enforce the rules, and a named person signs off. Copilot gives you the parts. The design, and the accountability, stay with you.",
  "series": "legacy-modernization",
  "seriesOrder": 5,
  "featured": false,
  "draft": false,
  "faq": [{
    "q": "What is a GitHub Copilot multi-agent orchestrator?",
    "a": "It is a custom agent that plans a change and routes each phase to a narrow specialist, such as a tester or a security reviewer. A good one is read-only: it sequences the work and asks a person to approve each phase, but it never edits code itself."
  }, {
    "q": "Can GitHub Copilot agents work autonomously as a team?",
    "a": "Partly. A coordinator with the agent tool can run subagents with no person between steps, and a handoff with send: true submits itself. Copilot will run that chain, but it will not own the result, so keep a human gate before anything that changes code."
  }, {
    "q": "How do GitHub Copilot agent handoffs work?",
    "a": "A handoff is declared in the agent file with a label, a target agent, a pre-filled prompt and a send flag. It shows a button after a reply. Clicking it switches agents and keeps the conversation history. With send: false, you read the prompt before it runs. The cloud agent on GitHub.com ignores handoffs."
  }, {
    "q": "What is the difference between a handoff and a subagent in Copilot?",
    "a": "A handoff switches the active agent in your conversation, keeps the history and can wait for you. A subagent is delegated a task by another agent, works in its own separate context and returns a result, with no person in between. Use handoffs between phases and subagents for read-only research."
  }, {
    "q": "How many Copilot agents should a team start with?",
    "a": "One. Pick the role that removes the most friction, which on a legacy system is usually a read-only discovery agent. Prove it earns its keep, then add a second role only when there is a clear need and a named person who will own it."
  }, {
    "q": "How do you stop AI agents from contradicting each other?",
    "a": "Give them one shared source of truth, such as AGENTS.md and your repository instructions, keep each role narrow so responsibilities do not overlap, and let tests and CI settle facts. When two agents still disagree on a judgement call, the orchestrator shows you both positions and you decide."
  }],
  "quiz": [{
    "q": "A custom agent file in .github/agents/ has no tools line. What can that agent use?",
    "options": ["Only read and search", "Every tool, which is GitHub's documented default", "Nothing until you add tools", "Only the tools the orchestrator grants"],
    "answer": "B",
    "explain": "That default is what produced the scenario: five agents that could all edit anything. Write an explicit tools list for every agent, starting with read and search.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "The architecture agent warned 'leave OrderStatus alone', but the developer subagent changed it anyway. Why?",
    "options": ["The model ignored the warning on purpose", "OrderStatus is generated code", "A subagent works in its own separate context, so a warning returned to the orchestrator never reached it", "Subagents can't read enums"],
    "answer": "C",
    "explain": "A handoff switches the active agent and keeps the conversation history, so the warning stays in view. Use subagents for read-only research and handoffs between phases that change code.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "The tester agent needs edit to write tests, so nothing in its tools list stops it editing lib/. What enforces the folder rule?",
    "options": ["CODEOWNERS on the protected paths with 'Require review from Code Owners' in branch protection, or an agent-scoped hook", "A sentence in the tester's charter", "Removing the edit tool", "send: true on the handoff"],
    "answer": "A",
    "explain": "The tools list works per tool, not per folder. A charter sentence is only a request. CODEOWNERS makes GitHub ask a named person to review changes to /firebase/ or /lib/domain/.",
    "exam": "AZ-400",
    "skill": "Design and implement a source control strategy"
  }, {
    "q": "With five agents that can edit files, how many pairs can overwrite each other, and with two?",
    "options": ["10 and 1", "5 and 2", "25 and 4", "20 and 2"],
    "answer": "A",
    "explain": "Writers × (writers − 1) ÷ 2 is the collision count. Adding a read-only agent adds nothing to it, which is why reviewers are cheap to add and writers are not.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "Your team moves this design from VS Code to the cloud agent on GitHub.com. What happens to the handoff gates?",
    "options": ["They work the same way", "They become subagents automatically", "They are converted into hooks", "The cloud agent ignores handoffs, so required checks, CODEOWNERS and pull request review become the gates"],
    "answer": "D",
    "explain": "Handoffs work in IDE custom agents such as VS Code. On the cloud agent there are no handoff buttons, but the role boundaries and tool lists still apply.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "twenty-one-minutes-minute-by-minute",
    "text": "Twenty-one minutes, minute by minute"
  }, {
    "depth": 2,
    "slug": "the-commands-that-show-the-real-problem",
    "text": "The commands that show the real problem"
  }, {
    "depth": 2,
    "slug": "the-words-you-need-in-plain-language",
    "text": "The words you need, in plain language"
  }, {
    "depth": 2,
    "slug": "what-does-multi-agent-really-buy-you",
    "text": "What does “multi-agent” really buy you?"
  }, {
    "depth": 2,
    "slug": "how-to-design-the-copilot-orchestrator",
    "text": "How to design the Copilot orchestrator"
  }, {
    "depth": 3,
    "slug": "handoffs-and-subagents-are-different-tools",
    "text": "Handoffs and subagents are different tools"
  }, {
    "depth": 2,
    "slug": "designing-clean-role-boundaries",
    "text": "Designing clean role boundaries"
  }, {
    "depth": 3,
    "slug": "the-limit-nobody-mentions",
    "text": "The limit nobody mentions"
  }, {
    "depth": 2,
    "slug": "a-reusable-prompt-starts-every-run-the-same-way",
    "text": "A reusable prompt starts every run the same way"
  }, {
    "depth": 2,
    "slug": "which-gates-actually-block-an-agent",
    "text": "Which gates actually block an agent?"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-the-gated-design",
    "text": "How efficient is the gated design?"
  }, {
    "depth": 2,
    "slug": "rolling-this-out-on-a-legacy-team",
    "text": "Rolling this out on a legacy team"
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
    "slug": "before-you-add-another-agent",
    "text": "Before you add another agent"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "the-same-sentence-a-week-later",
    "text": "The same sentence, a week later"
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
      children: "A GitHub Copilot multi-agent orchestrator is a read-only custom agent that plans a change and routes each phase to a narrow specialist, while hooks, CI and a named person decide whether the work moves on. It is separation of concerns for AI, not a self-running team. Copilot gives you the parts. Deciding who does what, with which tools, and who signs at the end stays with you."
    }), "\n", createVNode(_components.p, {
      children: "That design matters most on a legacy system, where one wrong edit can reach code nobody on the team fully understands. So this article starts with what goes wrong without it."
    }), "\n", createVNode(_components.p, {
      children: "Picture this. You lead the team on an inherited codebase, and you have just watched a demo where one sentence made five agents light up in turn. They planned, coded, tested, reviewed and opened a pull request while the presenter drank coffee. You want that. By Friday your repository has five agent files, and on Monday you type your first sentence:"
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "Let customers give a reason when they cancel an order."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Twenty-one minutes later the pull request is open and every check is green. The next day, on staging, no customer can cancel an order at all."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario on a real codebase",
      children: [createVNode(_components.p, {
        children: "This story is a scenario played out on MSDevBuild Eats, the open-source Flutter food delivery app I use as the reference project for these articles. The code, rules and agent files are real. The timeline and the numbers are illustrative."
      }), createVNode(_components.ul, {
        children: ["\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Source:"
          }), " ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app",
            children: "github.com/jssuthahar/food-delivery-app"
          })]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Live web:"
          }), " ", createVNode(_components.a, {
            href: "https://jssuthahar.github.io/food-delivery-app/",
            children: "jssuthahar.github.io/food-delivery-app"
          })]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Android build:"
          }), " ", createVNode(_components.a, {
            href: "https://appdistribution.firebase.dev/i/00432c5aa60de58b",
            children: "install from Firebase App Distribution"
          })]
        }), "\n"]
      }), createVNode(_components.p, {
        children: ["The gated version of this design is committed there too: the ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/agents/README.md",
          children: "role map"
        }), ", the ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/agents/orchestrator.agent.md",
          children: "orchestrator"
        }), ", the ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/agents/architecture.agent.md",
          children: "architecture"
        }), ", ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/agents/feature.agent.md",
          children: "feature"
        }), ", ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/agents/tester.agent.md",
          children: "tester"
        }), " and ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/agents/security.agent.md",
          children: "security"
        }), " agents, and the ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/prompts/orchestrate-feature.prompt.md",
          children: "prompt that drives them"
        }), "."]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["This closes the legacy thread that began with the ", createVNode(_components.a, {
        href: "/blog/github-copilot-agents-for-legacy-applications/",
        children: "blueprint for Copilot agents on legacy applications"
      }), ", then went deep on ", createVNode(_components.a, {
        href: "/blog/github-copilot-understand-legacy-codebase-discovery/",
        children: "understanding a codebase nobody documented"
      }), " and ", createVNode(_components.a, {
        href: "/blog/github-copilot-security-agent-legacy-systems/",
        children: "building a security agent"
      }), ". You can follow it without them, because every term is explained below."]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-multi-agent-handoffs-nobody-owned-it']
    }), "\n", createVNode(_components.h2, {
      id: "twenty-one-minutes-minute-by-minute",
      children: "Twenty-one minutes, minute by minute"
    }), "\n", createVNode(_components.p, {
      children: ["Your five agent files have no ", createVNode(_components.code, {
        children: "tools"
      }), " line, so each agent can use every tool. The orchestrator runs the others as subagents, one after another, and nothing stops to ask you anything."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Time"
          }), createVNode(_components.th, {
            children: "What happened"
          }), createVNode(_components.th, {
            children: "Why it looked fine"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "09:00"
          }), createVNode(_components.td, {
            children: "You type the sentence and the orchestrator starts"
          }), createVNode(_components.td, {
            children: "It is the demo, working"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "09:03"
          }), createVNode(_components.td, {
            children: ["The architecture agent warns: leave ", createVNode(_components.code, {
              children: "OrderStatus"
            }), " alone, three features read it"]
          }), createVNode(_components.td, {
            children: "A good catch, returned only to the orchestrator"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "09:07"
          }), createVNode(_components.td, {
            children: ["The developer agent, which never saw that warning, adds a new ", createVNode(_components.code, {
              children: "OrderStatus"
            }), " value"]
          }), createVNode(_components.td, {
            children: "It is a neat way to hold a pending reason"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "09:12"
          }), createVNode(_components.td, {
            children: ["A test fails, so the tester agent widens ", createVNode(_components.code, {
              children: "canCancel"
            }), " in production code"]
          }), createVNode(_components.td, {
            children: "The test goes green"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "09:16"
          }), createVNode(_components.td, {
            children: ["Asked to review, the security agent edits ", createVNode(_components.code, {
              children: "firebase/firestore.rules"
            })]
          }), createVNode(_components.td, {
            children: "It found a real hole"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "09:21"
          }), createVNode(_components.td, {
            children: "The orchestrator reports every phase complete and opens a pull request"
          }), createVNode(_components.td, {
            children: "CI is green"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Nobody did anything silly here, and that is the unsettling part. Each agent made a defensible local choice with the tools you gave it."
    }), "\n", createVNode(_components.p, {
      children: "Then you try three fixes, and none of them work. A sixth agent to review the other five adds one more voice with the same blind spots. Longer instructions make each agent file harder to read and still only ask politely. Asking a person to approve the finished pull request sounds right, but the diff now spans the entity, the bloc and the rules, so the approval is a skim."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Vertical flow of the scenario. One sentence from you, let customers give a reason when they cancel an order, goes to the architecture agent, which warns to leave OrderStatus alone because three features read it. The developer agent never sees the warning and adds a new value to OrderStatus. The tester agent sees a failing test and widens canCancel in production code. The security agent, asked to review, rewrites firestore.rules instead. The orchestrator agent reports every phase complete and opens the pull request. CI is green because the tests never load firestore.rules, and the next day on staging, cancel fails with permission denied. The red outcome reads: everything ran, nobody owned the decision. A note says all five agents had no tools list, ran as subagents, and no person read a step.",
          src: __0___images_copilot_five_agents_no_gates_confident_chaos_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — confident chaos. Every box is a reasonable local decision, and no box belongs to a person."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-commands-that-show-the-real-problem",
      children: "The commands that show the real problem"
    }), "\n", createVNode(_components.p, {
      children: "The bug was never in the Dart. It was in the agent files, and you can audit those in under a minute. Run these from the repository root:"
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
            children: "# Agents with no tools line. Each of these can use every tool."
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
            children: " -L"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^tools:'"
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
            children: "# Handoffs that submit themselves, with no person reading the prompt."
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
            children: " -l"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'send: true'"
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
            children: "# What every agent is actually allowed to do."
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
            children: " -H"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^tools:'"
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
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "In the scenario’s repository, the first command lists all five files. On the committed MSDevBuild Eats agents, the first two print nothing, and the third prints this:"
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
            children: ".github/agents/orchestrator.agent.md:tools: ['search', 'read', 'githubRepo']"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".github/agents/architecture.agent.md:tools: ['search', 'read', 'githubRepo']"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".github/agents/feature.agent.md:tools: ['search', 'read', 'edit', 'runTests']"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".github/agents/security.agent.md:tools: ['search', 'read']"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: ".github/agents/tester.agent.md:tools: ['search', 'read', 'edit', 'runTests']"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Read that output the way you would read a permissions table. Three agents cannot change anything, because they have no ", createVNode(_components.code, {
        children: "edit"
      }), " tool. Two can."]
    }), "\n", createVNode(_components.p, {
      children: ["The green CI has an explanation too. Run ", createVNode(_components.code, {
        children: "grep -rl 'firestore.rules' test .github/workflows"
      }), " in the app and it prints nothing. No test and no workflow loads the rules, so ", createVNode(_components.code, {
        children: "flutter test"
      }), " was never going to notice a rules change. A green check only speaks for what it runs."]
    }), "\n", createVNode(_components.h2, {
      id: "the-words-you-need-in-plain-language",
      children: "The words you need, in plain language"
    }), "\n", createVNode(_components.p, {
      children: "Most multi-agent writing assumes you already know this vocabulary, so here it is in one place."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Term"
          }), createVNode(_components.th, {
            children: "What it means"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Custom agent"
          }), createVNode(_components.td, {
            children: ["A Markdown file in ", createVNode(_components.code, {
              children: ".github/agents/"
            }), " that gives Copilot a role, instructions and a list of tools"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Orchestrator"
          }), createVNode(_components.td, {
            children: "A custom agent whose only job is to plan the order of work and route it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Least privilege"
          }), createVNode(_components.td, {
            children: "Giving an agent only the tools its job needs, and nothing more"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Handoff"
          }), createVNode(_components.td, {
            children: "A button that moves you to another agent, with the conversation history"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Subagent"
          }), createVNode(_components.td, {
            children: "An agent another agent starts for a task, in its own separate context"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Hook"
          }), createVNode(_components.td, {
            children: "A script that runs outside the AI model at a fixed moment, so it behaves the same every time"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "CI gate"
          }), createVNode(_components.td, {
            children: "An automated check that must pass before a pull request can merge"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Seam"
          }), createVNode(_components.td, {
            children: "The boundary where one phase ends and the next begins"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Blast radius"
          }), createVNode(_components.td, {
            children: "How much breaks if this one thing goes wrong"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Characterization test"
          }), createVNode(_components.td, {
            children: "A test that records what old code does today, before you change it"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "A restaurant kitchen is a useful picture, and a fitting one for a food delivery app. The head chef plans the service and does not stand at the grill. Each cook has one station. The pass is where a plate stops so someone can look at it before it leaves. Agents are the cooks, the orchestrator is the head chef, and a gate is the pass."
    }), "\n", createVNode(_components.h2, {
      id: "what-does-multi-agent-really-buy-you",
      children: "What does “multi-agent” really buy you?"
    }), "\n", createVNode(_components.p, {
      children: "It buys you a smaller blast radius per agent and boundaries you can actually review. It does not buy you extra intelligence, because every agent is the same model wearing a different job description."
    }), "\n", createVNode(_components.p, {
      children: "One giant agent struggles on a legacy system for an ordinary reason. Asked to modernise a module, it has to hold the business rules, the test strategy, the security posture and the architecture in a single context window, and it starts to drift. Split the job and each role has less to keep straight, plus fewer ways to do damage. That is the same instinct that once made you split a large class into smaller ones."
    }), "\n", createVNode(_components.p, {
      children: "So do not try to make the agents smarter. Make the boundaries between them cleaner, because that is the part you control."
    }), "\n", createVNode(_components.h2, {
      id: "how-to-design-the-copilot-orchestrator",
      children: "How to design the Copilot orchestrator"
    }), "\n", createVNode(_components.p, {
      children: "Design the orchestrator as a router that cannot edit anything. It does four things: restates the request, picks the specialists, puts the phases in order, and stops for a person at the points that matter."
    }), "\n", createVNode(_components.p, {
      children: "Here is the real file from the app, trimmed to two of its four handoffs:"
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
            children: "orchestrator"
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
            children: "'How to design a GitHub Copilot multi-agent orchestrator for a legacy team: narrow roles, least-privilege tools, handoffs, hooks, CI gates and sign-off.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Routes a feature or bug request in MSDevBuild Eats to the right specialist"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  agent and sequences the work into reviewable phases. Plans and delegates;"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  never edits code. Always surfaces a decision point to a human before and"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  after the implementation phase."
          })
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
            children: "'githubRepo'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "handoffs"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ":"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  - "
          }), createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "label"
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
            children: "'Check the boundary first'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    agent"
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
            children: "architecture"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    prompt"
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
            children: "'Which layer does this belong in? Name the files that will change in lib/domain, lib/data and lib/features, and anything it would force across a layer boundary.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    send"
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
            children: "false"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  - "
          }), createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "label"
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
            children: "'Implement the approved plan'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    agent"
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
            children: "feature"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    prompt"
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
            children: "'Implement the approved plan following AGENTS.md. Domain contract first, then data, then the use case, then the bloc, then the screen. Do not touch a feature outside the named one.'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    send"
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
            children: "false"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "You are the orchestrator for MSDevBuild Eats. You do not write or edit code."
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
            children: "Rules:"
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
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Never proceed to implementation without an explicit human \"go\"."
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
            children: " If two specialists disagree, present both positions and ask the human to decide."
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
            children: " If the request spans more than one feature folder, say so and propose"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  splitting it before any agent starts."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Two lines do the heavy lifting. The ", createVNode(_components.code, {
        children: "tools"
      }), " list has no ", createVNode(_components.code, {
        children: "edit"
      }), ", so this agent cannot change a file even if it wanted to, and it has no ", createVNode(_components.code, {
        children: "agent"
      }), " tool, so it cannot start subagents behind your back. And ", createVNode(_components.code, {
        children: "send: false"
      }), " means the next prompt waits for you to read it."]
    }), "\n", createVNode(_components.p, {
      children: ["On a real legacy system, add one role in front: the read-only discovery agent from ", createVNode(_components.a, {
        href: "/blog/github-copilot-understand-legacy-codebase-discovery/",
        children: "the discovery article"
      }), ". The app does not need it, because its layers are documented. A fifteen-year-old billing system does."]
    }), "\n", createVNode(_components.h3, {
      id: "handoffs-and-subagents-are-different-tools",
      children: "Handoffs and subagents are different tools"
    }), "\n", createVNode(_components.p, {
      children: "The scenario went wrong partly because these two features look alike. A handoff switches the active agent in your conversation and keeps the history. A subagent is started by another agent, works in its own context, and returns a result to that agent."
    }), "\n", createVNode(_components.p, {
      children: "That separate context explains 09:07. The architecture agent’s warning went back to the orchestrator, the developer subagent started fresh, and nothing carried the warning across. A handoff would have kept it in the conversation."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, a handoff, which switches the agent in your conversation: step 1, the agent finishes its reply and a handoff button appears; step 2, you click the button and the next agent opens with the history intact; step 3, a pre-filled prompt waits, because send false means nothing has run yet; step 4, you read it and press enter, so a person moved the work on. The green outcome: use between phases that change something. On the right, a subagent, which delegates a task and waits for the result: step 1, the coordinator needs an answer and must have the agent tool; step 2, it starts a subagent with its own separate context; step 3, the subagent does the task with no person in between; step 4, a focused result comes back and the coordinator carries on. The amber outcome: use for read-only research inside one phase.",
          src: __1___images_copilot_handoff_vs_subagent_human_in_the_loop_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — two ways for one agent to reach another. Only one of them has a place for a person to stand."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Neither feature is bad. Subagents are excellent for “go and find every file that reads ", createVNode(_components.code, {
        children: "OrderStatus"
      }), "”, which changes nothing. They are a poor fit for a chain of edits nobody reads."]
    }), "\n", createVNode(_components.p, {
      children: "Where these features run also changes your design, and it shifts month to month, so confirm against the current docs before you rely on it:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Feature"
          }), createVNode(_components.th, {
            children: "Where it works as of October 2026"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Handoffs"
          }), createVNode(_components.td, {
            children: "IDE custom agents such as VS Code. Ignored by the cloud agent on GitHub.com"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "send: true"
            })
          }), createVNode(_components.td, {
            children: "Submits the handoff prompt automatically. Leave it off between phases that edit code"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Subagents"
          }), createVNode(_components.td, {
            children: ["The coordinator needs the ", createVNode(_components.code, {
              children: "agent"
            }), " tool, and an ", createVNode(_components.code, {
              children: "agents"
            }), " list limits which ones it may call"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Hooks in ", createVNode(_components.code, {
              children: ".github/hooks/"
            })]
          }), createVNode(_components.td, {
            children: "Copilot CLI and the cloud agent, and VS Code in preview"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "If your work runs on the cloud agent, there are no handoff buttons. The pull request review and your required checks become the gates instead."
    }), "\n", createVNode(_components.h2, {
      id: "designing-clean-role-boundaries",
      children: "Designing clean role boundaries"
    }), "\n", createVNode(_components.p, {
      children: ["Give every agent a one-line job, an explicit tools list, and a written list of what it must never do. Leave ", createVNode(_components.code, {
        children: "tools"
      }), " out and GitHub’s documented default is all tools, which is exactly what produced the scenario."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Agent"
          }), createVNode(_components.th, {
            children: "Job"
          }), createVNode(_components.th, {
            children: "Tools"
          }), createVNode(_components.th, {
            children: "Must NOT do"
          }), createVNode(_components.th, {
            children: "Next"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "orchestrator"
            })
          }), createVNode(_components.td, {
            children: "Plan and route"
          }), createVNode(_components.td, {
            children: "read, search"
          }), createVNode(_components.td, {
            children: "Edit code; skip a human gate"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "architecture"
            })
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "architecture"
            })
          }), createVNode(_components.td, {
            children: "Name the layers and blast radius"
          }), createVNode(_components.td, {
            children: "read, search"
          }), createVNode(_components.td, {
            children: "Implement; block without a trade-off"
          }), createVNode(_components.td, {
            children: ["You, then ", createVNode(_components.code, {
              children: "feature"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "feature"
            })
          }), createVNode(_components.td, {
            children: "Implement the approved plan"
          }), createVNode(_components.td, {
            children: "read, edit, run tests"
          }), createVNode(_components.td, {
            children: "Touch another feature; test its own work"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "tester"
            })
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "tester"
            })
          }), createVNode(_components.td, {
            children: "Write tests against mocked use cases"
          }), createVNode(_components.td, {
            children: "read, edit, run tests"
          }), createVNode(_components.td, {
            children: ["Edit ", createVNode(_components.code, {
              children: "lib/"
            }), "; approve its own change"]
          }), createVNode(_components.td, {
            children: "You, after CI"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "security"
            })
          }), createVNode(_components.td, {
            children: "Report exploit paths"
          }), createVNode(_components.td, {
            children: "read, search"
          }), createVNode(_components.td, {
            children: "Fix code; sign off"
          }), createVNode(_components.td, {
            children: "You"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The “Must NOT do” column is the one that saves you. A role is defined as much by what it may not touch as by what it does."
    }), "\n", createVNode(_components.h3, {
      id: "the-limit-nobody-mentions",
      children: "The limit nobody mentions"
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.code, {
        children: "tools"
      }), " list works per tool, not per folder. The tester needs ", createVNode(_components.code, {
        children: "edit"
      }), " to write tests, so nothing in that list stops it editing ", createVNode(_components.code, {
        children: "lib/"
      }), " too. In the committed agent that rule is a sentence in the charter, and a charter is a request. That is the exact mistake at 09:12."]
    }), "\n", createVNode(_components.p, {
      children: ["So back the sentence with something that cannot be talked out of it. The simplest option is a ", createVNode(_components.code, {
        children: "CODEOWNERS"
      }), " file, which makes GitHub ask a named person to review any change to a path once you turn on “Require review from Code Owners” in branch protection:"]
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
            children: "# .github/CODEOWNERS"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "/firebase/      @your-tech-lead"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "/lib/domain/    @your-tech-lead"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The app commits its own at ", createVNode(_components.a, {
        href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/CODEOWNERS",
        children: createVNode(_components.code, {
          children: ".github/CODEOWNERS"
        })
      }), ". One catch: GitHub does not let you approve your own pull request, so on a one-person repository this setting needs a second reviewer or an admin bypass."]
    }), "\n", createVNode(_components.p, {
      children: ["VS Code also lets a custom agent declare its own ", createVNode(_components.code, {
        children: "hooks"
      }), " in frontmatter, which apply only while that agent is active. That is the tighter fix, though it is still in preview."]
    }), "\n", createVNode(_components.p, {
      children: ["Every agent also reads one shared source of truth, so they do not argue about naming or what “done” means. In the app that is ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), ". If you have not set that up yet, start with ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "custom instructions"
      }), " and the ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "Skills explainer"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "a-reusable-prompt-starts-every-run-the-same-way",
      children: "A reusable prompt starts every run the same way"
    }), "\n", createVNode(_components.p, {
      children: ["Store the sequence in a prompt file, so nobody starts the agents with a fresh, vague sentence. This is the app’s ", createVNode(_components.code, {
        children: ".github/prompts/orchestrate-feature.prompt.md"
      }), ", lightly trimmed:"]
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
            children: "# Orchestrate: a feature in MSDevBuild Eats"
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
            children: "Run this as the "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`orchestrator`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " agent."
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
            children: "Request: <one sentence: what to build, and in which feature folder>"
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
            children: "Sequence, and STOP for my approval at each gate:"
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
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Boundary.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Hand off to "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`architecture`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ". Which layers change, in what"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   order, and what else reads the thing being changed. No code yet."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   -> STOP. I approve the boundary."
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
            children: " **Plan.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Name the files that will be created or changed, layer by layer."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   -> STOP. I approve the plan."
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
            children: " **Implement.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Hand off to "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`feature`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ". Only the named feature folder."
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
            children: " **Test.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Hand off to "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`tester`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ". A "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`bloc_test`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " covering loading, data and"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   failure, with a mocked use case."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   -> CI gate: "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`flutter test`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " must pass."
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
            children: " **Security.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Only if this touches auth, an order, or "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`firebase/*.rules`"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Hand off to "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`security`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", read-only. Say so if you are skipping this step."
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
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#ADBAC7",
              "--shiki-dark-font-weight": "bold"
            },
            children: " **Human sign-off.**"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Summarise the diff, the tests added, and any security"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   findings. I decide whether it ships."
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
            children: "If any specialist contradicts another, present both positions and ask me to"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "decide. Do not resolve it yourself."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Step 5 is a small piece of judgement worth copying. A security review of a padding change teaches people to ignore security reviews, so it only runs when the change touches something an attacker cares about."
    }), "\n", createVNode(_components.h2, {
      id: "which-gates-actually-block-an-agent",
      children: "Which gates actually block an agent?"
    }), "\n", createVNode(_components.p, {
      children: ["Only hooks, required CI checks and branch protection block an agent. Instructions, Skills and agent charters all shape advice, and a model can weigh advice and move on. I covered that split in ", createVNode(_components.a, {
        href: "/blog/github-copilot-automate-code-review-limits/",
        children: "the limits of AI code review"
      }), " and the ", createVNode(_components.a, {
        href: "/blog/github-copilot-hooks-for-beginners/",
        children: "hooks beginner guide"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["A hook is a JSON file in ", createVNode(_components.code, {
        children: ".github/hooks/"
      }), ". This one runs a guard script before every bash command an agent tries:"]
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
            children: "        \"type\""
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
            children: "\"command\""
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
            children: "        \"matcher\""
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
            children: "\"bash\""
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
            children: "        \"bash\""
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
            children: "\".github/hooks/scripts/guard-commit.sh\""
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
            children: "        \"timeoutSec\""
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
            children: "30"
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
            children: "    ],"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    \"sessionEnd\""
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
            children: "        \"type\""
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
            children: "\"command\""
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
            children: "        \"bash\""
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
            children: "\".github/hooks/scripts/audit-session.sh\""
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
      children: "The script decides. Write a JSON answer to stdout and exit 2, and the agent receives your reason, which gives it something it can fix:"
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
            children: "# A deny needs a reason, or the agent has nothing to act on."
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
            children: " grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -rq"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '{\"permissionDecision\":\"deny\",\"permissionDecisionReason\":\"lib/domain must stay pure Dart. Remove the package:flutter import.\"}'"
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
      children: "Three behaviours from GitHub’s hooks reference are worth knowing before you trust this:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Other non-zero exits also deny."
        }), " ", createVNode(_components.code, {
          children: "preToolUse"
        }), " fails closed, but with any code other than 2 the agent only gets a generic “hook errored” message."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A timeout lets the call through."
        }), " The tool call falls back to the normal permission flow, so keep hooks fast and never treat one as your only wall."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Skills cannot do this."
        }), " Putting the rule in a Skill and calling it enforcement is the most common mistake here."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Then add the real wall in branch protection: ", createVNode(_components.code, {
        children: "flutter test"
      }), " as a required check, a human review required before merge, and security scanning such as CodeQL and Dependabot as required checks where your plan includes them. A hook catches the problem early on one machine. Branch protection catches it at the door for everyone."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Gated pipeline for the same request. Your request, started from a reusable prompt file, passes the orchestrator agent, read-only, which plans the phases and edits nothing, then the architecture agent, read-only, which names the layers and the blast radius. A human gate follows where you approve the plan. The feature agent edits lib inside one feature folder, and the tester agent edits test only and cannot approve its own change. A CI gate requires flutter test to pass, and red goes back to the feature agent. The security agent is read-only and reports exploit paths but fixes nothing. A hook and CI gate covers layering, credentials and CodeQL, and a denial goes back to the feature agent. A final human gate is where you sign off and own what ships, before the pull request is merged.",
          src: __2___images_copilot_multi_agent_orchestrator_pipeline_gates_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 3 — the same sentence, gated. The dashed boxes are conditions rather than work, and no agent can move the flow past one by itself."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-the-gated-design",
      children: "How efficient is the gated design?"
    }), "\n", createVNode(_components.p, {
      children: "The gated design costs a little of your time on every change and removes the most expensive kind of failure, which is finding out the next day. First, look at where each mistake from the timeline now ends up:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Mistake from the timeline"
          }), createVNode(_components.th, {
            children: "Where it stops now"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["New ", createVNode(_components.code, {
              children: "OrderStatus"
            }), " value"]
          }), createVNode(_components.td, {
            children: "You read the architecture warning at the plan gate, and the plan says no enum change"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Tester widens ", createVNode(_components.code, {
              children: "canCancel"
            })]
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "CODEOWNERS"
            }), " and your sign-off, because the diff shows ", createVNode(_components.code, {
              children: "lib/"
            }), " changed in the test phase"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Security agent rewrites the rules"
          }), createVNode(_components.td, {
            children: ["It has no ", createVNode(_components.code, {
              children: "edit"
            }), " tool, so it can only report"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Green CI that never loaded the rules"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "CODEOWNERS"
            }), " on ", createVNode(_components.code, {
              children: "/firebase/"
            }), " puts a person on that path"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The before and after, for this one change:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Measure"
          }), createVNode(_components.th, {
            children: "Five open agents"
          }), createVNode(_components.th, {
            children: "Gated design"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Agents that can edit files"
          }), createVNode(_components.td, {
            children: "5"
          }), createVNode(_components.td, {
            children: "2"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Agent pairs that can overwrite each other"
          }), createVNode(_components.td, {
            children: "10"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Read-only agents"
          }), createVNode(_components.td, {
            children: "0"
          }), createVNode(_components.td, {
            children: "3"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Decisions made by a named person"
          }), createVNode(_components.td, {
            children: "0"
          }), createVNode(_components.td, {
            children: "2"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Your time spent reading (illustrative)"
          }), createVNode(_components.td, {
            children: "about 5 minutes, skimming a large diff"
          }), createVNode(_components.td, {
            children: "about 15 minutes, across two small reads"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "When the failure surfaced (illustrative)"
          }), createVNode(_components.td, {
            children: "the next day, on staging"
          }), createVNode(_components.td, {
            children: "the same session"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The scaling rule is plain arithmetic: ", createVNode(_components.strong, {
        children: "writers × (writers − 1) ÷ 2 is the number of agent pairs that can step on each other."
      }), " Five writers make 10 pairs and two writers make 1. Adding a read-only agent adds nothing to that number, which is why reviewers are cheap to add and writers are not."]
    }), "\n", createVNode(_components.h2, {
      id: "rolling-this-out-on-a-legacy-team",
      children: "Rolling this out on a legacy team"
    }), "\n", createVNode(_components.p, {
      children: "Start with one agent, because each one you add is something a person has to keep current. On a legacy system that first agent is almost always read-only discovery, since understanding the code is the bottleneck for everything else, and it cannot break anything while you learn."
    }), "\n", createVNode(_components.p, {
      children: "Give every agent, Skill and hook a named owner. An unowned agent goes stale quietly, then one day confidently recommends a pattern you abandoned a year ago."
    }), "\n", createVNode(_components.p, {
      children: "These failure modes are worth naming early, so you can spot them in your own repository:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Too many agents."
        }), " More roles than the team can own or remember. The cure is deleting some."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Overlapping charters."
        }), " Two roles that both think they own a decision. Narrow them and share one source of truth."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Autonomy theatre."
        }), " A workflow that looks self-driving because a person clicks approve without reading. It is worse than doing it by hand, because it looks like a process."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Unused agents."
        }), " Files nobody has invoked in a month are maintenance with a personality. A ", createVNode(_components.code, {
          children: "sessionEnd"
        }), " log shows you which ones, so delete them."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No name on the decision."
        }), " If no person signed it, you have built a way to avoid blame."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Treat this like bringing on a new engineer. You would not give someone commit rights to everything on day one with no reviewer."
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why can’t the orchestrator just run everything as subagents?”"
        }), " It can, for read-only research. For edits, a subagent’s separate context drops warnings between phases and leaves no place for a person to stop it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Doesn’t a human gate cancel out the speed?”"
        }), " It adds minutes of reading to a change that took the agents twenty. Skipping it risks a day of rework and a rollback."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What if we only use the cloud agent?”"
        }), " Handoffs are ignored there, so your gates become required checks, ", createVNode(_components.code, {
          children: "CODEOWNERS"
        }), " and pull request review. The role boundaries still apply."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why does the tester have the edit tool at all?”"
        }), " It has to write test files, and the ", createVNode(_components.code, {
          children: "tools"
        }), " list cannot scope by folder. So you enforce the folder rule with ", createVNode(_components.code, {
          children: "CODEOWNERS"
        }), ", or an agent-scoped hook, and by reading the diff."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know an agent is worth keeping?”"
        }), " Log sessions, count invocations for a month, and ask the owner what it caught. If nobody can answer, delete it."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Run the three ", createVNode(_components.code, {
          children: "grep"
        }), " audit commands above on your own repository."]
      }), "\n", createVNode(_components.li, {
        children: ["Add a ", createVNode(_components.code, {
          children: "tools"
        }), " line to every agent that has none, starting with read and search."]
      }), "\n", createVNode(_components.li, {
        children: ["Remove ", createVNode(_components.code, {
          children: "send: true"
        }), " from any handoff that leads to a phase which edits code."]
      }), "\n", createVNode(_components.li, {
        children: ["Add ", createVNode(_components.code, {
          children: "CODEOWNERS"
        }), " for the two paths that would hurt most, and turn on the branch protection setting that enforces it."]
      }), "\n", createVNode(_components.li, {
        children: ["Write one ", createVNode(_components.code, {
          children: "preToolUse"
        }), " hook for the rule you care about most, and test that it denies."]
      }), "\n", createVNode(_components.li, {
        children: "Check what your CI really runs. Find one thing you assumed was covered and is not."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "before-you-add-another-agent",
      children: "Before you add another agent"
    }), "\n", createVNode(_components.p, {
      children: "If you cannot tick a line for a role, that role is not ready."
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
            children: "## Copilot orchestration checklist"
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
            children: "### Roles"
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
            children: " [ ] The agent has a one-sentence job and overlaps with no other agent"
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
            children: " [ ] A named person owns it"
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
            children: "### Tools"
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
            children: " [ ] It has an explicit tools list"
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
            children: " [ ] Read-only roles have no edit tool"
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
            children: " [ ] Folder limits are enforced by CODEOWNERS or a hook, not only a charter"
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
            children: "### Moving between phases"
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
            children: " [ ] Phases that edit code use handoffs with send: false, or a review gate"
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
            children: " [ ] Subagents are used for read-only research only"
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
            children: " [ ] We confirmed what works on our surface (IDE, CLI, cloud agent)"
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
            children: "### Gates"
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
            children: " [ ] Tests are a required check, and we know what they do not cover"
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
            children: " [ ] A preToolUse hook denies our most expensive mistake"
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
            children: " [ ] A person signs off before merge"
          })]
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A GitHub Copilot multi-agent orchestrator is a read-only agent that plans and routes. It is separation of concerns for AI, not a self-running team."
      }), "\n", createVNode(_components.li, {
        children: ["If you leave out ", createVNode(_components.code, {
          children: "tools"
        }), ", the agent gets all tools. Write the list for every agent."]
      }), "\n", createVNode(_components.li, {
        children: "A handoff keeps the history and can wait for you. A subagent works in its own context with no person in between. Use each for the right job."
      }), "\n", createVNode(_components.li, {
        children: ["The ", createVNode(_components.code, {
          children: "tools"
        }), " list works per tool, not per folder, so back folder rules with ", createVNode(_components.code, {
          children: "CODEOWNERS"
        }), " or a hook."]
      }), "\n", createVNode(_components.li, {
        children: "Hooks, required checks and branch protection block. Instructions, Skills and charters only ask."
      }), "\n", createVNode(_components.li, {
        children: "Writers × (writers − 1) ÷ 2 is your collision count. Keep writers few and add read-only agents freely."
      }), "\n", createVNode(_components.li, {
        children: "Start with one agent, give it an owner, and delete the ones nobody uses."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-same-sentence-a-week-later",
      children: "The same sentence, a week later"
    }), "\n", createVNode(_components.p, {
      children: ["You delete two agent files, add ", createVNode(_components.code, {
        children: "tools"
      }), " lines to the rest, and type the same sentence into the prompt file."]
    }), "\n", createVNode(_components.p, {
      children: ["The architecture agent names three files and says to leave ", createVNode(_components.code, {
        children: "OrderStatus"
      }), " alone. It also points out that ", createVNode(_components.code, {
        children: "CancelOrder"
      }), " calls ", createVNode(_components.code, {
        children: "_repository.cancelOrder(orderId)"
      }), " and drops the reason, even though the repository already accepts one. You read that, and approve a two-layer change. The feature agent passes the reason through. The tester writes a ", createVNode(_components.code, {
        children: "bloc_test"
      }), ". CI goes green."]
    }), "\n", createVNode(_components.p, {
      children: ["The security agent reports something the first run also noticed. The customer rule in ", createVNode(_components.code, {
        children: "firestore.rules"
      }), " limits which fields can change, not what ", createVNode(_components.code, {
        children: "status"
      }), " can become, so a signed-in customer could mark their own order ", createVNode(_components.code, {
        children: "delivered"
      }), ". This time it changes nothing. It gives you the exploit path, a proposed diff and a failing test, and you open a separate ticket with your name on it."]
    }), "\n", createVNode(_components.p, {
      children: "The pull request is small enough to read in four minutes. You read it, and you sign it."
    }), "\n", createVNode(_components.p, {
      children: ["Sources, checked October 2026: ", createVNode(_components.a, {
        href: "https://docs.github.com/en/copilot/reference/custom-agents-configuration",
        children: "Custom agents configuration"
      }), " and ", createVNode(_components.a, {
        href: "https://docs.github.com/en/copilot/reference/hooks-reference",
        children: "hooks reference"
      }), " on GitHub Docs, and ", createVNode(_components.a, {
        href: "https://code.visualstudio.com/docs/copilot/customization/custom-agents",
        children: "custom agents"
      }), ", ", createVNode(_components.a, {
        href: "https://code.visualstudio.com/docs/copilot/agents/subagents",
        children: "subagents"
      }), " and ", createVNode(_components.a, {
        href: "https://code.visualstudio.com/docs/copilot/customization/hooks",
        children: "hooks"
      }), " in the VS Code docs. These features change often, so confirm the details before you rely on them."]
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

const url = "src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/github-copilot-multi-agent-orchestrator-legacy-teams.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/github-copilot-multi-agent-orchestrator-legacy-teams.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-multi-agent-orchestrator-legacy-teams/github-copilot-multi-agent-orchestrator-legacy-teams.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
