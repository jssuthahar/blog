import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_code_review_refund_mechanical_vs_judgment_png__ = new Proxy({"src":"/_astro/copilot-code-review-refund-mechanical-vs-judgment.D8poHW9B.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/images/copilot-code-review-refund-mechanical-vs-judgment.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/images/copilot-code-review-refund-mechanical-vs-judgment.png");
							return target[name];
						}
					});

const __1___images_code_review_two_jobs_mechanical_and_judgement_png__ = new Proxy({"src":"/_astro/code-review-two-jobs-mechanical-and-judgement.Dyw6reBR.png","width":1378,"height":1044,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/images/code-review-two-jobs-mechanical-and-judgement.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/images/code-review-two-jobs-mechanical-and-judgement.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "GitHub Copilot Can't Replace Your Code Reviewer: Here's What It Can Actually Automate",
  "description": "A software architect on GitHub Copilot code review: build a Skill that automates the mechanical layer, and the limits that keep a human in the loop.",
  "publishedAt": "2026-05-23T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "engineering"],
  "tags": ["GitHub Copilot", "Copilot code review", "AI code review", "Copilot Skills", "SKILL.md", "Pull request review", "Code quality", "Enterprise", ".NET"],
  "cover": "./images/github-copilot-automate-code-review-limits-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"Copilot reviews how, not whether\" and the line \"Automate the checklist. Keep the judgment.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Analyze, tests, dependency rule: all green on the refund PR\", an arrow labelled \"mechanical pass\" to an amber box reading \"Review Skill: 0 blocking issues, two naming suggestions\", and an arrow labelled \"merged\" to a red box reading \"refund = order.subtotal: clean, tested, and the wrong number\".",
  "seoTitle": "GitHub Copilot Code Review Limits",
  "highlight": "GitHub Copilot cannot automate code review 100%. It reliably owns the mechanical layer: standards, naming, missing tests, obvious security smells, layer-boundary breaks. It cannot own the judgment layer: is this the right design, does it fit the business context, is the trade-off worth it, and who is accountable for what ships. Automate the checklist; keep the human for the conversation.",
  "series": "agents-md-instructions",
  "seriesOrder": 8,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "Can GitHub Copilot fully automate code review?",
    "a": "No. Copilot can automate the mechanical layer of review (coding standards, naming, missing tests, obvious security smells, and layer-boundary violations), but not the judgment layer. Whether a design fits the business context, and who is accountable for what ships, stays with a human."
  }, {
    "q": "What can an AI code review Skill reliably catch?",
    "a": "A well-written review Skill reliably catches rule-based issues: naming and formatting deviations, business logic sitting in a controller, missing unit tests, missing validators, hardcoded secrets, unstructured logging, swallowed exceptions, and responses that break your API contract. Checklist problems are where AI is tireless."
  }, {
    "q": "What does AI code review miss?",
    "a": "It misses design and architecture flaws that are correct line by line, code that is clean but solves the wrong problem, threat-model level security issues, and any trade-off that needs business context. It also has no accountability, and can bury the one comment that mattered under low-value nitpicks."
  }, {
    "q": "Should AI be allowed to approve or merge PRs?",
    "a": "No. Let AI produce a first-pass structured review and enforce standards, but keep a human as the accountability gate on approval and merge. Someone has to own what ships to production, and an AI cannot carry that responsibility. Use it to speed the review, not to remove the reviewer."
  }, {
    "q": "How do I make Copilot PR review more efficient without the noise?",
    "a": "Give the review Skill a strict output format (blocking issues, suggestions, then questions for the author) and tell it to report a few high-value items instead of every nitpick. Scope it to the diff, tie it to your real standards, and run it before a human opens the PR."
  }, {
    "q": "What is the difference between Copilot code review and CI checks?",
    "a": "Copilot code review reads the diff and reasons about it; it does not run anything. CI runs deterministic checks such as analyze, the test suite and grep-based architecture rules, and can block a merge. Use CI as the required gate and Copilot review as the advisory layer on top."
  }],
  "quiz": [{
    "q": "The refund pull request passed analyze, tests, the layering grep and the review Skill, yet refunded promo customers too much. What does that show?",
    "options": ["The review Skill was misconfigured", "AI review checks whether code is written well, not whether it is the right code; that judgment stays human", "The tests ran on the wrong branch", "flutter analyze has a bug"],
    "answer": "B",
    "explain": "The use case refunded order.subtotal instead of order.total. Every line was clean. Only a person who asked 'what did the customer pay?' could catch it.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "What output format should a review Skill use so a hardcoded secret isn't buried under nitpicks?",
    "options": ["Free prose, in file order", "One comment per line changed", "A single pass or fail verdict", "Blocking issues first, then at most five suggestions, then questions for the author"],
    "answer": "D",
    "explain": "Forcing priority and capping suggestions makes the model do the real job of a review, which is to prioritise. The Skill must also never write 'Approved' or 'LGTM'.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "A license policy must always block a merge. Where does it belong?",
    "options": ["In a GitHub Actions workflow set as a required status check in a branch-protection ruleset", "Only in the Copilot review Skill", "In copilot-instructions.md", "In the PR template"],
    "answer": "A",
    "explain": "Copilot review reads the diff and reasons about it; it runs nothing and never blocks. Deterministic checks are the gate, and Copilot is the advisory layer on top.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "Should an AI reviewer be allowed to approve or merge pull requests?",
    "options": ["Yes, if CI passes", "Yes, for small diffs", "No. A named human stays the accountability gate on approval and merge", "Yes, if it reports zero blocking issues"],
    "answer": "C",
    "explain": "Review is, at heart, accountability. When code fails at 2am a person is paged and owns the fix, and a tool can't be answerable for what ships.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "Which metric tells you whether a review Skill is producing signal or noise?",
    "options": ["Total comments posted", "Comments actioned divided by comments made", "Time to post the first comment", "Lines of code reviewed"],
    "answer": "B",
    "explain": "If the reviewer posts a hundred comments and developers resolve five, that's noise. The ratio is how you tune the Skill and show it earns its cost.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-pull-request-all-green",
    "text": "One pull request, all green"
  }, {
    "depth": 2,
    "slug": "the-commands-that-all-said-yes",
    "text": "The commands that all said yes"
  }, {
    "depth": 2,
    "slug": "code-review-is-really-two-jobs-not-one",
    "text": "Code review is really two jobs, not one"
  }, {
    "depth": 2,
    "slug": "building-a-copilot-review-skill-for-the-mechanical-layer",
    "text": "Building a Copilot review Skill for the mechanical layer"
  }, {
    "depth": 2,
    "slug": "the-skill-on-a-real-diff",
    "text": "The Skill on a real diff"
  }, {
    "depth": 2,
    "slug": "does-copilot-pr-review-actually-read-your-skill",
    "text": "Does Copilot PR review actually read your Skill?"
  }, {
    "depth": 2,
    "slug": "the-workflow-shift-that-makes-review-faster",
    "text": "The workflow shift that makes review faster"
  }, {
    "depth": 2,
    "slug": "the-honest-core-what-ai-code-review-misses",
    "text": "The honest core: what AI code review misses"
  }, {
    "depth": 2,
    "slug": "so-100-automated-no-here-is-the-split",
    "text": "So, 100% automated? No. Here is the split"
  }, {
    "depth": 2,
    "slug": "advisory-vs-enforceable-copilot-review-reasons-it-doesnt-run",
    "text": "Advisory vs enforceable: Copilot review reasons, it doesn’t run"
  }, {
    "depth": 2,
    "slug": "dos-and-donts-of-ai-assisted-pr-review",
    "text": "Do’s and don’ts of AI-assisted PR review"
  }, {
    "depth": 2,
    "slug": "where-this-fits",
    "text": "Where this fits"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-ai-assisted-review",
    "text": "How efficient is AI-assisted review?"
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
    "slug": "the-next-refund-change",
    "text": "The next refund change"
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
      children: "GitHub Copilot cannot automate code review 100%. It can own the mechanical layer of review, standards, naming, missing tests, obvious security smells and layer-boundary breaks, and it cannot own the judgment layer: whether this is the right code for the business, and who is accountable when it ships. This is where that line falls, shown on a pull request that passed everything and was still wrong."
    }), "\n", createVNode(_components.p, {
      children: ["Picture a pull request on the MSDevBuild Eats food delivery app: “feat: cancel order and refund”. It adds a ", createVNode(_components.code, {
        children: "CancelOrder"
      }), " use case, a button on the order screen and tests. ", createVNode(_components.code, {
        children: "flutter analyze"
      }), " is clean. The tests pass. The layering rule in CI is happy. The review Skill posts two naming suggestions and no blocking issues. A reviewer skims, agrees and merges."]
    }), "\n", createVNode(_components.p, {
      children: ["Three days later support notices that customers who used a promo code are being refunded more than they paid. The use case refunds ", createVNode(_components.code, {
        children: "order.subtotal"
      }), ", the price of the dishes, instead of ", createVNode(_components.code, {
        children: "order.total"
      }), ", what the customer was actually charged after fees and the promo discount. Every line passed review. The whole thing was wrong."]
    }), "\n", createVNode(_components.p, {
      children: ["That gives this article its sentence. ", createVNode(_components.strong, {
        children: "AI can review whether your code is written well. It cannot review whether your code is the right code."
      }), " You can automate most of the review work. You cannot automate the judgment. The gap between those two is where engineering happens."]
    }), "\n", createVNode(_components.p, {
      children: ["If Skills are new to you, start with ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "why Copilot Skills exist"
      }), ". Here we point a Skill at a harder target, pull request review itself, with the limits made explicit."]
    }), "\n", createVNode(_components.h2, {
      id: "one-pull-request-all-green",
      children: "One pull request, all green"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Step"
          }), createVNode(_components.th, {
            children: "What happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 10:00"
          }), createVNode(_components.td, {
            children: "The refund pull request goes up: a use case, a button, three tests"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 10:04"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "analyze"
            }), ", ", createVNode(_components.code, {
              children: "test"
            }), " and the dependency rule pass in CI"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 10:06"
          }), createVNode(_components.td, {
            children: "The review Skill posts: 0 blocking issues, 2 naming suggestions"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 11:30"
          }), createVNode(_components.td, {
            children: "A reviewer reads the Skill’s summary, skims the diff, approves"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Fri 15:00"
          }), createVNode(_components.td, {
            children: "Support: promo customers are getting back more than they paid"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-commands-that-all-said-yes",
      children: "The commands that all said yes"
    }), "\n", createVNode(_components.p, {
      children: "The food delivery app’s CI runs three deterministic checks on every pull request. Run them locally on the refund branch:"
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
            children: "flutter"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " analyze"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "                          # the lint and type check"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "flutter"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " test"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "                             # the whole suite, including the new use case"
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
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "  # the layering rule: must print nothing"
          })]
        })]
      })
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Check"
          }), createVNode(_components.th, {
            children: "Result on the refund branch"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "flutter analyze"
            })
          }), createVNode(_components.td, {
            children: "No issues found"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "flutter test"
            })
          }), createVNode(_components.td, {
            children: "All tests passed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dependency rule"
          }), createVNode(_components.td, {
            children: ["No Flutter imports in ", createVNode(_components.code, {
              children: "lib/domain"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pr-review-mechanical"
            }), " Skill"]
          }), createVNode(_components.td, {
            children: "0 blocking, 2 suggestions"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Four gates, four passes. Not one of them could have asked the only question that mattered: ", createVNode(_components.em, {
        children: "what did the customer pay?"
      }), " The tests passed because they were written with no promo in the order, so ", createVNode(_components.code, {
        children: "subtotal"
      }), " and ", createVNode(_components.code, {
        children: "total"
      }), " were the same number."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side for the pull request \"feat: cancel order and refund\". On the left, the mechanical layer, all green: step 1, flutter analyze with 0 issues; step 2, flutter test with all tests passing including the new use case; step 3, the dependency rule, with lib/domain still pure Dart; step 4, the pr-review-mechanical Skill with 0 blocking issues and 2 naming suggestions. The red outcome: merged with refund equal to order.subtotal. On the right, the judgment layer, one question asked by a person who knows the business: step 1, what did the customer pay, not what the dishes cost; step 2, order.total, which is subtotal plus fees minus the promo discount; step 3, a test for a promo order where the refund equals what was charged; step 4, a named reviewer approves, so someone is accountable for the rule. The green outcome: refund equals order.total, and a test that proves it.",
          src: __0___images_copilot_code_review_refund_mechanical_vs_judgment_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the refund pull request. Everything on the left can be automated; nothing on the right can."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-code-review-how-not-whether']
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Both lanes, in one repo",
      children: [createVNode(_components.p, {
        children: ["The advisory layer and the deterministic gate are both committed in my ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app",
          children: "food delivery app"
        }), ", so you can see the split rather than take my word for it."]
      }), createVNode(_components.ul, {
        children: ["\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Advisory"
          }), ": ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/skills/pr-review-mechanical/SKILL.md",
            children: createVNode(_components.code, {
              children: ".github/skills/pr-review-mechanical/SKILL.md"
            })
          }), ", the review Skill: ten rules, a capped output format, and a “do not flag” list for the two things in that repo which are deliberate"]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Its partner"
          }), ": ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/skills/flutter-feature/SKILL.md",
            children: createVNode(_components.code, {
              children: ".github/skills/flutter-feature/SKILL.md"
            })
          }), ", the Skill that ", createVNode(_components.em, {
            children: "writes"
          }), " features to the same rules, so writing and reviewing cannot disagree"]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Enforceable"
          }), ": ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/workflows/pr-checks.yml",
            children: createVNode(_components.code, {
              children: ".github/workflows/pr-checks.yml"
            })
          }), ": ", createVNode(_components.code, {
            children: "flutter analyze"
          }), ", ", createVNode(_components.code, {
            children: "flutter test"
          }), ", and a grep that fails the build if ", createVNode(_components.code, {
            children: "lib/domain"
          }), " picks up a Flutter import"]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.strong, {
            children: "Local"
          }), ": ", createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.githooks/pre-commit",
            children: createVNode(_components.code, {
              children: ".githooks/pre-commit"
            })
          }), ", the same checks before you push"]
        }), "\n"]
      }), createVNode(_components.p, {
        children: "The third job in that workflow is the honest one. The layering rule is exactly the kind of thing an advisory reviewer waves through on a busy Friday, so it is a grep that exits non-zero rather than a sentence in a Skill."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "code-review-is-really-two-jobs-not-one",
      children: "Code review is really two jobs, not one"
    }), "\n", createVNode(_components.p, {
      children: "Every review is two different jobs wearing one hat. Separating them is the whole trick."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Layer 1: mechanical."
      }), " Does this follow our standards? Is the naming consistent? Are there tests? Any obvious bug, any secret in the diff, any layer boundary crossed? This is rule-based. The answer does not depend on who wrote it or why. It is a checklist, and a checklist can be automated."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Layer 2: judgment."
      }), " Is this the right design for where the product is going? Does it fit the business rule that lives in someone’s head and a Jira ticket from March? Is this abstraction worth its complexity? And the one that never automates: who is accountable when this ships?"]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: ["The mechanical layer asks ", createVNode(_components.em, {
          children: "is this code written correctly?"
        }), " The judgment layer asks ", createVNode(_components.em, {
          children: "is this the correct code?"
        }), " Copilot is excellent at the first and cannot do the second."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Most disappointment with AI code review comes from expecting Layer 2 out of a tool that only reaches Layer 1. And the mechanical layer is exactly where your reviewers bleed time. Watch a senior review a PR and count the comments: most are mechanical: “rename this”, “this belongs in the handler”, “where is the test”. Real value, but boring, repetitive value that a rule could do. Worse, they get tired on it, so the mechanical noise crowds out the one design comment that mattered. That was my refund bug precisely."
    }), "\n", createVNode(_components.p, {
      children: "So the goal is not “replace reviewers.” It is “stop spending your most expensive people on a checklist.” Let us build something that owns Layer 1 and hands Layer 2 back to a human."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Layered diagram splitting code review into two jobs. A pull request arrives and passes through the mechanical layer, which Copilot owns reliably: standards and naming, missing tests, and obvious security smells such as hardcoded secrets and unparameterised SQL. Below it is the judgement layer, which a human owns and always will: whether this is the right change at all, the blast radius the diff does not show, and who signs their name. The result is a review that is faster and still owned.",
          src: __1___images_code_review_two_jobs_mechanical_and_judgement_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the split that makes the rest of this article make sense."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "building-a-copilot-review-skill-for-the-mechanical-layer",
      children: "Building a Copilot review Skill for the mechanical layer"
    }), "\n", createVNode(_components.p, {
      children: ["We build it the same way as the feature Skills earlier in the series. If you followed ", createVNode(_components.a, {
        href: "/blog/build-first-github-copilot-skill-dotnet-clean-architecture/",
        children: "the .NET Clean Architecture Skill"
      }), ", this is its partner: that Skill teaches Copilot to ", createVNode(_components.em, {
        children: "write"
      }), " a feature our way, this one teaches it to ", createVNode(_components.em, {
        children: "check"
      }), " a diff against the same rules. It is a ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " in its own folder under ", createVNode(_components.code, {
        children: ".github/skills"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Four parts matter. I will show the parts, not every line."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "1. A bounded description."
      }), " The description is the activation trigger. Copilot reads it on every task and loads the Skill only when the words match. Pack it with the phrases people actually type, and state what it must ", createVNode(_components.em, {
        children: "not"
      }), " own."]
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
            children: "pr-review-mechanical"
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
            children: "  Use when reviewing a pull request, diff, or set of changes in the .NET"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  backend. Performs the mechanical, rule-based review layer only: standards,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  naming, Clean Architecture layer boundaries, test coverage, structured"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  logging, secrets, error handling, ApiResponse<T> compliance. Trigger on"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  \"review this PR\", \"review this diff\", \"check these changes\"."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Does NOT decide whether the design or business approach is correct."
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
      children: "That last line is a safety feature, not a formality. Without it, Copilot produces confident sentences about architecture and people read them as approval, which is how you merge my refund bug with a green tick."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "2. The rules it enforces."
      }), " Encode your team’s real standards, concretely. Vague rules produce vague reviews. These mirror the feature Skill so writing and reviewing agree."]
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
            children: "Flag as issues:"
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
            children: " Layer boundaries — no logic, DbContext, or repository calls in a"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   controller. Controllers send a command/query and translate ApiResponse<T>."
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
            children: " Validation — every command taking user input needs a FluentValidation"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   validator. Missing = blocking."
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
              "--shiki-dark": "#ADBAC7"
            },
            children: " Tests — new handler logic needs a main-path and a failure-path xUnit"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   test. Zero tests on new behaviour = blocking."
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
            children: " API contract — all endpoints return ApiResponse<T>. Flag raw entities,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   anonymous objects, bare status codes."
          })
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
            children: " Logging — structured, named properties. Never log secrets or full bodies."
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
            children: " Secrets — no keys, connection strings, or tokens in the diff. Blocking."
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
            children: " Error handling — no empty catch, no swallowed exception."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "3. A strict output format."
      }), " This is the part almost everyone gets wrong. Free prose gives you a wall of mixed-priority comments where a hardcoded secret sits below a variable-name nitpick. Force priority first, and cap the noise."]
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
            children: "Respond in exactly this order:"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "### 1. Blocking issues   (must fix before merge; \"None\" if clean)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "### 2. Suggestions       (non-blocking; report AT MOST FIVE, highest impact)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-light-font-weight": "bold",
              "--shiki-dark": "#6CB6FF",
              "--shiki-dark-font-weight": "bold"
            },
            children: "### 3. Questions for the author  (needs human context you cannot infer)"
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
            children: "Never write \"Approved\", \"LGTM\", or \"ready to merge\". Approval is a human"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "decision."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The cap of five comes from pain. An uncapped AI review floods a PR with thirty low-value comments and buries the one that mattered. The cap forces the model to prioritise, which is the actual job of a review."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "4. A self-check"
      }), " so output stays consistent: blocking issues before suggestions, suggestions capped, no approval language, anything needing business context routed to “Questions for the author” instead of guessed at, every blocking issue tied to a line."]
    }), "\n", createVNode(_components.h2, {
      id: "the-skill-on-a-real-diff",
      children: "The Skill on a real diff"
    }), "\n", createVNode(_components.p, {
      children: "The mechanical layer is easiest to see on a backend diff. Here is the same “cancel order” feature as an ASP.NET Core endpoint, written the way Copilot often writes it without a feature Skill."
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
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// OrdersController.cs — the change under review"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "["
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "HttpPost"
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
            children: "\"{id}/cancel\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")]"
          })]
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
            children: "IActionResult"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Cancel"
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
            children: " id"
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
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    var"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " _db.Orders."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "FindAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(id);   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// data access in controller"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    if"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " (order "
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
            children: " null"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "return"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " NotFound"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();"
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
            children: "    order.Status "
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
            children: " \"Cancelled\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";                    "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// business logic in controller"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    order.CancelledAt "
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
            children: " DateTime.Now;              "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// local time, not UTC"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " _db."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "SaveChangesAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();"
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
            children: "    _logger."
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
            children: "\"Order \""
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " +"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " id "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \" cancelled\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// string concat log"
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
            children: "    return"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " Ok"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { order.Id, order.Status });     "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// anonymous object, not ApiResponse<T>"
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
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "It compiles. It works in a demo. It breaks four team rules at once. Here is what the Skill produces."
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
            children: "### 1. Blocking issues"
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
            children: " Logic and data access in controller (lines 4–9). FindAsync, status"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  change, and SaveChanges belong in a CancelOrderCommandHandler. Violates"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  the Clean Architecture layer boundary."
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
            children: " No validator for the cancel operation. Needs a FluentValidation validator."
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
            children: " No test. New cancel + not-found paths have zero xUnit coverage. Blocking."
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
            children: " Response breaks the API contract (line 13). Anonymous object instead of"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  ApiResponse<T>."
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
            children: "### 2. Suggestions"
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
            children: " Use DateTime.UtcNow, not DateTime.Now (line 6)."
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
            children: " Structured logging: LogInformation(\"Order {OrderId} cancelled\", id) (line 11)."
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
            children: "### 3. Questions for the author"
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
            children: " Should cancelling an already-shipped or already-cancelled order be"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  rejected? The status-transition rules are business logic I cannot infer —"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  please confirm with the domain owner."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Read that last section. The Skill did not pretend to know the cancellation rules. It flagged the gap and handed it to a human. That is exactly right: the AI clears the mechanical rubble and shines a light on the one thing that needs judgment. No model in the repo knows your refund policy."
    }), "\n", createVNode(_components.h2, {
      id: "does-copilot-pr-review-actually-read-your-skill",
      children: "Does Copilot PR review actually read your Skill?"
    }), "\n", createVNode(_components.p, {
      children: ["Short answer: yes, but read the fine print, and check current docs, because these features are moving fast. When Copilot reviews a PR it pulls your configuration from the ", createVNode(_components.strong, {
        children: "head branch"
      }), " (the branch with the changes, not base): repository custom instructions (", createVNode(_components.code, {
        children: ".github/copilot-instructions.md"
      }), "), path-specific ", createVNode(_components.code, {
        children: "*.instructions.md"
      }), " files, agent instructions, and Agent Skills in ", createVNode(_components.code, {
        children: ".github/skills/"
      }), " when they are relevant to the code being reviewed."]
    }), "\n", createVNode(_components.p, {
      children: ["Two honest caveats. Agent Skills and MCP servers for code review are currently in ", createVNode(_components.strong, {
        children: "public preview"
      }), " and can change; repository custom instructions are the stable, generally available baseline today. And to make a Skill target reviews, give its directory a review-focused name like ", createVNode(_components.code, {
        children: "code-review"
      }), " so Copilot associates it with PR review. There is also an ", createVNode(_components.code, {
        children: "excludeAgent: \"code-review\""
      }), " property to hide an instructions file from the reviewer. So the Skill we built is legitimately usable. Treat custom instructions as the reliable layer and the Skill as the richer preview layer on top."]
    }), "\n", createVNode(_components.h2, {
      id: "the-workflow-shift-that-makes-review-faster",
      children: "The workflow shift that makes review faster"
    }), "\n", createVNode(_components.p, {
      children: "The payoff is not “AI reviews your code.” It is a change in who does what, and when."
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
            children: "BEFORE — everything hits the human first"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Author opens PR → reviewer reads cold → writes 12 mechanical comments"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "→ reviewer now tired, gives design a tired glance → 2 days of back-and-forth"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "AFTER — AI clears the mechanical layer first"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Author opens PR → Skill posts structured review → author fixes blocking"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "issues first → reviewer opens a clean PR, skips the checklist → spends full"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "attention on design + the author's questions → human approves and merges"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The wins are concrete: the mechanical pass is done before a human opens the PR, standards land consistently no matter which reviewer is on duty, and juniors get instant feedback at 11pm instead of waiting for a reviewer to wake up. Your seniors stop spending scarce judgment on formatting. In short: the Skill does not review better than your best engineer. It removes the work that was stopping your best engineer from reviewing well."
    }), "\n", createVNode(_components.h2, {
      id: "the-honest-core-what-ai-code-review-misses",
      children: "The honest core: what AI code review misses"
    }), "\n", createVNode(_components.p, {
      children: "Now the part the hype skips. A misplaced trust here ships bugs. These are the AI code review limitations I have watched cost real hours."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It approves code that solves the wrong problem."
        }), " The refund pull request. Clean, tested, well named, wrong number. AI reviews ", createVNode(_components.em, {
          children: "how"
        }), ", not ", createVNode(_components.em, {
          children: "whether"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It misses design flaws that are correct line by line."
        }), " A circular dependency, a leaky abstraction, a pattern that dies past ten thousand orders: every individual line passes. Architecture is emergent across many files and the roadmap. A diff shows neither."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Its “best practice” suggestions can be outdated or invented."
        }), " I have seen it recommend a 2019 anti-pattern and an API that does not exist in our version. Treat every suggestion as a proposal from a well-read junior, not a ruling."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "On security it catches smells, not threats."
        }), " It flags a hardcoded key. It misses that your new endpoint lets user A cancel user B’s order because there is no ownership check."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It cannot weigh “is this complexity worth it.”"
        }), " Add a cache? A new abstraction? Split this service? Those are trade-offs against team size, timeline, and load. The model has no stake and no cost model."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It has no accountability."
        }), " When code fails at 2am, a person is paged, explains it, owns the fix. Review is, at heart, an act of accountability. You cannot delegate that to something that cannot be answerable."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "One real cost worth naming: Copilot code review is metered on most plans, so running it on every pull request is not free. Check your plan’s current terms. That is another reason to keep it a tight mechanical pass on small, focused diffs, which is also where any reviewer, human or AI, is most accurate."
    }), "\n", createVNode(_components.h2, {
      id: "so-100-automated-no-here-is-the-split",
      children: "So, 100% automated? No. Here is the split"
    }), "\n", createVNode(_components.p, {
      children: ["Chasing 100% is the wrong target; it makes you trust the tool exactly where it is weakest. The realistic goal is to shift the mechanical load off humans so their review time flows to design and risk. A good Skill can own the large majority of ", createVNode(_components.em, {
        children: "comments"
      }), " on a routine PR, because most comments are mechanical. But the few it cannot make are usually the ones that decide whether the feature is actually right."]
    }), "\n", createVNode(_components.p, {
      children: "The split, worth putting on the wall:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Layer"
          }), createVNode(_components.th, {
            children: "Owner"
          }), createVNode(_components.th, {
            children: "Example checks"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Mechanical"
            })
          }), createVNode(_components.td, {
            children: "AI review Skill"
          }), createVNode(_components.td, {
            children: ["Naming and formatting, layer boundaries, missing tests, missing validators, ", createVNode(_components.code, {
              children: "ApiResponse<T>"
            }), " contract, structured logging, hardcoded secrets, empty catch blocks"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Judgment"
            })
          }), createVNode(_components.td, {
            children: "Human reviewer"
          }), createVNode(_components.td, {
            children: "Is this the right design? Does it match the business rule? Is the abstraction worth it? Is the trade-off acceptable? Is the threat model sound? Who is accountable in production?"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Read it as a division of labour, not a competition. The AI is a ", createVNode(_components.em, {
        children: "different"
      }), " reviewer: tireless and consistent on exactly the layer where humans are slow and bored. Pair them and you get the best of both. Ask either to do the other’s job and you get the refund pull request."]
    }), "\n", createVNode(_components.h2, {
      id: "advisory-vs-enforceable-copilot-review-reasons-it-doesnt-run",
      children: "Advisory vs enforceable: Copilot review reasons, it doesn’t run"
    }), "\n", createVNode(_components.p, {
      children: "One limit people miss: the review bot does not execute anything. No git hooks, no scanners, no tests. It reads the diff and reasons about it. So any check that must be deterministic (a license policy, a security scan, the test suite) belongs in CI as a required check, with Copilot review as the advisory layer on top."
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
            children: "Deterministic gate (CI + hooks)          Advisory layer (Copilot review)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "license / security / tests               reads diff, reasons, nudges"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "→ required status check, BLOCKS merge    → comments, can miss, never blocks"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Take a license check on a .NET repo. Two lanes, four steps:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: ["Add a GitHub Actions workflow on ", createVNode(_components.code, {
          children: "pull_request"
        }), " that runs a real scanner and fails on a disallowed license."]
      }), "\n"]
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
      "data-language": "yaml",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# .github/workflows/license-check.yml"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "on"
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
            children: "pull_request"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "jobs"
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
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  licenses"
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
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    runs-on"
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
            children: "ubuntu-latest"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    steps"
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
            children: "      - "
          }), createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "uses"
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
            children: "actions/checkout@v4"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      - "
          }), createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "uses"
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
            children: "actions/setup-dotnet@v4"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      - "
          }), createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "run"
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
            children: "dotnet tool install --global dotnet-project-licenses"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      - "
          }), createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "run"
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
            children: "dotnet-project-licenses -i . --allowed-license-types MIT Apache-2.0 --failed"
          })]
        })]
      })
    }), "\n", createVNode(_components.ol, {
      start: "2",
      children: ["\n", createVNode(_components.li, {
        children: ["Make that workflow a ", createVNode(_components.strong, {
          children: "required status check"
        }), " in a branch-protection ruleset, so a failing scan blocks merge. This is the actual gate."]
      }), "\n", createVNode(_components.li, {
        children: ["(Advisory) Add a Copilot review instruction in ", createVNode(_components.code, {
          children: ".github/copilot-instructions.md"
        }), ", for example “flag any newly added dependency and confirm its license is on the approved list”, or point it at a checklist file. GitHub’s own docs show instructions like “apply the checks in ", createVNode(_components.code, {
          children: "/security/security-checklist.md"
        }), "”. The human-readable nudge then shows up in the PR too."]
      }), "\n", createVNode(_components.li, {
        children: "(Local) Mirror the scanner in a pre-commit or pre-push hook for fast, free feedback before push."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The rule to remember: Copilot review reasons, it doesn’t run. Deterministic checks are the gate; Copilot is the reasoning layer on top of it."
    }), "\n", createVNode(_components.h2, {
      id: "dos-and-donts-of-ai-assisted-pr-review",
      children: "Do’s and don’ts of AI-assisted PR review"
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
            children: "Use it as the first pass, before a human opens the PR"
          }), createVNode(_components.td, {
            children: "Let it auto-approve or auto-merge"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Demand a structured output: blocking / suggestions / questions"
          }), createVNode(_components.td, {
            children: "Accept a free-prose blob of mixed-priority comments"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cap the suggestions so signal beats noise"
          }), createVNode(_components.td, {
            children: "Let it flood the author with thirty nitpicks"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tie its rules to your real, written standards"
          }), createVNode(_components.td, {
            children: "Trust generic “best practice” suggestions blindly"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Keep a human as the accountability gate on merge"
          }), createVNode(_components.td, {
            children: "Remove the human because the AI passed it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Scope it to small, focused diffs"
          }), createVNode(_components.td, {
            children: "Point it at a 2,000-line PR and expect accuracy"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "where-this-fits",
      children: "Where this fits"
    }), "\n", createVNode(_components.p, {
      children: ["This review Skill clicks into the Skills that write code: the ", createVNode(_components.a, {
        href: "/blog/build-first-github-copilot-skill-dotnet-clean-architecture/",
        children: ".NET feature Skill"
      }), " writes backend code to a standard, the ", createVNode(_components.a, {
        href: "/blog/build-flutter-github-copilot-skill-riverpod-firebase/",
        children: "Flutter Skill"
      }), " does the same for mobile, the ", createVNode(_components.a, {
        href: "/blog/build-azure-copilot-skill-secure-cost-aware-bicep/",
        children: "Azure Skill"
      }), " guards infrastructure, and this one checks all of it against the same rules. Writing and reviewing speak one language."]
    }), "\n", createVNode(_components.p, {
      children: ["One metric is worth tracking from the first week: ", createVNode(_components.strong, {
        children: "comments actioned over comments made"
      }), ". If the AI reviewer posts a hundred comments and developers resolve five, you have noise, not review. That number is how you tune the Skill, and how you show it earns its cost."]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-ai-assisted-review",
      children: "How efficient is AI-assisted review?"
    }), "\n", createVNode(_components.p, {
      children: "The Skill takes the mechanical comments off the human, so human review time goes to the questions only a human can answer."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Human review only"
          }), createVNode(_components.th, {
            children: "Skill first, then a human"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Mechanical comments made by the human"
          }), createVNode(_components.td, {
            children: "most of them"
          }), createVNode(_components.td, {
            children: "almost none"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Time before the first feedback"
          }), createVNode(_components.td, {
            children: "hours, until a reviewer is free"
          }), createVNode(_components.td, {
            children: "minutes, before anyone opens the PR"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Questions about business rules asked"
          }), createVNode(_components.td, {
            children: "whenever there is time left"
          }), createVNode(_components.td, {
            children: "the reviewer’s whole job"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Who approves and owns the merge"
          }), createVNode(_components.td, {
            children: "a human"
          }), createVNode(_components.td, {
            children: "a human"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The refund pull request is the reason for the last row. The rule underneath: ", createVNode(_components.strong, {
        children: "automation should buy the reviewer time, never replace the reviewer’s judgment"
      }), ". A review that ends at “the Skill said 0 blocking” has automated the one part that should not be."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“If the Skill found nothing, why do we still need a reviewer?”"
        }), " Because the Skill checks how the code is written. The refund bug was in what the code does."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Can we make the Skill check business rules?”"
        }), " Only the ones you can write as rules: “refunds use ", createVNode(_components.code, {
          children: "order.total"
        }), "” can go in. Rules you have not thought of yet cannot."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Should the Skill block merges?”"
        }), " No. Deterministic checks block, in CI. The Skill advises."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we stop the Skill drowning us in nitpicks?”"
        }), " Cap suggestions at a handful and measure comments actioned over comments made."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What should reviewers read first now?”"
        }), " The Skill’s “questions for the author” section, then the parts of the diff that change money, permissions or data."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Split review into mechanical and judgment in your team’s own words, and write it down."
      }), "\n", createVNode(_components.li, {
        children: "Put the mechanical rules in a review Skill with a capped, three-section output."
      }), "\n", createVNode(_components.li, {
        children: "Put the must-never-break rules in CI, where they block."
      }), "\n", createVNode(_components.li, {
        children: "Require a named human approval on every merge."
      }), "\n", createVNode(_components.li, {
        children: "Add a test with a promo, a discount or an edge case to any change that touches money."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "GitHub Copilot cannot automate code review 100%. It owns the mechanical layer; judgment stays human."
      }), "\n", createVNode(_components.li, {
        children: "Mechanical (standards, tests, secrets, layer boundaries, contract) is rule-based and automatable. Judgment (design fit, business context, trade-offs, accountability) is not."
      }), "\n", createVNode(_components.li, {
        children: "A good review Skill needs a bounded description, real rules, a strict output format, and a suggestion cap to kill noise."
      }), "\n", createVNode(_components.li, {
        children: "The win is a workflow shift: AI clears mechanical comments before a human opens the PR."
      }), "\n", createVNode(_components.li, {
        children: "Known limits: it approves wrong-but-clean code, misses architecture and threat-model issues, gives outdated suggestions, and has no accountability."
      }), "\n", createVNode(_components.li, {
        children: "Never let AI approve or merge. Keep a human gate. Measure comments actioned, not comments made."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-refund-change",
      children: "The next refund change"
    }), "\n", createVNode(_components.p, {
      children: "Two weeks later a developer adds partial refunds: cancel one dish from an order. The review Skill runs first and posts one suggestion about a method name."
    }), "\n", createVNode(_components.p, {
      children: ["The reviewer skips the naming and goes straight to the “questions for the author” section, which now carries a line the team added to the Skill after the refund bug: “Does this change how much money moves? If so, which field is it based on?” The author answers in the thread: the refund is the dish’s share of ", createVNode(_components.code, {
        children: "order.total"
      }), ", after the promo. There is a test with a promo order to prove it."]
    }), "\n", createVNode(_components.p, {
      children: "The reviewer approves with their own name on it. That was always the part no tool could do."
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

const url = "src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/github-copilot-automate-code-review-limits.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/github-copilot-automate-code-review-limits.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-automate-code-review-limits/github-copilot-automate-code-review-limits.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
