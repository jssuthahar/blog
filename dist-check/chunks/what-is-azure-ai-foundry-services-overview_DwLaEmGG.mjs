import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_MicrosoftFoundry_png__ = new Proxy({"src":"/_astro/MicrosoftFoundry.DheFL8AD.png","width":2952,"height":1418,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/MicrosoftFoundry.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/MicrosoftFoundry.png");
							return target[name];
						}
					});

const __1___images_FoundaryURL_png__ = new Proxy({"src":"/_astro/FoundaryURL.CRs8GDb4.png","width":2082,"height":1518,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/FoundaryURL.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/FoundaryURL.png");
							return target[name];
						}
					});

const __2___images_azure_ai_foundry_resource_project_services_png__ = new Proxy({"src":"/_astro/azure-ai-foundry-resource-project-services.C2jASD2l.png","width":1458,"height":1166,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/azure-ai-foundry-resource-project-services.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/azure-ai-foundry-resource-project-services.png");
							return target[name];
						}
					});

const __3___images_ModlCatalog_png__ = new Proxy({"src":"/_astro/ModlCatalog.BJEb_KWU.png","width":3394,"height":1794,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/ModlCatalog.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/images/ModlCatalog.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "What Is Microsoft Foundry (Azure AI Foundry)? The Services, and When You Actually Need Them",
  "seoTitle": "What Is Microsoft Foundry (Azure AI Foundry)?",
  "description": "A plain tour of Microsoft Foundry for developers: the resource, projects, models, agents, tools, and when Azure OpenAI on its own is enough.",
  "highlight": "Foundry is one Azure resource that gives you a model catalogue, a managed agent runtime, a shared tool layer and the tracing around all of it, behind a single project endpoint. If you only need chat completions or embeddings, Azure OpenAI on its own is still the right answer and costs you less to reason about.",
  "publishedAt": "2026-07-20T00:00:00.000Z",
  "updatedAt": "2026-11-07T00:00:00.000Z",
  "cover": "./images/what-is-azure-ai-foundry-services-overview-cover.png",
  "coverAlt": "Share banner headed AZURE AI FOUNDRY · THE MAP with the title \"One resource, four things\" and the line \"Model catalogue, agent runtime, tool layer, tracing. Behind one project endpoint.\" above the MSDEVBUILD wordmark and the author name. On the right, a three-step chain: a plain box reading \"Azure OpenAI alone\", a model endpoint. often enough.; then a good box reading \"Microsoft Foundry\", agents, tools, memory, evaluation, tracing.",
  "category": "azure",
  "categories": ["ai"],
  "tags": ["Azure AI Foundry", "Microsoft Foundry", "AI Agents", "Azure OpenAI", "MCP", "Architecture"],
  "series": "azure-ai-foundry-agents",
  "seriesOrder": 1,
  "draft": false,
  "faq": [{
    "q": "What is Microsoft Foundry (formerly Azure AI Foundry)?",
    "a": "Microsoft Foundry, formerly Azure AI Foundry, is Microsoft's platform for building and running AI applications on Azure. One Azure resource gives you a model catalogue, a managed agent runtime, a shared tool layer, evaluation and tracing, all reachable through a single project endpoint."
  }, {
    "q": "What is the difference between Azure AI Foundry and Azure OpenAI?",
    "a": "Azure OpenAI is a model endpoint. Foundry is the platform around models: agents, tools, memory, evaluation, tracing and publishing, plus models from vendors other than OpenAI. If all you need is chat completions or embeddings, an Azure OpenAI resource is simpler and enough."
  }, {
    "q": "What is the difference between a prompt agent and a hosted agent?",
    "a": "A prompt agent is defined by configuration (model, instructions, tools) and Foundry runs it, with no compute of yours involved. A hosted agent is your own code in a container that Foundry runs with a managed endpoint, identity and scaling. Start with a prompt agent."
  }, {
    "q": "Do I need Foundry to build an AI agent?",
    "a": "No. You can run the tool-calling loop yourself against any model endpoint. Foundry gives you the agent as a versioned resource, a playground non-developers can test in, conversation state you did not write, and tracing into Application Insights. That is the part you would otherwise build twice."
  }, {
    "q": "What is Foundry classic?",
    "a": "The previous portal and the 1.x SDKs, kept alive under separate documentation. Anything using PersistentAgentsClient with threads and runs is classic. New work should use the 2.x packages and the Responses API."
  }, {
    "q": "Which SDK should a .NET developer use with Foundry?",
    "a": "Azure.AI.Projects with Azure.AI.Projects.Agents and Azure.AI.Extensions.OpenAI for agents and Foundry features. Add Microsoft Agent Framework when you need multi-agent orchestration or want to run your own agent code. Use the plain OpenAI SDK when you only want models and lowest latency."
  }],
  "quiz": [{
    "q": "You only need chat completions and embeddings for a summariser. What should you use?",
    "options": ["A Foundry hosted agent", "Microsoft Agent Framework with handoff", "A Foundry Toolbox", "An Azure OpenAI resource directly"],
    "answer": "D",
    "explain": "Azure OpenAI is an endpoint; Foundry is the platform around models. If a model answering a prompt is all you need, the endpoint is simpler, has fewer concepts and lower latency.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "What is a prompt agent in Foundry?",
    "options": ["Your own code packaged in a container", "A chatbot without tools", "An agent defined by configuration (model, instructions, tools) that Foundry runs with no compute of yours", "An agent that only answers in the playground"],
    "answer": "C",
    "explain": "A hosted agent is your container that Foundry runs. A prompt agent has no runtime code or compute to manage, which is why the article recommends starting with one.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "A sample uses PersistentAgentsClient with threads and runs. What does that tell you?",
    "options": ["It's the newest 2.x API", "It needs Agent Framework", "It's Foundry classic and won't compile against the current 2.x packages", "It's for hosted agents only"],
    "answer": "C",
    "explain": "The current path is Azure.AI.Projects 2.x with agent versions, conversations and the Responses API. Classic samples look almost right, so check the class names before copying.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "What single URL does every Foundry SDK call hang off?",
    "options": ["The project endpoint, https://<resource>.services.ai.azure.com/api/projects/<project>", "The subscription ID", "The model deployment's REST URL", "https://ai.azure.com"],
    "answer": "A",
    "explain": "You create a resource, then projects inside it. The project endpoint reaches models, agents, conversations, tools and traces, with Microsoft Entra ID deciding who may do what.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "What usually dominates token cost in an agent?",
    "options": ["What the user typed", "What your tools return", "The agent's name", "The number of projects"],
    "answer": "B",
    "explain": "An agent turn is two or three model calls, and each one carries the tool results. In this app, trimming one tool response halved the cost of the most common turn with no worse answers.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-is-azure-ai-foundry-in-one-paragraph",
    "text": "What is Azure AI Foundry, in one paragraph?"
  }, {
    "depth": 2,
    "slug": "what-sits-inside-the-resource",
    "text": "What sits inside the resource"
  }, {
    "depth": 2,
    "slug": "the-kinds-of-agent-you-can-build",
    "text": "The kinds of agent you can build"
  }, {
    "depth": 2,
    "slug": "where-mcp-and-multi-agent-fit",
    "text": "Where MCP and multi-agent fit"
  }, {
    "depth": 2,
    "slug": "which-sdk-a-net-developer-reaches-for",
    "text": "Which SDK a .NET developer reaches for"
  }, {
    "depth": 2,
    "slug": "when-should-you-not-use-foundry",
    "text": "When should you not use Foundry?"
  }, {
    "depth": 2,
    "slug": "what-it-costs-roughly",
    "text": "What it costs, roughly"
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
      children: "Microsoft Foundry (formerly Azure AI Foundry) is Azure’s platform for building AI apps and agents. One Foundry resource gives you a model catalogue, the Agent Service, evaluations and safety tools behind a single project endpoint and SDK. Use it when you need agents, RAG or several models working together. If you need one chat model, Azure OpenAI on its own is simpler."
    }), "\n", createVNode(_components.p, {
      children: "The first serious conversation I had about this platform went badly, because three of us in the room meant three different things by “Foundry”. One meant the portal. One meant the model endpoint. One meant the agent runtime. All three were partly right, which is the worst kind of confusion."
    }), "\n", createVNode(_components.p, {
      children: "This part is the map. What Foundry is, which services live inside it, what each one is for, and when you should not use it at all. No code. The rest of the series builds a real feature on top, and this is the vocabulary it assumes."
    }), "\n", createVNode($$Callout, {
      type: "note",
      title: "The name changed",
      children: createVNode(_components.p, {
        children: ["Azure AI Foundry was renamed ", createVNode(_components.strong, {
          children: "Microsoft Foundry"
        }), " during 2026, and the agent runtime is ", createVNode(_components.strong, {
          children: "Foundry Agent Service"
        }), ". The older portal and 1.x SDKs are now documented separately as ", createVNode(_components.strong, {
          children: "Foundry classic"
        }), ". Titles in this series carry both names, because the old one is still what most people type into a search box. Everything below follows the current platform."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "what-is-azure-ai-foundry-in-one-paragraph",
      children: "What is Azure AI Foundry, in one paragraph?"
    }), "\n", createVNode(_components.p, {
      children: ["Foundry is one Azure resource that gives you a catalogue of models, a managed runtime for agents, a shared set of tools those agents can call, and the identity, tracing and evaluation around all of it. You create a ", createVNode(_components.strong, {
        children: "resource"
      }), ", then one or more ", createVNode(_components.strong, {
        children: "projects"
      }), " inside it, and a project has a single endpoint that every SDK call hangs off:"]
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
            children: "https://<resource-name>.services.ai.azure.com/api/projects/<project-name>"
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "That endpoint is the practical answer to “where is Foundry”. Models, agents, conversations, tools and traces are all reachable through it, with Microsoft Entra ID deciding who may do what."
    }), "\n", createVNode(_components.p, {
      children: "In the Azure portal, all of this starts from one blade:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Microsoft Foundry overview blade in the Azure portal, with Create a Foundry Resource and Manage AI Resources cards and a left navigation listing Foundry, AI Hubs, Azure OpenAI, AI Search and Classic AI services",
        src: __0___images_MicrosoftFoundry_png__
      })
    }), "\n", createVNode(_components.p, {
      children: ["Two things on that screen are worth noticing before you click anything. ", createVNode(_components.strong, {
        children: "Create a Foundry Resource"
      }), " is the one that gives you the platform; the other entries in the left navigation are the individual services you can still use on their own. And ", createVNode(_components.strong, {
        children: "Classic AI services"
      }), " is where the previous generation now lives, which matters later when a sample you find online does not match the SDK you installed."]
    }), "\n", createVNode(_components.p, {
      children: ["Once a resource exists, its ", createVNode(_components.strong, {
        children: "Keys and Endpoint"
      }), " page shows you the other half of the address:"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The Keys and Endpoint page of a Foundry resource in the Azure portal, showing Key 1, Key 2, the region, and the Foundry API endpoint under tabs for Foundry, OpenAI and AI Services",
        src: __1___images_FoundaryURL_png__
      })
    }), "\n", createVNode(_components.p, {
      children: ["Note what that page gives you and what it does not. The API endpoint there belongs to the ", createVNode(_components.strong, {
        children: "resource"
      }), ": ", createVNode(_components.code, {
        children: "https://your-resource.services.ai.azure.com/"
      }), ". The project endpoint is that same host with ", createVNode(_components.code, {
        children: "/api/projects/your-project"
      }), " on the end, and it is the one your code uses. The three tabs are worth a look too, because the same resource answers on a Foundry, an OpenAI and an AI Services address depending on which SDK is calling it."]
    }), "\n", createVNode(_components.p, {
      children: "The two keys on that page are real and they work. This series does not use them. Every call goes through Microsoft Entra ID instead, because a key cannot tell you which customer is asking, and in an app where one user must never see another user’s orders, that is the only question that matters."
    }), "\n", createVNode(_components.p, {
      children: ["The mental model that helped me most: ", createVNode(_components.strong, {
        children: "Azure OpenAI is an endpoint, Foundry is a platform."
      }), " If you want a model to answer a prompt, you want an endpoint. If you want something that reasons, calls your systems, remembers a conversation, gets versioned, gets traced and gets evaluated, you want the platform."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram. One Foundry project endpoint, described as the single URL everything hangs off, branches to four services: the model catalogue with OpenAI and other vendors deployed per project, Foundry Agent Service as a managed agent runtime holding conversation state server-side, a shared tool layer of function tools, MCP and knowledge sources, and evaluation and tracing into Application Insights per turn.",
          src: __2___images_azure_ai_foundry_resource_project_services_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — one project endpoint, four things behind it. If you need none of them, Azure OpenAI on its own is still the right answer."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['azure-ai-foundry']
    }), "\n", createVNode(_components.h2, {
      id: "what-sits-inside-the-resource",
      children: "What sits inside the resource"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Service"
          }), createVNode(_components.th, {
            children: "What it gives you"
          }), createVNode(_components.th, {
            children: "When you reach for it"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Model catalogue"
            })
          }), createVNode(_components.td, {
            children: "Models from OpenAI, Anthropic, DeepSeek, xAI, Mistral, Microsoft and others, deployed into your project"
          }), createVNode(_components.td, {
            children: "Always. Everything else needs a model"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Responses API"
            })
          }), createVNode(_components.td, {
            children: "One endpoint for model calls plus platform tools, on the project endpoint"
          }), createVNode(_components.td, {
            children: "Whenever you call a model or an agent"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Agent Runtime"
            })
          }), createVNode(_components.td, {
            children: "Runs agents, manages conversations and tool calls, scales them"
          }), createVNode(_components.td, {
            children: "You want an agent without hosting one"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Tools"
            })
          }), createVNode(_components.td, {
            children: "File search, code interpreter, web search, memory, MCP servers, and your own functions"
          }), createVNode(_components.td, {
            children: "The moment the model needs data or actions"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Toolbox"
            })
          }), createVNode(_components.td, {
            children: "A curated tool set defined once, versioned, exposed on one MCP endpoint"
          }), createVNode(_components.td, {
            children: "More than one agent needs the same tools"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Knowledge"
            })
          }), createVNode(_components.td, {
            children: "Vector stores and file search over your documents, plus connectors to enterprise sources"
          }), createVNode(_components.td, {
            children: "Answers must come from your content"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Observability"
            })
          }), createVNode(_components.td, {
            children: "Tracing, metrics, evaluation, Application Insights integration"
          }), createVNode(_components.td, {
            children: "Before production, not after"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Identity and security"
            })
          }), createVNode(_components.td, {
            children: "Entra identity per agent, RBAC, content filters, virtual network isolation"
          }), createVNode(_components.td, {
            children: "Anything touching real customer data"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Publishing"
            })
          }), createVNode(_components.td, {
            children: "Versioned agents, stable endpoints, distribution to Teams and Microsoft 365 Copilot"
          }), createVNode(_components.td, {
            children: "The agent has users outside your app"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Microsoft’s own summary of the runtime is the ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/foundry/agents/overview",
        children: "Agent Service overview"
      }), ", and the endpoint and package matrix lives in the ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview",
        children: "SDK overview"
      }), ". Both are worth a skim before you commit to an approach, because this platform moves."]
    }), "\n", createVNode(_components.p, {
      children: "The catalogue is where that table stops being abstract:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The Microsoft Foundry portal model catalogue showing 196 models filtered to those available in the project, with cards for GPT, Claude, DeepSeek, Grok, Kimi, Qwen, Mistral and Microsoft MAI models alongside filters for collection, source, supported features and region",
        src: __3___images_ModlCatalog_png__
      })
    }), "\n", createVNode(_components.p, {
      children: ["Nearly two hundred models in one project, from vendors who compete with each other, behind one endpoint and one bill. That is the part people underestimate about Foundry, and it is why the “which model” argument is worth having later rather than earlier; swapping one for another is a configuration change, not a migration. Note the left navigation too: ", createVNode(_components.strong, {
        children: "Models"
      }), ", ", createVNode(_components.strong, {
        children: "Agents"
      }), ", ", createVNode(_components.strong, {
        children: "Tools"
      }), ", ", createVNode(_components.strong, {
        children: "Services"
      }), ". Those four are the platform, and the rest of this series lives in the first three."]
    }), "\n", createVNode(_components.p, {
      children: "Three of these deserve more than a table row."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Tools"
      }), " are the reason agents are interesting. Some run on Microsoft’s side (file search, code interpreter, web search). Some are yours: a ", createVNode(_components.strong, {
        children: "function tool"
      }), " is a schema describing a method in your API, and when the model wants it called, your code runs it. The agent in this series ends up with nine of them."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Memory"
      }), " comes in more than one flavour. Session memory is the conversation you are in. User memory carries preferences across sessions. Procedural memory, newer, lets an agent improve at a repeated workflow. Most applications start and end with session memory, and that is fine."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Observability"
      }), " is the one people skip and regret. An agent makes decisions you did not write, so “what did it do” is a question you will ask weekly. Tracing answers it, and wiring it to Application Insights is a day-one job rather than a launch-week one."]
    }), "\n", createVNode(_components.h2, {
      id: "the-kinds-of-agent-you-can-build",
      children: "The kinds of agent you can build"
    }), "\n", createVNode(_components.p, {
      children: "Three paths, and picking the wrong one costs weeks."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Prompt agents"
      }), " are defined entirely by configuration: a model, instructions, and a list of tools. Foundry runs them. There is no container, no compute of yours, nothing to patch or scale. You author one in the portal or, better, define it in code so it lives in version control."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Hosted agents"
      }), " are your own agent code, written with Microsoft Agent Framework, LangGraph, the OpenAI Agents SDK or anything else, packaged as a container or a zip. Foundry runs it with a managed endpoint, autoscaling, its own Entra identity and tracing. Under the hood your code still calls the Responses API for inference."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Your own process, calling the Responses API."
      }), " Keep your agent code where it already lives and use Foundry only for models and platform tools. Nothing is hosted for you."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Prompt agent"
          }), createVNode(_components.th, {
            children: "Hosted agent"
          }), createVNode(_components.th, {
            children: "Your own process"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Runtime code to maintain"
          }), createVNode(_components.td, {
            children: "None"
          }), createVNode(_components.td, {
            children: "Yours"
          }), createVNode(_components.td, {
            children: "Yours"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Compute to manage"
          }), createVNode(_components.td, {
            children: "None"
          }), createVNode(_components.td, {
            children: "Foundry-managed container"
          }), createVNode(_components.td, {
            children: "Yours"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Custom orchestration"
          }), createVNode(_components.td, {
            children: "Limited"
          }), createVNode(_components.td, {
            children: "Full"
          }), createVNode(_components.td, {
            children: "Full"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cost model"
          }), createVNode(_components.td, {
            children: "Inference + tools"
          }), createVNode(_components.td, {
            children: "Inference + tools + container"
          }), createVNode(_components.td, {
            children: "Inference + tools + your hosting"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Good first choice"
          }), createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Yes"
            })
          }), createVNode(_components.td, {
            children: "When you need custom logic"
          }), createVNode(_components.td, {
            children: "When you already have an app"
          })]
        })]
      })]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Start with a prompt agent",
      children: createVNode(_components.p, {
        children: "This series uses a prompt agent, with the tool code running in an ASP.NET Core API that already exists. That combination gives you Foundry’s runtime and versioning without adding a container to operate, and your tools stay inside the service that already knows how to authenticate a caller."
      })
    }), "\n", createVNode(_components.h2, {
      id: "where-mcp-and-multi-agent-fit",
      children: "Where MCP and multi-agent fit"
    }), "\n", createVNode(_components.p, {
      children: "Two terms that get thrown around, worth placing on the map now."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "MCP"
      }), ", the Model Context Protocol, is a standard way to describe a set of tools so that any agent or client can use them. A function tool belongs to one agent definition. An MCP server is a tool layer that many agents, and other clients entirely, can plug into. Foundry can consume remote MCP servers, and a Toolbox can publish your tools as one."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Multi-agent"
      }), " means several specialised agents instead of one that does everything. Once an agent has more than roughly nine tools, routing accuracy drops, and splitting by domain works better than adding a tenth tool. Foundry (new) has no “connected agents” feature; the orchestration patterns live in Microsoft Agent Framework instead, and handoff is the one that matches a support-style conversation."]
    }), "\n", createVNode(_components.p, {
      children: "Neither is a starting point. Both are answers to a problem you can only have once a single agent is working."
    }), "\n", createVNode(_components.h2, {
      id: "which-sdk-a-net-developer-reaches-for",
      children: "Which SDK a .NET developer reaches for"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "SDK"
          }), createVNode(_components.th, {
            children: "Use it for"
          }), createVNode(_components.th, {
            children: "Package"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Foundry SDK"
            })
          }), createVNode(_components.td, {
            children: "Agents, tools, project features"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "Azure.AI.Projects"
            }), ", ", createVNode(_components.code, {
              children: "Azure.AI.Projects.Agents"
            }), ", ", createVNode(_components.code, {
              children: "Azure.AI.Extensions.OpenAI"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Agent Framework"
            })
          }), createVNode(_components.td, {
            children: "Multi-agent orchestration, your own agent code"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "Microsoft.Agents.AI"
            }), ", ", createVNode(_components.code, {
              children: "Microsoft.Agents.AI.Workflows"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "OpenAI SDK"
            })
          }), createVNode(_components.td, {
            children: "Plain model calls, embeddings, lowest latency"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "OpenAI"
            })
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Anthropic SDK"
            })
          }), createVNode(_components.td, {
            children: "Claude models deployed in Foundry"
          }), createVNode(_components.td, {
            children: "Anthropic’s own SDK"
          })]
        })]
      })]
    }), "\n", createVNode($$Callout, {
      type: "warning",
      title: "Watch which generation a sample belongs to",
      children: createVNode(_components.p, {
        children: ["There are two generations in circulation. Anything using ", createVNode(_components.code, {
          children: "PersistentAgentsClient"
        }), ", threads and runs, or ", createVNode(_components.code, {
          children: "Azure.AI.Agents.Persistent"
        }), ", is ", createVNode(_components.strong, {
          children: "Foundry classic"
        }), ". The current path is ", createVNode(_components.code, {
          children: "Azure.AI.Projects"
        }), " 2.x with agent versions, conversations and responses. Blog posts and Stack Overflow answers from the classic era look almost right and will not compile against the new packages. Check the class names before you copy."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "when-should-you-not-use-foundry",
      children: "When should you not use Foundry?"
    }), "\n", createVNode(_components.p, {
      children: "This is the section I wish more platform overviews had."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "If you only need chat completions or embeddings"
      }), ", use an Azure OpenAI resource directly: ", createVNode(_components.a, {
        href: "/blog/azure-openai-rag-dotnet/",
        children: "a RAG pipeline in .NET"
      }), " is built exactly that way, with no Foundry in sight. Fewer concepts, one endpoint, lower latency. A summariser or a classifier does not need an agent runtime."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "If your “agent” has one tool and no conversation"
      }), ", write the tool-calling loop yourself. It is about forty lines. You are not gaining much from the platform."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "If you cannot put an API between your client and the model"
      }), ", stop and fix that first. Everything in this series depends on a server you control sitting in the middle, because that is where identity and authorization live."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "If your data cannot leave a specific boundary"
      }), ", check regional availability and the networking options before you design around Foundry. Private networking and bring-your-own resources exist, but they change the setup meaningfully and are worth confirming early."]
    }), "\n", createVNode(_components.p, {
      children: ["For a purely retrieval-shaped problem, answering questions from documents with no actions taken, a plain RAG pipeline is often the better tool and I have written that one up separately: ", createVNode(_components.a, {
        href: "/blog/azure-openai-rag-dotnet/",
        children: "building a RAG pipeline in .NET with Azure OpenAI"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "what-it-costs-roughly",
      children: "What it costs, roughly"
    }), "\n", createVNode(_components.p, {
      children: "Not a price list, a shape, because the shape is what surprises people."
    }), "\n", createVNode(_components.p, {
      children: ["You pay for ", createVNode(_components.strong, {
        children: "inference"
      }), " per token, and an agent turn is usually two or three model calls rather than one, because a tool call means going back to the model with the result. You pay for ", createVNode(_components.strong, {
        children: "tools"
      }), " that run on Microsoft’s side, such as file search over a vector store. A hosted agent adds ", createVNode(_components.strong, {
        children: "container compute"
      }), ". Prompt agents add nothing for the runtime itself."]
    }), "\n", createVNode(_components.p, {
      children: "The practical consequence: token cost in an agent is dominated by what your tools return, not by what the user typed. In this app, trimming a single tool response halved the cost of the most common turn, and no answer got worse."
    }), "\n", createVNode(_components.p, {
      children: "That is the map. The rest of the series builds a real feature on top of it, starting with the business problem in a running food delivery app and the architecture that put an agent in front of it."
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Foundry is one Azure resource with projects inside it, and everything hangs off a single project endpoint."
      }), "\n", createVNode(_components.li, {
        children: "Azure OpenAI is an endpoint; Foundry is the platform around models. Use the endpoint when that is all you need."
      }), "\n", createVNode(_components.li, {
        children: "Prompt agents are configuration Foundry runs. Hosted agents are your container Foundry runs. Start with a prompt agent."
      }), "\n", createVNode(_components.li, {
        children: "Tools are what make an agent more than a chatbot, and function tools run in your own API."
      }), "\n", createVNode(_components.li, {
        children: "MCP is a shared tool layer; multi-agent is what you do when one agent has too many tools. Neither is a starting point."
      }), "\n", createVNode(_components.li, {
        children: ["Anything using ", createVNode(_components.code, {
          children: "PersistentAgentsClient"
        }), ", threads and runs is Foundry classic. Check class names before copying a sample."]
      }), "\n", createVNode(_components.li, {
        children: "Turn on tracing before production. An agent makes decisions you did not write."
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

const url = "src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/what-is-azure-ai-foundry-services-overview.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/what-is-azure-ai-foundry-services-overview.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/what-is-azure-ai-foundry-services-overview/what-is-azure-ai-foundry-services-overview.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
