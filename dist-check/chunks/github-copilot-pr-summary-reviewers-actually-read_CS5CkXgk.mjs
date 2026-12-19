import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_pr_summary_cart_refactor_before_after_png__ = new Proxy({"src":"/_astro/copilot-pr-summary-cart-refactor-before-after.C852qP3a.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/images/copilot-pr-summary-cart-refactor-before-after.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/images/copilot-pr-summary-cart-refactor-before-after.png");
							return target[name];
						}
					});

const __1___images_pr_summary_restates_the_diff_or_explains_it_png__ = new Proxy({"src":"/_astro/pr-summary-restates-the-diff-or-explains-it.CjQvxGCe.png","width":1638,"height":1402,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/images/pr-summary-restates-the-diff-or-explains-it.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/images/pr-summary-restates-the-diff-or-explains-it.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "GitHub Copilot PR Summary: How to Get Descriptions Reviewers Actually Read",
  "description": "The GitHub Copilot PR summary: why an auto-generated description that restates the diff is noise, and how to get one reviewers actually read.",
  "publishedAt": "2026-05-25T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "engineering"],
  "tags": ["GitHub Copilot", "Copilot pull request summary", "PR description", "AI PR description", "Pull request template", "Code review", "Developer productivity", "Enterprise", ".NET"],
  "seoTitle": "GitHub Copilot PR Summary Guide",
  "highlight": "A GitHub Copilot PR summary reads your diff and drafts a description, but its default failure mode is restating the diff, which is exactly what the diff already shows. The summary a reviewer needs answers what the diff cannot: why the change exists, what the blast radius is, how it was tested, and where to look first. Let the AI draft the what. You supply the why. That split is the whole trick.",
  "cover": "./images/github-copilot-pr-summary-reviewers-actually-read-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"PR summaries reviewers read\" and the line \"Copilot drafts the what. The author owns the why.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Description: fixes stuff, 11 files, no why, no risk named\", an arrow labelled \"read cold\" to an amber box reading \"A cart JSON shape change, one line in a file nearly skipped\", and an arrow labelled \"merged\" to a red box reading \"Old builds lose the cart, a rollback cannot undo it\".",
  "series": "agents-md-instructions",
  "seriesOrder": 9,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What is a GitHub Copilot PR summary?",
    "a": "It is a pull request description GitHub Copilot generates by reading your diff. On github.com you click the Copilot icon in the description field and select Summary; it produces a prose overview plus a bulleted list of changes and the files they touch. It is a first draft of the \"what\", never the why."
  }, {
    "q": "Can Copilot write my pull request description automatically?",
    "a": "Yes, for the mechanical part. Copilot drafts the summary of what changed from the diff, in the IDE or on github.com (not in the Copilot Free tier, and best from a blank description). It cannot write the parts that matter most (the reason, the risk, and the rollback plan), because those are not in the diff."
  }, {
    "q": "Why are AI PR summaries often useless?",
    "a": "Because they restate the diff and call it a summary. The reviewer can already read the diff. \"Added CalculateRefund method, modified OrdersController\" adds nothing. A useful summary explains why the change exists, what could break, and how it was verified, and AI cannot know that unless your template asks for it."
  }, {
    "q": "How do I make Copilot follow our PR template?",
    "a": "Commit a pull_request_template.md with the sections you want, and add repository custom instructions telling Copilot to fill those exact sections instead of restating the diff. Template support is still improving, so edit the \"why\" and \"risk\" sections yourself before you request review."
  }, {
    "q": "Should the AI or the author write the PR description?",
    "a": "Both, in that order. Let the AI draft the summary of changes so you are not staring at a blank box. Then the author owns the intent: the why, the risk, the rollback, the ticket link, and the one line telling the reviewer where to focus. The author is still accountable for what the description claims."
  }, {
    "q": "What should a pull request description include?",
    "a": "A one-line summary, why the change exists with a link to the issue, the key changes grouped by layer, the risk and how to roll back, how it was tested, and where the reviewer should focus. The diff already shows what changed, so the description earns its place with the why, the risk and the focus."
  }],
  "quiz": [{
    "q": "What is the default failure mode of a Copilot PR summary?",
    "options": ["It's too short", "It skips the file list", "It writes in the passive voice", "It restates the diff, which the reviewer can already read"],
    "answer": "D",
    "explain": "Copilot only sees the diff, so its default is a fluent restatement of what changed. The description earns its place with what the diff can't say: why, risk, testing and where to look.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "What is the most dangerous thing a Copilot PR summary can do if you let it?",
    "options": ["Use too many bullet points", "Forget the ticket number", "Invent a confident, plausible, wrong reason for the change", "Mention test files"],
    "answer": "C",
    "explain": "The AI can't know your intent. A reviewer who trusts an invented 'why' reviews against the wrong goal. The instruction block says 'Never invent a reason'.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "How do you make Copilot draft into the shape your team wants?",
    "options": ["Write a longer commit message", "Commit .github/pull_request_template.md and add PR summary guidance to the repository custom instructions", "Turn off the Summary feature", "Paste the template into every chat"],
    "answer": "B",
    "explain": "The template shapes the human, with Why, Risk & rollback and Reviewer focus sections. The instructions shape the AI so it fills those sections and flags risky changes on their own line.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Who owns the 'why' and the risk statement in a pull request description?",
    "options": ["The author, who stays accountable for what the description claims", "Copilot", "The reviewer", "The release manager"],
    "answer": "A",
    "explain": "Let the AI draft the changes. The author writes the reason, the risk, the rollback and the reviewer focus. Two minutes of the author's context saves the reviewer's first half hour.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "When should you press Copilot's Summary button for the best result?",
    "options": ["After filling in the template by hand", "After the PR is merged", "Only on draft PRs", "On a blank description field, before you type anything"],
    "answer": "D",
    "explain": "Historically Summary ignores or overrides text already typed, so half-filling a template first can wipe your work. Draft first, then edit. It isn't in the Copilot Free tier.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-afternoon-one-line-nobody-was-told-about",
    "text": "One afternoon, one line nobody was told about"
  }, {
    "depth": 2,
    "slug": "the-commands-that-would-have-found-the-risk",
    "text": "The commands that would have found the risk"
  }, {
    "depth": 2,
    "slug": "who-is-a-pr-description-actually-for",
    "text": "Who is a PR description actually for?"
  }, {
    "depth": 2,
    "slug": "what-the-github-copilot-pr-summary-does-today",
    "text": "What the GitHub Copilot PR summary does today"
  }, {
    "depth": 2,
    "slug": "the-core-problem-a-summary-that-restates-the-diff-is-noise",
    "text": "The core problem: a summary that restates the diff is noise"
  }, {
    "depth": 2,
    "slug": "the-pr-template-that-forces-the-right-content",
    "text": "The PR template that forces the right content"
  }, {
    "depth": 2,
    "slug": "steering-copilot-with-custom-instructions",
    "text": "Steering Copilot with custom instructions"
  }, {
    "depth": 2,
    "slug": "bad-summary-vs-good-summary-the-same-pr",
    "text": "Bad summary vs good summary: the same PR"
  }, {
    "depth": 2,
    "slug": "the-efficiency-payoff-and-how-it-ties-to-review",
    "text": "The efficiency payoff, and how it ties to review"
  }, {
    "depth": 2,
    "slug": "where-the-ai-still-gets-it-wrong",
    "text": "Where the AI still gets it wrong"
  }, {
    "depth": 2,
    "slug": "rolling-this-out-on-a-team",
    "text": "Rolling this out on a team"
  }, {
    "depth": 2,
    "slug": "dos-and-donts",
    "text": "Do’s and don’ts"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-a-good-description",
    "text": "How efficient is a good description?"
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
    "slug": "the-next-cart-change",
    "text": "The next cart change"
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
      children: "A GitHub Copilot PR summary reads your diff and drafts the pull request description for you. Left on its default, it restates the diff, which the reviewer can already read. The summary a reviewer actually reads answers what the diff cannot: why the change exists, what could break, and where to look first. This is how to get that one, shown on a pull request whose description said “fixes stuff”."
    }), "\n", createVNode(_components.p, {
      children: ["Picture a pull request on the MSDevBuild Eats food delivery app titled “refactor cart pricing”. The description says “fixes stuff”. The diff touches eleven files: pricing moves from the cart widget into ", createVNode(_components.code, {
        children: "PricingPolicy"
      }), ", a few names change, tests are updated. Buried in the middle, one line renames a field in the cart’s saved JSON, the ", createVNode(_components.code, {
        children: "cart_state"
      }), " key in ", createVNode(_components.code, {
        children: "shared_preferences"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "The reviewer spends forty minutes reverse-engineering the intent, reviews the pricing move carefully, and approves. The JSON rename goes through. Testers on the previous build open the app and their saved cart fails to load, and rolling the web build back does not help: the new data is already on their phones."
    }), "\n", createVNode(_components.p, {
      children: "A Copilot summary on default would have described that pull request as “refactored cart pricing and updated the cart model”. True, and no help to the reviewer."
    }), "\n", createVNode(_components.p, {
      children: ["If Skills and custom instructions are new to you, start with ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "why Copilot Skills exist"
      }), ". Read this alongside ", createVNode(_components.a, {
        href: "/blog/github-copilot-automate-code-review-limits/",
        children: "the limits of AI code review"
      }), "; a good summary and a good review are two halves of the same handoff."]
    }), "\n", createVNode(_components.h2, {
      id: "one-afternoon-one-line-nobody-was-told-about",
      children: "One afternoon, one line nobody was told about"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Time"
          }), createVNode(_components.th, {
            children: "What happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "13:00"
          }), createVNode(_components.td, {
            children: "“refactor cart pricing” goes up. Description: “fixes stuff”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "13:20"
          }), createVNode(_components.td, {
            children: "The reviewer opens the diff cold and starts with the widget changes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "13:55"
          }), createVNode(_components.td, {
            children: ["Pricing looks right. ", createVNode(_components.code, {
              children: "cart_repository_impl.dart"
            }), " is nearly skipped as “just the refactor”"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "14:00"
          }), createVNode(_components.td, {
            children: "Approved and merged. The web build deploys"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "16:30"
          }), createVNode(_components.td, {
            children: "Testers on the previous Android build report an empty cart after an app update and a downgrade"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-commands-that-would-have-found-the-risk",
      children: "The commands that would have found the risk"
    }), "\n", createVNode(_components.p, {
      children: "The app’s pull request template names the three things a rollback cannot undo. You can check a branch for all three before anyone reviews it:"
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
            children: "# How big is it?"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " --stat"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " main...refactor/cart-pricing"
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
            children: " tail"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -1"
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
            children: "# Anything touching the saved cart's shape?"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " main...refactor/cart-pricing"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib"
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
            children: " -nE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"kCart|cart_state|toJson|fromJson\""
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
            children: "# Security rules or the order status machine?"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " main...refactor/cart-pricing"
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
            children: " \"firestore.rules|storage.rules|order.dart|pricing_policy\""
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "On the scenario branch:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Check"
          }), createVNode(_components.th, {
            children: "Result"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Files changed"
          }), createVNode(_components.td, {
            children: "11"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Lines touching the saved cart’s JSON"
          }), createVNode(_components.td, {
            children: ["4, in ", createVNode(_components.code, {
              children: "cart_repository_impl.dart"
            }), " and the cart model"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Security rules or ", createVNode(_components.code, {
              children: "OrderStatus"
            })]
          }), createVNode(_components.td, {
            children: "none"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Four lines out of several hundred, and they were the only ones that mattered. A description that said “Risk: the ", createVNode(_components.code, {
        children: "cart_state"
      }), " JSON shape changes; old builds will not read it” would have sent the reviewer there first."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side for the same cart refactor. On the left, the description \"fixes stuff\", 11 files, no why and no risk: step 1, the reviewer reads the diff cold, reconstructing intent from code; step 2, pricing moves into PricingPolicy, reviewed carefully and looks fine; step 3, the cart_state JSON changes shape, one line in a file nearly skipped; step 4, approved on the second pass after 40 minutes, the risk still unnamed. The red outcome: old builds cannot read the saved cart. On the right, the template plus a Copilot draft plus the author, where Copilot writes what and the author writes why: step 1, why, one sentence and the issue, written by the author; step 2, changes grouped by layer, drafted by Copilot from the diff; step 3, risk, cart_state shape changes, flagged by the instructions and confirmed; step 4, reviewer focus on the migration, read that file first. The green outcome: 10 minutes, and a migration for old carts.",
          src: __0___images_copilot_pr_summary_cart_refactor_before_after_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same pull request, described two ways. The diff is identical; only the reviewer’s first ten minutes change."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-pr-summary-why-not-what']
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "The template and the instructions, committed",
      children: [createVNode(_components.p, {
        children: ["Both files below are live in the ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app",
          children: "food delivery app"
        }), ", filled in for that codebase rather than left generic, which is what makes the “Risk & rollback” section useful instead of decorative."]
      }), createVNode(_components.ul, {
        children: ["\n", createVNode(_components.li, {
          children: [createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/pull_request_template.md",
            children: createVNode(_components.code, {
              children: ".github/pull_request_template.md"
            })
          }), ": six sections, and the risk prompt names the three things in this app a rollback genuinely cannot undo"]
        }), "\n", createVNode(_components.li, {
          children: [createVNode(_components.a, {
            href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/copilot-instructions.md",
            children: createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            })
          }), ": the “PR summary guidance” section at the bottom is the instruction block from further down this article"]
        }), "\n"]
      }), createVNode(_components.p, {
        children: ["The risk section is the one worth stealing. Generic templates ask “is this risky?”, which everyone answers “no”. This one asks about a ", createVNode(_components.code, {
          children: "shared_preferences"
        }), " key changing shape, because the old build reads the new data and reinstalling does not fix it."]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "who-is-a-pr-description-actually-for",
      children: "Who is a PR description actually for?"
    }), "\n", createVNode(_components.p, {
      children: "The reframe that changes everything: A pull request description is not written for the author. The author already knows what they did. It is written for two other people:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The reviewer"
        }), ", right now, who has to decide whether this is safe to merge."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Future-you"
        }), ", a year from now, staring at ", createVNode(_components.code, {
          children: "git blame"
        }), " on a line that just caused an incident, trying to remember why it exists."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Neither of them can read your mind. Both of them can already read the diff. So the description has exactly one job: ", createVNode(_components.strong, {
        children: "add everything the diff cannot say."
      })]
    }), "\n", createVNode(_components.p, {
      children: "A good PR description answers five things, and only the first is in the diff:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Question"
          }), createVNode(_components.th, {
            children: "Who answers it"
          }), createVNode(_components.th, {
            children: "In the diff?"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.strong, {
              children: "What"
            }), " changed"]
          }), createVNode(_components.td, {
            children: "The diff, or the AI summary"
          }), createVNode(_components.td, {
            children: "Yes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.strong, {
              children: "Why"
            }), " it changed"]
          }), createVNode(_components.td, {
            children: "The author"
          }), createVNode(_components.td, {
            children: "No"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Risk / blast radius"
            })
          }), createVNode(_components.td, {
            children: "The author"
          }), createVNode(_components.td, {
            children: "No"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "How it was tested"
            })
          }), createVNode(_components.td, {
            children: "The author"
          }), createVNode(_components.td, {
            children: "No"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Where the reviewer should focus"
            })
          }), createVNode(_components.td, {
            children: "The author"
          }), createVNode(_components.td, {
            children: "No"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Look at that table for a second. The diff, and therefore the AI, owns exactly one row. The four rows that decide whether a review goes well are all things only a human knows. That is not a limitation of Copilot. That is the shape of the problem."
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: ["In short: the diff shows ", createVNode(_components.em, {
          children: "what"
        }), ". The description exists to add ", createVNode(_components.em, {
          children: "why"
        }), ", ", createVNode(_components.em, {
          children: "risk"
        }), ", ", createVNode(_components.em, {
          children: "test evidence"
        }), ", and ", createVNode(_components.em, {
          children: "where to look"
        }), ". An AI summary that only does “what” has restated the diff."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-the-github-copilot-pr-summary-does-today",
      children: "What the GitHub Copilot PR summary does today"
    }), "\n", createVNode(_components.p, {
      children: ["To be accurate about the current feature, because it moves fast: On github.com, when you open or edit a pull request, you click into the description field, select the Copilot icon in the toolbar, and choose ", createVNode(_components.strong, {
        children: "Summary"
      }), ". Copilot reads the diff and generates a prose overview of the change plus a bulleted list of what changed, with the files each bullet touches. There is also a “pull request assistant” style experience in the IDE and in Visual Studio that drafts the description from your commits and diff."]
    }), "\n", createVNode(_components.p, {
      children: "A few honest details that matter in practice:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["It is ", createVNode(_components.strong, {
          children: "not"
        }), " in the Copilot Free tier. You need a paid Copilot license."]
      }), "\n", createVNode(_components.li, {
        children: ["It works best from a ", createVNode(_components.strong, {
          children: "blank"
        }), " description field. Historically it ignores text you have already typed, so half-filling a template and then hitting Summary can wipe or override your work. Draft first, then edit."]
      }), "\n", createVNode(_components.li, {
        children: ["It reads the ", createVNode(_components.strong, {
          children: "diff and changed files"
        }), ". That is its entire world. It does not read your Jira ticket, your incident history, your Slack thread, or the rollback plan in your head."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["That last point is the whole story. Because the AI only sees the diff, its default output is a very fluent restatement of the diff. It will tell you a ", createVNode(_components.code, {
        children: "CalculateRefund"
      }), " method was added and ", createVNode(_components.code, {
        children: "OrdersController"
      }), " was modified. Both true. Both already visible one tab over. This is the failure mode I want you to design around."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Decision flowchart for a Copilot-drafted pull request description. It passes three questions: does it say anything the diff does not, in which case the answer is that it merely restated a diff the reviewer already has; does it say why rather than just what, otherwise the reviewer reads all eleven files to find out; and does it flag the risky part, otherwise the migration in the middle goes unnoticed. Surviving all three gives a description a reviewer actually reads.",
          src: __1___images_pr_summary_restates_the_diff_or_explains_it_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — three questions a description has to survive. Most fail the first."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-core-problem-a-summary-that-restates-the-diff-is-noise",
      children: "The core problem: a summary that restates the diff is noise"
    }), "\n", createVNode(_components.p, {
      children: ["I need to be blunt here, because the marketing around this feature never is. An auto-generated summary that parrots the diff does not save review time. It costs it. Now the reviewer reads a paragraph of prose ", createVNode(_components.em, {
        children: "and"
      }), " the diff, and the prose added nothing. Worse, fluent prose creates false confidence. It ", createVNode(_components.em, {
        children: "looks"
      }), " like context, so people skim it and assume the risky part was covered when it never was. That is precisely how the reviewer nearly missed the migration."]
    }), "\n", createVNode(_components.p, {
      children: ["The fix is not to abandon the AI. It is to change what the AI is drafting ", createVNode(_components.em, {
        children: "into"
      }), ". If you give Copilot a structured target (a template with the right sections and instructions to fill them), the generated draft stops being a diff echo and starts being a real first draft that a human finishes. Let me show you the machinery."]
    }), "\n", createVNode(_components.h2, {
      id: "the-pr-template-that-forces-the-right-content",
      children: "The PR template that forces the right content"
    }), "\n", createVNode(_components.p, {
      children: ["The single most effective thing you can commit today is a pull request template. Drop this file in your repo at ", createVNode(_components.code, {
        children: ".github/pull_request_template.md"
      }), " and every new PR opens pre-loaded with these sections. It costs nothing and it changes behaviour immediately, because an empty section is an obvious, embarrassing gap that people fill in."]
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
            children: "<!-- .github/pull_request_template.md -->"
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
            children: "## Summary"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- What does this PR do, in one or two plain sentences? -->"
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
            children: "## Why"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- Why is this change needed? Link the ticket or incident."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "     This is the part the diff can NOT tell the reviewer. -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Closes #"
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
            children: "## Changes"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- The key changes. The AI-generated summary can draft this section. -->"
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
            children: "## Risk & rollback"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- What is the blast radius? Any migration, data change, feature flag,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "     or breaking API change? How do we roll back if this goes wrong? -->"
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
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- How was this verified? Unit tests, manual steps, screenshots."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "     \"Trust me\" is not testing. -->"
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
            children: "## Reviewer focus"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "<!-- Where should the reviewer spend their attention?"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "     e.g. \"Look hard at the migration in OrdersDbContext.\" -->"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Notice what the template does. It makes “Why”, “Risk & rollback”, and “Reviewer focus” ", createVNode(_components.em, {
        children: "mandatory-looking"
      }), ". It puts ", createVNode(_components.code, {
        children: "Closes #"
      }), " right where the author has to type a ticket number. And it explicitly hands the “Changes” section to the AI, so the human effort goes where the human is irreplaceable. The template is the contract. The AI fills one clause of it."]
    }), "\n", createVNode(_components.p, {
      children: "One production note from experience: keep this template short. I have seen teams build a fourteen-section template with checkboxes for accessibility, i18n, telemetry, and six other concerns. Everyone ticks every box without reading. A template that demands too much gets satisfied dishonestly. Six sections people actually complete beat fourteen they rubber-stamp."
    }), "\n", createVNode(_components.h2, {
      id: "steering-copilot-with-custom-instructions",
      children: "Steering Copilot with custom instructions"
    }), "\n", createVNode(_components.p, {
      children: ["The template shapes the human. Custom instructions shape the AI. If your team uses repository custom instructions (the same mechanism covered in ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "Copilot custom instructions"
      }), "), you can tell Copilot how to write the summary so its draft lands in the right shape instead of as a diff dump."]
    }), "\n", createVNode(_components.p, {
      children: "An instruction block that works: It goes in your repo-level Copilot instructions:"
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
            children: "# PR summary guidance for Copilot"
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
            children: "When drafting a pull request description:"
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
            children: " Follow the structure in .github/pull_request_template.md."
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
            children: " Write the \"Changes\" section as a short, grouped list of what changed"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  and why each group of changes was made — not a file-by-file diff dump."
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
            children: " Do NOT restate the obvious. \"Modified OrdersController\" tells the"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  reviewer nothing they cannot see in the diff."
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
            children: " Flag anything that looks risky in its own line: database migrations,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  schema changes, deleted endpoints, changed public method signatures,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  new external calls, changes to auth or money calculations."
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
            children: " Leave the \"Why\", \"Risk & rollback\", and \"Reviewer focus\" sections"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  for the author to complete. Add a \"[author: fill this in]\" marker."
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
            children: " Never invent a reason for the change. If the intent is not clear"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  from the diff, say so instead of guessing."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Two lines in there do most of the work. “Flag anything that looks risky in its own line” is what would have surfaced the reviewer’s migration instead of hiding it in a bullet. And “Never invent a reason” is the guardrail against the AI’s worst habit: writing a confident, plausible, wrong explanation of ", createVNode(_components.em, {
        children: "why"
      }), " you made a change. I will come back to that."]
    }), "\n", createVNode(_components.p, {
      children: "A caveat: how strictly Copilot honours your template and instructions is still improving, and there is active community discussion about it. Treat the generated draft as a starting point, not a finished artifact. The point is not perfect obedience. The point is a better first draft."
    }), "\n", createVNode(_components.h2, {
      id: "bad-summary-vs-good-summary-the-same-pr",
      children: "Bad summary vs good summary: the same PR"
    }), "\n", createVNode(_components.p, {
      children: "To make this concrete, take an orders change: adding a refund calculation. Same diff, two descriptions."
    }), "\n", createVNode(_components.p, {
      children: "What the default AI summary tends to produce:"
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
            children: "## Summary"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "This pull request adds refund calculation to the Orders service."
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
            children: "## Changes"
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
            children: " Added CalculateRefund method to OrderService"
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
            children: " Modified OrdersController to expose a new POST /orders/{id}/refund endpoint"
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
            children: " Added RefundRequest and RefundResult models"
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
            children: " Updated OrdersDbContext"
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
            children: " Added RefundServiceTests"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Read it as the reviewer would. Every line is true. Every line is already in the diff. And the one thing that will hurt in production, “Updated OrdersDbContext”, is sitting quietly in the middle, giving no hint that it is a migration that changes a stored column. This summary passed the effort test and failed the reviewer."
    }), "\n", createVNode(_components.p, {
      children: "And the version where the AI drafted the “Changes” and the author did their two minutes of irreplaceable work:"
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
            children: "## Summary"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Adds a refund endpoint so support can issue partial refunds without a DB script."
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
            children: "## Why"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Support has been running manual SQL to refund customers since launch (see"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "INC-2291). This closes that hole. Closes #874."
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
            children: "## Changes"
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
            children: " New POST /orders/{id}/refund endpoint and RefundRequest/RefundResult models."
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
            children: " CalculateRefund refunds the amount the customer actually PAID"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  (post-discount), not the pre-discount total — this was the bug in INC-2291."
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
            children: " Migration on OrdersDbContext: adds a nullable RefundedAmount column."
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
            children: "## Risk & rollback"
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
            children: " Contains a DB migration (nullable column, additive — safe to roll forward)."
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
            children: " Touches money. If the calculation is wrong we over- or under-refund"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  real customers. Rollback: revert the deploy; the column can stay, it is nullable."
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
            children: " Unit tests cover full refund, partial refund, and the post-discount case"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  from INC-2291."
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
            children: " Manually tested against a staging order with a 15% discount applied."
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
            children: "## Reviewer focus"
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
            children: " Please check CalculateRefund against the INC-2291 scenario specifically."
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
            children: " Confirm the migration is additive and won't lock the table on deploy."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The second one is not longer for the sake of it. Every extra line is a thing the diff could not say. The migration is announced, not hidden. The money risk is stated. The exact scenario to scrutinise is named. the reviewer now starts his review from context, not from confusion. The AI wrote maybe half of that. The half that saved the afternoon was the author’s."
    }), "\n", createVNode(_components.h2, {
      id: "the-efficiency-payoff-and-how-it-ties-to-review",
      children: "The efficiency payoff, and how it ties to review"
    }), "\n", createVNode(_components.p, {
      children: ["This is where the summary and ", createVNode(_components.a, {
        href: "/blog/github-copilot-automate-code-review-limits/",
        children: "AI-assisted review"
      }), " meet. When the description carries the ", createVNode(_components.em, {
        children: "why"
      }), " and the ", createVNode(_components.em, {
        children: "risk"
      }), ", the reviewer’s attention shifts from decoding to judging. That is the entire point of a review: human judgment. A bad description wastes it on archaeology."]
    }), "\n", createVNode(_components.p, {
      children: "The workflow shift, before and after:"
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
            children: "BEFORE (empty or diff-restatement description)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Author: opens PR, writes \"fixes stuff\""
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> Reviewer: reads diff cold"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> Reviewer: guesses intent, opens the ticket, pings the author on Slack"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> Author (3 hours later, different time zone): answers"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> Reviewer: re-reads, finally reviews the actual design"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> ~40 min of reviewer time, most of it spent reconstructing context"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "AFTER (AI-drafted + author-supplied why/risk)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Author: opens PR, hits Summary, fills Why + Risk + Focus (2 min)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> Reviewer: reads a description that answers the questions up front"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> Reviewer: goes straight to the flagged migration and the money math"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "   -> ~10 min, spent on judgment, not archaeology"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["For a team split across time zones, that chat round-trip in the “before” flow is not three minutes. It is often the next working day. A good description is what keeps an async team from blocking on a question the description should have answered. That, plus cleaner ", createVNode(_components.code, {
        children: "git"
      }), " history and honest changelogs, is the real return. Not “AI writes my PRs for me.” Better handoffs between humans."]
    }), "\n", createVNode(_components.h2, {
      id: "where-the-ai-still-gets-it-wrong",
      children: "Where the AI still gets it wrong"
    }), "\n", createVNode(_components.p, {
      children: "I would be doing exactly the thing I criticise in AI hype if I did not lay out the limits plainly. Where a Copilot PR summary fails, from real use:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It restates the diff and calls it a summary."
        }), " The default output describes ", createVNode(_components.em, {
          children: "what"
        }), " and skips ", createVNode(_components.em, {
          children: "why"
        }), ". On its own it is often net-negative for review time."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It hallucinates the “why”."
        }), " The single most dangerous failure. The AI cannot know your intent, so if you let it, it writes a confident, plausible, wrong reason for the change. A reviewer who trusts that reason reviews against the wrong goal."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It buries the risky change."
        }), " Without instruction, a migration or a saved-data shape change gets one bullet among ten routine ones, exactly like the cart refactor."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It cannot assess risk."
        }), " It does not know that this table has 40 million rows, that this endpoint is on the checkout path, or that a similar change caused last quarter’s incident. Risk needs context the diff does not carry."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It has no rollback plan."
        }), " Rollback is an operational decision, not a code fact. The AI has nothing to draw on."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It can leak sensitive detail."
        }), " If a secret, a customer identifier, or an internal URL is in the diff, the summary can surface it into a description that is more visible and more copy-pasted than the diff itself."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "None of these are reasons to switch the feature off. They are the map of which parts the human must own."
    }), "\n", createVNode(_components.h2, {
      id: "rolling-this-out-on-a-team",
      children: "Rolling this out on a team"
    }), "\n", createVNode(_components.p, {
      children: "You do not adopt this by telling people to “write better PRs”. You adopt it by changing the defaults. The order to do it in:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Commit the PR template."
        }), " Add ", createVNode(_components.code, {
          children: ".github/pull_request_template.md"
        }), " with Summary / Why / Changes / Risk & rollback / Testing / Reviewer focus. This alone lifts the floor for every PR, with or without Copilot."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Commit the custom instructions."
        }), " Add the Copilot instruction block so generated summaries target your template and flag risky changes instead of restating the diff."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Make the culture rule explicit."
        }), " The author owns the ", createVNode(_components.em, {
          children: "why"
        }), ". The AI drafts the ", createVNode(_components.em, {
          children: "what"
        }), ". Write that sentence down somewhere the team sees it. Tools do not create the norm; the team does."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Optionally, add a CI gate."
        }), " A lightweight check that fails a PR whose description is empty or still all template comments. Do not over-tune it. The goal is to catch “fixes stuff”, not to police prose."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Pair it with the AI review setup."
        }), " The AI review runs the mechanical checklist; the good description points the human reviewer at the judgment call. Together they cover both layers."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Step 3 is the one teams skip, and it is the one that matters most. I have watched a perfect template fill up with ", createVNode(_components.code, {
        children: "[author: fill this in]"
      }), " markers that nobody replaced, because nobody agreed the author was on the hook for them."]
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
            children: "Use the AI for the first draft of “what changed”"
          }), createVNode(_components.td, {
            children: "Ship a summary that just restates the diff"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Keep a short, committed PR template"
          }), createVNode(_components.td, {
            children: "Build a 14-section template people rubber-stamp"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Write the “why” and ticket link yourself"
          }), createVNode(_components.td, {
            children: "Trust an AI-invented reason for the change"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "State the risk and rollback explicitly"
          }), createVNode(_components.td, {
            children: "Let the AI describe risk it cannot assess"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Name where the reviewer should focus"
          }), createVNode(_components.td, {
            children: "Bury a migration in a list of routine bullets"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Review the draft before requesting review"
          }), createVNode(_components.td, {
            children: "Paste secrets or customer data into the summary"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-a-good-description",
      children: "How efficient is a good description?"
    }), "\n", createVNode(_components.p, {
      children: "The author spends about two minutes on the why, the risk and the focus. The reviewer gets most of their first half hour back, and it goes to judgment instead of archaeology."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "“fixes stuff”"
          }), createVNode(_components.th, {
            children: "Template + Copilot draft + author"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Author’s time on the description"
          }), createVNode(_components.td, {
            children: "seconds"
          }), createVNode(_components.td, {
            children: "about 2 minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Reviewer’s time before real review starts"
          }), createVNode(_components.td, {
            children: "about 30 minutes"
          }), createVNode(_components.td, {
            children: "under 5"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Risky lines found"
          }), createVNode(_components.td, {
            children: "on the second pass, or not at all"
          }), createVNode(_components.td, {
            children: "first, because the description names them"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Questions back to the author"
          }), createVNode(_components.td, {
            children: "several, often the next day"
          }), createVNode(_components.td, {
            children: "usually none"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "two minutes of the author’s context saves the reviewer’s first half hour"
      }), ", because the author is the only person who already knows why."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Can Copilot write the whole description?”"
        }), " It can write the changes section. It cannot know why the change exists or what a rollback cannot undo, and if you let it, it will guess."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Won’t people leave the template markers in?”"
        }), " Some will. A small CI check that fails a pull request whose description is empty or still all template comments catches it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How long should the description be?”"
        }), " As short as the six sections allow. Most are ten lines."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who is responsible if the description is wrong?”"
        }), " The author. The AI drafts; the author signs."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What goes in Reviewer focus?”"
        }), " The one or two files where a mistake is expensive, named. The cart refactor’s answer was one file."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Commit ", createVNode(_components.code, {
          children: ".github/pull_request_template.md"
        }), " with Summary, Why, Changes, Risk & rollback, Testing and Reviewer focus."]
      }), "\n", createVNode(_components.li, {
        children: ["Name your app’s own un-rollback-able changes in the Risk prompt, the way the food delivery app names ", createVNode(_components.code, {
          children: "shared_preferences"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Add the PR summary guidance block to ", createVNode(_components.code, {
          children: "copilot-instructions.md"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: "Agree, out loud, that the author owns the why."
      }), "\n", createVNode(_components.li, {
        children: ["Run the risk ", createVNode(_components.code, {
          children: "grep"
        }), " on your own branches before you ask for review."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A Copilot PR summary on default restates the diff; the reviewer can already read the diff."
      }), "\n", createVNode(_components.li, {
        children: "The description earns its place with what the diff cannot say: why, risk, rollback and focus."
      }), "\n", createVNode(_components.li, {
        children: "Copilot drafts the changes; the author writes the why and signs the risk."
      }), "\n", createVNode(_components.li, {
        children: "A committed template plus summary instructions change the default for the whole team."
      }), "\n", createVNode(_components.li, {
        children: "Name the changes a rollback cannot undo, and check branches for them before review."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-cart-change",
      children: "The next cart change"
    }), "\n", createVNode(_components.p, {
      children: "A month later, the same developer changes how the cart stores applied promos. Copilot drafts the Changes section, grouped by layer. The author writes two lines by hand:"
    }), "\n", createVNode(_components.p, {
      children: ["“Why: promos need an expiry so stale codes stop applying. Risk: the ", createVNode(_components.code, {
        children: "cart_state"
      }), " JSON gains a field; old builds ignore it, and a migration fills it for existing carts. Reviewer focus: ", createVNode(_components.code, {
        children: "cart_repository_impl.dart"
      }), ", the migration.”"]
    }), "\n", createVNode(_components.p, {
      children: "The reviewer opens that file first, reads the migration, asks one question about a null expiry, and approves in twelve minutes. Nobody’s cart disappears."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.em, {
        children: "(These Copilot features change quickly. The exact buttons, tiers and behaviour above were current when written; check the GitHub Copilot documentation for what is live when you read this.)"
      })
    }), "\n", createVNode(_components.p, {
      children: "Sources:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: createVNode(_components.a, {
          href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/copilot-for-github-tasks/create-a-pr-summary",
          children: "Creating a pull request summary with GitHub Copilot — GitHub Docs"
        })
      }), "\n", createVNode(_components.li, {
        children: createVNode(_components.a, {
          href: "https://devblogs.microsoft.com/visualstudio/let-github-copilot-draft-of-your-pull-request-description/",
          children: "Let GitHub Copilot draft your pull request description — Visual Studio Blog"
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

const url = "src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/github-copilot-pr-summary-reviewers-actually-read.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/github-copilot-pr-summary-reviewers-actually-read.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-pr-summary-reviewers-actually-read/github-copilot-pr-summary-reviewers-actually-read.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
