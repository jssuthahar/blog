import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_foundry_agent_production_tests_tracing_cost_png__ = new Proxy({"src":"/_astro/foundry-agent-production-tests-tracing-cost.CjXRUH2U.png","width":1138,"height":1258,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-agent-testing-production-monitoring/images/foundry-agent-production-tests-tracing-cost.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-agent-testing-production-monitoring/images/foundry-agent-production-tests-tracing-cost.png");
							return target[name];
						}
					});

/*SCREENSHOT: your real usage or billing view: save as ./images/foundry-agent-trace-app-insights.png, then replace this line with: ![An agent turn traced in Application Insights, showing the model call and each tool invocation with timings](./images/foundry-agent-trace-app-insights.png)*/
/*SCREENSHOT: your real usage or billing view: save as ./images/agent-metrics-dashboard.png, then replace this line with: ![The four agent metrics on one dashboard: tool calls per turn, round-cap hits, P95 latency and tokens per turn](./images/agent-metrics-dashboard.png)*/
/*SCREENSHOT: your real usage or billing view: save as ./images/foundry-cost-by-model-deployment.png, then replace this line with: ![The Foundry cost breakdown showing where the token spend actually lands](./images/foundry-cost-by-model-deployment.png)*/
const frontmatter = {
  "title": "Testing, Monitoring and Running a Microsoft Foundry (Azure AI Foundry) Agent in Production",
  "seoTitle": "Azure AI Foundry Agent in Production",
  "description": "Tests that are not flaky, tracing that answers what the agent did, and the token costs that only show up once real traffic arrives.",
  "highlight": "Assert on the tool call, not on the prose. Model output varies between runs, so a test that checks wording is a flaky test. Check that the right tool was called with the right arguments using a recording executor, and you get a fast suite that catches real regressions.",
  "publishedAt": "2026-08-24T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "devops",
  "categories": ["azure", "ai"],
  "tags": ["Azure AI Foundry", "Application Insights", "Testing", "Observability", "Cost Management", "AI Agents", "ASP.NET Core"],
  "series": "azure-ai-foundry-agents",
  "seriesOrder": 11,
  "draft": true,
  "faq": [{
    "q": "How do you write tests for an AI agent that are not flaky?",
    "a": "Assert on the tool call rather than the wording. Use a recording executor that captures tool names and arguments, then check the agent chose the right tool with the right values. Model phrasing varies between runs; tool selection is stable enough to test."
  }, {
    "q": "How do you see what an AI agent actually did?",
    "a": "Connect an Application Insights resource to the Foundry project and enable tracing. You get every model call, every tool invocation, the arguments and the timings, which turns a vague user report into a trace you can open."
  }, {
    "q": "What drives token cost in an agent, the prompt or the tool output?",
    "a": "Tool output, usually by a wide margin. A user message is around 30 tokens while a search result with eight full entity objects can be 1,800. Trimming the tool response to the fields the answer needs cut the cost of the most common turn roughly in half."
  }, {
    "q": "Should every agent request use the same model?",
    "a": "No. Route by path. A small model handles tool selection well, and only the paths that need deeper reasoning (analytics summaries in this app) justify a larger one. Upgrading everything to fix one path is how agent bills get out of hand."
  }, {
    "q": "How do you stop an agent endpoint being expensive to abuse?",
    "a": "Rate limit per user, cap the input length, and cap the number of tool rounds per turn. Twenty turns per user per hour was well above real usage here and puts a ceiling on what an abusive script can spend."
  }],
  "cover": "./images/azure-ai-foundry-agent-testing-production-monitoring-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Zero to Production AI Agents\" above the title \"Assert the tool, not the prose\" and the line \"Tests, tracing and cost for an agent in production.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Model output varies, prose assertions flake\", an arrow labelled \"the fix\" to an amber box reading \"A recording executor checks the tool and its arguments\", and an arrow labelled \"in production\" to a green box reading \"Traces and token cost, per turn, per tool\".",
  "quiz": [{
    "q": "How do you write agent integration tests that aren't flaky?",
    "options": ["Assert on the exact wording of the reply", "Use a recording executor and assert on which tool was called with which arguments", "Set temperature to zero and compare snapshots", "Run each test three times and take the majority"],
    "answer": "B",
    "explain": "Model wording varies between runs. Tool selection is stable enough to test. Keep about a dozen of these on a schedule, and run the model-free executor tests on every commit.",
    "exam": "AI-103",
    "skill": "Implement generative AI and agentic solutions"
  }, {
    "q": "What turns 'the agent said something odd' into something you can actually investigate?",
    "options": ["Logging every full message to a text file", "The Foundry playground", "Azure Advisor", "Foundry tracing connected to Application Insights"],
    "answer": "D",
    "explain": "Tracing shows every model call, every tool invocation, the arguments and the timings. Log your own side too, but log the shape: tool, role, user ID, duration and rounds. Message text is customer data.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "What drove most of the token cost per agent turn in this app?",
    "options": ["The customer's message", "The system prompt", "Tool output, such as a search result with eight full dish objects", "The conversation ID"],
    "answer": "C",
    "explain": "A customer types about 30 tokens. A search_menu result with eight full objects is around 1,800. Trimming it to six fields per dish cut the most common turn's cost roughly in half.",
    "exam": "AI-103",
    "skill": "Implement generative AI and agentic solutions"
  }, {
    "q": "Only the partner analytics path needs deeper reasoning. What is the cost-aware choice?",
    "options": ["Route by path: keep the small model for routing and use a larger one only for analytics", "Upgrade the whole agent to the largest model", "Remove the analytics feature", "Cache every answer for a day"],
    "answer": "A",
    "explain": "gpt-4.1-mini routes nine tools well. Splitting by path rather than upgrading everything kept the bill flat. Upgrading the whole agent to fix one path is how agent bills get out of hand.",
    "exam": "AI-103",
    "skill": "Implement generative AI and agentic solutions"
  }, {
    "q": "Which metric creeping upward tells you tool descriptions are getting muddier?",
    "options": ["Tool calls per turn", "P95 turn latency", "Tokens per user message", "Number of signed-in users"],
    "answer": "A",
    "explain": "More calls per turn means the model is hesitating between tools. Every turn that hits MaxToolRounds is a bug in a description. Latency and tokens per tool are the other numbers worth a dashboard.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "how-do-you-test-an-agent-without-a-flaky-suite",
    "text": "How do you test an agent without a flaky suite?"
  }, {
    "depth": 3,
    "slug": "the-foundry-playground",
    "text": "The Foundry playground"
  }, {
    "depth": 3,
    "slug": "the-api-with-curl",
    "text": "The API, with curl"
  }, {
    "depth": 3,
    "slug": "integration-tests-that-assert-on-the-tool-call",
    "text": "Integration tests that assert on the tool call"
  }, {
    "depth": 2,
    "slug": "what-observability-looks-like-in-practice",
    "text": "What observability looks like in practice"
  }, {
    "depth": 2,
    "slug": "where-does-the-money-go",
    "text": "Where does the money go?"
  }, {
    "depth": 2,
    "slug": "what-breaks-under-load",
    "text": "What breaks under load"
  }, {
    "depth": 2,
    "slug": "how-the-repository-is-organised",
    "text": "How the repository is organised"
  }, {
    "depth": 2,
    "slug": "lessons-learned",
    "text": "Lessons learned"
  }, {
    "depth": 2,
    "slug": "what-comes-after-this",
    "text": "What comes after this"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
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
      children: "A customer typed “where is my delivery”, and the answer took eleven seconds and cost more than the delivery fee."
    }), "\n", createVNode(_components.p, {
      children: "Nothing had broken. The tool descriptions had drifted just enough that the model made three calls where one would do. No dashboard would have said so. There was no dashboard."
    }), "\n", createVNode(_components.p, {
      children: "The previous parts of this series built the agent. This one is about the two months after it shipped, which is where I learned most of what I would now do differently."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.a, {
        href: "/blog/flutter-ai-agent-chat-client-azure-foundry/",
        children: "Part 9"
      }), " got the Flutter client talking to it. Everything below assumes that is running."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram. One agent turn, and what to check where, splits into four: tests that assert the tool and its arguments, never the prose; tracing of which tools ran, in what order and how long each took; cost in tokens per turn, where every tool call is another model call; and load, meaning rate limits and run expiry before real traffic finds them. They converge on: assert on tool calls and watch the tokens, a suite that stays green for the right reason.",
          src: __0___images_foundry_agent_production_tests_tracing_cost_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — four things to check on every agent turn once it is in production."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['foundry-assert-the-tool-not-the-prose']
    }), "\n", createVNode(_components.h2, {
      id: "how-do-you-test-an-agent-without-a-flaky-suite",
      children: "How do you test an agent without a flaky suite?"
    }), "\n", createVNode(_components.p, {
      children: "Three layers, cheapest first."
    }), "\n", createVNode(_components.h3, {
      id: "the-foundry-playground",
      children: "The Foundry playground"
    }), "\n", createVNode(_components.p, {
      children: "Open the agent in the portal and chat with it. It will not execute your function tools, because there is no application listening, so what you are testing is routing intent and tone. That is still the fastest way to discover that two tool descriptions overlap. Read the traces."
    }), "\n", createVNode(_components.h3, {
      id: "the-api-with-curl",
      children: "The API, with curl"
    }), "\n", createVNode(_components.p, {
      children: "This is the first test where the whole loop runs."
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
            children: "curl"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -X"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " POST"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " https://localhost:7043/api/assistant/ask"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  -H"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"Authorization: Bearer "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$CUSTOMER_TOKEN"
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
            children: " \\"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  -H"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"Content-Type: application/json\""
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  -d"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '{\"message\":\"Find spicy food under RM20\"}'"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Keep a small script with one call per role, using three tokens. Running it after a tool description change takes thirty seconds and catches the obvious breakage."
    }), "\n", createVNode(_components.h3, {
      id: "integration-tests-that-assert-on-the-tool-call",
      children: "Integration tests that assert on the tool call"
    }), "\n", createVNode(_components.p, {
      children: "Model output varies between runs, so asserting on exact wording gives you a suite nobody trusts by the third sprint. Assert on what is stable: which tool was called, with which arguments."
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
            children: "public"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " sealed"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " RecordingToolExecutor"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " : "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "IToolExecutor"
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
            children: "    public"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " List"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<("
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "string"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Name"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "JsonElement"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Args"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "Calls"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "get"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "; } "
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
            children: " [];"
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
            children: "    public"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "string"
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
            children: "ExecuteAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        string"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " toolName"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "BinaryData"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " arguments"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "CallerContext"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " caller"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "CancellationToken"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " ct"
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
            children: "    {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        using"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " doc"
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
            children: " JsonDocument."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Parse"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(arguments);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        Calls."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Add"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "((toolName, doc.RootElement."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Clone"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()));"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "        return"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Task."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "FromResult"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(Fixtures."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "For"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(toolName));"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    }"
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
        }), "\n", createVNode(_components.span, {
          class: "line"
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
            children: "Fact"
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
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " Spicy_price_request_calls_search_menu_with_a_price_ceiling"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "()"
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
            children: " recorder"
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
            children: " new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " RecordingToolExecutor"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();"
          })]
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
            children: " service"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " BuildService"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(recorder);"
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
            children: "    await"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " service."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "AskAsync"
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
            children: "\"Find spicy food under RM20\""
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
            children: "null"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", Customer, "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "default"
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
            children: "    var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " call"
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
            children: " Assert."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Single"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(recorder.Calls);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    Assert."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Equal"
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
            children: "\"search_menu\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", call.Name);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    Assert."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "True"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(call.Args."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetProperty"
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
            children: "\"spicy\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetBoolean"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    Assert."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Equal"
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
            children: "20"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", call.Args."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetProperty"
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
            children: "\"maxPriceMyr\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ")."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetDecimal"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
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
      children: "These still call a real model, so they are slower and cost a little. Keep them to a dozen or so covering the routing decisions you care about, and run them in CI on a schedule rather than on every commit."
    }), "\n", createVNode(_components.p, {
      children: ["The tests that run on every commit are the ones with no model in them at all: the executor tests from ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-agent-security-jwt-roles/",
        children: "Part 7"
      }), " that check role access and ownership. Those are the ones protecting the property that would actually make headlines."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Write down the prompts that broke it",
      children: createVNode(_components.p, {
        children: "Every time a real user found a phrasing that routed wrong, it went into a list with the expected tool. That list became the routing test suite, and it is better than anything I invented up front, because I do not think like a hungry customer at 8pm."
      })
    }), "\n", createVNode(_components.h2, {
      id: "what-observability-looks-like-in-practice",
      children: "What observability looks like in practice"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Tracing is the feature you will use daily."
      }), " Connect an Application Insights resource to the Foundry project and enable ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/foundry/agents/overview",
        children: "agent tracing"
      }), ". You get every model call, every tool invocation, the arguments and the timing, which turns “the agent said something odd” from an unfalsifiable report into a trace you can open. I tried to run without it for two weeks and would not do that again."]
    }), "\n", "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Log your side too, and log the right thing."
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " activity"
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
            children: " ActivitySource."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "StartActivity"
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
            children: "\"agent.turn\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "activity"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "?"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "SetTag"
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
            children: "\"agent.role\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", caller.Role);"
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
            children: " sw"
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
            children: " Stopwatch."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "StartNew"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "();"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "string"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " output"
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
            children: " executor."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "ExecuteAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(call.FunctionName, call.FunctionArguments, caller, ct);"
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
            children: "logger."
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
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "    \"Agent tool {Tool} role={Role} user={UserId} ms={Elapsed} rounds={Rounds}\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    call.FunctionName, caller.Role, caller.UserId, sw.ElapsedMilliseconds, rounds);"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Tool name, role, user ID, duration, round count. Not the message text. That is customer data. It accumulates faster than you expect, and once it sits in a log sink it falls under every retention promise you have made about the rest of your customer data."
    }), "\n", createVNode(_components.p, {
      children: "The four numbers worth putting on a dashboard from day one:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Metric"
          }), createVNode(_components.th, {
            children: "Why it matters"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tool calls per turn"
          }), createVNode(_components.td, {
            children: "Creeping upward means descriptions are getting muddier"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Turns that hit ", createVNode(_components.code, {
              children: "MaxToolRounds"
            })]
          }), createVNode(_components.td, {
            children: "Every one is a bug in a tool description"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "P95 turn latency"
          }), createVNode(_components.td, {
            children: "The number your client timeout has to respect"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tokens per turn by tool"
          }), createVNode(_components.td, {
            children: "Where the money actually goes"
          })]
        })]
      })]
    }), "\n", "\n", createVNode(_components.h2, {
      id: "where-does-the-money-go",
      children: "Where does the money go?"
    }), "\n", createVNode(_components.p, {
      children: "Not where I expected. Not close."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Tool output dominates."
      }), " A customer types 30 tokens. A ", createVNode(_components.code, {
        children: "search_menu"
      }), " result with eight full ", createVNode(_components.code, {
        children: "FoodItem"
      }), " objects is around 1,800. Trimming that response to six fields per dish cut the cost of the most common turn by roughly half, and cost me an afternoon. Measure before optimising the prompt, because the prompt is usually not where the money is."]
    }), "\n", "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Every tool call is a second model invocation."
      }), " One turn with one tool call is at least two calls. Two tools means three. This is why the round cap from ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-function-tools-aspnet-core/",
        children: "Part 6"
      }), " matters as a budget control and not only as a safety net."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Cache the boring answers."
      }), " “Where is my delivery” with exactly one active order does not need a model at all:"]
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
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "LooksLikeTracking"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(request.Message))"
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
            children: " active"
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
            children: " orders."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetActiveOrdersAsync"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(caller.UserId, ct);"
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
            children: " (active.Count "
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
            children: " 1"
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
            children: "        return"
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
            children: "(AgentReply."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Direct"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "TrackingSentence"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(active["
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "])));"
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
      children: "That is fifteen lines of string matching. It removed a meaningful share of turns and made those answers instant. It feels like cheating. It is not: the fastest agent call is the one you did not make."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Route models by path."
      }), " ", createVNode(_components.code, {
        children: "gpt-4.1-mini"
      }), " handles routing across nine tools well. The one place it struggled was multi-step reasoning on the partner analytics question, so that path uses a larger model and nothing else does. Splitting by path rather than upgrading everything kept the bill flat."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Rate limit per user."
      }), " An agent endpoint is a paid endpoint. Twenty turns per user per hour sits well above anything a real customer has ever done in this app, and it puts a hard ceiling on what a script pointed at your assistant can spend before somebody notices."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Start a new conversation sometimes."
      }), " Context grows with every turn and you pay for it each time. The “new chat” button from ", createVNode(_components.a, {
        href: "/blog/flutter-ai-agent-chat-client-azure-foundry/",
        children: "Part 9"
      }), " is a cost control."]
    }), "\n", createVNode(_components.h2, {
      id: "what-breaks-under-load",
      children: "What breaks under load"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Runs expire after ten minutes."
      }), " A tool waiting on a slow downstream call can lose the entire turn. Anything slow returns a status immediately and gets polled separately."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Transient failures are normal."
      }), " Add retry with backoff on the Foundry call for 429 and 503, and make sure the retry does not re-execute tools that already ran."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Model deployments have quota."
      }), " A burst of traffic gets 429s from the deployment, not from your API, and the error surfaces in a place you were not watching. Alert on it."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Degrade to the app you already have."
      }), " If Foundry is unavailable, the assistant screen shows an error and a link to normal search. The ordering flow does not depend on the agent, and it never should."]
    }), "\n", createVNode(_components.h2, {
      id: "how-the-repository-is-organised",
      children: "How the repository is organised"
    }), "\n", createVNode(_components.p, {
      children: "Keeping the agent code together rather than sprinkling it through the API made reviews sane."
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
            children: "MSDevBuildEats.Api/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ Agents/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ EatsTools.cs                 # tool schemas, one static per tool"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ AgentProvisioner.cs          # creates/updates the agent version at startup"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ AgentConversationService.cs  # the run loop"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ ToolCatalog.cs               # tool name -> allowed roles"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  ├─ ToolExecutor.cs              # dispatch, validation, identity injection"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│  └─ Instructions/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│     ├─ eats-customer.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│     ├─ eats-partner.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│     └─ eats-rider.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ Controllers/AssistantController.cs"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└─ appsettings.json"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "MSDevBuildEats.Api.Tests/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ ToolExecutorTests.cs            # no model, runs on every commit"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└─ RoutingTests.cs                 # real model, runs nightly"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "food-delivery-app/lib/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ domain/repositories/assistant_repository.dart"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├─ data/repositories/assistant_repository_impl.dart"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└─ features/assistant/{bloc,presentation}/"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Three documentation habits paid off. The tool table lives in the API README. The required Entra role assignment is written in the setup docs, not in somebody’s memory. And each tool schema carries a comment saying why it exists. In six months a description reads like arbitrary wording, and the reason is gone unless you wrote it down. Write it down."
    }), "\n", createVNode(_components.h2, {
      id: "lessons-learned",
      children: "Lessons learned"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Tool descriptions are the product."
      }), " I spent far longer tuning nine descriptions than writing the C# behind them. Nearly every routing failure was a description that did not say when the tool did not apply."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Refusals beat capabilities."
      }), " The instruction lines that improved quality most were the ones telling the model what not to do."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Start with read-only."
      }), " The first release shipped four search and status tools and nothing that wrote. Two weeks of real traffic taught us more about routing than any amount of staging, and nothing could go wrong that a page refresh did not fix."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Nine tools is near the practical ceiling"
      }), " for one agent at this model size. Past that, routing accuracy fell and splitting into a customer agent and an operations agent worked better than adding a tenth."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The agent found missing features rather than replacing existing ones."
      }), " Rider prioritisation and per-item menu performance did not exist in the app. They existed in the data, and the agent was the cheapest way to surface them."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What I would do differently:"
      }), " build the tracing and the recording test harness in week one rather than week three, and cap the tool rounds before the first staging deploy rather than after reading the bill."]
    }), "\n", createVNode(_components.h2, {
      id: "what-comes-after-this",
      children: "What comes after this"
    }), "\n", createVNode(_components.p, {
      children: "At this point the feature is live, watched and affordable, which is where most agent projects should stop."
    }), "\n", createVNode(_components.p, {
      children: "Two problems arrive later, and both are about scale rather than correctness. When a second application wants the same tools, declaring the schemas again in another agent is how they drift apart, and MCP is the answer to that one. When the tool list grows past what one agent can route accurately, splitting it into specialists with handoff orchestration is the answer to the other. Both are worth their own articles, and neither is a problem you have on day one."
    }), "\n", createVNode(_components.p, {
      children: ["If you want the retrieval side of the same problem, grounding a model in documents it was never trained on, ", createVNode(_components.a, {
        href: "/blog/azure-openai-rag-dotnet/",
        children: "building a RAG pipeline in .NET"
      }), " is the companion piece. Retrieval reads; an agent acts, and acting is what changes the security model."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Assert on the tool call, not on the prose. Use a recording executor and keep the model-free tests on every commit."
      }), "\n", createVNode(_components.li, {
        children: "Turn on Foundry tracing into Application Insights before you need it, not after a confusing user report."
      }), "\n", createVNode(_components.li, {
        children: "Log tool name, role, duration and round count. Never log message content."
      }), "\n", createVNode(_components.li, {
        children: "Tool output size drives token cost more than user messages do."
      }), "\n", createVNode(_components.li, {
        children: "Short-circuit the most common question with plain code. The fastest agent call is the one you did not make."
      }), "\n", createVNode(_components.li, {
        children: "Route models by path instead of upgrading the whole agent for one hard case."
      }), "\n", createVNode(_components.li, {
        children: "Rate limit the endpoint, cap the input, cap the rounds. All three are cost controls."
      }), "\n", createVNode(_components.li, {
        children: "Make sure the app still works with the agent switched off."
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

const url = "src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-agent-testing-production-monitoring/azure-ai-foundry-agent-testing-production-monitoring.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-agent-testing-production-monitoring/azure-ai-foundry-agent-testing-production-monitoring.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-agent-testing-production-monitoring/azure-ai-foundry-agent-testing-production-monitoring.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
