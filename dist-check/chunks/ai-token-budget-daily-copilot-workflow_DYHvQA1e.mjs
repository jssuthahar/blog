import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_token_budget_route_task_by_tier_flowchart_png__ = new Proxy({"src":"/_astro/copilot-token-budget-route-task-by-tier-flowchart.DeQid-Jd.png","width":1518,"height":1538,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/images/copilot-token-budget-route-task-by-tier-flowchart.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/images/copilot-token-budget-route-task-by-tier-flowchart.png");
							return target[name];
						}
					});

const __1___images_token_budget_month_to_day_to_turn_png__ = new Proxy({"src":"/_astro/token-budget-month-to-day-to-turn.mkssKVMd.png","width":1098,"height":790,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/images/token-budget-month-to-day-to-turn.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/images/token-budget-month-to-day-to-turn.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "400K AI Tokens a Month: My Daily GitHub Copilot Workflow That Makes the Budget Last",
  "description": "A 400K monthly AI token budget sounds generous until agent mode eats it in a week. Here is the daily Copilot workflow I use to make it last the month.",
  "publishedAt": "2026-05-30T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "engineering"],
  "tags": ["GitHub Copilot", "AI tokens", "token budget", "ChatGPT", "Claude Code", "AI-assisted development", "developer productivity", "Copilot agent mode"],
  "seoTitle": "AI Token Budget for GitHub Copilot",
  "cover": "./images/ai-token-budget-daily-copilot-workflow-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"400K tokens a month\" and the line \"About 19,000 a day. Choose the mode before you type.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"One thread, four files pinned, arguing with an agent for 14 turns\", an arrow labelled \"agent by reflex\" to an amber box reading \"Every turn resends everything, about 225,000 tokens\", and an arrow labelled \"one bug\" to a red box reading \"61% gone on day nine, and three weeks still to go\".",
  "highlight": "A 400,000 token monthly allowance is roughly 19,000 tokens per working day, which is about four file-heavy chat turns or one third of a single agent-mode task. It is enough only if you route by task: unmetered tools for questions that carry no company code, inline Copilot for work inside one file, and agent mode reserved for the two or three multi-file jobs a month that actually deserve it.",
  "series": "agents-md-instructions",
  "seriesOrder": 12,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "Is 400,000 AI tokens per month enough for a developer?",
    "a": "It is enough for chat-assisted coding and not enough for agent-first coding. Spread over 21 working days it is about 19,000 tokens a day, which covers four or five chat turns with files attached, or roughly a third of one multi-file agent task. If agent mode is your default habit you will run out in the second week."
  }, {
    "q": "How many tokens does one line of code cost?",
    "a": "Measured with the GPT-4o tokenizer on a real Flutter app, Dart came in at about 6.5 tokens per line, so a 300-line file is roughly 2,000 tokens every time it enters the context. Dense C# or TypeScript runs higher; budget up to 10 per line. Measure your own codebase once with a tokenizer."
  }, {
    "q": "Why does a long AI chat cost so much more than a short one?",
    "a": "Every turn resends the whole conversation and every attached file, so a thread's total grows with the square of its length. Eight turns over two attached files cost around ten times the first turn. Starting a fresh chat per task is the single largest saving available to you."
  }, {
    "q": "Should I send company code to a free ChatGPT account to save tokens?",
    "a": "No. Route by data sensitivity first and cost second. Unmetered consumer tools are for questions that contain no proprietary code, no customer data, and no internal architecture. Anything touching your repository stays inside the tool your company approved, even when the metered budget is tight."
  }, {
    "q": "Do inline Copilot completions count against a token budget?",
    "a": "It depends entirely on how your company meters access. Seat-based GitHub Copilot plans count premium requests rather than raw tokens, while a company gateway in front of Azure OpenAI or the Anthropic API usually counts every token including completions. Ask your admin which model you are on before you optimise anything."
  }, {
    "q": "When should I use Copilot agent mode instead of chat?",
    "a": "For planned, multi-file work that is worth a budget: a feature across layers, a migration touching many call sites, or a test backfill. Agent runs read and resend large parts of the repository, so ration them to two or three a month on a metered plan, and use chat on a selection for everything that fits inside one file."
  }],
  "quiz": [{
    "q": "Why did one 14-turn agent thread use about 56% of a 400,000-token month?",
    "options": ["Agent mode bills double", "The files were binary", "The model was the most expensive one", "Every turn resends the whole conversation and every attached file, so cost grows with the square of the turn count"],
    "answer": "D",
    "explain": "Turn 5 sends questions 1 to 5, all five answers and every file again. Starting a fresh chat per task, and re-asking instead of arguing, is the biggest saving available.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "Which task belongs in Tier 0, needing no model at all?",
    "options": ["Explaining a compiler error", "Renaming a symbol across a solution", "Writing a unit test for one class", "Building a feature across layers"],
    "answer": "B",
    "explain": "Rename, extract, scaffold and find-all-callers are IDE or CLI tools. If a deterministic tool gives the exact answer, a probabilistic one is the wrong instrument: slower and sometimes wrong.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "The budget is tight. Can you paste company source code into a free consumer chat tool to save tokens?",
    "options": ["Yes, if the snippet is short", "No. Route by data sensitivity first and cost second; rewrite the question against a generic example instead", "Yes, if you delete the chat afterwards", "Yes, for generic questions"],
    "answer": "B",
    "explain": "Tier 1 is for questions with no proprietary code, customer data or internal architecture. Anything touching the repository stays inside the tool your company approved.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "What is the habit the article calls 'select, do not attach'?",
    "options": ["Attach the whole folder once", "Use voice input", "Highlight the 40 lines the question is about instead of attaching the 600-line file", "Only ask yes or no questions"],
    "answer": "C",
    "explain": "Same answer for a tenth of the tokens. You choose the context deliberately, so each turn stays cheap.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Before optimising anything, what should you ask your admin first?",
    "options": ["How you are metered: premium requests on a seat plan, or every token through a company gateway", "Which model is the fastest", "Whether agent mode is enabled", "How many seats are left"],
    "answer": "A",
    "explain": "A seat-based Copilot plan counts premium requests, and completions are usually outside that count. A gateway in front of Azure OpenAI counts every token. The two need opposite habits.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "nine-days-one-thread",
    "text": "Nine days, one thread"
  }, {
    "depth": 2,
    "slug": "the-estimate-that-explained-it",
    "text": "The estimate that explained it"
  }, {
    "depth": 2,
    "slug": "is-400000-tokens-a-month-actually-enough",
    "text": "Is 400,000 tokens a month actually enough?"
  }, {
    "depth": 2,
    "slug": "which-ai-tool-for-which-task",
    "text": "Which AI tool for which task?"
  }, {
    "depth": 3,
    "slug": "tier-0-the-task-that-needs-no-model-at-all",
    "text": "Tier 0: the task that needs no model at all"
  }, {
    "depth": 3,
    "slug": "tier-1-small-generic-questions-with-no-company-code-in-them",
    "text": "Tier 1: small, generic questions with no company code in them"
  }, {
    "depth": 3,
    "slug": "tier-2-work-inside-code-i-already-have-open",
    "text": "Tier 2: work inside code I already have open"
  }, {
    "depth": 3,
    "slug": "tier-3-multi-file-work-that-needs-the-architecture-in-its-head",
    "text": "Tier 3: multi-file work that needs the architecture in its head"
  }, {
    "depth": 3,
    "slug": "the-routing-table",
    "text": "The routing table"
  }, {
    "depth": 2,
    "slug": "what-does-a-normal-copilot-day-actually-look-like",
    "text": "What does a normal Copilot day actually look like?"
  }, {
    "depth": 2,
    "slug": "what-changed-once-i-chose-the-mode-instead-of-just-typing-less",
    "text": "What changed once I chose the mode instead of just typing less"
  }, {
    "depth": 2,
    "slug": "how-i-plan-the-month",
    "text": "How I plan the month"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-routing-by-tier",
    "text": "How efficient is routing by tier?"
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
    "slug": "the-next-bug",
    "text": "The next bug"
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
      children: "A 400,000-token monthly AI allowance is about 19,000 tokens per working day: roughly two chat turns with a couple of files attached, or a fraction of one agent run. It lasts the month only if you choose the mode before you type: no model at all, an unmetered tool for generic questions, Copilot on a selection for work in one file, and agent mode for the few multi-file jobs that deserve it. This is the daily workflow that makes it last."
    }), "\n", createVNode(_components.p, {
      children: ["Nine working days into a month, the usage dashboard said 61% was gone. Not on anything clever. On one chat, arguing with an agent about an ", createVNode(_components.code, {
        children: "HttpClient"
      }), " registration, with four files pinned to the context for fourteen turns."]
    }), "\n", createVNode(_components.p, {
      children: "Four hundred thousand of anything sounds generous. It took two months to see it is a small daily budget, and one more to see that the fix is not typing less. The fix is deciding, before typing, which mode of Copilot the task belongs to, and whether it needs Copilot at all."
    }), "\n", createVNode(_components.p, {
      children: "That decision happens twenty or thirty times a day. Inline completion, chat on a selection and agent mode are not three levels of one feature; they differ in cost by orders of magnitude."
    }), "\n", createVNode(_components.p, {
      children: ["If the word “token” is still fuzzy, start with ", createVNode(_components.a, {
        href: "/blog/what-is-ai-token-cost-calculated/",
        children: "what a token is and how AI cost is calculated"
      }), ": everything below is arithmetic built on it, including the measured file sizes."]
    }), "\n", createVNode(_components.h2, {
      id: "nine-days-one-thread",
      children: "Nine days, one thread"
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
            children: "1 to 7"
          }), createVNode(_components.td, {
            children: "Normal work: completions, a few chat questions. About 5% of the month"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "8, 10:00"
          }), createVNode(_components.td, {
            children: ["An ", createVNode(_components.code, {
              children: "HttpClient"
            }), " registration bug. Agent mode, four service files pinned"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "8, all day"
          }), createVNode(_components.td, {
            children: "The agent gets it wrong on turn 3. The fix is explained on turn 4, again on turn 6"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "9, 11:00"
          }), createVNode(_components.td, {
            children: "Turn 14. The bug is fixed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "9, 14:00"
          }), createVNode(_components.td, {
            children: "Dashboard: 61% used. Three weeks of the month left"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-estimate-that-explained-it",
      children: "The estimate that explained it"
    }), "\n", createVNode(_components.p, {
      children: "The cost of a thread is its fixed part, sent on every turn, plus the history, which grows every turn. With four files of about 1,500 tokens each, a 902-token instructions file, around 4,000 tokens of system prompt and tool definitions, and replies of about 600 tokens:"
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
            children: ", reply"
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
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "    \"\"\"Input for every turn, including all earlier turns, plus the replies.\"\"\""
          })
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
            children: " reply "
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
            children: "fixed "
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
            children: " 4000"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " +"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 902"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " +"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 4"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " *"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 1500"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " +"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 50"
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "      # system + tools, instructions, 4 files, question"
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
            children: "(thread_cost(fixed, "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "14"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))           "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# ≈ 225,000 tokens"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "About 225,000 tokens: 56% of the month, from one thread. The other 5% was a normal week. Nothing in the thread was wasteful turn by turn. The thread itself was the waste. All of it."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Flowchart for routing a task before you type. It starts with a task arriving. First decision: does a deterministic tool give the exact answer? Yes leads to Tier 0, the IDE refactor, the CLI or the docs, with no tokens. No continues to the second decision: can it be asked without any company code? Yes leads to Tier 1, an unmetered chat rewritten against generic code. No continues to the third decision: does it fit inside one open file or selection? Yes leads to Tier 2, Copilot on the selection in one short thread. No continues to the fourth decision: is it planned multi-file work worth a budget? Yes leads to Tier 3, agent mode, with instructions and Skills in place. No leads to: split it until a piece fits Tier 2.",
          src: __0___images_copilot_token_budget_route_task_by_tier_flowchart_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — route the task before you type. Each “yes” leaves to the cheapest tier that can do the job."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-token-budget-route-by-tier']
    }), "\n", createVNode(_components.h2, {
      id: "is-400000-tokens-a-month-actually-enough",
      children: "Is 400,000 tokens a month actually enough?"
    }), "\n", createVNode(_components.p, {
      children: "The answer is arithmetic, not opinion."
    }), "\n", createVNode(_components.p, {
      children: ["Twenty-one working days in a typical month gives me ", createVNode(_components.strong, {
        children: "about 19,000 tokens per day"
      }), ". To turn that into something I can feel, I need two conversion rules I now use constantly."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Rule one: measure tokens per line once."
      }), " The Dart in the food delivery app measured about 6.5 tokens per line with the GPT-4o tokenizer; denser C# or TypeScript runs higher, so budget up to 10. At 6.5, a 300-line class is about 2,000 tokens. Every time it enters the context."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Rule two: every turn pays for the whole conversation again."
      }), " This is the one that quietly destroyed my first two months. A chat is stateless underneath. Turn 5 does not send your fifth question, it sends questions 1 through 5, all five answers, and every attached file, again. Cost grows with the square of the turn count, not in a straight line."]
    }), "\n", createVNode(_components.p, {
      children: "Put those together and the day looks like this."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "What I do"
          }), createVNode(_components.th, {
            children: "Rough token cost"
          }), createVNode(_components.th, {
            children: "How many fit in one day (19K)"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Inline completion, single line"
          }), createVNode(_components.td, {
            children: "100 – 400"
          }), createVNode(_components.td, {
            children: "Hundreds"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Short question, no files attached"
          }), createVNode(_components.td, {
            children: "500 – 1,500"
          }), createVNode(_components.td, {
            children: "~15"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "One question with two 300-line files attached"
          }), createVNode(_components.td, {
            children: "8,000 – 10,000"
          }), createVNode(_components.td, {
            children: "2"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "An 8-turn chat over those same two files"
          }), createVNode(_components.td, {
            children: "85,000 – 95,000"
          }), createVNode(_components.td, {
            children: "Four to five days of budget"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "One agent task: read repo, edit 4 files, run tests twice"
          }), createVNode(_components.td, {
            children: "60,000 – 150,000"
          }), createVNode(_components.td, {
            children: "3 to 8 days of budget"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "So the honest verdict on 400,000 a month, for a working developer:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Enough"
        }), ", comfortably, if AI is a coding assistant. Completions all day, tight chat turns, one file at a time."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Not enough"
        }), ", not close, if agent mode is your default reflex. Four hundred thousand tokens is three to six real agent runs. That is one per week, and you still have the other four days to get through."]
      }), "\n", createVNode(_components.li, {
        children: createVNode(_components.strong, {
          children: "The deciding variable is not how much you use AI. It is how much repository you hand it, how many times."
        })
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "That reframing is what changed my month. I stopped thinking about a monthly quota and started thinking about a daily one, and the daily one is small enough that I have to be deliberate."
    }), "\n", createVNode(_components.p, {
      children: ["One caveat before the routing model, and it matters more than anything else here. ", createVNode(_components.strong, {
        children: "Find out how your company meters you."
      }), " A seat-based GitHub Copilot plan counts premium requests, not tokens, and inline completions are usually outside that count. A company gateway sitting in front of ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/ai-services/openai/quotas-limits",
        children: "Azure OpenAI"
      }), " or the Anthropic API counts every token in both directions, completions included. Those two worlds need opposite habits. Ask your admin four questions: do completions count, do input and output count the same, does cached input get discounted, and does the pool reset monthly or roll over. I optimised the wrong thing for six weeks because I never asked."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow dividing a token allowance. Four hundred thousand tokens a month becomes about nineteen thousand tokens per working day across twenty-one days with no rollover, which is about four file-heavy chat turns or roughly one third of a single agent-mode run.",
          src: __1___images_token_budget_month_to_day_to_turn_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the allowance divided down to something you can actually plan against."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "which-ai-tool-for-which-task",
      children: "Which AI tool for which task?"
    }), "\n", createVNode(_components.p, {
      children: "Here is the model I landed on. Four tiers, and the work moves down a tier only when the tier above genuinely cannot do it."
    }), "\n", createVNode(_components.h3, {
      id: "tier-0-the-task-that-needs-no-model-at-all",
      children: "Tier 0: the task that needs no model at all"
    }), "\n", createVNode(_components.p, {
      children: "The cheapest token is the one you never spend. A surprising share of what I used to ask an AI is faster without one."
    }), "\n", createVNode(_components.p, {
      children: ["Renaming a symbol across a solution is a keyboard shortcut in Visual Studio, not a prompt. Extracting an interface is a refactor menu item. Scaffolding a project is ", createVNode(_components.code, {
        children: "dotnet new"
      }), ". Finding every caller of a method is a right-click. Checking whether ", createVNode(_components.code, {
        children: "IAsyncEnumerable"
      }), " supports cancellation is a documentation page that will be correct, where a model may guess."]
    }), "\n", createVNode(_components.p, {
      children: ["I keep a rule for this: ", createVNode(_components.strong, {
        children: "if a deterministic tool gives the exact answer, a probabilistic one is the wrong instrument."
      }), " Not because of cost. Because it is also slower and occasionally wrong."]
    }), "\n", createVNode(_components.h3, {
      id: "tier-1-small-generic-questions-with-no-company-code-in-them",
      children: "Tier 1: small, generic questions with no company code in them"
    }), "\n", createVNode(_components.p, {
      children: "This is the tier the user of a tight budget lives in, and it is where the unmetered consumer tools earn their place."
    }), "\n", createVNode(_components.p, {
      children: "What goes here: syntax I have forgotten, a regular expression, the difference between two framework APIs, a sample JSON payload, naming ideas, a Bicep snippet from a blank page, “what does this compiler error mean”, boilerplate I could have typed but would rather not. Short in, short out, no repository context."
    }), "\n", createVNode(_components.p, {
      children: "For these I use whatever is not metered against my work pool. ChatGPT or Gemini in a browser tab does this perfectly well, and it costs my allowance nothing."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The hard boundary, and it is not a cost boundary:"
      }), " nothing proprietary crosses into Tier 1. No source file from the repository. No customer data, no connection string, no internal service name, no architecture diagram, no unreleased product detail. Route by sensitivity first and cost second. If a question can only be asked by pasting company code, it is not a Tier 1 question, and the tight budget is not a reason to make it one. I rewrite the question against a generic ", createVNode(_components.code, {
        children: "Order"
      }), " and ", createVNode(_components.code, {
        children: "Customer"
      }), " instead, which usually takes twenty seconds and gets a cleaner answer anyway."]
    }), "\n", createVNode(_components.h3, {
      id: "tier-2-work-inside-code-i-already-have-open",
      children: "Tier 2: work inside code I already have open"
    }), "\n", createVNode(_components.p, {
      children: "This is Copilot’s home ground, and where most of my metered spend should sit."
    }), "\n", createVNode(_components.p, {
      children: ["Completions as I type. A selected method plus a short chat instruction: “rewrite this to use ", createVNode(_components.code, {
        children: "AsNoTracking"
      }), " and keep the projection”. A test for the class in front of me. A specific exception in a specific file. The context is small and I chose it deliberately, so each turn is cheap."]
    }), "\n", createVNode(_components.p, {
      children: ["The habit that matters at this tier: ", createVNode(_components.strong, {
        children: "select, do not attach."
      }), " Highlight the 40 lines the question is about instead of handing over the 600-line file. Same answer, a tenth of the tokens."]
    }), "\n", createVNode(_components.h3, {
      id: "tier-3-multi-file-work-that-needs-the-architecture-in-its-head",
      children: "Tier 3: multi-file work that needs the architecture in its head"
    }), "\n", createVNode(_components.p, {
      children: "Agent mode. New feature across data, domain, and presentation layers. A migration that touches twelve call sites. Backfilling tests for a class nobody covered. Legacy modernisation."
    }), "\n", createVNode(_components.p, {
      children: ["This tier is expensive and it is also where AI is worth the most. I do not avoid it. I ration it. I plan for ", createVNode(_components.strong, {
        children: "two or three agent runs a month"
      }), ", and I prepare for them like a deployment, because an agent run that fails halfway costs the same as one that succeeds."]
    }), "\n", createVNode(_components.p, {
      children: ["The preparation is exactly what the earlier articles in this series were about, and it turns out those files are a cost control as much as a quality control. An agent with a ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "good custom instructions file"
      }), " does not spend 20,000 tokens exploring your folder structure to guess at your conventions, because the conventions are stated. An agent with ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "a proper Skill"
      }), " gets the shape right on the first attempt instead of the third. Every correction round trip you avoid is a full context resend you did not pay for. I wrote those files to stop architectural drift. They ended up saving more budget than any prompt trick I know."]
    }), "\n", createVNode(_components.h3, {
      id: "the-routing-table",
      children: "The routing table"
    }), "\n", createVNode(_components.p, {
      children: "This is the version pinned above my desk."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Task"
          }), createVNode(_components.th, {
            children: "Tier"
          }), createVNode(_components.th, {
            children: "Where it goes"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rename, extract, move, scaffold"
          }), createVNode(_components.td, {
            children: "0"
          }), createVNode(_components.td, {
            children: "IDE refactor tools, CLI"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "API behaviour, framework semantics"
          }), createVNode(_components.td, {
            children: "0"
          }), createVNode(_components.td, {
            children: "Official docs"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Regex, syntax recall, generic snippet"
          }), createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: "Unmetered chat, no company code"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Naming, wording, commit message"
          }), createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: "Unmetered chat"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Explain this compiler error"
          }), createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: "Unmetered chat, paste the error only"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Write or fix code in the open file"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "Copilot inline and chat, on a selection"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Unit test for one class"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "Copilot chat, class selected"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Review a diff before I push"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "Copilot on the diff, not the repo"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "New feature across layers"
          }), createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "Agent mode, with instructions and Skill in place"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Repo-wide migration or test backfill"
          }), createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "Agent mode, planned and budgeted"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Anything containing customer data"
          }), createVNode(_components.td, {
            children: "—"
          }), createVNode(_components.td, {
            children: "Approved tooling only, or not at all"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-does-a-normal-copilot-day-actually-look-like",
      children: "What does a normal Copilot day actually look like?"
    }), "\n", createVNode(_components.p, {
      children: "The table above is the rule. This is the rule applied to a Tuesday, because a routing model you cannot run under pressure is just a diagram."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Morning, picking up a bug."
      }), " I read the failing test myself first. Copilot is not faster than me at reading one assertion. When I have the suspect method on screen, I select it, and ask chat one specific question about it. One turn, about 700 tokens. If the answer is wrong I close the thread and re-ask with the missing constraint instead of arguing, because arguing buys the whole thread again."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Mid-morning, writing the fix."
      }), " Inline completion, nothing else. This is where Copilot earns its seat and it is the cheapest thing it does. I let it finish lines, and I stop accepting when it starts inventing a method that does not exist, which is usually the signal that I have not decided what I want yet."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Before lunch, tests."
      }), " Select the class, ask for tests for the two branches I care about, specify the framework and the naming convention. One turn. I never ask for “tests for this file” because the answer is fifteen tests, twelve of which I delete, all of them paid for."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Afternoon, someone else’s pull request."
      }), " Copilot on the diff. Not the repository, not the branch, the diff. A 200-line diff is 2,000 tokens and gives a genuinely useful second opinion. Pointing it at the whole project to “review this PR properly” costs thirty times more and reads worse."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The question that arrives at 3pm."
      }), " Something generic, no company code in it: how a ", createVNode(_components.code, {
        children: "SemaphoreSlim"
      }), " behaves on cancellation, or the exact syntax for a Bicep loop. That goes to an unmetered browser tab, rewritten against a generic example. Nothing from the repository leaves the approved tooling."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Agent mode: not today."
      }), " On a normal day I do not open it at all. It runs on the days I have planned for it, on the work that deserves it, with the repository committed first so a bad run is a ", createVNode(_components.code, {
        children: "git checkout"
      }), " rather than an afternoon."]
    }), "\n", createVNode(_components.p, {
      children: "Add that day up and it lands between 8,000 and 15,000 tokens, comfortably inside the 19,000 I have. The days that break the budget are the days I skipped the decision and reached for the most powerful mode by reflex."
    }), "\n", createVNode(_components.h2, {
      id: "what-changed-once-i-chose-the-mode-instead-of-just-typing-less",
      children: "What changed once I chose the mode instead of just typing less"
    }), "\n", createVNode(_components.p, {
      children: "Three things, and only one of them is about tokens."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The budget stopped being the constraint."
      }), " Most of my week is Tier 0, 1, and 2 work now. Tier 3 is planned, not reflexive. The monthly number stopped being something I watched nervously in the third week."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "My prompts got better."
      }), " Deciding which tier a task belongs to forces you to state what the task actually is. Half the time the act of classifying it tells me I do not need a model, and the other half I write a sharper prompt because I already know what kind of answer I want."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "I stopped arguing with agents."
      }), " That 61% month happened because when the agent got something wrong on turn 3, I explained why on turn 4, and again on turn 6. Every one of those turns bought the entire thread again. The correct move is to close the thread, fix the original prompt, and start clean. It feels like giving up. It costs a fifth as much and lands faster."]
    }), "\n", createVNode(_components.h2, {
      id: "how-i-plan-the-month",
      children: "How I plan the month"
    }), "\n", createVNode(_components.p, {
      children: "I split 400,000 into weekly buckets rather than one monthly pool, because a monthly pool always gets spent in the first half."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Roughly 40,000 per week"
        }), " for normal Tier 2 work: completions, selections, tests, small fixes. Four weeks is 160,000."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "One Tier 3 agent run per fortnight"
        }), ", budgeted at 100,000, chosen deliberately. The work with the worst ratio of tedium to thinking wins."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A 40,000 reserve"
        }), ", untouched until the last week. The three lines add up to the full 400,000. Production incidents do not respect budgets, and reading unfamiliar code fast is exactly when AI earns its keep."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The reserve is the part I would recommend hardest. Running out on a day when an integration breaks, with no allowance left to help read someone else’s service, is a bad way to learn this lesson."
    }), "\n", createVNode(_components.p, {
      children: "If your company gives you a different number, the shape still holds. Divide by 21, convert to lines of code at your measured tokens per line, and you will know within a minute whether you can afford to be casual about agent mode. Most developers cannot."
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-routing-by-tier",
      children: "How efficient is routing by tier?"
    }), "\n", createVNode(_components.p, {
      children: "The same nine days, the same bug, handled by tier instead of by reflex:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Agent by reflex"
          }), createVNode(_components.th, {
            children: "Routed by tier"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "How the bug was handled"
          }), createVNode(_components.td, {
            children: "agent mode, four files pinned, 14 turns"
          }), createVNode(_components.td, {
            children: "Tier 2: the registration method selected, three short threads"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tokens for the bug"
          }), createVNode(_components.td, {
            children: "about 225,000"
          }), createVNode(_components.td, {
            children: "about 30,000"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Share of the month after day nine"
          }), createVNode(_components.td, {
            children: "61%"
          }), createVNode(_components.td, {
            children: "about 13%"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Agent runs left for planned work"
          }), createVNode(_components.td, {
            children: "none, realistically"
          }), createVNode(_components.td, {
            children: "two or three"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "the cost of a task is set by the tier you pick, not by how carefully you type"
      }), ". The same bug costs about seven times more in the wrong tier. Seven."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Should we ban agent mode?”"
        }), " No. Plan it. Two or three well-prepared agent runs a month are where AI saves the most time."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is it safe to use a free chat tool for Tier 1?”"
        }), " Only for questions with no company code, customer data or internal names in them. Sensitivity first, cost second."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know how we are metered?”"
        }), " Ask four questions: do completions count, do input and output cost the same, is cached input discounted, and does the pool reset monthly."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why do instruction files save budget?”"
        }), " Because an agent that knows your conventions does not spend tokens exploring or correcting. Every avoided correction is a whole-thread resend you did not pay for."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What is the single habit to teach first?”"
        }), " Close the thread and restate the question instead of arguing with a wrong answer."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Divide your allowance by the working days in the month and write the daily number down."
      }), "\n", createVNode(_components.li, {
        children: "Measure tokens per line on your own code once."
      }), "\n", createVNode(_components.li, {
        children: "Pin the routing table where you can see it."
      }), "\n", createVNode(_components.li, {
        children: "Keep a reserve for the last week; incidents do not respect budgets."
      }), "\n", createVNode(_components.li, {
        children: "When an answer is wrong on turn 3, start a new thread with a better first prompt."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "400,000 tokens a month is about 19,000 a day, which is a small daily allowance once you convert it into lines of code at your measured rate, about 6.5 per line of Dart."
      }), "\n", createVNode(_components.li, {
        children: "It is enough for assistant-style coding and clearly not enough for agent-first coding. The variable is how much repository you attach and how many times you resend it."
      }), "\n", createVNode(_components.li, {
        children: "Conversation history is resent on every turn, so a long thread costs far more than the same questions asked in separate threads."
      }), "\n", createVNode(_components.li, {
        children: "Route work in tiers: deterministic tools first, unmetered chat for generic questions, Copilot for work inside an open file, agent mode reserved for two or three planned jobs a month."
      }), "\n", createVNode(_components.li, {
        children: "Sensitivity outranks cost. A tight budget is never a reason to paste company code into an unapproved tool."
      }), "\n", createVNode(_components.li, {
        children: "Instruction and Skill files are a budget control, not just a quality control, because they remove the exploration and the correction rounds you would otherwise pay for."
      }), "\n", createVNode(_components.li, {
        children: "Ask your admin how you are metered before optimising. Request-based and token-based plans reward opposite habits."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-bug",
      children: "The next bug"
    }), "\n", createVNode(_components.p, {
      children: "Three weeks later, another registration bug, this time in the notification service. The developer reads the failing test, selects the one method, and asks chat a single specific question. The first answer misses a constraint, so they close the thread and ask again with it included. The second answer is right. Done."
    }), "\n", createVNode(_components.p, {
      children: "Two threads, three turns in total, about 18,000 tokens. The dashboard is at 58% with a week to go, and the reserve is untouched."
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

const url = "src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/ai-token-budget-daily-copilot-workflow.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/ai-token-budget-daily-copilot-workflow.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/ai-token-budget-daily-copilot-workflow/ai-token-budget-daily-copilot-workflow.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
