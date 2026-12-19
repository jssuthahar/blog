import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_agents_cancel_rule_screen_vs_domain_png__ = new Proxy({"src":"/_astro/ai-agents-cancel-rule-screen-vs-domain.CEZ2qcRw.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/images/ai-agents-cancel-rule-screen-vs-domain.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/images/ai-agents-cancel-rule-screen-vs-domain.png");
							return target[name];
						}
					});

const __1___images_ai_agents_planning_analyst_architect_handoff_png__ = new Proxy({"src":"/_astro/ai-agents-planning-analyst-architect-handoff.DwzH6CUk.png","width":1018,"height":1166,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/images/ai-agents-planning-analyst-architect-handoff.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/images/ai-agents-planning-analyst-architect-handoff.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "AI Agents for Project Planning, Business Analysis and Solution Architecture",
  "seoTitle": "AI Planning and Architect Agents",
  "description": "The three AI agents that run before anyone writes code: planning, business analyst and solution architect, with real prompts and blocking hooks.",
  "highlight": "Most release delays are decided before anyone opens an editor: a four-bullet kickoff, a requirement with no edge cases, and an architecture decision nobody wrote down. A planning agent orders the work, a business analyst agent lists the states and open questions, and a solution architect agent turns each decision into an ADR plus a rule a hook can check.",
  "publishedAt": "2026-09-18T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "architecture",
  "tags": ["AI Coding Agents", "GitHub Copilot", "Solution Architecture", "Business Analysis", "Project Planning", "Flutter", "Firebase", "ADR", "AGENTS.md"],
  "series": "ai-agent-team",
  "seriesOrder": 2,
  "cover": "./images/ai-agents-project-planning-business-analyst-architect-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"Six words are not a spec\" and the lines \"Users can cancel an order. Plan, analyse, decide first.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Four-bullet kickoff, everyone nods\", an arrow labelled \"no edge cases\" to an amber box reading \"Cancel rule in one screen, cooking orders still cancellable\", and an arrow labelled \"the fix\" to a green box reading \"Analyst, then architect, rule in the domain, enforced\".",
  "draft": true,
  "faq": [{
    "q": "Can an AI agent write project requirements on its own?",
    "a": "No, and an agent that claims it can is the one to distrust. A business analyst agent is useful because it lists the states, the edge cases and the open questions a requirement leaves unanswered. Answering those questions needs a person who knows the business."
  }, {
    "q": "What is the difference between a planning agent and a business analyst agent?",
    "a": "A planning agent works on sequence: what must be finished before what, and where the schedule breaks. A business analyst agent works on meaning: what a feature does at its edges. One produces an order of work, the other produces acceptance criteria and open questions."
  }, {
    "q": "Where should an AI solution architect agent write its decisions?",
    "a": "In two places: an ADR file recording the decision and the rejected option, and the rules section of AGENTS.md so every later agent inherits it. A decision that exists only in a chat window gets contradicted within a month, usually by an agent that never saw it."
  }, {
    "q": "How do you stop an architect agent from inventing a design nobody asked for?",
    "a": "Give it constraints as input (team size, deadline, existing stack, offline needs) and require two options with trade-offs rather than one recommendation. An agent asked for the best design invents ambition. An agent asked to choose under constraints reasons about cost."
  }, {
    "q": "Are planning agents worth it on a two-person project?",
    "a": "The architect agent is. The planning agent usually is not, because with two people the sequencing conversation takes ten minutes in person. Build the architect agent first on a small team and add planning when a third or fourth person joins."
  }, {
    "q": "Where should a business rule like order cancellation live in a Flutter app?",
    "a": "In the domain layer, on the entity or use case, not in a screen. A rule kept in one screen state, like a canCancel getter, protects only that screen. Any other caller, such as a partner dashboard, an API or an agent, goes straight past it."
  }],
  "quiz": [{
    "q": "How should you judge a business analyst agent's output for 'Users can cancel an order'?",
    "options": ["By its open questions; a complete answer to a six-word requirement means it invented the missing parts", "By how many acceptance criteria it writes", "By its word count", "By whether it uses Given/When/Then"],
    "answer": "A",
    "explain": "With the seven OrderStatus values as context, the valuable output is the BLOCKING question: can a customer cancel after preparing starts, and who absorbs the cost? A person who owns the rule must answer it.",
    "exam": "AZ-400",
    "skill": "Design and implement processes and communications"
  }, {
    "q": "canCancel in the tracking screen's state only allows placed or confirmed orders. Why doesn't that protect an order cancelled from the partner dashboard?",
    "options": ["The partner dashboard is read-only", "The rule lives in one screen; the CancelOrder use case and repository accept any state, so other callers go straight past it", "canCancel is cached", "Partners can't cancel orders"],
    "answer": "B",
    "explain": "Business rules belong on entities or use cases. The fix adds canBeCancelled to the Order entity, and cancelOrder returns a failure when it is false.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }, {
    "q": "What is the planning agent's real job?",
    "options": ["Sequence and dependency: what blocks what, what can run in parallel, and which item hurts most if it slips", "Estimating hours precisely", "Writing the code", "Choosing the tech stack"],
    "answer": "A",
    "explain": "In the scenario, Payments needed a payment state on the order document that Orders had been built without. Drawing the arrows between the four bullets would have predicted those four days of rework.",
    "exam": "AZ-400",
    "skill": "Design and implement processes and communications"
  }, {
    "q": "The team agrees 'no Firestore import outside lib/data/'. Where should that decision be recorded?",
    "options": ["Only in a chat message", "Only in a diagram", "In the README's introduction", "In an ADR with the rejected option, plus a hook and an AGENTS.md rule that enforce it"],
    "answer": "D",
    "explain": "The ADR keeps the reasoning for the next person who wants to change it. The hook keeps the rule true until they do. AGENTS.md lets every later agent inherit it.",
    "exam": "AZ-400",
    "skill": "Design and implement a source control strategy"
  }, {
    "q": "The architect agent recommends a layout suited to eight developers, but you have three. What do you change?",
    "options": ["Hire five people", "Use the layout anyway", "The constraints in the prompt: team size, experience, deadline and existing stack, and ask for two options with trade-offs", "Ask for the 'best' architecture again"],
    "answer": "C",
    "explain": "An agent asked for the best design invents ambition. An agent asked to choose under stated constraints reasons about cost.",
    "exam": "AZ-305",
    "skill": "Design infrastructure solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "four-bullets-and-where-they-led",
    "text": "Four bullets, and where they led"
  }, {
    "depth": 2,
    "slug": "the-command-that-finds-the-hole",
    "text": "The command that finds the hole"
  }, {
    "depth": 2,
    "slug": "why-build-planning-agents-before-coding-agents",
    "text": "Why build planning agents before coding agents?"
  }, {
    "depth": 2,
    "slug": "the-project-planning-agent",
    "text": "The Project Planning Agent"
  }, {
    "depth": 2,
    "slug": "the-business-analyst-agent",
    "text": "The Business Analyst Agent"
  }, {
    "depth": 2,
    "slug": "the-solution-architect-agent",
    "text": "The Solution Architect Agent"
  }, {
    "depth": 2,
    "slug": "mistakes-worth-skipping",
    "text": "Mistakes worth skipping"
  }, {
    "depth": 2,
    "slug": "when-does-each-failure-get-caught",
    "text": "When does each failure get caught?"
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
    "slug": "the-next-requirement",
    "text": "The next requirement"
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
      children: "Most release delays are decided before anyone opens an editor: a four-bullet kickoff, a requirement with no edge cases, and an architecture decision nobody wrote down. Three agents run before the code. A planning agent orders the work, a business analyst agent lists the states and the open questions, and a solution architect agent turns each decision into an ADR plus a rule a hook can check."
    }), "\n", createVNode(_components.p, {
      children: "Picture the kickoff for MSDevBuild Eats. The document is four bullet points long. Login. Orders. Payments. Notifications."
    }), "\n", createVNode(_components.p, {
      children: "Everyone in the room has built apps before. Nobody thinks four bullets is a problem, because everyone has the same picture in their head. Nine weeks later it turns out they do not."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can open",
      children: [createVNode(_components.p, {
        children: ["The kickoff below is a scenario. The code it leads to is real: ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), " is an open-source Flutter food delivery app, and every file path in this article exists in it."]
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
        }), "\n"]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "four-bullets-and-where-they-led",
      children: "Four bullets, and where they led"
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
            children: "Kickoff: four bullets. All four streams start the same morning"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 3"
          }), createVNode(_components.td, {
            children: "Payments needs a payment state on the order document. Orders was built without room for one. Four days of rework"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 4"
          }), createVNode(_components.td, {
            children: "Three developers decide where Firestore calls live, separately, in three different files"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 9"
          }), createVNode(_components.td, {
            children: "Code-complete"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 4"
          }), createVNode(_components.td, {
            children: "A support ticket: a customer cancels an order the kitchen has already started, and the restaurant asks who pays for the food"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["In ", createVNode(_components.a, {
        href: "/blog/ai-coding-agent-team-software-project/",
        children: "the first part of this series"
      }), ", the release slipped by five weeks of non-code work. Three of those problems were decided in this kickoff. In a document database ", createVNode(_components.a, {
        href: "https://firebase.google.com/docs/firestore/data-model",
        children: "the shape is the design"
      }), ", so a schema that cannot hold a payment state is a rework, not a tweak. “Users can cancel an order” reached production as a support ticket. And the question of where Firebase calls may live was answered three ways in one week."]
    }), "\n", createVNode(_components.p, {
      children: "These are planning, analysis and architecture failures. They are the cheapest problems in software to fix and the most expensive to leave."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-finds-the-hole",
      children: "The command that finds the hole"
    }), "\n", createVNode(_components.p, {
      children: "The cancellation ticket is the easiest to trace, because the hole is still visible in the code. Two searches:"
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
            children: " -n"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"canCancel\""
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -A4"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/features/orders/bloc/order_tracking_state.dart"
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
            children: " -n"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"cancelOrder\""
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -A6"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/data/repositories/order_repository_impl.dart"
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
            children: "23:  bool get canCancel =>"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "24-      order != null &&"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "25-      (order!.status == OrderStatus.placed ||"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "26-          order!.status == OrderStatus.confirmed) &&"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "27-      !isCancelling;"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "142:  Future<Result<Order>> cancelOrder(String orderId, {String? reason}) {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "143-    return guard<Order>(() async {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "144-      final OrderModel current = await _remote.getOrderById(orderId);"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "145-      final OrderModel updated = OrderModel.fromEntity("
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "146-        current.advanceTo("
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "147-          OrderStatus.cancelled,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "148-          note: reason ?? 'Cancelled by customer',"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The business rule exists, and it lives in the wrong place. The order tracking screen only shows the cancel button while the order is ", createVNode(_components.code, {
        children: "placed"
      }), " or ", createVNode(_components.code, {
        children: "confirmed"
      }), ". The ", createVNode(_components.code, {
        children: "CancelOrder"
      }), " use case and the repository behind it accept any order in any of the seven ", createVNode(_components.code, {
        children: "OrderStatus"
      }), " states. The screen is safe. Every other caller is not: the partner dashboard, a future API, or an agent asked to “cancel order 1042” can cancel an order that is already in the oven."]
    }), "\n", createVNode(_components.p, {
      children: "Nothing here is a bug in the usual sense. Each line does what it was written to do. The requirement had a hole, and six words looked finished."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, the rule in one screen, from the six words \"users can cancel an order\": OrderTrackingState.canCancel allows placed or confirmed only; the CancelOrder use case has no status check; OrderRepositoryImpl.cancelOrder turns any order into cancelled; any other caller, a partner screen, an API or an agent, goes past the screen. The red outcome: a cooking order can still be cancelled. On the right, the rule in the domain, from a business analyst agent and then an architect agent: the analyst lists seven states and one question, who pays once cooking starts; a person answers, cancel only before preparing; the architect puts the rule on the Order entity with an ADR and a line in AGENTS.md; every caller goes through it, screen, partner, API and agent. The green outcome: the rule holds wherever cancel is called.",
          src: __0___images_ai_agents_cancel_rule_screen_vs_domain_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same six-word requirement, with the rule kept in one screen and with the rule moved into the domain."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-agents-six-words-not-a-spec']
    }), "\n", createVNode(_components.h2, {
      id: "why-build-planning-agents-before-coding-agents",
      children: "Why build planning agents before coding agents?"
    }), "\n", createVNode(_components.p, {
      children: "Because the failure is cheap here and expensive later. A bad plan costs an afternoon of rework. A bad architecture costs a rewrite in month four, when thirty screens depend on it."
    }), "\n", createVNode(_components.p, {
      children: "There is a second reason, specific to AI. Every coding agent built afterwards inherits these three decisions. The Flutter agent needs to know where Firebase calls may live. The testing agent needs acceptance criteria to test against. Skip these three and every later agent guesses, confidently, in slightly different directions."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow of six steps. One, kickoff notes as they are, four bullets and the real constraints. Two, the planning agent writes docs/delivery-plan.md with the order of work and dependencies. Three, the business analyst agent writes docs/requirements/cancel-order.md with states and open questions. Four, a person answers the BLOCKING questions, because the agent never invents a business rule. Five, the solution architect agent writes an ADR and checkable rules for AGENTS.md. Six, a hook enforces the rule, and every later agent and developer inherits it.",
          src: __1___images_ai_agents_planning_analyst_architect_handoff_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the three agents in order, each handing a file to the next, with a person in the middle."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-project-planning-agent",
      children: "The Project Planning Agent"
    }), "\n", createVNode(_components.p, {
      children: "The morning after the kickoff, someone asks the question that should have stopped the meeting: “Which of these can we start at the same time?” Nobody has an answer, so all four start at once. Payments needs a payment state on the order. Orders has already been built without one. Four days of rework, fully predictable from the four bullets if anyone had drawn the arrows between them."
    }), "\n", createVNode(_components.p, {
      children: ["That is the whole job of this agent. Not estimating; an AI agent does not fix estimation. Its job is ", createVNode(_components.strong, {
        children: "sequence and dependency"
      }), ": what blocks what, what can genuinely run in parallel, and which item hurts most if it slips."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the kickoff notes as they actually exist, however rough, plus the real constraints. Team size, who knows what, the deadline, and anything already built."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " an ordered list of deliverables with the dependency stated for each, the decisions needed before work starts, and a risk list where every risk names what it delays. It lives in ", createVNode(_components.code, {
        children: "docs/delivery-plan.md"
      }), ", in the repo, reviewed like code."]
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
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- .ai/prompts/project-planning.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "You are the project planning agent for a Flutter + Firebase mobile app."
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
            children: "Input: the kickoff notes below, plus these constraints:"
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
            children: " Team: {n} developers, skill gaps: {gaps}"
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
            children: " Fixed date: {date}. Already built: {existing}"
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
            children: "Produce:"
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
            children: " Deliverables in dependency order. For each: what must exist first, and why."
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
            children: " What can safely run in parallel, and what would make that unsafe."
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
            children: " Decisions needed before coding starts (data shape, auth model, offline behaviour)."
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
            children: " Risks. Each one names the deliverable it delays and an early warning sign."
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
            children: "Rules:"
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
            children: " Do not estimate in days. Sequence only."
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
            children: " If the notes do not say something you need, list it as an open question."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  Do not assume it."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The last rule earns its place. Without it the agent quietly invents a requirement and the plan looks complete, which is worse than a plan with four honest gaps."
    }), "\n", createVNode(_components.p, {
      children: "The hook keeps the plan from going stale. A plan that describes work nobody is doing is how teams learn to ignore plans."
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
            children: "# .githooks/pre-commit: a new feature folder must appear in the delivery plan"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "PLAN"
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
            children: "\"docs/delivery-plan.md\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "new_features"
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
            children: "$("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "git"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --name-only"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --diff-filter=A"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  |"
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
            children: " -oE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^lib/features/[a-z_]+'"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " $new_features; "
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name"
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
            children: "$("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "basename"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  if"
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
            children: " grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -qi"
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
            children: "$name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
            children: "$PLAN"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
            children: "    echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"planning: lib/features/"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " has no entry in "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$PLAN"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ".\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"Either add it to the plan or explain why it is unplanned work.\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    exit"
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
            children: "  fi"
          })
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
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {})]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Skills"
            })
          }), createVNode(_components.td, {
            children: "Delivery planning · your stack’s dependency shapes (a Firestore schema blocks more than a screen does)"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Kickoff, scope change, any new feature folder"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Feature work appears that no plan entry covers"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-business-analyst-agent",
      children: "The Business Analyst Agent"
    }), "\n", createVNode(_components.p, {
      children: "“Users can cancel an order.” Six words. Everyone nods."
    }), "\n", createVNode(_components.p, {
      children: "A business analyst agent is a cheap hole-finder. Give it a requirement in the words the business used, and it gives back the edges: the boundaries, the states the thing can be in, and the questions it cannot answer without a person."
    }), "\n", createVNode(_components.p, {
      children: ["That last part is what makes it valuable. ", createVNode(_components.strong, {
        children: "An agent that answers every question has invented most of the answers."
      }), " Judge this agent by its open questions, not by its acceptance criteria."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the requirement as written, the roles involved, and the existing rules it must not contradict, such as refund policy or payment provider limits."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " acceptance criteria in Given/When/Then form, an explicit state list, an edge case table, and open questions marked BLOCKING or NON-BLOCKING. The file lands in ", createVNode(_components.code, {
        children: "docs/requirements/<feature>.md"
      }), ", and it is what the testing agent later tests against."]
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
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- .ai/prompts/business-analyst.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Requirement (verbatim from the business): \"{requirement}\""
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Roles: {roles}. Existing rules you must not contradict: {policies}"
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
            children: "Produce:"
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
            children: " Acceptance criteria, Given/When/Then. One behaviour per criterion."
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
            children: " Every state this entity can be in, and which transitions are legal."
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
            children: " Edge cases as a table: situation | expected behaviour | confidence."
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
            children: " Open questions, each marked BLOCKING or NON-BLOCKING."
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
            children: "Rules:"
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
            children: " Never invent a business rule to close a gap. Raise it as a question."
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
            children: " For anything involving money or timing, assume it is underspecified."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Run against those six words with ", createVNode(_components.code, {
        children: "OrderStatus"
      }), " as context, the agent lists all seven states (", createVNode(_components.code, {
        children: "placed"
      }), ", ", createVNode(_components.code, {
        children: "confirmed"
      }), ", ", createVNode(_components.code, {
        children: "preparing"
      }), ", ", createVNode(_components.code, {
        children: "readyForPickup"
      }), ", ", createVNode(_components.code, {
        children: "outForDelivery"
      }), ", ", createVNode(_components.code, {
        children: "delivered"
      }), ", ", createVNode(_components.code, {
        children: "cancelled"
      }), ") and raises the question the kickoff skipped: ", createVNode(_components.em, {
        children: "“Can a customer cancel after the restaurant starts preparing? If yes, who absorbs the cost?”"
      }), " That one BLOCKING question is worth the whole exercise."]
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
            children: "# .githooks/pre-push: feature code needs a requirements file with no BLOCKING gaps"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "changed"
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
            children: "$("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "git"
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
            children: " --name-only"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " origin/main...HEAD"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  |"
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
            children: " -oE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^lib/features/[a-z_]+'"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " $changed; "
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  name"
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
            children: "$("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "basename"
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
            children: "  doc"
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
            children: "\"docs/requirements/"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ".md\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  [ "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-f"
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
            children: "$doc"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ] "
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
            children: " { "
          }), createVNode(_components.span, {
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
            children: " \"analysis: "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$doc"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " missing for feature '"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'\""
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
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  if"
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
            children: " \"BLOCKING\""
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
            children: "$doc"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
            children: "    echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"analysis: "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$doc"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " still has BLOCKING open questions:\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    grep"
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
            children: " \"BLOCKING\""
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
            children: "$doc"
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
            children: "    exit"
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
            children: "  fi"
          })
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
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {})]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Skills"
            })
          }), createVNode(_components.td, {
            children: "Requirements analysis · your domain’s rules (payments, refunds, delivery windows)"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new requirement, a change to an existing one"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Feature code is pushed with no requirements file, or with unresolved BLOCKING questions"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-solution-architect-agent",
      children: "The Solution Architect Agent"
    }), "\n", createVNode(_components.p, {
      children: ["The pattern is older than AI, only faster now. One developer puts a Firestore call inside a widget’s ", createVNode(_components.code, {
        children: "build()"
      }), " method. Another puts one in a service class. A third has already put one behind a repository and never said that was the rule, because it seemed obvious."]
    }), "\n", createVNode(_components.p, {
      children: "Three reasonable engineers, three answers, no argument, because nobody knows there is a disagreement. That is what an undocumented architecture decision looks like from inside. It does not feel like chaos. It feels like everyone quietly getting on with it."
    }), "\n", createVNode(_components.p, {
      children: ["The architect agent’s real output is not a diagram. ", createVNode(_components.strong, {
        children: "It is a written decision plus the rule that enforces it."
      }), " A diagram nobody reads changes no code."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the constraints, honestly stated. Team size and experience, offline needs, the stack that is already chosen, the deadline."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " two viable options with the trade-off named, a recommendation, and the condition that would flip it. Then two artefacts: an ADR in ", createVNode(_components.code, {
        children: "docs/adr/"
      }), " recording the decision and the rejected option, and rules to paste into ", createVNode(_components.a, {
        href: "/blog/agents-md-complete-playbook/",
        children: "AGENTS.md"
      }), " so every later agent inherits the decision instead of re-deciding it."]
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
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- .ai/prompts/solution-architect.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Constraints:"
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
            children: " Team: {size}, experience: {experience}"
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
            children: " Stack (fixed): {stack}. Offline: {offline}. Deadline: {deadline}"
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
            children: " Non-negotiables: {constraints}"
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
            children: "Produce:"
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
            children: " TWO viable architectures. For each: structure, state management,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   where external calls live, and the cost of being wrong about it."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " A recommendation, and the single condition that would flip it."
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
            children: " An ADR: context, decision, rejected option, consequences."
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
            children: " Rules for AGENTS.md, written as things an agent can check,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   not as principles. \"No Firestore import outside lib/data/\" beats"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   \"keep concerns separated\"."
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
            children: " Optimise for this team on this deadline, not for an ideal team."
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
            children: " If a constraint makes an option impossible, say so and drop it."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Point 4 is where most architecture documents fail. “Separation of concerns” cannot be checked by anything. “No Firestore import outside ", createVNode(_components.code, {
        children: "lib/data/"
      }), "” can be checked by a few lines of shell, and MSDevBuild Eats holds to it: one file in the whole of ", createVNode(_components.code, {
        children: "lib/"
      }), " imports ", createVNode(_components.code, {
        children: "cloud_firestore"
      }), ", and it is ", createVNode(_components.code, {
        children: "lib/data/datasources/remote/firestore_data_source.dart"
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
            children: "# .githooks/pre-commit: ADR-002, Firebase stays behind the data layer"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "offenders"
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
            children: "\"\""
          })]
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " $("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "git"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --name-only"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --diff-filter=ACM"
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
            children: " -E"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^lib/.*\\.dart$'"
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
            children: " -v"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^lib/data/'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "); "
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
            children: "  grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -qE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"package:(cloud_firestore|firebase_auth)/\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " && offenders"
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
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$offenders"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " $f"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-n"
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
            children: "$offenders"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ]; "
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
            children: " \"architecture: Firebase imported outside lib/data (ADR-002):"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$offenders"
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
            children: "  echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"Move the call into a data source and reach it through a repository.\""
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
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The same agent fixes the cancellation hole once a person has answered the analyst’s question. The rule moves onto the entity, so every caller meets it:"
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
            children: "// lib/domain/entities/order.dart: the rule, once, in the domain"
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
      }), " is false, the screen’s ", createVNode(_components.code, {
        children: "canCancel"
      }), " reads the entity instead of repeating the condition, and ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " gains one line: ", createVNode(_components.em, {
        children: "business rules live on entities or use cases, never in a screen’s state."
      }), " If you want the mechanics of blocking hooks, ", createVNode(_components.a, {
        href: "/blog/github-copilot-hooks-for-beginners/",
        children: "Copilot hooks for beginners"
      }), " covers them, and ", createVNode(_components.a, {
        href: "/blog/build-flutter-github-copilot-skill-riverpod-firebase/",
        children: "the Flutter Copilot Skill walkthrough"
      }), " turns rules like these into knowledge Copilot loads while it writes."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {})]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Skills"
            })
          }), createVNode(_components.td, {
            children: "Your stack’s architecture (layered Flutter, BLoC, repository pattern) · ADR writing"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Project start, a new external dependency, any decision that will be repeated"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Code violates a recorded ADR that has a mechanical rule"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Letting the architect agent design for the team you wish you had."
        }), " Asked for the best architecture, it returns a layout right for eight developers. With three, one still learning Firebase, the constraints in the prompt are what fix it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Accepting acceptance criteria with no open questions."
        }), " A complete-looking answer to a six-word requirement means the agent filled the gaps itself."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Writing ADRs and never turning them into rules."
        }), " A month of well-argued decision records and code that ignores them. The ADR is the reasoning; the hook is the enforcement."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Running planning once."
        }), " A plan from week one describes a project that no longer exists by week five. Re-run it at every scope change; it takes ten minutes."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "when-does-each-failure-get-caught",
      children: "When does each failure get caught?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Failure from the kickoff"
          }), createVNode(_components.th, {
            children: "Without these agents"
          }), createVNode(_components.th, {
            children: "With them"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Payments needs a field orders lacks"
          }), createVNode(_components.td, {
            children: "Week 3, four days of rework"
          }), createVNode(_components.td, {
            children: "Planning agent’s dependency list, before work starts"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Three places for Firestore calls"
          }), createVNode(_components.td, {
            children: "Week 4, found in review"
          }), createVNode(_components.td, {
            children: ["ADR-002 and a ", createVNode(_components.code, {
              children: "pre-commit"
            }), " check from day one"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cancel after cooking starts"
          }), createVNode(_components.td, {
            children: "Month 4, as a support ticket"
          }), createVNode(_components.td, {
            children: ["BLOCKING question in ", createVNode(_components.code, {
              children: "docs/requirements/"
            }), ", before the screen exists"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Each row moves from the expensive end of the project to the cheap end. None of them needs a better coding agent."
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Will the analyst agent slow down kickoff?”"
        }), " By about an hour. It saves the week the six-word requirement would cost later."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who answers the BLOCKING questions?”"
        }), " A person who owns the business rule. The agent’s job is to ask; deciding is not delegated."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why an ADR and a hook? Isn’t one enough?”"
        }), " The ADR keeps the reasoning for the next person who wants to change it. The hook keeps the rule true until they do."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Where should business rules live?”"
        }), " On entities and use cases. A rule in a screen’s state protects one screen."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do we need all three on a small team?”"
        }), " Start with the architect. Add the analyst when requirements start arriving as one-liners, and planning when the team passes three people."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Run the analyst prompt against your three most important one-line requirements."
      }), "\n", createVNode(_components.li, {
        children: ["Search for business rules that live in screen state, like ", createVNode(_components.code, {
          children: "canCancel"
        }), ", and list them."]
      }), "\n", createVNode(_components.li, {
        children: "Write one ADR for the decision your team has made three ways."
      }), "\n", createVNode(_components.li, {
        children: "Turn that ADR into a hook."
      }), "\n", createVNode(_components.li, {
        children: ["Add the rule to ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), " so every agent inherits it."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "These three agents run before any code exists, and every later agent inherits their output."
      }), "\n", createVNode(_components.li, {
        children: "Judge a business analyst agent by its open questions. Complete answers to an incomplete requirement mean it invented the missing parts."
      }), "\n", createVNode(_components.li, {
        children: "A planning agent sequences; it does not estimate. Dependencies are where rework hides."
      }), "\n", createVNode(_components.li, {
        children: "An architecture decision is finished when it exists as an ADR and as a rule a script can check."
      }), "\n", createVNode(_components.li, {
        children: "Business rules belong in the domain. A rule in one screen protects one screen."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-requirement",
      children: "The next requirement"
    }), "\n", createVNode(_components.p, {
      children: ["Two months later a new one-liner arrives: “Restaurants can pause orders when the kitchen is full.” The analyst agent returns five states and two BLOCKING questions, one of them about orders already placed when the pause starts. A person answers both in the same meeting. The architect agent puts the rule on the ", createVNode(_components.code, {
        children: "Restaurant"
      }), " entity and adds a line to ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "The feature reaches production with no support ticket attached."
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

const url = "src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/ai-agents-project-planning-business-analyst-architect.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/ai-agents-project-planning-business-analyst-architect.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-project-planning-business-analyst-architect/ai-agents-project-planning-business-analyst-architect.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
