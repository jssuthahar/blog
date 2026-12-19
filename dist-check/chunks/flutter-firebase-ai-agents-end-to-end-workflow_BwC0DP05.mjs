import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_agents_cancel_order_handoff_chain_png__ = new Proxy({"src":"/_astro/ai-agents-cancel-order-handoff-chain.DjE9vxfW.png","width":1138,"height":1454,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/images/ai-agents-cancel-order-handoff-chain.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/images/ai-agents-cancel-order-handoff-chain.png");
							return target[name];
						}
					});

const __1___images_ai_agents_cancel_rule_three_layers_png__ = new Proxy({"src":"/_astro/ai-agents-cancel-rule-three-layers.CuiWJF1L.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/images/ai-agents-cancel-rule-three-layers.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/images/ai-agents-cancel-rule-three-layers.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "A Flutter and Firebase Feature Through All 30 AI Agents, End to End",
  "seoTitle": "One Feature, 30 AI Agents",
  "description": "The cancel-order feature rebuilt properly: every agent that touched it, what each handed the next, and an honest accounting of what the setup cost.",
  "highlight": "About fourteen of thirty agents touch one small feature, and the handoffs are the point: the business analyst's open question becomes the architect's rule, which becomes the test, which becomes the security check. On a real Flutter app that chain finds a cancel rule enforced in the screen but bypassable in both the domain and the Firestore rules.",
  "publishedAt": "2026-10-07T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "mobile",
  "tags": ["AI Coding Agents", "GitHub Copilot", "Flutter", "Firebase", "BLoC", "Workflow", "AGENTS.md", "Hooks", "Architecture"],
  "series": "ai-agent-team",
  "seriesOrder": 10,
  "cover": "./images/flutter-firebase-ai-agents-end-to-end-workflow-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"One feature, fourteen agents\" and the line \"Users can cancel an order, from kickoff to release.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Six words at kickoff, everyone nods\", an arrow labelled \"the handoffs\" to an amber box reading \"One question, handed on: analyst, architect, tests, rules\", and an arrow labelled \"release\" to a green box reading \"The rule holds in three layers: screen, domain, database\".",
  "draft": true,
  "faq": [{
    "q": "Do all 30 AI agents run on every feature?",
    "a": "No. About fourteen touch one small feature end to end. The rest fire on their own triggers: a new dependency, a new market, a release, a palette change. An agent that runs on everything is one whose output nobody reads."
  }, {
    "q": "How much slower is it to build a feature with an agent workflow?",
    "a": "Roughly a day of extra work at the front, on requirements and architecture. That day moves problems from the expensive end of the project to the cheap end: a business rule nobody had decided, a rule enforced in only one layer, and a security gap, all found before release instead of after."
  }, {
    "q": "What is the right order to introduce AI agents to a team?",
    "a": "Architecture, code review, testing, security, in that order, then stop for a month. Each one makes the next more useful, and four agents everybody uses beat fifteen nobody trusts."
  }, {
    "q": "What is the single biggest mistake with AI coding agents?",
    "a": "Trusting a clean report without checking what the agent was given. A security review of the rules file in the repository says nothing about the rules deployed in production, and a review with one identity says nothing about a second user of the same role."
  }, {
    "q": "Can this agent workflow work on a stack other than Flutter?",
    "a": "Yes. The roles, the handoffs and the hook triggers are stack-independent; only the checks change. On .NET the same architecture hook looks for a repository violation instead of a Firestore import, and row-level security replaces Firestore rules."
  }, {
    "q": "Where should a business rule be enforced in a Flutter and Firebase app?",
    "a": "In every layer a request can arrive through: the domain entity that the UI and use cases read, and the Firestore rules that guard direct writes. A rule only in the screen protects that screen, and a rule only in the domain can be bypassed by writing to Firestore directly."
  }],
  "quiz": [{
    "q": "In the end-to-end walkthrough, how many of the thirty agents touched the small cancel-order feature?",
    "options": ["All thirty", "Four", "One", "About fourteen; the rest have their own triggers"],
    "answer": "D",
    "explain": "Dependencies, licences, DevOps, monitoring, documentation, SEO and the meta agents didn't fire. An agent that runs on everything is one whose output nobody reads.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "The cancel rule now lives on the Order entity. Why wasn't the hole fully closed?",
    "options": ["The entity wasn't tested", "The screen still had its own condition", "The use case wasn't deployed", "Firestore rules are a separate entry point, and the customer update rule allowed any status value on their own order"],
    "answer": "D",
    "explain": "A client can write to Firestore directly without going through your use cases. A business rule must hold in every layer a request can arrive through: screen, domain and database rules.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "The rule's comment says 'a customer may only cancel their own order or mark it rated'. What did the code actually allow?",
    "options": ["Only cancelling placed orders", "Nothing at all", "Changing status, timeline and isRated to any value, from any state", "Only rating delivered orders"],
    "answer": "C",
    "explain": "hasOnly(['status', 'timeline', 'isRated']) limits which fields change, never what they change to. The fix states the transition: cancelled only from placed or confirmed.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "What turned the security finding into a lasting guarantee?",
    "options": ["A comment in the rules file", "Two attack tests on the emulator, run on every push, that fail if a customer can cancel a preparing order or mark one delivered", "A Slack message to the team", "A manual review next quarter"],
    "answer": "B",
    "explain": "That is the difference between a finding and a guarantee. The tests fail against the old rules and pass against the fix, and they stay in CI.",
    "exam": "AZ-400",
    "skill": "Design and implement build and release pipelines"
  }, {
    "q": "The product team wants an optional free-text cancellation reason. What does the privacy agent do?",
    "options": ["Adds the field to privacy/data-inventory.md with a purpose and retention period before it ships", "Rejects the feature", "Encrypts the app", "Moves it to analytics"],
    "answer": "A",
    "explain": "Free text from customers is unpredictable personal data, because people type anything. Recording it before it ships keeps the store declaration honest.",
    "exam": "SC-900",
    "skill": "Describe the capabilities of Microsoft compliance solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "three-days-fourteen-agents",
    "text": "Three days, fourteen agents"
  }, {
    "depth": 2,
    "slug": "day-one-the-question-and-the-rule",
    "text": "Day one: the question, and the rule"
  }, {
    "depth": 2,
    "slug": "day-two-the-code-the-tests-and-the-hole-underneath",
    "text": "Day two: the code, the tests, and the hole underneath"
  }, {
    "depth": 2,
    "slug": "the-command-that-finds-the-third-layer",
    "text": "The command that finds the third layer"
  }, {
    "depth": 2,
    "slug": "day-three-shipping",
    "text": "Day three: shipping"
  }, {
    "depth": 2,
    "slug": "what-did-the-whole-thing-actually-cost",
    "text": "What did the whole thing actually cost?"
  }, {
    "depth": 2,
    "slug": "the-mistakes-worth-skipping",
    "text": "The mistakes worth skipping"
  }, {
    "depth": 2,
    "slug": "which-ai-agents-should-you-build-first",
    "text": "Which AI agents should you build first?"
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
    "slug": "the-next-feature",
    "text": "The next feature"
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
      children: "About fourteen of the thirty agents touch one small feature, and the handoffs are the point. The business analyst’s open question becomes the architect’s rule. The rule becomes a test, the test becomes a security check, and the check becomes an attack that runs on every push. On MSDevBuild Eats, that chain finds a cancel rule enforced in the screen but bypassable in both the domain and the Firestore rules."
    }), "\n", createVNode(_components.p, {
      children: "Back to the six words that started this series: “users can cancel an order.”"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.a, {
        href: "/blog/ai-agents-project-planning-business-analyst-architect/",
        children: "The planning and analyst agents"
      }), " found that the rule they imply lives in one screen. This part walks the same feature through every agent that touches it, start to finish, with what each one reads, what it hands to the next, and what it finds in the real code."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "The repo behind every path",
      children: [createVNode(_components.p, {
        children: ["Every file below exists in ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), ", an open-source Flutter food delivery app. Place an order in the live app first; cancelling one is the feature this article builds."]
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
    }), "\n", createVNode(_components.p, {
      children: "A small feature on purpose. Grand examples hide the seams, and the seams are where a workflow differs from thirty separate tools."
    }), "\n", createVNode(_components.h2, {
      id: "three-days-fourteen-agents",
      children: "Three days, fourteen agents"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "When"
          }), createVNode(_components.th, {
            children: "Agent"
          }), createVNode(_components.th, {
            children: "Read"
          }), createVNode(_components.th, {
            children: "Handed on"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 1"
          }), createVNode(_components.td, {
            children: "Business analyst"
          }), createVNode(_components.td, {
            children: ["The six words, ", createVNode(_components.code, {
              children: "OrderStatus"
            })]
          }), createVNode(_components.td, {
            children: "Seven states and one BLOCKING question"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 1"
          }), createVNode(_components.td, {
            children: "A person"
          }), createVNode(_components.td, {
            children: "The question"
          }), createVNode(_components.td, {
            children: ["Cancel only while ", createVNode(_components.code, {
              children: "placed"
            }), " or ", createVNode(_components.code, {
              children: "confirmed"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 1"
          }), createVNode(_components.td, {
            children: "Solution architect"
          }), createVNode(_components.td, {
            children: "The answer, the ADRs"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "Order.canBeCancelled"
            }), ", an ADR, a line in ", createVNode(_components.code, {
              children: "AGENTS.md"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 1"
          }), createVNode(_components.td, {
            children: "Database"
          }), createVNode(_components.td, {
            children: "The access pattern"
          }), createVNode(_components.td, {
            children: "No schema change; the existing index serves it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "Flutter"
          }), createVNode(_components.td, {
            children: ["Requirements, ADR, ", createVNode(_components.code, {
              children: "lib/features/orders/"
            })]
          }), createVNode(_components.td, {
            children: "The screen reads the entity, not its own condition"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "UI review"
          }), createVNode(_components.td, {
            children: "The screen"
          }), createVNode(_components.td, {
            children: "The confirm dialog’s state matrix"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "Testing"
          }), createVNode(_components.td, {
            children: "The requirements, then the code"
          }), createVNode(_components.td, {
            children: "AC-1 to AC-5, and AC-3 fails today"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "Code review"
          }), createVNode(_components.td, {
            children: ["The diff, ", createVNode(_components.code, {
              children: "AGENTS.md"
            })]
          }), createVNode(_components.td, {
            children: "Two findings, both citing rules"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "Security"
          }), createVNode(_components.td, {
            children: "The diff, the deployed rules"
          }), createVNode(_components.td, {
            children: "The customer update rule accepts any status"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "Pen test"
          }), createVNode(_components.td, {
            children: "The rules, two customers"
          }), createVNode(_components.td, {
            children: "Two attack tests in CI"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 2"
          }), createVNode(_components.td, {
            children: "Privacy"
          }), createVNode(_components.td, {
            children: "The new reason field"
          }), createVNode(_components.td, {
            children: "An inventory row and a retention period"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 3"
          }), createVNode(_components.td, {
            children: "Localization"
          }), createVNode(_components.td, {
            children: "New strings"
          }), createVNode(_components.td, {
            children: "One ICU message instead of fragments"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 3"
          }), createVNode(_components.td, {
            children: "Accessibility"
          }), createVNode(_components.td, {
            children: "The confirm dialog"
          }), createVNode(_components.td, {
            children: "A named close control and a manual script"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Day 3"
          }), createVNode(_components.td, {
            children: "Release, analytics"
          }), createVNode(_components.td, {
            children: ["Merged PRs, requirements, ", createVNode(_components.code, {
              children: "events.yaml"
            })]
          }), createVNode(_components.td, {
            children: ["User-language notes, ", createVNode(_components.code, {
              children: "order_cancelled"
            })]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The rest of the thirty (dependencies, licences, copyright, DevOps, monitoring, documentation, SEO, and the four meta agents) did not need to run. They have their own triggers, and none of them fired."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow of eight handoffs. One, the business analyst lists seven states and one BLOCKING question: who pays once cooking starts? Two, a person answers: cancel only while placed or confirmed. Three, the solution architect puts Order.canBeCancelled on the entity, with an ADR and a line in AGENTS.md. Four, the Flutter agent makes the screen read the entity rather than its own condition. Five, the testing agent writes AC-3, cancelling a preparing order is refused. Six, the security agent finds that the rules let a customer write any status on their own order. Seven, the pen test agent writes two attack tests that run on every push. Eight, release, localization, accessibility and analytics produce notes, one message, a named button and the order_cancelled event.",
          src: __0___images_ai_agents_cancel_order_handoff_chain_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the cancel-order feature as a chain of handoffs. Each agent’s output is the next agent’s input."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-agents-one-feature-fourteen-agents']
    }), "\n", createVNode(_components.h2, {
      id: "day-one-the-question-and-the-rule",
      children: "Day one: the question, and the rule"
    }), "\n", createVNode(_components.p, {
      children: ["The business analyst agent got the six words and ", createVNode(_components.code, {
        children: "OrderStatus"
      }), ". It listed all seven states and refused to guess the hard part:"]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: createVNode(_components.em, {
          children: "Can a customer cancel after the restaurant starts preparing? If yes, who absorbs the cost?"
        })
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["A person answered it in the same meeting: cancellation is allowed only while the order is ", createVNode(_components.code, {
        children: "placed"
      }), " or ", createVNode(_components.code, {
        children: "confirmed"
      }), ". That answer is the business rule, and it is the input to everything downstream."]
    }), "\n", createVNode(_components.p, {
      children: "The solution architect agent put it where every caller would meet it:"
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
      "data-language": "dart",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// lib/domain/entities/order.dart"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "bool"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " get"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " canBeCancelled "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=>"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    status "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " OrderStatus"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ".placed "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "||"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " status "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " OrderStatus"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ".confirmed;"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "cancelOrder"
      }), " returns a failure when ", createVNode(_components.code, {
        children: "canBeCancelled"
      }), " is false, and ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " gains a line: ", createVNode(_components.em, {
        children: "business rules live on entities or use cases, never in a screen’s state."
      }), " The database agent confirmed no schema change was needed. That is also a useful output, because the absence of a migration is information."]
    }), "\n", createVNode(_components.h2, {
      id: "day-two-the-code-the-tests-and-the-hole-underneath",
      children: "Day two: the code, the tests, and the hole underneath"
    }), "\n", createVNode(_components.p, {
      children: ["The Flutter agent’s change was small: the screen’s ", createVNode(_components.code, {
        children: "canCancel"
      }), " now reads ", createVNode(_components.code, {
        children: "order.canBeCancelled"
      }), " instead of repeating the condition. One rule, one place."]
    }), "\n", createVNode(_components.p, {
      children: ["The testing agent read the requirements before the code and wrote five tests named after the criteria. AC-3, “cancelling a preparing order is refused”, failed against the existing ", createVNode(_components.code, {
        children: "cancelOrder"
      }), ", which accepted any status. That failure is what ", createVNode(_components.a, {
        href: "/blog/ai-agents-testing-code-review-performance-ui/",
        children: "testing from requirements"
      }), " is for, and it went green once the architect’s rule landed."]
    }), "\n", createVNode(_components.p, {
      children: "Then the security agent read the deployed rules, and found the same rule missing one layer further down."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-finds-the-third-layer",
      children: "The command that finds the third layer"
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
            children: "sed"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -n"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 82,88p"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " firebase/firestore.rules"
          })]
        })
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
            children: "      allow update: if signedIn() && ("
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "        ownsRestaurant(resource.data.restaurantId) ||"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "        isRider() ||"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "        // A customer may only cancel their own order or mark it rated."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "        (resource.data.userId == request.auth.uid &&"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "         request.resource.data.diff(resource.data).affectedKeys()"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "           .hasOnly(['status', 'timeline', 'isRated']))"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      );"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The comment says a customer may only cancel or rate. The rule says something wider: a customer may change ", createVNode(_components.code, {
        children: "status"
      }), ", ", createVNode(_components.code, {
        children: "timeline"
      }), " and ", createVNode(_components.code, {
        children: "isRated"
      }), " on their own order to ", createVNode(_components.strong, {
        children: "any value, from any current state."
      }), " It limits which fields change, never what they change to. A customer who writes to Firestore directly, skipping the app, can set a ", createVNode(_components.code, {
        children: "preparing"
      }), " order to ", createVNode(_components.code, {
        children: "cancelled"
      }), ", or to ", createVNode(_components.code, {
        children: "delivered"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["So after day two, the cancel rule held in the screen and in the domain, and not in the database. The exploit path is concrete: sign in as the order’s customer, write ", createVNode(_components.code, {
        children: "{status: 'cancelled'}"
      }), " to an order that is ", createVNode(_components.code, {
        children: "preparing"
      }), ", and the write succeeds."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, one layer, with the rule living where it was first written: the screen's canCancel shows the button for placed or confirmed; the domain's cancelOrder accepts any of the seven statuses; the rules' customer update allows status, timeline and isRated to take any value; so a direct Firestore write sets status to cancelled while preparing. The red outcome: bypassable at two of three layers. On the right, three layers, with the same rule wherever a cancel can arrive: the screen reads Order.canBeCancelled, one condition rather than two; cancelOrder returns a failure when canBeCancelled is false; the rules check the transition, to cancelled only from placed or confirmed; and there is a test at each layer, AC-3, a bloc test and an emulator attack. The green outcome: the rule holds in UI, domain and database.",
          src: __1___images_ai_agents_cancel_rule_three_layers_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the cancel rule enforced in one layer and in all three."
      })]
    }), "\n", createVNode(_components.p, {
      children: "The fix states the transition, not just the fields:"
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
      "data-language": "javascript",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// A customer may cancel an order that has not started cooking, or rate one."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(resource.data.userId "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " request.auth.uid "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "&&"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  (request.resource.data.status "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'cancelled'"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " &&"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   resource.data.status "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'placed'"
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
            children: "'confirmed'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "] "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "&&"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   request.resource.data."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "diff"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(resource.data)."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "affectedKeys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "hasOnly"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'status'"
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
            children: "'timeline'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "])) "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "||"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  request.resource.data."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "diff"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(resource.data)."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "affectedKeys"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "hasOnly"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'isRated'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "])"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The penetration testing agent turned the finding into two permanent tests against the emulator: a customer cancelling their own ", createVNode(_components.code, {
        children: "preparing"
      }), " order (denied), and a customer setting their own order to ", createVNode(_components.code, {
        children: "delivered"
      }), " (denied). Both fail against today’s rules and pass against the fix, and both run on every push from then on. That is the difference between a finding and a guarantee."]
    }), "\n", createVNode(_components.p, {
      children: ["The privacy agent looked at the optional cancellation reason the product team wanted. Free text from a customer is unpredictable personal data, because people type anything. It went into ", createVNode(_components.code, {
        children: "privacy/data-inventory.md"
      }), " with a purpose and a retention period before it shipped."]
    }), "\n", createVNode(_components.h2, {
      id: "day-three-shipping",
      children: "Day three: shipping"
    }), "\n", createVNode(_components.p, {
      children: ["The localization agent caught a new string built the old way, ", createVNode(_components.code, {
        children: "'Cancel order ' + order.id + '?'"
      }), ", and turned it into one ICU message with a description for the translator, the same pattern ", createVNode(_components.a, {
        href: "/blog/ai-agents-accessibility-localization-documentation-seo/",
        children: "the reach agents"
      }), " found in ", createVNode(_components.code, {
        children: "partner_bloc.dart"
      }), ". The accessibility agent found the confirmation dialog’s close control had no name, and wrote the four-step TalkBack script; it took ten minutes to run."]
    }), "\n", createVNode(_components.p, {
      children: ["The release agent wrote the notes from the merged pull requests and the requirements file, so they said “you can now cancel an order before the restaurant starts preparing it” rather than naming a file. The analytics agent added ", createVNode(_components.code, {
        children: "order_cancelled"
      }), " to ", createVNode(_components.code, {
        children: "analytics/events.yaml"
      }), " with its place in the order funnel, before any code logged it."]
    }), "\n", createVNode(_components.h2, {
      id: "what-did-the-whole-thing-actually-cost",
      children: "What did the whole thing actually cost?"
    }), "\n", createVNode(_components.p, {
      children: "Here is the honest accounting."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "This feature"
      }), " took about a day longer at the front than writing the screen straight away. That day bought:"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "a business rule nobody had actually decided;"
      }), "\n", createVNode(_components.li, {
        children: "the rule moved from one screen into the domain;"
      }), "\n", createVNode(_components.li, {
        children: "a hole in the Firestore rules that the domain fix alone would have left open;"
      }), "\n", createVNode(_components.li, {
        children: "two attack tests that keep it closed;"
      }), "\n", createVNode(_components.li, {
        children: "an untranslatable string and an unnamed button caught before release."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Setting up the agents"
      }), " is the larger cost, and it is front-loaded. The first four agents (architect, review, testing, security) do most of the work; the rest are added when a real failure justifies them. No clean multiple comes out of one feature, and none is claimed here."]
    }), "\n", createVNode(_components.p, {
      children: "What the series does show is a pattern. Every failure in it was cheap on the day it was created and expensive by the time it was found. Across ten parts, the agents found these in one real app:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Found by"
          }), createVNode(_components.th, {
            children: "File"
          }), createVNode(_components.th, {
            children: "Finding"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Analyst, architect"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "order_tracking_state.dart"
            })
          }), createVNode(_components.td, {
            children: "Cancel rule only in a screen’s state"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Database"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "partner_state.dart"
            })
          }), createVNode(_components.td, {
            children: "Today’s count streams every order ever placed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Firebase, security"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "firestore.rules:76, 84"
            })
          }), createVNode(_components.td, {
            children: "Any rider reads and updates any order"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Testing"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "test/"
            })
          }), createVNode(_components.td, {
            children: ["93 tests; none cancels a ", createVNode(_components.code, {
              children: "preparing"
            }), " order"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "UI review"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "rider_dashboard_screen.dart"
            })
          }), createVNode(_components.td, {
            children: "A failed load reads “No jobs right now”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "DevOps"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "app_config.dart"
            })
          }), createVNode(_components.td, {
            children: "Backend chosen by a code default"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Release"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "android-distribute.yml"
            })
          }), createVNode(_components.td, {
            children: "Tester notes are the last commit subject"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Monitoring"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "pubspec.yaml"
            })
          }), createVNode(_components.td, {
            children: "No crash reporting"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dependencies"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "pubspec.yaml"
            })
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "uuid"
            }), " imported by no file"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Privacy"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "data-inventory.md"
            })
          }), createVNode(_components.td, {
            children: "Promise narrower than the rules"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Accessibility"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "restaurant_card.dart"
            })
          }), createVNode(_components.td, {
            children: "Favourite button announces only “button”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Localization"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "partner_bloc.dart"
            })
          }), createVNode(_components.td, {
            children: "A sentence built from English fragments"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Prompt engineering"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "monitoring.md"
            })
          }), createVNode(_components.td, {
            children: "Refusal condition buried mid-sentence"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Security, pen test"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "firestore.rules:82-88"
            })
          }), createVNode(_components.td, {
            children: "Customer can write any status on their own order"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "None of these is exotic. All of them sat in a well-structured, tested, public codebase, because each belonged to a job nobody had been given."
    }), "\n", createVNode(_components.h2, {
      id: "the-mistakes-worth-skipping",
      children: "The mistakes worth skipping"
    }), "\n", createVNode(_components.p, {
      children: "Across ten parts, the same errors reappear in different costumes."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "One giant agent."
        }), " Thirty responsibilities means no definition of done and a diff so wide the reviewer checks only the part they know."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Trusting a clean report without checking the input."
        }), " The repository’s rules instead of the deployed ones; one identity instead of two."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "An agent where a script belongs."
        }), " Licence scanning, secret detection, index checks. Deterministic work is faster, cheaper and unarguable as a hook."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A rule enforced in one layer."
        }), " The screen, or the domain, or the database. A cancel can arrive through any of them."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Doing the thinking after the shipping."
        }), " Rules written after the code, declarations before the analytics, crash reporting after launch."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "which-ai-agents-should-you-build-first",
      children: "Which AI agents should you build first?"
    }), "\n", createVNode(_components.p, {
      children: "Not thirty. Build four, in this order, and use them for a month before adding a fifth."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Solution architect."
        }), " Everything downstream inherits its decisions."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Code review."
        }), " Fastest to show value; turns comments you type every week into a file."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Testing."
        }), " Pointed at requirements, never at the implementation."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Security."
        }), " By now it has real structure to reason about, so its findings are specific."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Then add whichever agent maps to the thing that hurt most last month. If you have never been bitten by a licence, do not start there; if a dependency once cost you four days, you know where to begin."
    }), "\n", createVNode(_components.p, {
      children: ["The series in order: ", createVNode(_components.a, {
        href: "/blog/ai-coding-agent-team-software-project/",
        children: "the roster"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-project-planning-business-analyst-architect/",
        children: "planning and architecture"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-flutter-backend-api-database-firebase/",
        children: "the four build agents"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-testing-code-review-performance-ui/",
        children: "testing and review"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-devops-release-monitoring-analytics/",
        children: "shipping and monitoring"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-security-cybersecurity-penetration-testing/",
        children: "security"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-dependency-license-copyright-privacy/",
        children: "supply chain"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-accessibility-localization-documentation-seo/",
        children: "reach"
      }), " · ", createVNode(_components.a, {
        href: "/blog/ai-agents-prompt-skill-hook-agents-md-generators/",
        children: "the meta agents"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Fourteen agents for one feature sounds heavy.”"
        }), " Most ran for minutes. The expensive ones were the analyst’s question and the security review, and both found something."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why did the domain fix not close the hole?”"
        }), " Because Firestore rules are a separate entry point. A client can write to Firestore without going through your use cases."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who answered the BLOCKING question?”"
        }), " A person who owns the business rule. The agent’s job is to ask."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do the attack tests slow CI down?”"
        }), " Seconds, against the emulator. They are the cheapest insurance in the pipeline."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Where do we start on Monday?”"
        }), " The architect agent, and the test for your most important business rule at every layer it can be reached."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Pick one business rule and list every layer a request can reach it through."
      }), "\n", createVNode(_components.li, {
        children: "Check that each layer enforces it: screen, domain, database rules."
      }), "\n", createVNode(_components.li, {
        children: "Write the attack test that fails if the database layer does not."
      }), "\n", createVNode(_components.li, {
        children: "Read your rules’ comments next to their conditions; look for a comment wider than the code."
      }), "\n", createVNode(_components.li, {
        children: "Build the four agents before the fifth."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "The handoffs are the workflow. One agent’s open question becomes the next agent’s input."
      }), "\n", createVNode(_components.li, {
        children: "About fourteen agents touch one feature, not thirty. The rest have their own triggers."
      }), "\n", createVNode(_components.li, {
        children: "A business rule must hold in every layer a request can arrive through. The screen, the domain and the database rules are three different entry points."
      }), "\n", createVNode(_components.li, {
        children: "Every failure in this series was cheap on the day it was created. Put the check at the moment of creation."
      }), "\n", createVNode(_components.li, {
        children: "Start with four agents and let real pain pick the fifth."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-feature",
      children: "The next feature"
    }), "\n", createVNode(_components.p, {
      children: ["A month later the restaurant pause feature arrives as one sentence. The analyst agent asks what happens to orders already placed. The architect puts ", createVNode(_components.code, {
        children: "Restaurant.isAcceptingOrders"
      }), " on the entity. The testing agent names its criteria first. The security agent checks the rules before the screen exists, and the pen test agent writes the attack test for a customer placing an order at a paused restaurant through Firestore directly."]
    }), "\n", createVNode(_components.p, {
      children: "It fails. It is fixed before release."
    }), "\n", createVNode(_components.p, {
      children: ["None of this is Flutter-specific. Swap Firestore rules for row-level security and ", createVNode(_components.code, {
        children: "pubspec.yaml"
      }), " for a ", createVNode(_components.code, {
        children: ".csproj"
      }), ", and the roles, handoffs and triggers stay where they are. The stack decides what the hooks look for. It does not change who is on the team."]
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

const url = "src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/flutter-firebase-ai-agents-end-to-end-workflow.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/flutter-firebase-ai-agents-end-to-end-workflow.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/flutter-firebase-ai-agents-end-to-end-workflow/flutter-firebase-ai-agents-end-to-end-workflow.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
