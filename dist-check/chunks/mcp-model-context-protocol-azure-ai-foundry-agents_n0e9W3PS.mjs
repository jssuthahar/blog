import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_foundry_function_tool_vs_mcp_server_png__ = new Proxy({"src":"/_astro/foundry-function-tool-vs-mcp-server.CsdcY-n-.png","width":1338,"height":730,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents/images/foundry-function-tool-vs-mcp-server.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents/images/foundry-function-tool-vs-mcp-server.png");
							return target[name];
						}
					});

/*SCREENSHOT: the actual output on your screen: save as ./images/mcp-server-tools-listed.png, then replace this line with: ![The MCP server responding with its tool list](./images/mcp-server-tools-listed.png)*/
const frontmatter = {
  "title": "What Is MCP? Connecting Microsoft Foundry (Azure AI Foundry) Agents to MCP Servers",
  "seoTitle": "MCP with Azure AI Foundry Agents",
  "description": "Consuming remote MCP servers from a Foundry agent, publishing your own tools through a Toolbox, and the approval policy that keeps it safe.",
  "highlight": "A function tool belongs to one agent. An MCP server is a tool layer that any agent or client can plug into. The switch is worth making when a second consumer appears, and the approval policy is the control that matters: keep it on always for any server you did not write.",
  "publishedAt": "2026-08-25T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "azure",
  "categories": ["ai", "architecture"],
  "tags": ["MCP", "Model Context Protocol", "Azure AI Foundry", "AI Agents", "C#", "Security"],
  "series": "azure-ai-foundry-agents",
  "seriesOrder": 12,
  "draft": true,
  "faq": [{
    "q": "What is MCP, the Model Context Protocol?",
    "a": "An open protocol for describing a set of tools so any agent or client can discover and call them. Instead of declaring the same function schemas inside every agent that needs them, you run one server and point clients at it."
  }, {
    "q": "When should you use MCP instead of function tools?",
    "a": "When a second consumer appears. One app with one agent is simpler with plain function tools. The moment an internal assistant, a partner bot or a developer tool wants the same operations, MCP stops you maintaining the same schemas in three places."
  }, {
    "q": "How do you add an MCP server to an Azure AI Foundry agent in C#?",
    "a": "Use ResponseTool.CreateMcpTool with a unique server label, the server URI, an McpToolFilter of allowed tools and an approval policy, then add it to the Tools collection on the agent definition. Credentials go through the authorizationToken and headers parameters, or the connector-id overload."
  }, {
    "q": "What is require_approval in the MCP tool?",
    "a": "It controls whether your code must approve each call before it runs. The default is always. You can set never, or supply per-tool lists so read operations run freely while writes need approval. Keep always for any server you do not control."
  }, {
    "q": "Is it safe to connect an agent to a third-party MCP server?",
    "a": "Treat it as untrusted code you invited into your reasoning loop. Narrow the tool list with allowed tools, keep approval on, and remember that everything the server returns lands in the model context and is therefore an injection surface."
  }, {
    "q": "What is a Toolbox in Microsoft Foundry?",
    "a": "A curated set of tools defined once, versioned, and exposed on a single MCP-compatible endpoint. Any MCP-capable agent or client can consume it, and promoting a new version is how a tool change takes effect."
  }],
  "cover": "./images/mcp-model-context-protocol-azure-ai-foundry-agents-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Zero to Production AI Agents\" above the title \"Function tool or MCP server?\" and the line \"Switch when a second consumer appears.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"A function tool belongs to one agent\", an arrow labelled \"a second consumer\" to an amber box reading \"An MCP server, any client can call it\", and an arrow labelled \"the control\" to a green box reading \"Approval always on for servers you did not write\".",
  "quiz": [{
    "q": "When is it worth moving from function tools to an MCP server?",
    "options": ["When the agent passes ten tools", "On day one, for every agent", "Only for write tools", "When a second consumer, such as a support console, needs the same tools"],
    "answer": "D",
    "explain": "A function tool belongs to one agent definition. An MCP server describes tools once for any client. Until there is a second consumer, MCP just adds a server to run and a version to promote.",
    "exam": "AI-103",
    "skill": "Implement generative AI and agentic solutions"
  }, {
    "q": "What require_approval setting should you use for an MCP server you didn't write?",
    "options": ["never", "always", "{\"never\": [all tools]}", "No setting is needed"],
    "answer": "B",
    "explain": "always is the default, and it means your code approves each call before it runs. A good split for servers you trust is read tools on never and write tools on always.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "Why can't you drop your nine client-side function tools into a Foundry Toolbox?",
    "options": ["Toolboxes only hold OpenAI tools", "A toolbox only holds server-executable tools, and a function tool runs in your process, which a remote consumer can't invoke", "Toolboxes are limited to five tools", "Function tools need strict mode off"],
    "answer": "B",
    "explain": "To publish your own operations you host an MCP server, for example on the Azure Functions MCP webhook endpoint, then register it, optionally inside a versioned toolbox.",
    "exam": "AI-103",
    "skill": "Implement generative AI and agentic solutions"
  }, {
    "q": "A third-party MCP tool has a userId parameter. What keeps your identity rule intact?",
    "options": ["Let the model pass the user ID", "Rename the parameter", "Wrap it in your own function tool that supplies the identity from claims", "Disable approval for that tool"],
    "answer": "C",
    "explain": "The other safe options are not using that tool, or OAuth on-behalf-of so the server gets the caller's identity properly. Never let a model-chosen string decide whose data is read.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "Why does the approval loop deny anything that isn't a label and tool you explicitly expected?",
    "options": ["A remote server can add tools without telling you, so an allow-list is safer than a deny-list", "Denying is faster", "Foundry requires a deny-list", "Approvals cost tokens"],
    "answer": "A",
    "explain": "A third-party MCP server is untrusted code in your reasoning loop, and everything it returns is an injection surface. Narrow the allowed tools and log every approval decision.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-is-mcp-and-how-is-it-different-from-a-function-tool",
    "text": "What is MCP, and how is it different from a function tool?"
  }, {
    "depth": 2,
    "slug": "step-1-consuming-a-remote-mcp-server",
    "text": "Step 1: Consuming a remote MCP server"
  }, {
    "depth": 3,
    "slug": "the-approval-loop",
    "text": "The approval loop"
  }, {
    "depth": 3,
    "slug": "approval-policies",
    "text": "Approval policies"
  }, {
    "depth": 2,
    "slug": "step-2-publishing-your-own-tools",
    "text": "Step 2: Publishing your own tools"
  }, {
    "depth": 2,
    "slug": "what-mcp-changes-about-security",
    "text": "What MCP changes about security"
  }, {
    "depth": 2,
    "slug": "when-should-you-not-use-mcp",
    "text": "When should you not use MCP?"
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
    em: "em",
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
      children: "By the time the food delivery assistant had been live for a month, three other things wanted the same nine tools."
    }), "\n", createVNode(_components.p, {
      children: ["The internal operations team wanted a support console that could look up an order. A developer wanted ", createVNode(_components.code, {
        children: "search_menu"
      }), " available inside their editor while debugging. And there was a plan, never delivered, for a partner-facing bot that answered restaurant questions. Each one would have meant declaring the same schemas again, in another agent definition, drifting from the first the moment somebody renamed a field."]
    }), "\n", createVNode(_components.p, {
      children: "That is the problem MCP solves. One server. One set of schemas, and as many callers as you like."
    }), "\n", createVNode(_components.h2, {
      id: "what-is-mcp-and-how-is-it-different-from-a-function-tool",
      children: "What is MCP, and how is it different from a function tool?"
    }), "\n", createVNode(_components.p, {
      children: "The Model Context Protocol is an open standard for describing a set of tools so that any agent or client can discover and call them. The difference from a function tool is ownership. That is all."
    }), "\n", createVNode(_components.p, {
      children: ["A ", createVNode(_components.strong, {
        children: "function tool"
      }), " is declared inside one agent definition. It belongs to that agent. Another agent wanting the same capability declares it again. And again."]
    }), "\n", createVNode(_components.p, {
      children: ["An ", createVNode(_components.strong, {
        children: "MCP server"
      }), " is a separate thing that speaks a protocol. It advertises the tools it has, takes calls, returns results. Any MCP-capable client can use it: a Foundry agent, GitHub Copilot, another framework’s agent, an internal script."]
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
            children: "Function tools                     MCP"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "agent A ── search_menu             agent A ──┐"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "agent B ── search_menu             agent B ──┼── MCP server ── search_menu"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "agent C ── search_menu             Copilot ──┘"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "(three schemas, three drifts)      (one schema)"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Foundry works in both directions. It can ", createVNode(_components.strong, {
        children: "consume"
      }), " remote MCP servers as tools, and a ", createVNode(_components.strong, {
        children: "Toolbox"
      }), " can ", createVNode(_components.strong, {
        children: "publish"
      }), " your tools on an MCP endpoint for others to consume. The reference for the settings below is the ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/model-context-protocol",
        children: "MCP tool documentation"
      }), "."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram. Your tool logic, such as searching the menu or checking an order, can be published two ways: as a function tool, declared on one agent and executed inside your API; or as an MCP server, which any client can call from a reachable server. They converge on: switch when a second consumer appears, and keep approval on always for servers you did not write.",
          src: __0___images_foundry_function_tool_vs_mcp_server_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same tool logic as a function tool and as an MCP server."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['foundry-mcp-second-consumer']
    }), "\n", createVNode(_components.h2, {
      id: "step-1-consuming-a-remote-mcp-server",
      children: "Step 1: Consuming a remote MCP server"
    }), "\n", createVNode($$Callout, {
      type: "warning",
      title: "This part needs the prerelease packages",
      children: createVNode(_components.p, {
        children: ["The MCP approval and Toolbox types are not in the stable 2.0.x packages that ", createVNode(_components.a, {
          href: "/blog/azure-ai-foundry-project-setup-first-agent/",
          children: "Part 5"
        }), " pins. Everything below needs ", createVNode(_components.code, {
          children: "--version 2.1.0-beta.4"
        }), " on ", createVNode(_components.code, {
          children: "Azure.AI.Projects"
        }), ", ", createVNode(_components.code, {
          children: "Azure.AI.Projects.Agents"
        }), " and ", createVNode(_components.code, {
          children: "Azure.AI.Extensions.OpenAI"
        }), ". That is worth knowing before you promise this to anyone: it is preview surface and the shape can still change. Pin the version."]
      })
    }), "\n", createVNode(_components.p, {
      children: "The C# is short. A label, a URI, an allow-list and an approval policy."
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
            children: " Azure"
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
            children: "AI"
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
            children: "Projects"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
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
            children: " Azure"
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
            children: "AI"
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
            children: "Projects"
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
            children: "Agents"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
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
            children: " Azure"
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
            children: "AI"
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
            children: "Extensions"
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
            children: "OpenAI"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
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
            children: " Azure"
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
            children: "Identity"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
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
            children: " OpenAI"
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
            children: "Responses"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "AIProjectClient"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " projectClient"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    endpoint"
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
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Uri"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(config["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"Foundry:ProjectEndpoint\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "!"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    tokenProvider"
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
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " DefaultAzureCredential"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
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
            children: " logisticsTool"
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
            children: " ResponseTool."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateMcpTool"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    serverLabel"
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
            children: "\"logistics\""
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    serverUri"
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
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " Uri"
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
            children: "\"https://mcp.partner-logistics.example/mcp\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    allowedTools"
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
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " McpToolFilter"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { ToolNames "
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
            children: " { "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"get_pickup_window\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " } },"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    toolCallApprovalPolicy"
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
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " McpToolCallApprovalPolicy"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        GlobalMcpToolCallApprovalPolicy.AlwaysRequireApproval));"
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
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " definition"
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
            children: " DeclarativeAgentDefinition"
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
            children: "model"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": config["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"Foundry:ModelDeployment\""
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
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    Instructions "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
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
            children: " File."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "ReadAllTextAsync"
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
            children: "\"Agents/Instructions/eats-rider.md\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    Tools "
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
            children: " { logisticsTool }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "};"
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ProjectsAgentVersion"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " agentVersion"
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
            children: " projectClient.AgentAdministrationClient"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateAgentVersionAsync"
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
            children: "agentName"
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
            children: "\"eats-rider\""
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
            children: "options"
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
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(definition));"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "serverLabel"
      }), " must be unique within the agent, and it is what you check against when an approval arrives, so choose something you will recognise in a log line."]
    }), "\n", createVNode(_components.p, {
      children: ["Two details that cost me time. There is no ", createVNode(_components.code, {
        children: "ProjectConnectionId"
      }), " property on the tool, whatever some samples show. Credentials go through the ", createVNode(_components.code, {
        children: "authorizationToken"
      }), " and ", createVNode(_components.code, {
        children: "headers"
      }), " parameters, or through the overload that takes an ", createVNode(_components.code, {
        children: "McpToolConnectorId"
      }), " instead of a URI. And ", createVNode(_components.code, {
        children: "allowedTools"
      }), " takes an ", createVNode(_components.code, {
        children: "McpToolFilter"
      }), ", not a list of strings."]
    }), "\n", createVNode(_components.h3, {
      id: "the-approval-loop",
      children: "The approval loop"
    }), "\n", createVNode(_components.p, {
      children: ["With approval required, the model does not simply call the server. It asks you first, and your code decides. This is the same shape as the function-call loop from ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-function-tools-aspnet-core/",
        children: "Part 6"
      }), ", with a different item type."]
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
            children: "var"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " responses"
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
            children: " projectClient.ProjectOpenAIClient"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetProjectResponsesClientForAgent"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(agentVersion.Name);"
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
            children: " inputItems"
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
            children: " List"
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
            children: "ResponseItem"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ResponseItem."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateUserMessageItem"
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
            children: "\"What is the pickup window for order EAT-4471?\""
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
            children: "};"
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
            children: "string"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "? "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "previousResponseId"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ="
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
            children: ";"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ResponseResult"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " response"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ";"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[] "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "allowedRemoteTools"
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
            children: " ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"get_pickup_window\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "];"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "do"
          })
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    response "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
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
            children: " responses."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateResponseAsync"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "        previousResponseId"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": previousResponseId,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "        inputItems"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": inputItems,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "        cancellationToken"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ct);"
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
            children: "    previousResponseId "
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
            children: " response.Id;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    inputItems."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Clear"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "    foreach"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ResponseItem"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " item"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " in"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " response.OutputItems)"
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
            children: "        if"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " (item "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "is"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " McpToolCallApprovalRequestItem"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " request"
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
            children: "        {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "            bool"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " approved"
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
            children: " request.ServerLabel "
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
            children: " \"logistics\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "                            &&"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " allowedRemoteTools."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "Contains"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(request.ToolName);"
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
            children: "            logger."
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
            children: "                \"MCP approval {Server}.{Tool} approved={Approved}\""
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
            children: "                request.ServerLabel, request.ToolName, approved);"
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
            children: "            inputItems."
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
            children: "(ResponseItem."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateMcpApprovalResponseItem"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "                approvalRequestId"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": request.Id, "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "approved"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": approved));"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        }"
          })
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
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "while"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " (inputItems.Count "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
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
            children: "(response."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetOutputText"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "());"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["This is deliberately the same ", createVNode(_components.code, {
        children: "previousResponseId"
      }), " plus ", createVNode(_components.code, {
        children: "inputItems"
      }), " loop as the function-tool version in ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-function-tools-aspnet-core/",
        children: "Part 6"
      }), ", rather than the ", createVNode(_components.code, {
        children: "CreateResponseOptions"
      }), " form some samples use. That type’s constructor requires a model name, and you do not have one when the response client is already bound to an agent. So the loop above is shorter. It is also the one that compiles."]
    }), "\n", createVNode(_components.p, {
      children: ["Note the ", createVNode(_components.code, {
        children: "else"
      }), "-free shape: anything that is not a label and tool I explicitly expected gets denied by default. An allow-list beats a deny-list here, because a remote server can add tools without telling you. It will."]
    }), "\n", createVNode(_components.h3, {
      id: "approval-policies",
      children: "Approval policies"
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.code, {
        children: "require_approval"
      }), " setting has more range than the two obvious options:"]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Setting"
          }), createVNode(_components.th, {
            children: "Behaviour"
          }), createVNode(_components.th, {
            children: "Use for"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "always"
            }), " (default)"]
          }), createVNode(_components.td, {
            children: "Every call needs your approval"
          }), createVNode(_components.td, {
            children: "Any server you did not write"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "never"
            })
          }), createVNode(_components.td, {
            children: "Calls run without asking"
          }), createVNode(_components.td, {
            children: "A server you own, on your network"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "{\"never\": [tools]}"
            })
          }), createVNode(_components.td, {
            children: "Named tools skip approval"
          }), createVNode(_components.td, {
            children: "Read operations you have reviewed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "{\"always\": [tools]}"
            })
          }), createVNode(_components.td, {
            children: "Only named tools need approval"
          }), createVNode(_components.td, {
            children: "Mostly-safe server with a few write tools"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The pattern that worked for us: read tools on ", createVNode(_components.code, {
        children: "never"
      }), ", everything that writes on ", createVNode(_components.code, {
        children: "always"
      }), ". That keeps the common path fast and puts a human decision in front of anything with consequences."]
    }), "\n", createVNode(_components.p, {
      children: "You can also narrow what the agent sees at all, with the tool’s allowed-tools list. If a server exposes forty tools and you need three, take three. Fewer tools means better routing and less surface. Take three."
    }), "\n", "\n", createVNode(_components.h2, {
      id: "step-2-publishing-your-own-tools",
      children: "Step 2: Publishing your own tools"
    }), "\n", createVNode(_components.p, {
      children: "The other direction, and the place I had the wrong idea for a while."
    }), "\n", createVNode(_components.p, {
      children: ["A ", createVNode(_components.strong, {
        children: "Toolbox"
      }), " is a curated set of tools defined once, versioned, and exposed on a single MCP-compatible endpoint that any MCP client can consume. My assumption was that I could drop the nine function tools from ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-function-tools-aspnet-core/",
        children: "Part 6"
      }), " into a toolbox and be finished. You cannot."]
    }), "\n", createVNode($$Callout, {
      type: "warning",
      title: "A toolbox cannot hold client-side function tools",
      children: createVNode(_components.p, {
        children: ["The tool types a toolbox accepts are all server-executable: ", createVNode(_components.code, {
          children: "MCPToolboxTool"
        }), ", ", createVNode(_components.code, {
          children: "FileSearchToolboxTool"
        }), ", ", createVNode(_components.code, {
          children: "OpenApiToolboxTool"
        }), ", ", createVNode(_components.code, {
          children: "CodeInterpreterToolboxTool"
        }), ", ", createVNode(_components.code, {
          children: "WebSearchToolboxTool"
        }), " and friends. There is no function-tool variant, and that is not an oversight. A toolbox is called by consumers you do not control, so something reachable has to execute the tool. A function tool is executed by ", createVNode(_components.em, {
          children: "your"
        }), " process, which a remote consumer has no way to invoke."]
      })
    }), "\n", createVNode(_components.p, {
      children: ["So publishing your own operations is a two-step job. Host an MCP server that can execute them. Azure Functions has an MCP webhook endpoint at ", createVNode(_components.code, {
        children: "/runtime/webhooks/mcp"
      }), ", which is the least amount of new infrastructure I found. Then register that server, optionally inside a toolbox so consumers get one endpoint and explicit versioning:"]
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "AgentToolboxes"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " toolboxes"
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
            children: " projectClient.AgentAdministrationClient."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "GetAgentToolboxes"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "ToolboxVersion"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " toolbox"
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
            children: " toolboxes."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "CreateVersion"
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    name"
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
            children: "\"eats-tools\""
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    tools"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "new"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " MCPToolboxTool"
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
            children: "\"eats\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "        ServerUri "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "="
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
            children: " Uri"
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
            children: "\"https://eats-mcp.azurewebsites.net/runtime/webhooks/mcp\""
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
            children: "    }],"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "    description"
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
            children: "\"Read-only catalogue and order tools for MSDevBuild Eats\""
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
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// The toolbox is now reachable at an MCP endpoint:"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// {projectEndpoint}/toolboxes/{name}/versions/{version}/mcp?api-version=v1"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The method is ", createVNode(_components.code, {
        children: "CreateVersion"
      }), ", not ", createVNode(_components.code, {
        children: "CreateToolboxVersion"
      }), ", and the constructor takes only the server label with the URI set as a property."]
    }), "\n", createVNode(_components.p, {
      children: ["The practical consequence is worth sitting with: ", createVNode(_components.strong, {
        children: "your tool logic now runs somewhere a remote caller can reach"
      }), ", which is a different security position from a function tool executing inside your authenticated API. The identity rule needs re-establishing on that server rather than inherited, and the next section is about exactly that. It matters."]
    }), "\n", createVNode(_components.p, {
      children: "Two properties still make the toolbox worth the extra concept."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Versioning is explicit."
      }), " Create a version, test it, promote it to default when ready. A tool description change does not silently alter behaviour for every consumer the moment you save."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Consumers are decoupled from your framework."
      }), " The support console does not need to be a Foundry agent. It needs to speak MCP."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Adding a catalogue MCP server without code",
      children: createVNode(_components.p, {
        children: ["Some servers are one-click. In the Foundry portal, ", createVNode(_components.strong, {
          children: "Add Tools"
        }), " → ", createVNode(_components.strong, {
          children: "Catalog"
        }), " lists entries such as the Azure DevOps MCP Server. You connect your organisation, choose which of its tools to expose, and validate it in the playground before any code changes. Worth checking the catalogue before you write a connection by hand. It is often there."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "what-mcp-changes-about-security",
      children: "What MCP changes about security"
    }), "\n", createVNode(_components.p, {
      children: ["Everything from ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-agent-security-jwt-roles/",
        children: "Part 7"
      }), " still applies, and two new things arrive."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "A third-party MCP server is untrusted code you invited into your reasoning loop."
      }), " It sees the arguments the model sends and it decides what comes back. Everything it returns lands in the model’s context, which makes it an injection surface exactly like a restaurant-written menu description, except this one you did not even store. Narrow the allowed tools, keep approval on for writes, and log every approval decision."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Identity gets harder, not easier."
      }), " The rule that no tool parameter may carry a user ID is easy to enforce on tools you wrote. A remote server may well have a ", createVNode(_components.code, {
        children: "userId"
      }), " parameter, because it was written for someone else’s threat model. When that happens you have three options: do not use that tool, wrap it in a function tool of your own that supplies the identity from claims, or use OAuth on-behalf-of so the server receives the caller’s identity properly rather than a string the model chose."]
    }), "\n", createVNode(_components.p, {
      children: "The wrapping option is the one I have reached for most. It costs a small shim and keeps the invariant intact."
    }), "\n", createVNode(_components.p, {
      children: "Foundry supports several authentication styles for MCP connections: key-based, Microsoft Entra using the agent’s or project’s managed identity, OAuth identity passthrough, and unauthenticated where appropriate. Store the credentials in a project connection and reference it by ID, so nothing lands in configuration files. Nothing."
    }), "\n", createVNode(_components.h2, {
      id: "when-should-you-not-use-mcp",
      children: "When should you not use MCP?"
    }), "\n", createVNode(_components.p, {
      children: "For a single application with a single agent, plain function tools are simpler and I would not move. MCP adds a server to run, a version to promote and a protocol between you and your own code. Until there is a second consumer, it buys you nothing."
    }), "\n", createVNode(_components.p, {
      children: "The trigger to switch is the second consumer, not the tenth tool. When somebody asks “can the support console do that too”, that is the day. Not before."
    }), "\n", createVNode(_components.p, {
      children: "There is another route to the same scaling problem, and it is the last one in this series: not sharing tools between agents, but splitting one agent into several."
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "MCP describes tools once so any agent or client can call them; a function tool belongs to one agent definition."
      }), "\n", createVNode(_components.li, {
        children: "Foundry consumes remote MCP servers, and a Toolbox groups them behind one versioned endpoint."
      }), "\n", createVNode(_components.li, {
        children: "A toolbox holds only server-executable tools. To publish your own operations you must host an MCP server; a client-side function tool cannot go in one."
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "ResponseTool.CreateMcpTool"
        }), " needs a unique label, a URI, an ", createVNode(_components.code, {
          children: "McpToolFilter"
        }), " and an approval policy. There is no ", createVNode(_components.code, {
          children: "ProjectConnectionId"
        }), " property."]
      }), "\n", createVNode(_components.li, {
        children: ["The MCP and Toolbox APIs are prerelease. Pin ", createVNode(_components.code, {
          children: "2.1.0-beta.4"
        }), " and expect the shape to move."]
      }), "\n", createVNode(_components.li, {
        children: ["Handle ", createVNode(_components.code, {
          children: "McpToolCallApprovalRequestItem"
        }), " with an allow-list and deny anything unexpected by default."]
      }), "\n", createVNode(_components.li, {
        children: ["Read tools on ", createVNode(_components.code, {
          children: "never"
        }), ", write tools on ", createVNode(_components.code, {
          children: "always"
        }), " is a good default approval split."]
      }), "\n", createVNode(_components.li, {
        children: "A third-party MCP server is untrusted code in your reasoning loop, and its output is an injection surface."
      }), "\n", createVNode(_components.li, {
        children: "If a remote tool wants a user ID, wrap it in a function tool of your own that supplies identity from claims."
      }), "\n", createVNode(_components.li, {
        children: "Switch to MCP when a second consumer appears, not before."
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

const url = "src/content/blog/azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents/mcp-model-context-protocol-azure-ai-foundry-agents.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
