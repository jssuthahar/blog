import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_token_cost_turn_1_vs_turn_20_copilot_chat_png__ = new Proxy({"src":"/_astro/ai-token-cost-turn-1-vs-turn-20-copilot-chat.BmuI8Jxn.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/images/ai-token-cost-turn-1-vs-turn-20-copilot-chat.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/images/ai-token-cost-turn-1-vs-turn-20-copilot-chat.png");
							return target[name];
						}
					});

const __1___images_what_gets_counted_in_one_copilot_request_png__ = new Proxy({"src":"/_astro/what-gets-counted-in-one-copilot-request.Bh2mc33H.png","width":998,"height":1258,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/images/what-gets-counted-in-one-copilot-request.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/images/what-gets-counted-in-one-copilot-request.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "What Is an AI Token? Why Every AI Cost Is Calculated in Them",
  "description": "Tokens are not words, and they are not characters. Here is what a token really is, why AI billing counts them, and how to work out the cost of a request.",
  "publishedAt": "2026-06-03T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "ai",
  "categories": ["copilot", "engineering"],
  "tags": ["AI tokens", "tokenization", "LLM", "GitHub Copilot", "Azure OpenAI", "token cost", "context window", "AI fundamentals"],
  "cover": "./images/what-is-ai-token-cost-calculated-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"What is an AI token?\" and the line \"Not a word, not a character. The unit every AI bill counts.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"A 400,000-token month, sounds like a lot\", an arrow labelled \"Monday\" to an amber box reading \"One chat, three files, 20 turns, every turn resends everything\", and an arrow labelled \"one thread\" to a red box reading \"91% gone by Tuesday, and nobody could say why\".",
  "seoTitle": "What Is an AI Token and How Cost Works",
  "highlight": "A token is a subword fragment from a fixed vocabulary, not a word and not a character. English prose averages about four characters per token; real Flutter code measured six to seven tokens per line. Billing counts tokens because they are what the model processes, output costs more because it is generated one token at a time, and every chat turn resends the whole conversation.",
  "series": "agents-md-instructions",
  "seriesOrder": 11,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What is a token in AI?",
    "a": "A token is a fragment of text from a fixed vocabulary the model was trained on, usually a whole common word, a piece of a longer word, or a punctuation mark. Models never see letters or words directly. Text is converted into token IDs before it reaches the model, and every price, limit and quota is counted in those units."
  }, {
    "q": "How many tokens is one word?",
    "a": "For English prose, roughly 1,000 tokens per 750 words, or about four characters per token. Common words cost one token each while rare names and technical terms split into several. Code varies by language and tokenizer; the Dart in a real Flutter app measured six to seven tokens per line with the GPT-4o tokenizer."
  }, {
    "q": "Why is AI billed per token instead of per request?",
    "a": "Because tokens are the actual unit of work. The model runs a forward pass for every token in the context and again for every token it generates, so a 50-token request and a 50,000-token request cost very different amounts of compute. Flat per-request pricing would either overcharge short prompts or lose money on long ones."
  }, {
    "q": "Why do output tokens cost more than input tokens?",
    "a": "Input is processed in one parallel pass over the whole prompt, which hardware handles efficiently. Output is generated one token at a time, and each new token needs another pass over everything before it. That sequential work costs more per token, which is why providers usually price output several times higher than input."
  }, {
    "q": "Is the context window the same as my token budget?",
    "a": "No. The context window is the maximum tokens allowed in a single request, while a budget or quota is the total you may spend over a month. They interact badly: filling a 200,000 token window once consumes half of a 400,000 token monthly allowance in a single call, so a large window is permission to spend, not free capacity."
  }, {
    "q": "Why does a long Copilot chat use so many tokens?",
    "a": "Because every turn resends the whole conversation so far, plus the system prompt, tool definitions, instructions and any attached files. Turn 20 carries nineteen earlier questions and answers. The total across a thread grows roughly with the square of its length, so one long chat can cost more than many short ones."
  }],
  "quiz": [{
    "q": "What is an AI token?",
    "options": ["A fragment of text from the model's fixed vocabulary, such as a common word, part of a word or a punctuation mark", "Exactly one word", "Exactly one character", "One line of code"],
    "answer": "A",
    "explain": "Text becomes token IDs before it reaches the model. Common text is cheap, and rare names split into pieces: 'Jegatheesan' is three tokens with o200k_base.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "Why do output tokens usually cost more than input tokens?",
    "options": ["Output is stored longer", "Output is generated one token at a time, each needing another pass, while input is processed in one parallel pass", "Providers charge more for English", "Input is cached for free"],
    "answer": "B",
    "explain": "That sequential work costs more per token, which is why asking for a diff instead of a rewritten file is the cheapest change available to you.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "What is the difference between a context window and a token budget?",
    "options": ["The window is the most tokens in one request; the budget is what you may spend over a period", "They are the same thing", "The window is a monthly total", "The budget is per request"],
    "answer": "A",
    "explain": "A big window is permission to spend, not spare capacity. With a 200,000-token window and a 400,000-token month, two maximal requests end the month.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "In one Copilot request, which part is usually the smallest?",
    "options": ["The attached files", "The conversation history", "Your actual question", "The tool definitions"],
    "answer": "C",
    "explain": "Your question is 20 to 200 tokens. The system prompt, tools, instructions file, attachments and history travel with it every time, which is why 'write shorter prompts' is poor advice.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "A team writes prompts in Tamil, and the same sentence measured twice the tokens of English. What is the cheapest habit that fixes most of it?",
    "options": ["Switch to a bigger model", "Use shorter words", "Stop attaching files", "Write prompts in English and ask for explanations in the language you want to read"],
    "answer": "D",
    "explain": "Tokenizer vocabularies were built mostly from English text, so other scripts fall back to smaller fragments. It's a tax on the budget, not a sign of careless use.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "twenty-messages-91-of-a-month",
    "text": "Twenty messages, 91% of a month"
  }, {
    "depth": 2,
    "slug": "the-script-that-measured-it",
    "text": "The script that measured it"
  }, {
    "depth": 2,
    "slug": "what-is-a-token-exactly",
    "text": "What is a token, exactly?"
  }, {
    "depth": 2,
    "slug": "why-ai-cost-is-measured-in-tokens",
    "text": "Why AI cost is measured in tokens"
  }, {
    "depth": 2,
    "slug": "how-is-a-token-count-calculated",
    "text": "How is a token count calculated?"
  }, {
    "depth": 3,
    "slug": "why-code-is-denser-than-it-looks",
    "text": "Why code is denser than it looks"
  }, {
    "depth": 3,
    "slug": "why-indian-language-prompts-cost-more-than-english",
    "text": "Why Indian language prompts cost more than English"
  }, {
    "depth": 2,
    "slug": "what-gets-counted-in-one-copilot-request",
    "text": "What gets counted in one Copilot request"
  }, {
    "depth": 2,
    "slug": "context-window-and-token-budget-are-different-things",
    "text": "Context window and token budget are different things"
  }, {
    "depth": 2,
    "slug": "counting-tokens-yourself",
    "text": "Counting tokens yourself"
  }, {
    "depth": 2,
    "slug": "how-efficient-can-a-request-be",
    "text": "How efficient can a request be?"
  }, {
    "depth": 2,
    "slug": "the-numbers-worth-memorising",
    "text": "The numbers worth memorising"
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
    "slug": "the-next-monday",
    "text": "The next Monday"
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
      children: "An AI token is a fragment of text from a fixed vocabulary: not a word, not a character. Every AI price, limit and quota is counted in tokens, because tokens are what the model actually processes. This is what a token really is, why it is the unit of billing, and how to work out what a request costs before you send it, measured on a real codebase instead of guessed."
    }), "\n", createVNode(_components.p, {
      children: "Picture a developer on the MSDevBuild Eats team who has just been given a monthly allowance of 400,000 AI tokens. That is common when a team routes AI usage through its own gateway or API keys. Is it a lot? They have used AI coding tools daily for two years and never once needed to know what a token was."
    }), "\n", createVNode(_components.p, {
      children: "On Monday morning they open one chat, attach three files from the app, and start refactoring the checkout. By Tuesday lunchtime the usage dashboard says 91% of the month is gone. They sent twenty messages."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Real files, real counts",
      children: createVNode(_components.p, {
        children: ["Every count in this article was measured with the ", createVNode(_components.code, {
          children: "o200k_base"
        }), " tokenizer, the one used by the GPT-4o family, on files from MSDevBuild Eats, the open-source Flutter food delivery app used across this blog: ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app",
          children: "github.com/jssuthahar/food-delivery-app"
        }), ". Other models use other tokenizers, so treat the numbers as a well-measured example, not a universal constant."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "twenty-messages-91-of-a-month",
      children: "Twenty messages, 91% of a month"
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
            children: "Mon 10:00"
          }), createVNode(_components.td, {
            children: ["New chat. Attached: ", createVNode(_components.code, {
              children: "checkout_screen.dart"
            }), ", ", createVNode(_components.code, {
              children: "cart_bloc.dart"
            }), ", ", createVNode(_components.code, {
              children: "order.dart"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Mon 10:05"
          }), createVNode(_components.td, {
            children: "First question: “where is the checkout total calculated?”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Mon, all day"
          }), createVNode(_components.td, {
            children: "A back-and-forth refactor. Short questions, medium answers"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 12:00"
          }), createVNode(_components.td, {
            children: "Twentieth message. The chat is still the same thread"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 14:00"
          }), createVNode(_components.td, {
            children: "Usage dashboard: about 364,000 tokens used of 400,000"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Every message was short. None of them was expensive on its own. The cost was in what travelled with each one."
    }), "\n", createVNode(_components.h2, {
      id: "the-script-that-measured-it",
      children: "The script that measured it"
    }), "\n", createVNode(_components.p, {
      children: ["Tokenization is a lookup against a specific vocabulary, so the only exact count comes from running the tokenizer. ", createVNode(_components.a, {
        href: "https://github.com/openai/tiktoken",
        children: "tiktoken"
      }), " does it in a few lines:"]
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
          class: "line"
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
            children: ")   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "# the GPT-4o family's tokenizer"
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
            children: " path "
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
            children: "\"lib/features/checkout/presentation/checkout_screen.dart\""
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "             \"lib/features/cart/bloc/cart_bloc.dart\""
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "             \"lib/domain/entities/order.dart\""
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "             \".github/copilot-instructions.md\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]:"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    text "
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
            children: "(path).read()"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    tokens "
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
            children: " len"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(enc.encode(text))"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "    print"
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
            children: "f"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "path"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ": "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "tokens"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " tokens, "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "tokens "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "/"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " text.count("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "chr"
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
            children: "10"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "))"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ":.1f"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " per line\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "On the food delivery app:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "File"
          }), createVNode(_components.th, {
            children: "Lines"
          }), createVNode(_components.th, {
            children: "Tokens"
          }), createVNode(_components.th, {
            children: "Tokens per line"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "checkout_screen.dart"
            })
          }), createVNode(_components.td, {
            children: "499"
          }), createVNode(_components.td, {
            children: "3,014"
          }), createVNode(_components.td, {
            children: "6.0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "cart_bloc.dart"
            })
          }), createVNode(_components.td, {
            children: "180"
          }), createVNode(_components.td, {
            children: "1,293"
          }), createVNode(_components.td, {
            children: "7.2"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "order.dart"
            })
          }), createVNode(_components.td, {
            children: "247"
          }), createVNode(_components.td, {
            children: "1,682"
          }), createVNode(_components.td, {
            children: "6.8"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "copilot-instructions.md"
            })
          }), createVNode(_components.td, {
            children: "75"
          }), createVNode(_components.td, {
            children: "902"
          }), createVNode(_components.td, {
            children: "12.0"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The three attached files are 5,989 tokens. The instructions file, sent with every request, is 902. Add a system prompt and tool definitions, around 4,000 tokens together in this estimate, and a 50-token question, and ", createVNode(_components.strong, {
        children: "turn 1 costs about 10,900 input tokens"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Turn 20 carries all of that again, plus nineteen earlier questions and answers: ", createVNode(_components.strong, {
        children: "about 24,200 tokens"
      }), ". Across the whole thread, with about 600 tokens per reply, that adds up to roughly 351,800 input tokens and 12,000 output tokens. Ninety-one per cent of the month, in one conversation."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side for the same chat. On the left, turn 1, refactoring the checkout with three files attached: step 1, the system prompt and tool definitions at about 4,000 tokens, assumed; step 2, copilot-instructions.md at 902 tokens, measured; step 3, checkout_screen, cart_bloc and order.dart at 5,989 tokens, measured; step 4, your question at about 50 tokens. The grey total: about 10,900 input tokens. On the right, turn 20 of the same chat, still open: step 1, everything from turn 1 at about 10,900 tokens, sent again; step 2, nineteen questions and replies at about 13,300 tokens of history; step 3, your question at about 50 tokens; step 4, the running total for the thread at about 351,800 input tokens. The red outcome: 91% of a 400,000-token month, in one thread.",
          src: __0___images_ai_token_cost_turn_1_vs_turn_20_copilot_chat_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — turn 1 and turn 20 of the same chat. The question is the smallest part of both."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, it is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-token-cost-every-turn-resends']
    }), "\n", createVNode(_components.h2, {
      id: "what-is-a-token-exactly",
      children: "What is a token, exactly?"
    }), "\n", createVNode(_components.p, {
      children: "A token is a fragment of text drawn from a fixed vocabulary the model was trained with. Not a word. Not a character. A fragment."
    }), "\n", createVNode(_components.p, {
      children: "Modern models have vocabularies of roughly 100,000 to 200,000 entries. Every piece of text you send is chopped into pieces that exist in that vocabulary, and each piece is swapped for its ID number. The model never sees your letters. It sees a list of integers."
    }), "\n", createVNode(_components.p, {
      children: "Take a sentence:"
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
        children: createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "The order service returns null."
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: ["With ", createVNode(_components.code, {
        children: "o200k_base"
      }), " that is 6 tokens: ", createVNode(_components.code, {
        children: "The"
      }), ", ", createVNode(_components.code, {
        children: " order"
      }), ", ", createVNode(_components.code, {
        children: " service"
      }), ", ", createVNode(_components.code, {
        children: " returns"
      }), ", ", createVNode(_components.code, {
        children: " null"
      }), ", ", createVNode(_components.code, {
        children: "."
      }), ". Notice the leading spaces. In most tokenizers a space belongs to the word that follows it, so ", createVNode(_components.code, {
        children: " order"
      }), " is one token rather than two. Formatting a prompt with normal spacing is almost free."]
    }), "\n", createVNode(_components.p, {
      children: "Now take a name:"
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
        children: createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Jegatheesan"
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "One word to you, 3 tokens to this tokenizer, because it is not in the vocabulary as a unit and has to be assembled from pieces. Common text is cheap. Unusual text is expensive. That rule explains most of what follows."
    }), "\n", createVNode(_components.p, {
      children: ["The algorithm behind this is byte pair encoding. It is built by scanning a very large amount of text and repeatedly merging the most frequent adjacent pairs into single units. Frequent sequences like ", createVNode(_components.code, {
        children: "the"
      }), ", ", createVNode(_components.code, {
        children: "ing"
      }), " and ", createVNode(_components.code, {
        children: "tion"
      }), " end up as one token. Rare sequences never earn a merge, so they stay fragmented. Nothing about it is semantic. The tokenizer has no idea what a word means, only how often that sequence of bytes appeared."]
    }), "\n", createVNode(_components.h2, {
      id: "why-ai-cost-is-measured-in-tokens",
      children: "Why AI cost is measured in tokens"
    }), "\n", createVNode(_components.p, {
      children: "Because tokens are the unit of work, not a unit of accounting invented for pricing."
    }), "\n", createVNode(_components.p, {
      children: "When you send a request, the model performs a forward pass over every token in the context. Then, to produce a reply, it generates one token, appends it, and runs again. A reply of 400 tokens is 400 sequential passes, each attending over everything before it."
    }), "\n", createVNode(_components.p, {
      children: "So the compute cost of a request scales with how many tokens go in and come out, not with how many requests you make. A one-line question and a 50,000-token repository dump are both “one request”, and they differ in cost by orders of magnitude."
    }), "\n", createVNode(_components.p, {
      children: "This also explains the pricing asymmetry that confuses people the first time they see it."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Input tokens are processed in one parallel pass."
      }), " The whole prompt goes through together, and GPUs are very good at that shape of work."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Output tokens are generated one at a time."
      }), " Each new token needs another pass, and it cannot start until the previous one exists."]
    }), "\n", createVNode(_components.p, {
      children: "That is why providers usually price output several times higher than input. It reflects a real difference in sequential compute. The practical consequence: asking for a diff instead of a rewritten file is not a stylistic preference, it is the cheapest change available to you."
    }), "\n", createVNode(_components.h2, {
      id: "how-is-a-token-count-calculated",
      children: "How is a token count calculated?"
    }), "\n", createVNode(_components.p, {
      children: "There is no formula. Tokenization is a lookup against a specific vocabulary, so the only exact answer comes from running the actual tokenizer. You can estimate well enough to plan with these ratios; the code row is measured, the rest are typical."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Content"
          }), createVNode(_components.th, {
            children: "Characters per token"
          }), createVNode(_components.th, {
            children: "Practical rule"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "English prose"
          }), createVNode(_components.td, {
            children: "about 4"
          }), createVNode(_components.td, {
            children: "1,000 tokens ≈ 750 words"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dart in the food delivery app"
          }), createVNode(_components.td, {
            children: "3.9 to 5.3"
          }), createVNode(_components.td, {
            children: "6 to 7 tokens per line, measured"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Dense C# or TypeScript"
          }), createVNode(_components.td, {
            children: "lower"
          }), createVNode(_components.td, {
            children: "budget up to 10 tokens per line"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "JSON and XML payloads"
          }), createVNode(_components.td, {
            children: "about 2.5"
          }), createVNode(_components.td, {
            children: "punctuation-heavy, worse than it looks"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Base64, GUIDs, hashes"
          }), createVNode(_components.td, {
            children: "about 2"
          }), createVNode(_components.td, {
            children: "effectively random, worst case"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tamil, Hindi, Arabic script"
          }), createVNode(_components.td, {
            children: "1 to 2"
          }), createVNode(_components.td, {
            children: "two to five times English for the same meaning"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h3, {
      id: "why-code-is-denser-than-it-looks",
      children: "Why code is denser than it looks"
    }), "\n", createVNode(_components.p, {
      children: ["Identifiers, generics and punctuation each cost tokens. ", createVNode(_components.code, {
        children: "services.AddScoped<IOrderRepository, OrderRepository>();"
      }), " is 10 tokens with ", createVNode(_components.code, {
        children: "o200k_base"
      }), ": the dot, the angle brackets, the parentheses and the semicolon all count."]
    }), "\n", createVNode(_components.p, {
      children: "Indentation matters less than it used to. Newer tokenizers have merged entries for runs of spaces, which is why the Flutter files above, deeply indented as Flutter code is, still came in at six to seven tokens per line. Older tokenizers, and denser languages, run higher."
    }), "\n", createVNode(_components.p, {
      children: ["So measure your own codebase once, with the script above, and use your own number. For this app it is about ", createVNode(_components.strong, {
        children: "6.5 tokens per line"
      }), "; a 300-line widget is roughly 2,000 tokens every time it enters a request."]
    }), "\n", createVNode(_components.h3, {
      id: "why-indian-language-prompts-cost-more-than-english",
      children: "Why Indian language prompts cost more than English"
    }), "\n", createVNode(_components.p, {
      children: "These vocabularies were built mostly from English text, so English gets the good merges. Tamil, Hindi, Telugu and Arabic often fall back to smaller fragments."
    }), "\n", createVNode(_components.p, {
      children: "Measured with the same tokenizer, “The order service returns nothing.” is 6 tokens. The same sentence in Tamil, “ஆர்டர் சேவை பூஜ்யத்தை வழங்குகிறது.”, is 12. Twice the cost for the same meaning, and older tokenizers are worse."
    }), "\n", createVNode(_components.p, {
      children: "If you write prompts in an Indian language against a metered budget, you pay a tax an English speaker does not. It is worth knowing before you conclude your usage is high because you are careless. A useful habit: write prompts in English and ask for explanations in the language you want to read."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram of one Copilot request. Four things are counted: the system prompt sent every time and never seen, every attached file in full rather than the part you meant, the whole conversation so far re-sent from turn one, and your actual message which is usually the smallest of the four. All four converge on input tokens plus the reply output tokens, with output billed at several times the input rate.",
          src: __1___images_what_gets_counted_in_one_copilot_request_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — what one request actually bills. Your message is usually the smallest of the four."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-gets-counted-in-one-copilot-request",
      children: "What gets counted in one Copilot request"
    }), "\n", createVNode(_components.p, {
      children: "Far more than what you typed."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Part of the request"
          }), createVNode(_components.th, {
            children: "Typical size"
          }), createVNode(_components.th, {
            children: "Do you control it?"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Provider system prompt"
          }), createVNode(_components.td, {
            children: "1,000 – 3,000"
          }), createVNode(_components.td, {
            children: "No"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tool and function definitions"
          }), createVNode(_components.td, {
            children: "500 – 5,000"
          }), createVNode(_components.td, {
            children: "Yes, by installing fewer tools"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Your instructions file or ", createVNode(_components.code, {
              children: "AGENTS.md"
            })]
          }), createVNode(_components.td, {
            children: "900 – 1,100 in the food delivery app"
          }), createVNode(_components.td, {
            children: "Yes, by keeping it short"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Attached or selected files"
          }), createVNode(_components.td, {
            children: "1,300 – 3,000 per file above"
          }), createVNode(_components.td, {
            children: "Yes, and this is the big one"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Conversation history so far"
          }), createVNode(_components.td, {
            children: "grows every turn"
          }), createVNode(_components.td, {
            children: "Yes, by starting fresh threads"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Your actual question"
          }), createVNode(_components.td, {
            children: "20 – 200"
          }), createVNode(_components.td, {
            children: "Barely worth optimising"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "The reply"
          }), createVNode(_components.td, {
            children: "200 – 2,000"
          }), createVNode(_components.td, {
            children: "Yes, by asking for less"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Your question is the smallest line in that table. That is why “write shorter prompts” is such poor advice."
    }), "\n", createVNode(_components.p, {
      children: ["Two rows are silent. Tool definitions are sent on every request whether or not a tool is used, so a pile of installed integrations is a standing charge. And an always-on instructions file is the same shape of cost, which is the real reason ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "custom instructions"
      }), " should be tight and why deep methods belong in ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "Skills that load on demand"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "context-window-and-token-budget-are-different-things",
      children: "Context window and token budget are different things"
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.strong, {
        children: "context window"
      }), " is the maximum number of tokens allowed in a single request, input and output together. Current models advertise anything from 128,000 to well over a million."]
    }), "\n", createVNode(_components.p, {
      children: ["Your ", createVNode(_components.strong, {
        children: "token budget"
      }), " is how many tokens you may spend over a period."]
    }), "\n", createVNode(_components.p, {
      children: "A big context window is permission to spend, not spare capacity. If your model accepts 200,000 tokens in one call and your monthly allowance is 400,000, two maximal requests end your month."
    }), "\n", createVNode(_components.p, {
      children: "There is a quality argument too. Models get measurably worse at using information buried in the middle of a very long context. Attaching more is not the same as being understood better."
    }), "\n", createVNode(_components.h2, {
      id: "counting-tokens-yourself",
      children: "Counting tokens yourself"
    }), "\n", createVNode(_components.p, {
      children: "Three options, in order of effort."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Paste it into a tokenizer page."
      }), " The ", createVNode(_components.a, {
        href: "https://platform.openai.com/tokenizer",
        children: "OpenAI tokenizer"
      }), " shows the exact split and colours the boundaries. Five minutes with your own code teaches the whole concept."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Count in Python with tiktoken"
      }), ", as in the script above."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Count in C#"
      }), " with the ", createVNode(_components.code, {
        children: "Microsoft.ML.Tokenizers"
      }), " package, which gives exact counts inside an application:"]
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
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "using"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Microsoft"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ML"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Tokenizers"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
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
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " tokenizer"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " TiktokenTokenizer."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateForModel"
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
            children: "\"gpt-4o\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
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
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " source"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " File."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "ReadAllText"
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
            children: "\"OrderService.cs\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " count"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " tokenizer."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CountTokens"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(source);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " lines"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " source."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Split"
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
            children: "'"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\n"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ").Length;"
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
            children: "Console."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "WriteLine"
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
            children: "$\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "count"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " tokens, "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "lines"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lines, "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "{("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "double"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ")"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "count"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " /"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " lines"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ":"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "F1"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " tokens per line\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ");"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The encoding data for ", createVNode(_components.code, {
        children: "gpt-4o"
      }), " ships in a companion package, ", createVNode(_components.code, {
        children: "Microsoft.ML.Tokenizers.Data.O200kBase"
      }), ". The API has moved between releases, so check the current version on ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.ml.tokenizers",
        children: "Microsoft Learn"
      }), " before wiring it into anything permanent."]
    }), "\n", createVNode(_components.p, {
      children: "Counting inside your own application matters because any feature that calls a model on a user’s behalf needs a cap, and counting before you send is how you enforce one."
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-can-a-request-be",
      children: "How efficient can a request be?"
    }), "\n", createVNode(_components.p, {
      children: "The same refactor, done three ways, using the measured file sizes and the same assumptions as the scenario:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Approach"
          }), createVNode(_components.th, {
            children: "Input tokens for 20 questions"
          }), createVNode(_components.th, {
            children: "Share of a 400,000 month"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "One thread, three whole files attached"
          }), createVNode(_components.td, {
            children: "about 351,800"
          }), createVNode(_components.td, {
            children: "88% input, 91% with replies"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Five threads of four turns, same files"
          }), createVNode(_components.td, {
            children: "about 240,000"
          }), createVNode(_components.td, {
            children: "60%"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Five threads, only the method in question attached (about 300 tokens)"
          }), createVNode(_components.td, {
            children: "about 126,000"
          }), createVNode(_components.td, {
            children: "32%"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Short threads stop history compounding. Attaching the part you mean stops paying for the rest of the file on every turn. The rule underneath: ", createVNode(_components.strong, {
        children: "a thread’s total cost grows with the square of its length, and with the size of everything attached to it, on every turn"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "the-numbers-worth-memorising",
      children: "The numbers worth memorising"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "About 6.5 tokens per line of Dart"
        }), ", measured; budget up to 10 for dense code. Converts any file into a cost."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "750 words per 1,000 tokens."
        }), " Converts any document into a cost."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Output costs several times input."
        }), " Ask for diffs, not files."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Every turn resends the whole conversation."
        }), " Cost grows with the square of the thread length."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why did one developer burn the team’s allowance?”"
        }), " Almost always one long thread with large files attached. Look at turns per thread before anything else."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Should we ban attaching files?”"
        }), " No. Attach the part you mean, and start a new thread when the topic changes."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do Indian-language prompts really cost more?”"
        }), " Measured here at twice the tokens for the same sentence. Prompts in English, answers in any language, is a cheap habit."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we plan a budget?”"
        }), " Measure tokens per line on your own code once, then estimate: files attached × turns, plus history."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Does our instructions file matter?”"
        }), " At 900 tokens on every request, yes; it is paid thousands of times a month."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Run the tiktoken script on five files from your own codebase and write down your tokens per line."
      }), "\n", createVNode(_components.li, {
        children: ["Measure your instructions file and ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), "; they are paid on every request."]
      }), "\n", createVNode(_components.li, {
        children: "Start a new chat when the topic changes."
      }), "\n", createVNode(_components.li, {
        children: "Attach the method or the lines you mean, not the whole file."
      }), "\n", createVNode(_components.li, {
        children: "Ask for diffs instead of rewritten files."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A token is a subword fragment from a fixed vocabulary; common text is cheap and rare names, identifiers and non-English scripts are expensive."
      }), "\n", createVNode(_components.li, {
        children: "Billing counts tokens because tokens are the unit of compute: one pass per token in and per token out."
      }), "\n", createVNode(_components.li, {
        children: "Output costs more than input because it is generated sequentially."
      }), "\n", createVNode(_components.li, {
        children: "Measured: Dart at about 6.5 tokens per line, a real instructions file at 902 tokens, Tamil at twice English."
      }), "\n", createVNode(_components.li, {
        children: "Every turn resends everything, so a thread’s cost grows with the square of its length."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-monday",
      children: "The next Monday"
    }), "\n", createVNode(_components.p, {
      children: "The following week, the same developer starts the next refactor differently. One chat per question-sized piece of work. Instead of three whole files, they select the method they are asking about. When the answer turns into a new topic, they start a new chat."
    }), "\n", createVNode(_components.p, {
      children: "By Friday they have asked as many questions as the week before. The dashboard reads about a third of the month."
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

const url = "src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/what-is-ai-token-cost-calculated.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/what-is-ai-token-cost-calculated.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/what-is-ai-token-cost-calculated/what-is-ai-token-cost-calculated.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
