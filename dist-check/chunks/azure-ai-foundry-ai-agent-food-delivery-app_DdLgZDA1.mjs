import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_Fooddelivery_png__ = new Proxy({"src":"/_astro/Fooddelivery.C7bwS5Mc.png","width":3154,"height":1874,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/Fooddelivery.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/Fooddelivery.png");
							return target[name];
						}
					});

const __1___images_spicyNodata_png__ = new Proxy({"src":"/_astro/spicyNodata.CGm8he03.png","width":800,"height":1746,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/spicyNodata.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/spicyNodata.png");
							return target[name];
						}
					});

const __2___images_azure_ai_foundry_function_tool_call_loop_png__ = new Proxy({"src":"/_astro/azure-ai-foundry-function-tool-call-loop.DciQjzVf.png","width":1478,"height":1330,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/azure-ai-foundry-function-tool-call-loop.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/azure-ai-foundry-function-tool-call-loop.png");
							return target[name];
						}
					});

const __3___images_azure_ai_foundry_agent_trust_boundary_layers_png__ = new Proxy({"src":"/_astro/azure-ai-foundry-agent-trust-boundary-layers.DKy2hp_J.png","width":1378,"height":1190,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/azure-ai-foundry-agent-trust-boundary-layers.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/images/azure-ai-foundry-agent-trust-boundary-layers.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "From Search Box to AI Agent: Microsoft Foundry (Azure AI Foundry) for a Food Delivery App",
  "seoTitle": "AI Agents Explained with Azure AI Foundry",
  "description": "The business case for an AI agent on an app that already exists, what an agent really is, and the architecture that keeps it inside its lane.",
  "highlight": "An agent is a model that has been given a set of functions it is allowed to ask you to run. It does not run your code and it cannot reach your database. Once you see it that way, the design question stops being 'how smart is the model' and becomes 'which functions am I willing to expose, and to whom'.",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "publishedAt": "2026-08-05T00:00:00.000Z",
  "cover": "./images/azure-ai-foundry-ai-agent-food-delivery-app-cover.png",
  "coverAlt": "Share banner headed AZURE AI FOUNDRY · AGENTS with the title \"It asks. It never runs.\" and the line \"An agent is a model handed a list of functions it is allowed to request.\" above the MSDEVBUILD wordmark and the author name. On the right, a three-step chain: a warn box reading \"Model decides it needs data\", it cannot reach your database; then a plain box reading \"Returns a function_call\", name, call_id, arguments; then a good box reading \"Your API validates, then runs it\", your code, your rules, your roles.",
  "category": "ai",
  "categories": ["azure", "mobile"],
  "tags": ["Azure AI Foundry", "AI Agents", "Architecture", "Flutter", "ASP.NET Core"],
  "series": "azure-ai-foundry-agents",
  "seriesOrder": 2,
  "draft": false,
  "faq": [{
    "q": "What is the difference between an AI agent and a chatbot?",
    "a": "A chatbot turns text into more text. An agent is given tools, and between the question and the answer it decides which of those tools to call, with what arguments, and in what order. The reasoning is the same model; the difference is that a tool call reaches your API and changes or reads real data."
  }, {
    "q": "What are the parts of an AI agent?",
    "a": "Five: the model that reasons, the instructions that constrain it, the tools it may request, the conversation that carries turn history, and your code that actually runs when a tool is called. They fail separately, so it pays to name them separately."
  }, {
    "q": "Should a mobile app call Azure AI Foundry directly?",
    "a": "No. That ships a credential which can reach your agent to every device on the internet, and it assembles tool results on a machine you do not control. Put an API between them. Token validation, role checks and logging all belong on the server."
  }, {
    "q": "Do I need an AI agent, or would better filters do?",
    "a": "Filters win when the query space is small and stable. An agent wins when users ask in sentences that combine constraints your UI has no room for, or when the data to answer already exists and only the path from language to that data is missing."
  }],
  "quiz": [{
    "q": "What does the article mean when it calls an agent 'a model given a set of functions it is allowed to ask you to run'?",
    "options": ["The model emits a structured request; your server runs the method and returns the result", "The model runs your C# code inside Foundry", "The model connects to your database directly", "The model writes new functions at runtime"],
    "answer": "A",
    "explain": "The model doesn't run your code and can't reach your database. It asks for a call, such as search_menu with spicy true and maxPriceMyr 20. Your API runs it and hands back the result.",
    "exam": "AI-103",
    "skill": "Implement generative AI and agentic solutions"
  }, {
    "q": "One user turn needs one tool call. At minimum, how many model invocations does that cost?",
    "options": ["One", "Three", "It depends on the tool", "Two"],
    "answer": "D",
    "explain": "The model decides to call the tool, then it is called again with the result to write the answer. A turn needing two tools costs three. Plan latency and budget around that.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "Why shouldn't the Flutter app call Foundry directly?",
    "options": ["Foundry has no mobile SDK", "It would ship a credential that reaches your agent to every device, and tool results would be assembled on a machine you don't control", "Flutter can't use HTTPS", "Foundry blocks requests from phones"],
    "answer": "B",
    "explain": "The ASP.NET Core layer validates tokens, decides which tools each role sees, injects identity into tool calls and produces the logs. All of that belongs on a server you control.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "Which of these is one of the five parts of an agent named in the article?",
    "options": ["The vector index", "The load balancer", "The prompt cache", "The instructions, where business rules such as 'never invent a dish' live"],
    "answer": "D",
    "explain": "The five parts are the model, the instructions, the tools, the memory (the conversation) and the action (your code). They fail separately, so it helps to name them separately.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }, {
    "q": "Why does data minimisation at the tool boundary count as real security?",
    "options": ["It makes responses compress better", "Foundry encrypts small payloads only", "The model can only see what your tool returns, so it can't leak a field you never sent", "It disables prompt injection"],
    "answer": "C",
    "explain": "If the tool returns a dish without its cost price, the model can't reveal the cost price. And the arguments the model chooses came from user text, so validate them like a query string.",
    "exam": "AI-103",
    "skill": "Plan and manage an Azure AI solution"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "why-does-a-search-box-fail-the-customer-who-knows-what-they-want",
    "text": "Why does a search box fail the customer who knows what they want?"
  }, {
    "depth": 2,
    "slug": "the-problems-that-justified-the-build",
    "text": "The problems that justified the build"
  }, {
    "depth": 2,
    "slug": "what-an-ai-agent-is-and-what-it-is-not",
    "text": "What an AI agent is, and what it is not"
  }, {
    "depth": 2,
    "slug": "how-does-the-agent-decide-to-call-your-api",
    "text": "How does the agent decide to call your API?"
  }, {
    "depth": 2,
    "slug": "what-the-architecture-looks-like-end-to-end",
    "text": "What the architecture looks like end to end"
  }, {
    "depth": 2,
    "slug": "what-comes-before-any-code",
    "text": "What comes before any code"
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
      children: "A customer opened MSDevBuild Eats and typed “spicy food under RM20” into the search box."
    }), "\n", createVNode(_components.p, {
      children: "The app returned nothing. Not a weak match, not a wrong price: an empty state, on a catalogue that has seventeen spicy dishes under RM20 sitting in it. Nothing was broken. The search worked exactly as designed, and the design was the problem."
    }), "\n", createVNode(_components.p, {
      children: "This series puts Azure AI Foundry agents on top of an application that already exists, with all of its roles, endpoints and awkward history intact. No greenfield, no toy chatbot. The app is MSDevBuild Eats, a Flutter food delivery platform with three role experiences shipped from one codebase: customer ordering, restaurant partner dashboard, delivery rider queue."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.a, {
        href: "/blog/what-is-azure-ai-foundry-services-overview/",
        children: "Part 1 mapped the platform"
      }), ": what Foundry is, which services live inside it, and when you do not need it. This part is the other half of the groundwork, and the last one with no code to copy. It covers why the feature was worth building, what an agent actually is underneath, and the architecture the rest of the series fills in. Skip it and the later parts will read like configuration."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Follow along in a real app, not a snippet",
      children: [createVNode(_components.p, {
        children: "Every Dart file path and class name in this series is from this repository. It runs with no API keys and no Firebase project, so you can clone it and be at the same screen I am in about ninety seconds."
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
      }), createVNode(_components.p, {
        children: ["Sign in as ", createVNode(_components.code, {
          children: "partner@msdevbuild.com"
        }), " and ", createVNode(_components.code, {
          children: "rider@msdevbuild.com"
        }), " (same password) to see the other two dashboards."]
      })]
    }), "\n", createVNode($$Callout, {
      type: "note",
      title: "On the name",
      children: createVNode(_components.p, {
        children: ["Microsoft renamed Azure AI Foundry to ", createVNode(_components.strong, {
          children: "Microsoft Foundry"
        }), " during 2026, and the agent runtime is now ", createVNode(_components.strong, {
          children: "Foundry Agent Service"
        }), ". The old portal and the 1.x SDKs are labelled ", createVNode(_components.em, {
          children: "Foundry classic"
        }), " in the docs. This series uses the current API. I have kept “Azure AI Foundry” in the titles because that is still what most people type into a search box."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "why-does-a-search-box-fail-the-customer-who-knows-what-they-want",
      children: "Why does a search box fail the customer who knows what they want?"
    }), "\n", createVNode(_components.p, {
      children: "This is the screen that customer was looking at:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The MSDevBuild Eats customer home screen in a browser, with a location line for Kuala Lumpur, a search box reading Search nasi lemak, sushi, bubble tea, a row of cuisine chips from Malaysian to Healthy, a promotional carousel, and Featured this week restaurant cards showing rating, delivery time, delivery fee and distance",
        src: __0___images_Fooddelivery_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "Everything on it is a category or a card. The cuisine chips answer “what kind of food”, the cards answer “which restaurant”, and nowhere on the screen is there a way to say “spicy” or “under RM20”. So the customer used the one control that accepts a sentence, and got this:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The search screen of the app with spicy food under RM20 typed into the search field, showing an empty state with a crossed-out magnifier icon, the heading No matches for spicy food under RM20, and helper text suggesting the customer check the spelling or try a cuisine like Thai or pizza",
        src: __1___images_spicyNodata_png__
      })
    }), "\n", createVNode(_components.p, {
      children: ["Read the helper text under the icon, because the app is being honest about its own model: ", createVNode(_components.em, {
        children: "check the spelling, or try a cuisine like “Thai” or “pizza”"
      }), ". It is asking the customer to stop describing what they want and name a category instead. That request is the entire gap this series closes."]
    }), "\n", createVNode(_components.p, {
      children: ["Open ", createVNode(_components.code, {
        children: "lib/domain/repositories/catalog_repository.dart"
      }), " and the shape of the failure is in the contract:"]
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
            children: "/// Free-text search across restaurant names, cuisines and dish names."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Future"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Result"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "SearchResults"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "search"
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
            children: "String"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " query);"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Future"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Result"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "List"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "Restaurant"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ">>> "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "getRestaurants"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(["
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "RestaurantFilter"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " filter]);"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["One line of intent, and in ", createVNode(_components.code, {
        children: "lib/data/repositories/catalog_repository_impl.dart"
      }), " one line of implementation behind it:"]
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
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " String"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " needle "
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
            children: " query."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "trim"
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
            children: "toLowerCase"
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
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "FoodItem"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "> dishHits "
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
            children: " foods"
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
            children: "where"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      ("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "FoodItemModel"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " f) "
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
            children: "          f.name."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "toLowerCase"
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
            children: "contains"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(needle) "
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
            children: "          f.description."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "toLowerCase"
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
            children: "contains"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(needle) "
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
            children: "          f.ingredients."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "any"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(("
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "String"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " i) "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=>"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " i."
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "toLowerCase"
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
            children: "contains"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(needle)),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    )"
          })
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
            children: "toList"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(growable"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ":"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " false"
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
      children: "The whole sentence becomes one needle. “spicy food under RM20” is tested verbatim against every dish name, description and ingredient list, and nothing is named that, so the empty state is the correct answer to the question as asked. Shortening the query does not rescue it either: search for “spicy” alone and you reach the five dishes whose description happens to use the word, out of the twenty-nine the catalogue has actually flagged as spicy, and price never enters the question at all."
    }), "\n", createVNode(_components.p, {
      children: ["Filtering is a separate object, ", createVNode(_components.code, {
        children: "RestaurantFilter"
      }), ", offering ", createVNode(_components.code, {
        children: "categoryId"
      }), ", ", createVNode(_components.code, {
        children: "sort"
      }), ", ", createVNode(_components.code, {
        children: "freeDeliveryOnly"
      }), ", ", createVNode(_components.code, {
        children: "openNowOnly"
      }), ", ", createVNode(_components.code, {
        children: "minRating"
      }), " and ", createVNode(_components.code, {
        children: "maxPriceLevel"
      }), ". Now look at what a dish already knows about itself, in ", createVNode(_components.code, {
        children: "lib/domain/entities/food_item.dart"
      }), ":"]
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
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " double"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " priceMyr;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " double"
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
            children: " discountPriceMyr;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " bool"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " isVegetarian;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " bool"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " isSpicy;"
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
            children: "/// 0-3 chillies."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " int"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " spiceLevel;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "String"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "> allergens;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "final"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " int"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " prepMinutes;"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The data to answer “spicy food under RM20” has been sitting in the entity the whole time. ", createVNode(_components.code, {
        children: "isSpicy"
      }), " is a boolean on every dish. ", createVNode(_components.code, {
        children: "effectivePrice"
      }), " already accounts for discounts. Run those two conditions over the seed catalogue and seventeen dishes come back, which is seventeen more than the customer saw. What is missing is a path from a sentence a human said to those two fields, and no filter on the screen can stand in for it: ", createVNode(_components.code, {
        children: "maxPriceLevel"
      }), " is a 1-to-3 price tier, not ringgit."]
    }), "\n", createVNode(_components.p, {
      children: "The traditional fix is a product backlog. Add a spice toggle. Add a price slider. Ship it, and next month somebody asks for “vegetarian, no peanuts, ready in 20 minutes, near my office”. That is four more controls on a screen that is already full, and it is the fifth request in a queue that never empties, because natural language has more combinations than a filter panel has room for."
    }), "\n", createVNode(_components.h2, {
      id: "the-problems-that-justified-the-build",
      children: "The problems that justified the build"
    }), "\n", createVNode(_components.p, {
      children: "The same shape of gap sits on all three dashboards, and seeing it three times is what turned this from an experiment into a project."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Role"
          }), createVNode(_components.th, {
            children: "What they ask"
          }), createVNode(_components.th, {
            children: "What the app offers today"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Customer"
          }), createVNode(_components.td, {
            children: "“Find spicy food under RM20”"
          }), createVNode(_components.td, {
            children: "Whole-phrase string match, so an empty state"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Customer"
          }), createVNode(_components.td, {
            children: "“Order my usual dinner”"
          }), createVNode(_components.td, {
            children: "Order history list, manual re-add to cart"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Customer"
          }), createVNode(_components.td, {
            children: "“Where is my delivery?”"
          }), createVNode(_components.td, {
            children: "A tracking screen, if they can find the order"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Restaurant partner"
          }), createVNode(_components.td, {
            children: "“Which menu items are performing well?”"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "PartnerStats"
            }), " has seven days of total revenue, nothing per item"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Restaurant partner"
          }), createVNode(_components.td, {
            children: "“Show today’s pending orders”"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pendingOrders"
            }), " as a count, then a list to scroll"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Delivery rider"
          }), createVNode(_components.td, {
            children: "“Which delivery should I complete first?”"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "getOrdersForRider()"
            }), " returns a list sorted by newest first"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Five features, three dashboards, three different teams and three different sprints. Or one agent with access to the APIs that already exist."
    }), "\n", createVNode(_components.p, {
      children: ["The rider row is the one that settled the argument. Nobody had built delivery prioritisation and nobody was going to; it sat below the line every quarter. But the data to rank a queue is already in the ", createVNode(_components.code, {
        children: "Order"
      }), " entity: ", createVNode(_components.code, {
        children: "timeline"
      }), " holds an audit trail of ", createVNode(_components.code, {
        children: "OrderEvent"
      }), ", ", createVNode(_components.code, {
        children: "deliveryAddress"
      }), " carries latitude and longitude, and ", createVNode(_components.code, {
        children: "etaMinutes"
      }), " is right there. The feature was not missing because it was hard. It was missing because it needed a screen, and a prompt is cheaper than a screen."]
    }), "\n", createVNode(_components.h2, {
      id: "what-an-ai-agent-is-and-what-it-is-not",
      children: "What an AI agent is, and what it is not"
    }), "\n", createVNode(_components.p, {
      children: "An agent is a model that has been given a set of functions it is allowed to ask you to run."
    }), "\n", createVNode(_components.p, {
      children: ["That is the whole idea, and everything else is plumbing around it. The model does not run your code. It cannot reach your database. What it can do, when it decides the user’s request needs data it does not have, is stop generating text and instead emit a structured request: ", createVNode(_components.em, {
        children: ["call ", createVNode(_components.code, {
          children: "search_menu"
        }), " with ", createVNode(_components.code, {
          children: "{\"spicy\": true, \"maxPriceMyr\": 20}"
        })]
      }), ". Your server sees that request, runs the actual method, hands back the result, and the model continues from there."]
    }), "\n", createVNode(_components.p, {
      children: "Five parts make up an agent in Foundry, and it helps to name them separately because they fail separately."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The model."
      }), " A deployment from the Foundry catalogue. This is the reasoning. Swapping it changes cost, latency and how reliably tools get picked, and nothing else in your code."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The instructions."
      }), " The system prompt attached to the agent definition. This is where business rules live: currency is Malaysian Ringgit, never invent a dish, never quote a delivery time you did not get from a tool."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The tools."
      }), " JSON schemas describing functions the model may request. Name, description, parameters. The description is not documentation, it is the routing logic, because the description is how the model decides which tool a sentence belongs to."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The memory."
      }), " A conversation, which is a server-side object holding turn history. “And what about vegetarian ones?” only works because the previous turn is still attached."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The action."
      }), " Your code, running in your API, under your identity rules. This is the only part that touches real data, and it is the only part I fully trust."]
    }), "\n", createVNode(_components.p, {
      children: ["What an agent is not: a chatbot with a system prompt. A chatbot converts text to text. The moment a tool call reaches ", createVNode(_components.code, {
        children: "create_order"
      }), ", money moves and a restaurant starts cooking, and the engineering standard has to change accordingly."]
    }), "\n", createVNode(_components.h2, {
      id: "how-does-the-agent-decide-to-call-your-api",
      children: "How does the agent decide to call your API?"
    }), "\n", createVNode(_components.p, {
      children: "Here is the loop, in order, for one customer sentence."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Gated pipeline of the Foundry function tool loop. A customer asks for spicy food under twenty ringgit; the Flutter app posts it to your API with a Firebase ID token. Your API opens the turn against Foundry. A model decision asks whether the answer needs data the model lacks; if not, the turn ends there. Otherwise Foundry returns a function_call, your API validates arguments and the role before dispatching to the real endpoint, sends a function_call_output carrying the same call id, and the model turns that JSON into a sentence that travels back to the chat.",
          src: __2___images_azure_ai_foundry_function_tool_call_loop_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — Every arrow starts and ends in your API. Foundry asks; it never calls your endpoints itself."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['foundry-agent-search-box-seventeen-dishes']
    }), "\n", createVNode(_components.p, {
      children: "The three middle boxes are a second round trip. That is what people miss when estimating cost and latency: one user turn with one tool call is at least two model invocations, not one, and a turn that needs two tools costs three."
    }), "\n", createVNode(_components.p, {
      children: "Two properties of this loop matter more than the rest."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The model only ever sees what your tool returns."
      }), " If your tool returns a dish without its internal cost price, the model cannot leak the cost price. Data minimisation at the tool boundary is real security, not decoration."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The model chooses the arguments, and arguments are user-influenced input."
      }), " That ", createVNode(_components.code, {
        children: "maxPriceMyr"
      }), " value arrived, indirectly, from a stranger typing into a text box. Validate it exactly as you would validate a query string."]
    }), "\n", createVNode(_components.h2, {
      id: "what-the-architecture-looks-like-end-to-end",
      children: "What the architecture looks like end to end"
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Layered diagram. A Flutter request carrying a Firebase ID token enters the trust boundary, an ASP.NET Core Web API holding token validation, the agent loop and the tool executor. The reasoning layer is Foundry Agent Service, consulted by the loop and holding no data of yours: a model deployment, an agent definition and conversation state. Below that your existing platform of business APIs and repositories is reached only by the tool executor, and Firestore or SQL never learns that an agent was involved.",
          src: __3___images_azure_ai_foundry_agent_trust_boundary_layers_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — Read the middle layer as a detour, not a stage: the API consults Foundry and gets an answer back, then keeps going down. Foundry never reaches the platform layer, and that is the whole security story."
      })]
    }), "\n", createVNode(_components.p, {
      children: "The one thing an ASCII sketch of this always gets wrong is the middle. Foundry is not a stage the request passes through on its way to your data. Your API calls out to it and gets a reply, then carries on to the endpoints itself, which is why a leaked model response cannot become a database read."
    }), "\n", createVNode(_components.p, {
      children: "The component that earns its place, then, is the ASP.NET Core layer, and it is worth being explicit about why, because the obvious shortcut is to let the Flutter app talk to Foundry directly."
    }), "\n", createVNode(_components.p, {
      children: "Do not do that. Calling Foundry from the mobile client means shipping a credential that can reach your agent to every device on the internet, and it means tool results get assembled on a machine you do not control. Every meaningful control in this design lives in that API layer: it validates the user’s token, decides which tools that user’s role may even see, injects the user’s identity into tool calls so the model never handles identity, and produces the logs you will want when somebody asks what the agent did last Tuesday."
    }), "\n", createVNode(_components.p, {
      children: ["The other components, briefly. ", createVNode(_components.strong, {
        children: "Flutter"
      }), " owns presentation and holds the auth token. ", createVNode(_components.strong, {
        children: "Foundry Agent Service"
      }), " owns the model, the agent definition as a versioned resource, and conversation state. ", createVNode(_components.strong, {
        children: "The tool executor"
      }), " is a small dispatch layer in your API mapping a tool name to a C# method. ", createVNode(_components.strong, {
        children: "Business APIs"
      }), " are the endpoints you already shipped, unchanged. ", createVNode(_components.strong, {
        children: "The database"
      }), " never learns that any of this happened."]
    }), "\n", createVNode(_components.p, {
      children: ["If you have built a retrieval pipeline before, the grounding instinct carries over from ", createVNode(_components.a, {
        href: "/blog/azure-openai-rag-dotnet/",
        children: "building a RAG pipeline in .NET"
      }), ". The difference is that retrieval reads while an agent acts, and acting is what changes the security model."]
    }), "\n", createVNode(_components.h2, {
      id: "what-comes-before-any-code",
      children: "What comes before any code"
    }), "\n", createVNode(_components.p, {
      children: ["The reference app has no server, and every tool an agent calls should be a thin wrapper over one tested API method. So the work starts with two decisions, not with a prompt: which model each step of the pipeline actually needs, covered in ", createVNode(_components.a, {
        href: "/blog/azure-ai-foundry-choose-right-model/",
        children: "choosing the right model in Microsoft Foundry"
      }), ", and which API methods the agent will be allowed to ask for."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "An agent is a model plus tool schemas plus instructions. Your API still does all the work."
      }), "\n", createVNode(_components.li, {
        children: "Reach for an agent when users ask in sentences that combine constraints your UI cannot hold, not when a filter would do."
      }), "\n", createVNode(_components.li, {
        children: "The best agent features are usually the ones already answerable from data you have, that never justified a screen."
      }), "\n", createVNode(_components.li, {
        children: "One user turn with one tool call costs at least two model invocations. Plan latency and budget around that."
      }), "\n", createVNode(_components.li, {
        children: "Never let a mobile client call Foundry directly. The API in the middle is where identity, authorization and logging live."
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

const url = "src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/azure-ai-foundry-ai-agent-food-delivery-app.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/azure-ai-foundry-ai-agent-food-delivery-app.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-ai-foundry-agents/azure-ai-foundry-ai-agent-food-delivery-app/azure-ai-foundry-ai-agent-food-delivery-app.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
