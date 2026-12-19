import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_why_a_long_chat_costs_more_each_turn_png__ = new Proxy({"src":"/_astro/why-a-long-chat-costs-more-each-turn.ZaqnSaRi.png","width":978,"height":878,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/images/why-a-long-chat-costs-more-each-turn.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/images/why-a-long-chat-costs-more-each-turn.png");
							return target[name];
						}
					});

const __1___images_save_ai_tokens_same_question_two_threads_png__ = new Proxy({"src":"/_astro/save-ai-tokens-same-question-two-threads.2Vp29NxO.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/images/save-ai-tokens-same-question-two-threads.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/images/save-ai-tokens-same-question-two-threads.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "How to Save AI Tokens: 15 Habits That Cut My Copilot Context Waste",
  "description": "Fifteen tested habits that cut monthly AI token usage without cutting how much you use AI, from context discipline to knowing when to restart a chat.",
  "publishedAt": "2026-06-01T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "engineering"],
  "tags": ["GitHub Copilot", "AI tokens", "token optimization", "context window", "prompt engineering", "AI-assisted development", "developer productivity", "Copilot agent mode"],
  "seoTitle": "How to Save AI Tokens: 15 Copilot Tips",
  "highlight": "The largest AI token saving is a shorter conversation, not a shorter prompt. Every turn resends the whole thread and every attached file. Start a new chat per task, select the method instead of attaching the file, name the symbol you mean, and ask for a diff. On a real Flutter fix that took one thread from about 212,000 tokens to about 20,000.",
  "series": "agents-md-instructions",
  "cover": "./images/save-ai-tokens-tips-copilot-context-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"Save AI tokens, 15 habits\" and the line \"The cost is the conversation, not the prompt.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Three files attached, 12 turns, and four whole files returned\", an arrow labelled \"the same question\" to a red box reading \"About 212,000 tokens for a 15-line fix\", and an arrow labelled \"asked again\" to a green box reading \"Select, name it, ask for a diff, about 20,000 tokens\".",
  "seriesOrder": 13,
  "featured": false,
  "draft": false,
  "faq": [{
    "q": "What is the fastest way to reduce AI token usage?",
    "a": "Start a new chat for every new task. A conversation resends its entire history on each turn, so a ten-turn thread pays for the same attached files ten times. Closing the thread and reopening with a sharper prompt is usually the biggest single saving, and the answers improve because the model is not carrying earlier wrong turns."
  }, {
    "q": "Does attaching a whole file cost more than selecting part of it?",
    "a": "Yes, by a wide margin. In a real Flutter app, a 499-line checkout screen measured 3,014 tokens, while the 38-line method the question was about measured 269. Selecting that method gives the same answer for under a tenth of the context, and accuracy often improves because less unrelated code distracts the model."
  }, {
    "q": "Do instruction files like AGENTS.md waste tokens?",
    "a": "A small one saves far more than it costs. It is resent on every request, so keep it near 100 lines and push detail into reference files the agent loads only when needed. A 108-line AGENTS.md measured 1,096 tokens. It pays for itself by removing exploration and correction rounds, each of which resends the whole context."
  }, {
    "q": "Should I ask AI for a diff instead of the full file?",
    "a": "Almost always. For a 15-line fix across four Dart files, the full files came back as 7,279 output tokens and the unified diff as 916. Output tokens are usually billed at a higher rate than input, and a diff is faster to review and cannot hide quiet edits elsewhere in the file."
  }, {
    "q": "How can I check how many tokens my prompt uses?",
    "a": "Paste it into a public tokenizer such as the OpenAI tokenizer page, or count locally with the tiktoken library. Do this once for a typical file in your own codebase. Measured with o200k_base, Dart came in near 6.5 tokens per line and Markdown near 10; budget up to 10 per line for dense C# or TypeScript."
  }, {
    "q": "Why does a long Copilot chat cost so much more than a short one?",
    "a": "The model is stateless, so the client resends the whole conversation and every attached file on each turn. The total grows with the square of the number of turns. Ten turns over two 300-line files cost about 94,000 tokens; the same ten questions batched into two turns cost about 23,000."
  }],
  "quiz": [{
    "q": "Turn 3 of a Copilot chat comes back wrong. What is the cheapest next move?",
    "options": ["Explain the mistake in turn 4", "Attach more files and ask again in the same thread", "Switch to agent mode", "Close the chat and rewrite the first prompt with the missing fact"],
    "answer": "D",
    "explain": "A correction turn buys the whole thread again, and the wrong answer stays in context steering everything after it. Restarting costs a fraction as much and gives a cleaner answer.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "The fee bug's cause was on line 43 of a file nobody attached. Which two habits together would have put it in context on turn 1?",
    "options": ["Batch questions and cap explanations", "Use a bigger model and a longer prompt", "Search for the symbol first, then select and name it in the question", "Attach every file in lib/"],
    "answer": "C",
    "explain": "One grep for smallOrderFee found the merge in order_repository_impl.dart. Selecting createOrder and the two fee getters cost 381 tokens instead of 7,591, and the selection held the answer.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Why ask Copilot for a unified diff instead of the full fixed files?",
    "options": ["Output tokens cost more, and the diff was 916 tokens against 7,279; it is also easier to review and can't hide quiet edits", "Diffs are free", "Copilot can't return full files", "Diffs skip tests"],
    "answer": "A",
    "explain": "Fifteen changed lines across four files came back as four whole files at 7,279 output tokens, or as one diff at 916.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "Which Copilot Business and Enterprise feature keeps lock files and *.g.dart files out of every request without anyone remembering?",
    "options": ["Content exclusion at the repository or organisation level", "Prompt caching", "Agent mode", "Code referencing filter"],
    "answer": "A",
    "explain": "Generated and vendored files are token weight with almost no signal, and agent mode reads files on its own. Exclusion applies to every request.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "An agent opens the wrong folder and starts editing a file you never mentioned. What should you do?",
    "options": ["Let it finish; it may recover", "Stop it at once, fix the prompt and start again", "Give it more turns", "Increase the model size"],
    "answer": "B",
    "explain": "A misunderstanding agent compounds rather than self-corrects. Every step reads more files and carries them into the next. Letting a wrong run finish is the most expensive habit on the list.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "the-thread-that-cost-212000-tokens",
    "text": "The thread that cost 212,000 tokens"
  }, {
    "depth": 2,
    "slug": "why-did-it-cost-that-much",
    "text": "Why did it cost that much?"
  }, {
    "depth": 2,
    "slug": "why-does-a-long-ai-chat-cost-so-much",
    "text": "Why does a long AI chat cost so much?"
  }, {
    "depth": 3,
    "slug": "1-one-task-one-chat",
    "text": "1. One task, one chat"
  }, {
    "depth": 3,
    "slug": "2-when-an-answer-is-wrong-restart-instead-of-arguing",
    "text": "2. When an answer is wrong, restart instead of arguing"
  }, {
    "depth": 3,
    "slug": "3-batch-related-questions-into-one-turn",
    "text": "3. Batch related questions into one turn"
  }, {
    "depth": 2,
    "slug": "context-discipline-pay-for-what-you-need",
    "text": "Context discipline: pay for what you need"
  }, {
    "depth": 3,
    "slug": "4-select-do-not-attach",
    "text": "4. Select, do not attach"
  }, {
    "depth": 3,
    "slug": "5-name-the-symbol-not-the-area",
    "text": "5. Name the symbol, not the area"
  }, {
    "depth": 3,
    "slug": "6-paste-the-failure-not-the-log",
    "text": "6. Paste the failure, not the log"
  }, {
    "depth": 3,
    "slug": "7-keep-instruction-files-small-and-push-detail-into-references",
    "text": "7. Keep instruction files small, and push detail into references"
  }, {
    "depth": 3,
    "slug": "8-exclude-generated-and-vendored-code-from-context",
    "text": "8. Exclude generated and vendored code from context"
  }, {
    "depth": 2,
    "slug": "output-discipline",
    "text": "Output discipline"
  }, {
    "depth": 3,
    "slug": "9-ask-for-a-diff-not-a-file",
    "text": "9. Ask for a diff, not a file"
  }, {
    "depth": 3,
    "slug": "10-cap-the-explanation",
    "text": "10. Cap the explanation"
  }, {
    "depth": 3,
    "slug": "11-do-the-thinking-in-the-prompt",
    "text": "11. Do the thinking in the prompt"
  }, {
    "depth": 3,
    "slug": "12-match-the-model-to-the-mechanical-work",
    "text": "12. Match the model to the mechanical work"
  }, {
    "depth": 2,
    "slug": "agent-mode-where-the-real-money-goes",
    "text": "Agent mode: where the real money goes"
  }, {
    "depth": 3,
    "slug": "13-stop-an-agent-the-moment-it-goes-off-course",
    "text": "13. Stop an agent the moment it goes off course"
  }, {
    "depth": 3,
    "slug": "14-prepare-before-an-agent-run-the-way-you-would-for-a-deploy",
    "text": "14. Prepare before an agent run, the way you would for a deploy"
  }, {
    "depth": 3,
    "slug": "15-measure-yourself-once-then-trust-the-numbers",
    "text": "15. Measure yourself once, then trust the numbers"
  }, {
    "depth": 2,
    "slug": "the-same-question-asked-again",
    "text": "The same question, asked again"
  }, {
    "depth": 2,
    "slug": "what-i-did-not-bother-with",
    "text": "What I did not bother with"
  }, {
    "depth": 2,
    "slug": "how-much-do-the-habits-save",
    "text": "How much do the habits save?"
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
    "slug": "the-next-ticket",
    "text": "The next ticket"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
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
      children: "The largest AI token saving is a shorter conversation, not a shorter prompt. Every turn resends the whole thread and every attached file, so the habits that matter are about context: one task per chat, select the method instead of attaching the file, name the symbol you mean, and ask for a diff instead of a rewritten file. On one real fix in a Flutter app, that took a single question from about 212,000 tokens to about 20,000."
    }), "\n", createVNode(_components.p, {
      children: "A tester files a short bug against the MSDevBuild Eats food delivery app: “Service fee jumps by RM 2 after placing the order.” Checkout said RM 1.50. The order tracking screen says RM 3.50. The total is the same on both."
    }), "\n", createVNode(_components.p, {
      children: ["In ", createVNode(_components.a, {
        href: "/blog/ai-token-budget-daily-copilot-workflow/",
        children: "the previous part"
      }), " the month was divided into a daily budget and every task was routed to a tier before typing. Routing is the big lever. This article is the small ones, and there are more of them than expected. They are 15 habits, and almost none of them are features you can switch on. They follow from how these tools work underneath."]
    }), "\n", createVNode(_components.p, {
      children: "None of them are about using AI less. That is the wrong trade. They are about paying for context once instead of twelve times."
    }), "\n", createVNode(_components.h2, {
      id: "the-thread-that-cost-212000-tokens",
      children: "The thread that cost 212,000 tokens"
    }), "\n", createVNode(_components.p, {
      children: ["The developer who picks up the bug does what most of us do on a Monday. They open Copilot Chat and attach what looks related: ", createVNode(_components.code, {
        children: "checkout_screen.dart"
      }), ", ", createVNode(_components.code, {
        children: "order_tracking_screen.dart"
      }), " and the ", createVNode(_components.code, {
        children: "Order"
      }), " entity. Then they ask, “Why is the service fee wrong after ordering?”"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Turn 1."
        }), " The answer blames rounding in the currency formatter."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Turns 2 to 5."
        }), " The developer explains that the difference is exactly RM 2, every time. The answer moves on to the promo discount."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Turns 6 to 11."
        }), " Back and forth about the cart BLoC, which is not attached either."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Turn 12."
        }), " The developer finds the cause by hand and asks Copilot to “rewrite the four files with the fix”. It returns four complete files."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The thread worked in the end. It also cost about 212,000 tokens, more than half of a 400,000-token month, for a 15-line change."
    }), "\n", createVNode(_components.h2, {
      id: "why-did-it-cost-that-much",
      children: "Why did it cost that much?"
    }), "\n", createVNode(_components.p, {
      children: "The answer was never in the context. The merge happens in a fourth file nobody attached. One plain search finds it:"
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
            children: " \"smallOrderFee\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib"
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
            children: "lib/features/checkout/presentation/checkout_screen.dart:447:              if (cart.smallOrderFee > 0)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/features/checkout/presentation/checkout_screen.dart:450:                  value: Formatters.currency(cart.smallOrderFee),"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/features/cart/presentation/cart_screen.dart:164:              if (cart.smallOrderFee > 0)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/features/cart/presentation/cart_screen.dart:167:                  value: Formatters.currency(cart.smallOrderFee),"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/data/repositories/order_repository_impl.dart:43:        serviceFee: cart.serviceFee + cart.smallOrderFee,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/domain/entities/cart.dart:46:  static const double smallOrderFee = 2;"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/domain/entities/cart.dart:95:  double get smallOrderFee =>"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/domain/entities/cart.dart:96:      isBelowMinimum && isNotEmpty ? PricingPolicy.smallOrderFee : 0;"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lib/domain/entities/cart.dart:102:        subtotal + deliveryFeeMyr + serviceFee + smallOrderFee - promoDiscount;"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Checkout shows the service fee and the small-order fee as two rows. ", createVNode(_components.code, {
        children: "createOrder"
      }), " in ", createVNode(_components.code, {
        children: "order_repository_impl.dart"
      }), " folds them into one ", createVNode(_components.code, {
        children: "serviceFee"
      }), " on line 43, and the tracking screen shows that single field. Nothing is overcharged. The label just changes meaning after the order is placed."]
    }), "\n", createVNode(_components.p, {
      children: "The cost came from three things stacked together. Measured with the GPT-4o tokenizer (o200k_base) on the real files:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["The three attached files are 7,591 tokens. With about 4,000 tokens of system prompt and tools and the 1,096-token ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), ", each turn started at about 12,700 tokens before the question."]
      }), "\n", createVNode(_components.li, {
        children: "Twelve turns resent that, plus a history that grew by roughly 700 tokens a turn."
      }), "\n", createVNode(_components.li, {
        children: "The last turn returned four whole files: 7,279 output tokens for 15 changed lines."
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
      "data-language": "python",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "def"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " thread_cost"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(fixed, turns, history_per_turn"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "700"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", out_per_turn"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "600"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "):"
          })]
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " sum"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(fixed "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " history_per_turn "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " (k "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-"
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
            children: ") "
          }), createVNode(_components.span, {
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
            children: " k "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " range"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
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
            children: ", turns "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "+"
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
            children: ")) "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " out_per_turn "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " turns"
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
            children: "thread_cost("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "12_687"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "12"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# ≈ 205,000, plus 6,700 extra output for the full files ≈ 212,000"
          })]
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "why-does-a-long-ai-chat-cost-so-much",
      children: "Why does a long AI chat cost so much?"
    }), "\n", createVNode(_components.p, {
      children: "Seven of the fifteen habits follow from this one fact, so it is worth seeing in numbers."
    }), "\n", createVNode(_components.p, {
      children: "A chat with an AI model is stateless underneath. The model does not remember turn 4 when you send turn 5. The client resends the whole conversation every time: your first question, its first answer, everything since, and every file you attached along the way."
    }), "\n", createVNode(_components.p, {
      children: "So an N-turn conversation does not cost N times the first turn. It grows with the square of N. Here it is with two 300-line Dart files attached (about 3,900 tokens at the measured 6.5 tokens per line), a 100-token question and a 900-token answer per turn."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Turn"
          }), createVNode(_components.th, {
            children: "What gets sent"
          }), createVNode(_components.th, {
            children: "Tokens that turn"
          }), createVNode(_components.th, {
            children: "Running total"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: "Files + question, plus the answer"
          }), createVNode(_components.td, {
            children: "4,900"
          }), createVNode(_components.td, {
            children: "4,900"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "Files + 3 questions + 3 answers"
          }), createVNode(_components.td, {
            children: "6,900"
          }), createVNode(_components.td, {
            children: "17,700"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "6"
          }), createVNode(_components.td, {
            children: "Files + 6 questions + 6 answers"
          }), createVNode(_components.td, {
            children: "9,900"
          }), createVNode(_components.td, {
            children: "44,400"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "10"
          }), createVNode(_components.td, {
            children: "Files + 10 questions + 10 answers"
          }), createVNode(_components.td, {
            children: "13,900"
          }), createVNode(_components.td, {
            children: "94,000"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Ten turns cost about 94,000 tokens. The same ten questions in three short threads cost about 61,000. Batched into two turns of five questions each, about 23,000. The questions did not change. Only the container did."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow showing conversation cost growing. Turn one is your question plus attached files, and is small. Turn five re-sends everything from turn one plus four more exchanges. Turn twenty re-sends the whole thread again, so you are paying for turn one for the twentieth time. The fix, shown in green, is starting a new chat at the natural boundary.",
          src: __0___images_why_a_long_chat_costs_more_each_turn_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — why turn twenty costs what it does. You are paying for turn one, again."
      })]
    }), "\n", createVNode(_components.h3, {
      id: "1-one-task-one-chat",
      children: "1. One task, one chat"
    }), "\n", createVNode(_components.p, {
      children: "Close the thread when the task is done. Not when you log off, not when the topic drifts: when the task is done. A new thread is free. Continuing an old one is not."
    }), "\n", createVNode(_components.h3, {
      id: "2-when-an-answer-is-wrong-restart-instead-of-arguing",
      children: "2. When an answer is wrong, restart instead of arguing"
    }), "\n", createVNode(_components.p, {
      children: "This habit saves the most and feels the least natural."
    }), "\n", createVNode(_components.p, {
      children: "When turn 3 comes back wrong, the reflex is to explain the mistake in turn 4. That turn buys the entire thread again, including the wrong answer, which now sits in context and steers everything after it. The fee thread spent nine turns this way."
    }), "\n", createVNode(_components.p, {
      children: "Instead: read why it went wrong, close the chat, and rewrite the first prompt with the missing fact in it. “The difference is always exactly RM 2” would have pointed straight at a fixed fee. It feels like conceding. It costs a fraction as much, and the answer is cleaner because the model is not reasoning around its own earlier mistake."
    }), "\n", createVNode(_components.h3, {
      id: "3-batch-related-questions-into-one-turn",
      children: "3. Batch related questions into one turn"
    }), "\n", createVNode(_components.p, {
      children: "Five small questions about the same file, asked as five turns, pay for that file five times. Asked as one numbered list in one turn, once. Keep a scratch note during a task and ask in groups."
    }), "\n", createVNode(_components.h2, {
      id: "context-discipline-pay-for-what-you-need",
      children: "Context discipline: pay for what you need"
    }), "\n", createVNode(_components.h3, {
      id: "4-select-do-not-attach",
      children: "4. Select, do not attach"
    }), "\n", createVNode(_components.p, {
      children: ["The biggest per-turn saving. ", createVNode(_components.code, {
        children: "checkout_screen.dart"
      }), " is 499 lines and 3,014 tokens. The ", createVNode(_components.code, {
        children: "createOrder"
      }), " method that held the answer is 38 lines and 269 tokens, and the two fee getters in ", createVNode(_components.code, {
        children: "Cart"
      }), " add 112. Selecting them costs 381 tokens instead of 7,591, and it contains the line the first thread never saw."]
    }), "\n", createVNode(_components.p, {
      children: "There is a quality argument too. A model given 500 lines when 40 are relevant has 460 lines of distraction, and it will sometimes answer about the wrong method."
    }), "\n", createVNode(_components.h3, {
      id: "5-name-the-symbol-not-the-area",
      children: "5. Name the symbol, not the area"
    }), "\n", createVNode(_components.p, {
      children: "“Why is the service fee wrong?” makes the model guess where to look, and in agent mode it makes the tool search and read half the repository. This question is 63 tokens and names everything it needs:"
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
            children: "Checkout shows 'Service fee' and 'Small order fee' as two rows. After placing"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "the order, OrderTrackingScreen shows one 'Service fee' that is RM 2 higher."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Where in createOrder do they merge, and what is the smallest change that keeps"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "them separate? Reply with a unified diff only."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["If you do not know the symbol, find it with your editor’s search or ", createVNode(_components.code, {
        children: "grep"
      }), " in two seconds, then ask. Repository-wide context is the most expensive thing you can request, and the question rarely needed it."]
    }), "\n", createVNode(_components.h3, {
      id: "6-paste-the-failure-not-the-log",
      children: "6. Paste the failure, not the log"
    }), "\n", createVNode(_components.p, {
      children: ["Stack traces, build output and ", createVNode(_components.code, {
        children: "flutter test"
      }), " runs are long and mostly repetition. A failing test run can be hundreds of lines of which fifteen matter."]
    }), "\n", createVNode(_components.p, {
      children: "Paste the exception type, the message, and the frames that are your code. Delete the framework frames, the payloads and the timestamps. It takes about ten seconds by hand and routinely removes most of a debugging turn."
    }), "\n", createVNode(_components.h3, {
      id: "7-keep-instruction-files-small-and-push-detail-into-references",
      children: "7. Keep instruction files small, and push detail into references"
    }), "\n", createVNode(_components.p, {
      children: ["Your ", createVNode(_components.code, {
        children: "copilot-instructions.md"
      }), " or ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " is prepended to every request. The reference app’s ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " is 108 lines and 1,096 tokens, so Markdown runs near 10 tokens a line. A 400-line instruction file is a 4,000-token surcharge on every turn, all month."]
    }), "\n", createVNode(_components.p, {
      children: ["This is why progressive disclosure matters in ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "Copilot Skills"
      }), ". It reads like an organising nicety and is really a cost design: the ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " body stays short, the detail sits in reference files, and the agent loads a reference only when the task needs it."]
    }), "\n", createVNode(_components.p, {
      children: ["The rule: the always-on file stays near 100 lines and holds only rules that apply to nearly every change. Everything else moves into a Skill or a reference file. ", createVNode(_components.a, {
        href: "/blog/agents-md-complete-playbook/",
        children: "The complete AGENTS.md playbook"
      }), " covers the split in detail."]
    }), "\n", createVNode(_components.h3, {
      id: "8-exclude-generated-and-vendored-code-from-context",
      children: "8. Exclude generated and vendored code from context"
    }), "\n", createVNode(_components.p, {
      children: ["Lock files, ", createVNode(_components.code, {
        children: "*.g.dart"
      }), " and ", createVNode(_components.code, {
        children: "*.freezed.dart"
      }), ", build output, minified bundles and vendored libraries are token weight with almost no signal. They are also the files most likely to get swept into a broad context request."]
    }), "\n", createVNode(_components.p, {
      children: ["Copilot Business and Enterprise support content exclusion at the repository and organisation level, and most AI gateways support similar path filters. Set them once. Nobody has ever needed ", createVNode(_components.code, {
        children: "pubspec.lock"
      }), " explained to them."]
    }), "\n", createVNode(_components.h2, {
      id: "output-discipline",
      children: "Output discipline"
    }), "\n", createVNode(_components.h3, {
      id: "9-ask-for-a-diff-not-a-file",
      children: "9. Ask for a diff, not a file"
    }), "\n", createVNode(_components.p, {
      children: ["The fee fix touches four files: ", createVNode(_components.code, {
        children: "Order"
      }), ", ", createVNode(_components.code, {
        children: "OrderModel"
      }), ", ", createVNode(_components.code, {
        children: "createOrder"
      }), " and the tracking screen’s summary. Fifteen changed lines. Returned as four complete files it is 7,279 output tokens. As a unified diff it is 916."]
    }), "\n", createVNode(_components.p, {
      children: "The diff is also easier to review, and it cannot hide a quiet edit somewhere else in a 500-line file."
    }), "\n", createVNode(_components.h3, {
      id: "10-cap-the-explanation",
      children: "10. Cap the explanation"
    }), "\n", createVNode(_components.p, {
      children: "By default these tools explain themselves at length, and every word is metered. “Code only, no explanation” or “two sentences of rationale, then the diff” removes several hundred tokens a turn, several times a day. Keep the explanation on when you are learning something and off when you are not."
    }), "\n", createVNode(_components.h3, {
      id: "11-do-the-thinking-in-the-prompt",
      children: "11. Do the thinking in the prompt"
    }), "\n", createVNode(_components.p, {
      children: "A vague prompt is cheap to type and expensive to fix. “Add caching to this method” invites the wrong cache, the wrong lifetime and the wrong invalidation, then three correction turns at full thread price."
    }), "\n", createVNode(_components.p, {
      children: "Sixty words of constraints up front, naming the cache type, key shape, expiry and what happens on a miss, cost about 80 tokens. One avoided correction turn on a file-heavy thread is worth more than a hundred times that."
    }), "\n", createVNode(_components.h3, {
      id: "12-match-the-model-to-the-mechanical-work",
      children: "12. Match the model to the mechanical work"
    }), "\n", createVNode(_components.p, {
      children: "Most tools let you pick a model per request. Renaming, writing a DTO, converting JSON to a class and writing a straightforward test do not need the most capable model, and on metered plans the cheaper models usually carry lower multipliers. Save the strong model for architecture, concurrency and debugging something genuinely strange."
    }), "\n", createVNode(_components.h2, {
      id: "agent-mode-where-the-real-money-goes",
      children: "Agent mode: where the real money goes"
    }), "\n", createVNode(_components.h3, {
      id: "13-stop-an-agent-the-moment-it-goes-off-course",
      children: "13. Stop an agent the moment it goes off course"
    }), "\n", createVNode(_components.p, {
      children: "An agent that has misunderstood the task does not self-correct. It compounds. Every step reads more files, produces more tool output, and carries all of it into the next step."
    }), "\n", createVNode(_components.p, {
      children: "Watch the first two or three actions. If it opened the wrong folder or started editing a file you never mentioned, stop it. Fix the prompt and start again. Letting a wrong run finish because it might recover is the most expensive habit in this list."
    }), "\n", createVNode(_components.h3, {
      id: "14-prepare-before-an-agent-run-the-way-you-would-for-a-deploy",
      children: "14. Prepare before an agent run, the way you would for a deploy"
    }), "\n", createVNode(_components.p, {
      children: "An agent that has to discover your conventions spends its first steps exploring, reading files and resending them, and may still get the shape wrong and need a full rerun. An agent told the conventions up front starts writing on step two."
    }), "\n", createVNode(_components.p, {
      children: ["Commit your work first, so a bad run is one ", createVNode(_components.code, {
        children: "git checkout"
      }), " away. Name the exact files in scope. State the acceptance test. These are quality habits too, but they belong on a token budget because a rerun is the largest single cost event in a normal month."]
    }), "\n", createVNode(_components.h3, {
      id: "15-measure-yourself-once-then-trust-the-numbers",
      children: "15. Measure yourself once, then trust the numbers"
    }), "\n", createVNode(_components.p, {
      children: ["Twenty minutes and you never guess again. Paste a typical file into the ", createVNode(_components.a, {
        href: "https://platform.openai.com/tokenizer",
        children: "OpenAI tokenizer page"
      }), ", or count locally with ", createVNode(_components.a, {
        href: "https://github.com/openai/tiktoken",
        children: "tiktoken"
      }), ", and divide by the line count:"]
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
      "data-language": "python",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "import"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " tiktoken"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "enc "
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
            children: " tiktoken.get_encoding("
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"o200k_base\""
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
            children: "text "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " open"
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
            children: "\"lib/domain/entities/order.dart\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ").read()"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "print"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(enc.encode(text)), "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(text.splitlines()))   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# 1682 tokens, 247 lines"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Measured this way, the reference app’s Dart came in near 6.5 tokens per line and its Markdown near 10. Dense C# or TypeScript runs higher, so budget up to 10 per line until you have your own figure."
    }), "\n", createVNode(_components.p, {
      children: "Then check your usage dashboard weekly rather than monthly. Weekly is early enough to change behaviour. Monthly is a post-mortem."
    }), "\n", createVNode(_components.h2, {
      id: "the-same-question-asked-again",
      children: "The same question, asked again"
    }), "\n", createVNode(_components.p, {
      children: ["The second time, the developer starts a new chat, selects ", createVNode(_components.code, {
        children: "createOrder"
      }), " and the two fee getters, and asks the 63-token question from habit 5."]
    }), "\n", createVNode(_components.p, {
      children: ["The first answer points at line 43. The second turn attaches the four files that need to change and asks for a diff only. It comes back as 916 tokens: a ", createVNode(_components.code, {
        children: "smallOrderFee"
      }), " field on ", createVNode(_components.code, {
        children: "Order"
      }), ", its JSON in ", createVNode(_components.code, {
        children: "OrderModel"
      }), ", line 43 split into two fields, and a “Small order fee” row on the tracking screen."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two columns comparing the same question asked twice. The first thread: two screens and an entity attached at 7,591 tokens resent every turn, the question \"Why is the service fee wrong?\" with no symbol named, twelve turns of guessing because the merge sits in a file never attached, and \"Rewrite the four files\" returning 7,279 output tokens for 15 changed lines, ending in a red box reading about 212,000 tokens. The second thread: select createOrder and the fee getters at 381 tokens, name both fees and the screen in a 63-token question, turn 1 finds that line 43 merges the fees, turn 2 attaches four files and asks for a diff only at 916 output tokens, ending in a green box reading about 20,000 tokens, same fix.",
          src: __1___images_save_ai_tokens_same_question_two_threads_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the same small-order-fee bug, asked two ways. File and diff sizes measured with o200k_base on the reference app."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-save-tokens-select-name-diff']
    }), "\n", createVNode(_components.h2, {
      id: "what-i-did-not-bother-with",
      children: "What I did not bother with"
    }), "\n", createVNode(_components.p, {
      children: "Two things that were tried and dropped, because an honest list includes the misses."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Abbreviating prompts."
      }), " Writing “impl repo pattern for Order w/ EF” instead of a proper sentence saves maybe 15 tokens and costs accuracy. The prompt is never the expensive part. The context is."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Trimming history mid-thread."
      }), " Some tools let you remove earlier turns. By the time a thread is long enough to need trimming, restarting is faster and cheaper. Habit 1 makes this one unnecessary."]
    }), "\n", createVNode(_components.p, {
      children: ["One genuine unknown is worth flagging. Prompt caching, where a repeated context prefix is billed at a discount, changes some of this arithmetic, but whether your plan or your company’s gateway passes the discount through varies. If it does, keeping a stable prefix (same instruction file, same file order) becomes worth doing on purpose. Check before building habits around it; the ", createVNode(_components.a, {
        href: "https://docs.github.com/en/copilot",
        children: "GitHub Copilot documentation"
      }), " is the place to confirm what your plan counts."]
    }), "\n", createVNode(_components.h2, {
      id: "how-much-do-the-habits-save",
      children: "How much do the habits save?"
    }), "\n", createVNode(_components.p, {
      children: "Same bug, same fix, same developer. Sizes measured on the reference app; the 4,000-token system prompt and the per-turn history and answer sizes are stated assumptions."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "First thread"
          }), createVNode(_components.th, {
            children: "Second thread"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Context per turn"
          }), createVNode(_components.td, {
            children: "7,591 tokens of attached files"
          }), createVNode(_components.td, {
            children: "381 tokens of selection"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Question"
          }), createVNode(_components.td, {
            children: "“Why is the service fee wrong?”"
          }), createVNode(_components.td, {
            children: "63 tokens naming both fees and the screen"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Turns to find the cause"
          }), createVNode(_components.td, {
            children: "12"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Output for the fix"
          }), createVNode(_components.td, {
            children: "7,279 tokens, four whole files"
          }), createVNode(_components.td, {
            children: "916 tokens, one diff"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Thread total"
          }), createVNode(_components.td, {
            children: "about 212,000 tokens"
          }), createVNode(_components.td, {
            children: "about 20,000 tokens"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Share of a 400,000-token month"
          }), createVNode(_components.td, {
            children: "about 53%"
          }), createVNode(_components.td, {
            children: "about 5%"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Which habit do we teach first?”"
        }), " One task per chat, and restart instead of arguing. Those two alone remove most of the cost of a long thread."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is selecting code instead of attaching files risky?”"
        }), " Only if the selection misses the cause. That is why habit 5 comes with a search first: find the symbol, then select it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do we need content exclusion if everyone selects carefully?”"
        }), " Yes. Agent mode reads files on its own, and exclusion is the only control that applies to every request without anyone remembering it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know the numbers hold for our code?”"
        }), " Run the tokenizer on three typical files from your repository. It takes twenty minutes and replaces every rule of thumb in this article."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do these habits matter on a request-based plan?”"
        }), " Fewer of them. Turn count still matters because each turn is a request, but attachment size matters less. Ask how you are metered before optimising."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Close every chat whose task is finished."
      }), "\n", createVNode(_components.li, {
        children: "Measure tokens per line on three files of your own code."
      }), "\n", createVNode(_components.li, {
        children: "Add generated files and lock files to content exclusion."
      }), "\n", createVNode(_components.li, {
        children: "Trim your always-on instruction file towards 100 lines and move the rest into references."
      }), "\n", createVNode(_components.li, {
        children: "The next time an answer is wrong, start a new thread with the missing fact instead of a correction."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Conversation length, not prompt length, is what drains a token budget. Every turn resends the whole thread and every attached file."
      }), "\n", createVNode(_components.li, {
        children: "One task per chat, and restart rather than argue when an answer comes back wrong."
      }), "\n", createVNode(_components.li, {
        children: "Select the method instead of attaching the file. On the reference app that was 381 tokens instead of 7,591, and the selection held the answer."
      }), "\n", createVNode(_components.li, {
        children: "Name the symbol you mean, and search for it first if you do not know it. Repository-wide context is the most expensive request there is."
      }), "\n", createVNode(_components.li, {
        children: "Keep always-on instruction files near 100 lines and push detail into reference files that load on demand."
      }), "\n", createVNode(_components.li, {
        children: "Ask for diffs, cap explanations, and put your constraints in the first prompt rather than in three corrections."
      }), "\n", createVNode(_components.li, {
        children: "In agent mode, stop a wrong run immediately and prepare properly before starting one."
      }), "\n", createVNode(_components.li, {
        children: "Measure tokens per line in your own codebase once, then check usage weekly instead of monthly."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-ticket",
      children: "The next ticket"
    }), "\n", createVNode(_components.p, {
      children: ["A week later the same tester files another one: the delivery fee on a reopened order shows “Free” when it should not. The developer searches for ", createVNode(_components.code, {
        children: "deliveryFee"
      }), ", selects the two places it is read, and asks one question that names both. The answer is a two-line diff."]
    }), "\n", createVNode(_components.p, {
      children: "One thread, two turns, about 12,000 tokens. The 212,000-token Monday has not happened again."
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

const url = "src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/save-ai-tokens-tips-copilot-context.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/save-ai-tokens-tips-copilot-context.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/save-ai-tokens-tips-copilot-context/save-ai-tokens-tips-copilot-context.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
