import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_dependency_agent_licence_risk_compounds_png__ = new Proxy({"src":"/_astro/ai-dependency-agent-licence-risk-compounds.DgSxPyr-.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/images/ai-dependency-agent-licence-risk-compounds.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/images/ai-dependency-agent-licence-risk-compounds.png");
							return target[name];
						}
					});

const __1___images_ai_supply_chain_agents_hook_and_agent_split_png__ = new Proxy({"src":"/_astro/ai-supply-chain-agents-hook-and-agent-split.CB_r5wkL.png","width":1198,"height":1258,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/images/ai-supply-chain-agents-hook-and-agent-split.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/images/ai-supply-chain-agents-hook-and-agent-split.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "AI Agents for Dependency, License, Copyright and Privacy Compliance",
  "seoTitle": "AI License and Privacy Agents",
  "description": "Four AI agents for the risks that arrive from outside your code (dependencies, open source licenses, copyright and privacy) with real blocking hooks.",
  "highlight": "A package added to save two hours can cost four days to remove five months later, because by then it has spread. Licence risk compounds with time, not size. Make every new dependency carry a written reason, run the licence deny list as a hook on the resolved tree, record every asset's source, and derive the store privacy declaration from a data inventory.",
  "publishedAt": "2026-09-30T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "engineering",
  "tags": ["AI Coding Agents", "GitHub Copilot", "Dependency Management", "Open Source Licenses", "Copyright", "Privacy", "Compliance", "Flutter", "SPDX"],
  "series": "ai-agent-team",
  "seriesOrder": 7,
  "cover": "./images/ai-agents-dependency-license-copyright-privacy-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"Two hours on day one. Four days later.\" and the line \"Dependency, licence, copyright and privacy agents.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"A package added to save two hours, no reason written down\", an arrow labelled \"five months\" to a red box reading \"Spread into three features, then a denied licence\", and an arrow labelled \"the fix\" to a green box reading \"A reason per package, a deny list, caught on the day it is added\".",
  "draft": true,
  "faq": [{
    "q": "Should license checking be an AI agent or a script?",
    "a": "A script, for the check itself. Matching licence identifiers in a resolved dependency tree against a deny list is deterministic, so a hook does it faster and cannot be argued out of a finding. Keep the agent for the judgement: whether a licence fits how you actually ship."
  }, {
    "q": "Why do transitive dependencies matter for license compliance?",
    "a": "Because the licence you accepted is the direct one. A permissive package can pull in a copyleft dependency two levels down, and it ships in your binary just the same. Scan the resolved tree, not the file you edited."
  }, {
    "q": "What is the difference between license compliance and copyright compliance?",
    "a": "Licence compliance asks whether you may ship a dependency and on what terms. Copyright compliance asks whether the code, images, fonts or sample data in your repository are substantially somebody else's work in the first place, and whether you recorded where each one came from."
  }, {
    "q": "How do you keep a Play Store data safety declaration accurate?",
    "a": "Treat the declaration as a promise and the app as the evidence, and derive the declaration from a data inventory so the two cannot disagree. Most inaccuracies are drift: the form was filled in honestly, and an SDK or a new event started collecting something afterwards."
  }, {
    "q": "When should a small team add a dependency management agent?",
    "a": "The first time nobody can explain why a package is in the manifest. Before that, the manifest is short enough to read. After that, the cost of removing something grows every week nobody looks at it."
  }, {
    "q": "How do you find unused packages in a Flutter project?",
    "a": "Count the files that import each package declared in pubspec.yaml. A package imported by zero files is dead weight, and one imported by a single file is the cheapest to remove. A short shell loop over the dependencies section and grep for package:name/ does it in a second."
  }],
  "quiz": [{
    "q": "Should licence checking against a deny list be done by an AI agent or a script?",
    "options": ["An agent, because licences need judgement", "A script in a hook, because matching SPDX identifiers is deterministic; the agent handles the judgement questions", "Neither; the store checks licences", "A monthly manual review"],
    "answer": "B",
    "explain": "A script is faster, cheaper and can't be argued out of a finding. The agent answers what a list can't: does the licence fit how we ship, what does attribution require, and what is the replacement.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "Why must the licence scan run on the resolved dependency tree, not just the packages you declared?",
    "options": ["A permissive package can pull in a copyleft package two levels down, and it still ships in your binary", "Declared packages are always safe", "The resolved tree is smaller", "pubspec.yaml can't list licences"],
    "answer": "A",
    "explain": "The licence you accepted is the direct one. What ships is everything underneath the line you added.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "uuid is imported by no file in lib/, but docs/dependencies.md still gives a reason for it. What does that tell you?",
    "options": ["The code is wrong and should import uuid", "The import count script is broken", "The written reason has drifted from the code, and the package is dead weight", "uuid is used at build time"],
    "answer": "C",
    "explain": "A justification is written once; code moves every day. Counting imports per declared package finds it in a second: zero is a removal, one is a question.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "The licence hook passes silently on a brand-new laptop. What dangerous reason could explain that?",
    "options": ["The laptop is faster", "The repository has no dependencies", "Git hooks are disabled by default on macOS", "The hook skips quietly when its licence tool isn't installed, so it passes on every fresh clone"],
    "answer": "D",
    "explain": "Install the tool in CI, or make the hook fail when the tool is missing. A check that skips without saying so protects nobody.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "How does the app keep its Play Store data safety declaration from drifting?",
    "options": ["It fills the form in once at launch", "It lets the analytics SDK fill the form", "It derives the declaration from privacy/data-inventory.md, and a hook refuses personal fields with no inventory entry", "It avoids collecting any data"],
    "answer": "C",
    "explain": "A declaration is a promise and the app is the evidence. Most inaccuracies are drift: an SDK or event arrives after the form was filled in honestly. The privacy agent also checks the inventory against the access rules.",
    "exam": "SC-900",
    "skill": "Describe the capabilities of Microsoft compliance solutions"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "five-months-one-package",
    "text": "Five months, one package"
  }, {
    "depth": 2,
    "slug": "the-command-that-shows-what-each-package-is-for",
    "text": "The command that shows what each package is for"
  }, {
    "depth": 2,
    "slug": "why-do-these-problems-get-worse-if-you-wait",
    "text": "Why do these problems get worse if you wait?"
  }, {
    "depth": 2,
    "slug": "the-dependency-management-agent",
    "text": "The Dependency Management Agent"
  }, {
    "depth": 2,
    "slug": "the-open-source-license-compliance-agent",
    "text": "The Open Source License Compliance Agent"
  }, {
    "depth": 2,
    "slug": "the-copyright-compliance-agent",
    "text": "The Copyright Compliance Agent"
  }, {
    "depth": 2,
    "slug": "the-privacy-and-compliance-agent",
    "text": "The Privacy and Compliance Agent"
  }, {
    "depth": 2,
    "slug": "mistakes-worth-skipping",
    "text": "Mistakes worth skipping"
  }, {
    "depth": 2,
    "slug": "what-changes-with-these-four",
    "text": "What changes with these four?"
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
    "slug": "the-next-package",
    "text": "The next package"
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
      children: ["A package added to save two hours can cost four days to remove five months later, because by then it has spread into three features. ", createVNode(_components.strong, {
        children: "Licence risk compounds with time, not with size."
      }), " Four agents cover the risks that arrive through things you chose to install. Each new dependency carries a written reason. The licence deny list runs as a hook on the resolved tree. Every asset’s source is recorded. The store privacy declaration is derived from a data inventory."]
    }), "\n", createVNode(_components.p, {
      children: ["Picture eleven days before launch. Someone doing something unrelated notices a package in ", createVNode(_components.code, {
        children: "pubspec.yaml"
      }), " under a licence the store build cannot ship. It was added five months earlier to save an afternoon, and nobody reviewed it, because adding a dependency does not feel like a decision. It feels like typing a line."]
    }), "\n", createVNode(_components.p, {
      children: "The licence is not what costs four days. The spread is."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "The four agents, committed and runnable",
      children: createVNode(_components.p, {
        children: ["All four are in ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), ", an open-source Flutter app, written against its real packages and assets: ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/dependencies.md",
          children: createVNode(_components.code, {
            children: ".ai/prompts/dependencies.md"
          })
        }), ", ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/license-review.md",
          children: createVNode(_components.code, {
            children: "license-review.md"
          })
        }), ", ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/copyright.md",
          children: createVNode(_components.code, {
            children: "copyright.md"
          })
        }), " and ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/privacy.md",
          children: createVNode(_components.code, {
            children: "privacy.md"
          })
        }), ". The files the hooks check against are committed too: ", createVNode(_components.code, {
          children: "docs/dependencies.md"
        }), ", ", createVNode(_components.code, {
          children: "ATTRIBUTIONS.md"
        }), " and ", createVNode(_components.code, {
          children: "privacy/data-inventory.md"
        }), "."]
      })
    }), "\n", createVNode(_components.p, {
      children: "One honest note before the agents: neither an architect nor an AI agent is a lawyer. Everything below is about catching problems early enough to ask a lawyer a cheap question instead of an expensive one."
    }), "\n", createVNode(_components.h2, {
      id: "five-months-one-package",
      children: "Five months, one package"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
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
            children: "Month 1"
          }), createVNode(_components.td, {
            children: ["A package solves an immediate problem. One line in ", createVNode(_components.code, {
              children: "pubspec.yaml"
            }), ", no review"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Months 2 to 4"
          }), createVNode(_components.td, {
            children: "It is imported in three features, because it is already there"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 5"
          }), createVNode(_components.td, {
            children: "Eleven days before launch, its licence turns out to be one the store build cannot ship"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Month 5 + 4 days"
          }), createVNode(_components.td, {
            children: "Removed. Three features rewritten under launch pressure"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "None of this gets reported the way a bug does. You find it because somebody was looking at something else."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-shows-what-each-package-is-for",
      children: "The command that shows what each package is for"
    }), "\n", createVNode(_components.p, {
      children: ["The dependency agent’s first input is one loop: for every package in ", createVNode(_components.code, {
        children: "dependencies:"
      }), ", how many files in ", createVNode(_components.code, {
        children: "lib/"
      }), " import it?"]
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "for"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " p "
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
            children: "awk"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '/^dependencies:/{f=1;next} /^dev_dependencies:/{f=0} f && /^  [a-z_]+:/{print $1}'"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " pubspec.yaml"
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
            children: " tr"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -d"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " ':'"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "  printf"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"%-22s %s\\n\""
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
            children: "$p"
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
            children: " \"$("
          }), createVNode(_components.span, {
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
            children: " -rl"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"package:"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$p"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "/\" lib "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "|"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " wc"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -l"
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
            children: " tr"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -d"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " ' ')\""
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
            children: "flutter                57"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "flutter_bloc           26"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "bloc                   17"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "bloc_concurrency       1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "equatable              31"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "get_it                 1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "go_router              18"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "google_fonts           1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "cached_network_image   1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "shimmer                1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "url_launcher           1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "intl                   1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "uuid                   0"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "collection             1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "shared_preferences     1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "connectivity_plus      1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "firebase_core          2"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "firebase_auth          1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "cloud_firestore        1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "firebase_storage       1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "cloud_functions        1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "firebase_messaging     2"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Two real findings in MSDevBuild Eats, from a second’s work:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: [createVNode(_components.code, {
            children: "uuid"
          }), " is imported by no file in ", createVNode(_components.code, {
            children: "lib/"
          }), "."]
        }), " Its row in ", createVNode(_components.code, {
          children: "docs/dependencies.md"
        }), " still says it provides IDs for demo-backend entities in ", createVNode(_components.code, {
          children: "data/datasources/local/"
        }), ", with a removal cost of “very low, a counter would do”. The reason on file has drifted from the code. The package is dead weight."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Fourteen packages are imported in exactly one file."
        }), " For most, that is good design: ", createVNode(_components.code, {
          children: "cloud_firestore"
        }), " lives only in the Firestore data source, ", createVNode(_components.code, {
          children: "shared_preferences"
        }), " only in local storage. For a few, such as ", createVNode(_components.code, {
          children: "shimmer"
        }), " and ", createVNode(_components.code, {
          children: "connectivity_plus"
        }), ", one file is also the removal cost, and that is the moment to ask whether the package still earns its place."]
      }), "\n"]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, one line with no reason, because adding a package feels like typing: in month 1 a package saves two hours and nobody reviews a pubspec line; in months 2 to 4 it spreads and is imported in three features; in month 5 a denied licence is found by accident before launch; it takes four days to remove, with three features rewritten under pressure. The red outcome: licence risk compounds with time. On the right, one line with a reason, enforced by a hook at the moment of adding: pre-commit requires a row in dependencies.md saying why it is here and what removal costs; pre-push runs a deny list on the resolved tree, where transitive packages count too; the agent counts imports per package, uuid in 0 files and fourteen packages in 1 file; the package is removed while it is in one file, two hours rather than four days. The green outcome: caught on the day it was added.",
          src: __0___images_ai_dependency_agent_licence_risk_compounds_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same package, added without a reason and with one."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-supply-chain-agents-two-hours-four-days']
    }), "\n", createVNode(_components.h2, {
      id: "why-do-these-problems-get-worse-if-you-wait",
      children: "Why do these problems get worse if you wait?"
    }), "\n", createVNode(_components.p, {
      children: "All four risks are cheap on the day they arrive and expensive later, and none announces itself. A dependency spreads. A licence obligation follows every release. An asset’s origin is forgotten. A privacy declaration drifts away from what the app does."
    }), "\n", createVNode(_components.p, {
      children: ["Each job splits the way ", createVNode(_components.a, {
        href: "/blog/ai-coding-agent-team-software-project/",
        children: "the first part of this series"
      }), " recommends: the part a script can check becomes a hook, and the agent keeps what a list cannot answer."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Fan-out diagram. Things you chose to install, meaning packages, assets, SDKs and the data they touch, split into four jobs. Dependencies: a hook requires a reason per package, and the agent reports import count and removal cost. Licences: a hook runs the deny list on the resolved tree, and the agent judges the shipping model and attribution. Copyright: a hook requires an ATTRIBUTIONS.md row per asset, and the agent flags unknown provenance. Privacy: a hook requires an inventory row for any personal field, and the agent derives the store declaration from the inventory. They converge on: hooks enforce the list, agents answer what a list cannot.",
          src: __1___images_ai_supply_chain_agents_hook_and_agent_split_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — each supply-chain job, split into the hook that enforces and the agent that judges."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-dependency-management-agent",
      children: "The Dependency Management Agent"
    }), "\n", createVNode(_components.p, {
      children: "Projects accumulate packages through arithmetic, not carelessness. Several developers over several weeks, each solving an immediate problem the quickest way, each choice reasonable on its afternoon. What builds up is a manifest nobody can fully explain."
    }), "\n", createVNode(_components.p, {
      children: ["This agent’s job is not to update everything. Running ", createVNode(_components.code, {
        children: "flutter pub outdated"
      }), " and upgrading the lot is how you spend a Friday discovering which packages broke you. Its job is ", createVNode(_components.strong, {
        children: "classification"
      }), ": what each dependency is for, how far it has spread, and what it costs to remove."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the manifest, the lock file, and the import counts above."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " an inventory with usage count and removal cost per package, a maintenance signal for each, an update order that starts with the safest, and the packages used in one place for one function."]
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
            children: "<!-- .ai/prompts/dependencies.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Manifest: {pubspec.yaml}. Lock: {pubspec.lock}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Import counts per package: {loop output}"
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
            children: "Produce a table: package | why it is here | files importing it |"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "last release | removal cost (hours) | replaceable by the SDK?"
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
            children: "Then:"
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
            children: " Packages imported in ZERO files. Remove, or explain."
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
            children: " Packages imported in ONE file for ONE function. The cheapest to"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   remove and the most likely to be regretted."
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
            children: " Anything with no release in 18 months, and what depends on it."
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
            children: " An update order, safest first, with the ones that need a test run."
          })]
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
            children: " Where docs/dependencies.md says something the code no longer does."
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
            children: "Do not recommend upgrading everything. Recommend an order."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Point 5 is the one that finds ", createVNode(_components.code, {
        children: "uuid"
      }), ". A justification is written once; code moves every day."]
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
            children: "# .githooks/pre-commit: a new dependency needs a written reason"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "new"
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
            children: " -U0"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " pubspec.yaml"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^+ '"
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
            children: "      |"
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
            children: " -vE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^\\+\\s*#'"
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
            children: " awk"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -F:"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '{print $1}'"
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
            children: " tr"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -d"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '+ '"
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
            children: " pkg "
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
            children: " $new; "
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
            children: " -q"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"^| "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$pkg"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\`"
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
            children: " docs/dependencies.md"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ||"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " {"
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
            children: " \"deps: '"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$pkg"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "' added with no entry in docs/dependencies.md.\""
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
            children: " \"One line: why it is here, and what it would take to remove.\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  }"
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
    }), "\n", createVNode(_components.p, {
      children: "One line of justification at the moment of adding. That is the entire intervention, and it is the check MSDevBuild Eats runs today. It would have caught the month-one package on the day it arrived."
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
            children: "Dependency analysis · semantic versioning · transitive tree reading"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Any manifest change"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A package is added with no written justification"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-open-source-license-compliance-agent",
      children: "The Open Source License Compliance Agent"
    }), "\n", createVNode(_components.p, {
      children: "This is the clearest case in the series of something that should be a hook rather than an agent. An agent reviewing licences works, roughly. It is also slow, costs tokens every run, and can hedge about a licence that is not ambiguous at all. Matching licence identifiers against a deny list is deterministic, so it is a script."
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
            children: "# .githooks/pre-push: the deny list is deterministic, so it is a hook"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "DENY"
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
            children: "'GPL-2.0|GPL-3.0|AGPL|SSPL|CC-BY-NC|BUSL'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "violations"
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
            children: "dart"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " pub"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " global"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " run"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " license_checker"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --json"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " 2>"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "/dev/null"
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
            children: " jq"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -r"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --arg"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " d"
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
            children: "$DENY"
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
            children: " '.[]? | select(.license | test($d)) |"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "      \"\\(.name) [\\(.license)] via \\(.parent // \"direct\")\"'"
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
            children: "$violations"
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
            children: " \"license: packages under a denied licence are in the resolved tree:\""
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
            children: " \""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$violations"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
            children: " sed"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 's/^/  /'"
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
            children: " \"Transitive counts. It ships in the binary either way.\""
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
      children: ["One honest caveat from the real version in MSDevBuild Eats: it only runs if ", createVNode(_components.code, {
        children: "license_checker"
      }), " is installed, and skips quietly otherwise. A hook that skips when its tool is missing passes on every fresh clone. Install the tool in CI, or make the hook fail when it is absent."]
    }), "\n", createVNode(_components.p, {
      children: ["The agent answers the three questions a list cannot. ", createVNode(_components.em, {
        children: "Does this licence fit how we ship?"
      }), " The same package can be fine in a server you host and a problem in a binary you distribute through a store; the APK and the web bundle in MSDevBuild Eats ship differently. ", createVNode(_components.em, {
        children: "What does attribution actually require?"
      }), " A NOTICE file, a settings screen, both or neither. ", createVNode(_components.em, {
        children: "What do we replace it with?"
      }), " Alternatives under acceptable licences, with the migration cost of each."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the resolved tree with ", createVNode(_components.a, {
        href: "https://spdx.org/licenses/",
        children: "SPDX identifiers"
      }), ", how you ship, and the licence policy."]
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
            children: "<!-- .ai/prompts/license-review.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Resolved dependency tree with SPDX identifiers: {tree}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "How we ship: {app store binary / web bundle / self-hosted server}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Policy: deny {list}. Attribution required for {list}."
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
            children: "The deny-list check is already done by a hook. Do NOT repeat it."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Answer only the questions a list cannot:"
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
            children: "1."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Any licence whose obligations change because of HOW we ship."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Explain the difference in one sentence."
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
            children: " For every attribution-required package: exactly what we must publish,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   and where it has to appear."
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
            children: " For anything on the deny list: two replacement candidates each,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   with the migration cost and what we lose."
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
            children: " Licences you are not confident about. Name them and stop."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   That is the list we take to a lawyer."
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
            children: "Never say a licence is \"generally acceptable\". Either it fits our"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "policy and shipping model, or it goes to a person."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Point 4 is a feature. An agent that flags four packages for a lawyer has done its job; one that reassures you about all of them has not."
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
            children: "SPDX identifiers · copyleft obligations · attribution requirements · distribution models"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Every push, and any change to how the product is distributed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A denied licence appears anywhere in the resolved tree"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-copyright-compliance-agent",
      children: "The Copyright Compliance Agent"
    }), "\n", createVNode(_components.p, {
      children: "The question people ask most since assistants started writing code is whether generated code is substantially somebody else’s. In practice, copyright trouble arrives more often through assets: an icon set “free for commercial use” that needed attribution nobody read, a font licensed for design files but not for a shipped app."
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats keeps this simple on purpose, and ", createVNode(_components.code, {
        children: "ATTRIBUTIONS.md"
      }), " says why. No restaurant or dish photography is bundled; the seed catalogue uses emoji. The only bundled images are the app’s own logo files. The font is Inter, under the SIL Open Font License. And the seed data names real Klang Valley restaurants: names only, “no logos, no menu copy, no review text. Adding any of those would need permission and a row in this file.”"]
    }), "\n", createVNode(_components.p, {
      children: "That last note is the copyright agent’s real output: not a scan, but a recorded boundary the next contributor can see."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the asset list with stated sources, and the diff for any large generated block."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " ", createVNode(_components.code, {
        children: "ATTRIBUTIONS.md"
      }), " entries, flags on assets with no known provenance, and flags on code distinctive enough for a person to look at."]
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
            children: "<!-- .ai/prompts/copyright.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Assets added: {file list, with stated source where known}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Generated code in this change: {diff}"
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
            children: "For assets:"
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
            children: " Anything with no stated source. List it. Unknown provenance is"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   the finding. Do not guess where a file came from."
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
            children: " For each known source: the exact attribution required, and where"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   it must appear (about screen, NOTICE file, store listing)."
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
            children: " Fonts and icon sets: is the licence valid for a SHIPPED app bundle,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   or only for design files?"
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
            children: "For code:"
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
            children: " Any block distinctive enough that it likely came from one specific"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   source. Flag it for a person. Do not assert infringement."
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
            children: "Produce ATTRIBUTIONS.md rows as your output."
          })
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
            children: "# .githooks/pre-commit: no asset enters the repo without provenance"
          })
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
            children: "           |"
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
            children: " -iE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '\\.(png|jpg|jpeg|svg|ttf|otf|woff2?)$'"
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
            children: " -q"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"$("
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
            children: "\")\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " ATTRIBUTIONS.md"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ||"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " {"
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
            children: " \"copyright: "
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
            children: " has no entry in ATTRIBUTIONS.md.\""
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
            children: " \"Record where it came from and the licence, now, while you know.\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  }"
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
    }), "\n", createVNode(_components.p, {
      children: "“Now, while you know” is the point. Six months later nobody remembers which zip a font arrived in."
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
            children: "Asset licensing · font and icon terms · attribution formats"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Any new asset, any large generated block"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "An asset is committed with no attribution entry"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-privacy-and-compliance-agent",
      children: "The Privacy and Compliance Agent"
    }), "\n", createVNode(_components.p, {
      children: ["Two earlier agents produce output this one has to approve. ", createVNode(_components.a, {
        href: "/blog/ai-agents-devops-release-monitoring-analytics/",
        children: "The monitoring agent"
      }), " wants a user identifier on every error report, because debugging is easier with one. The analytics agent proposes events carrying an address, because a product question was about delivery areas. Both are reasonable requests, and neither is theirs to decide."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "A store declaration is a promise, and the app is the evidence."
      }), " Most inaccuracies are drift, not dishonesty: the form was right in week six, an SDK arrived in week eight, nobody updated it."]
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats avoids drift structurally. ", createVNode(_components.code, {
        children: "privacy/data-inventory.md"
      }), " lists every field, why it exists, where it goes, how long it stays and whether it is personal, and the store declaration is derived from it. It also carries a useful cross-check. The inventory says the phone number is “attached to an order for the rider”. The rules reviewed by ", createVNode(_components.a, {
        href: "/blog/ai-agents-security-cybersecurity-penetration-testing/",
        children: "the security agents"
      }), " let any rider read any order. The inventory’s promise is narrower than the rules’ behaviour, and that disagreement is exactly what this agent should report."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the analytics spec, the error context spec, the third-party SDK list, the rules, and the markets you ship to."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " the data inventory, the store declaration derived from it, the consent requirements, and anything collected that no purpose justifies."]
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
            children: "<!-- .ai/prompts/privacy.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Analytics spec: analytics/events.yaml. Error context: {fields}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Third-party SDKs: {list, with what each one sends home}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Access rules: {firestore.rules}. Markets: {jurisdictions}"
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
            children: " A data inventory: field | why collected | where it goes |"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   who can read it | retention | is it personal data in each market."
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
            children: " The store data safety declaration derived FROM that inventory,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   so the two cannot disagree."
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
            children: " Any field whose \"who can read it\" in the rules is wider than"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   the inventory says."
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
            children: " Anything collected with no purpose that justifies it."
          })]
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
            children: " Where consent is required before collection, and what the app"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   does when consent is refused. That path must exist."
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
            children: "Never approve a personal identifier in an error report or an"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "analytics event. Propose a stable pseudonymous ID instead."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Point 3 is what ties privacy to security. A declaration is only as true as the rules behind it."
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
            children: "# .githooks/pre-commit: a personal field needs an inventory entry"
          })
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
            children: " -U0"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " analytics/events.yaml"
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
            children: "           |"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: " grep"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^+'"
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
            children: " -oE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'personal:\\s*true'"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -B2"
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
            children: "           |"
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
            children: " '^\\+\\s+- name: [a-z_]+'"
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
            children: " awk"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '{print $NF}'"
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
            children: " -q"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " privacy/data-inventory.md"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " ||"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " {"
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
            children: " \"privacy: event field '"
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
            children: "' is marked personal but is not in\""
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
            children: " \"privacy/data-inventory.md, so the store declaration will drift.\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  }"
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
            children: "Data inventory · store data safety forms · consent flows · SDK data behaviour"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new event, a new SDK, a rules change, a new market"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Personal data is collected with no inventory entry"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "An agent where a deny list belongs."
        }), " Slower, costlier, and capable of hedging about a licence that is not ambiguous."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Scanning direct dependencies only."
        }), " The direct package was permissive. What it pulled in was not."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A hook that skips when its tool is missing."
        }), " It passes on every machine that never installed the tool."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Worrying about generated code and ignoring the assets folder."
        }), " Most real copyright trouble comes in a designer’s zip file."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Filling in the privacy declaration once."
        }), " Accurate on the day, wrong two weeks later."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-changes-with-these-four",
      children: "What changes with these four?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Risk"
          }), createVNode(_components.th, {
            children: "Found by accident"
          }), createVNode(_components.th, {
            children: "Found on the day"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A package with a denied licence"
          }), createVNode(_components.td, {
            children: "Month 5, four days to remove"
          }), createVNode(_components.td, {
            children: "Pre-push fails on the push that adds it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A package nobody uses"
          }), createVNode(_components.td, {
            children: "Never"
          }), createVNode(_components.td, {
            children: "Import count of zero, removed the same day"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "An image with no known source"
          }), createVNode(_components.td, {
            children: "When a takedown arrives"
          }), createVNode(_components.td, {
            children: ["Pre-commit refuses it without an ", createVNode(_components.code, {
              children: "ATTRIBUTIONS.md"
            }), " row"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A declaration narrower than the rules"
          }), createVNode(_components.td, {
            children: "When a user notices"
          }), createVNode(_components.td, {
            children: "Privacy agent compares inventory to rules"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Do we need a lawyer?”"
        }), " For the licences the agent cannot classify, yes. The agents make that list short and early."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why not let the agent check licences on every push?”"
        }), " Because a script does it faster, cheaper, and cannot be talked out of a finding."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we find unused packages?”"
        }), " Count imports per declared package. Zero is a removal, one is a question."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is generated code a copyright risk?”"
        }), " It can be, and generation-time duplicate filters are the right tool. Assets are the more common risk."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who decides whether errors carry a user ID?”"
        }), " The privacy agent’s inventory, and a person who owns the decision. Not the monitoring agent."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Run the import-count loop on your own manifest."
      }), "\n", createVNode(_components.li, {
        children: "Remove every package imported by zero files."
      }), "\n", createVNode(_components.li, {
        children: ["Add the ", createVNode(_components.code, {
          children: "docs/dependencies.md"
        }), " hook so the next package arrives with a reason."]
      }), "\n", createVNode(_components.li, {
        children: "Install the licence tool in CI so the deny list never skips."
      }), "\n", createVNode(_components.li, {
        children: "Compare your privacy declaration to your access rules, field by field."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Licence risk compounds with time. The same package costs two hours on day one and four days after five months."
      }), "\n", createVNode(_components.li, {
        children: "The deny list is deterministic, so it belongs in a hook. Keep the agent for shipping model, attribution and replacement."
      }), "\n", createVNode(_components.li, {
        children: "Scan the resolved tree. What ships is everything underneath the line you added."
      }), "\n", createVNode(_components.li, {
        children: "Written reasons drift too. Check them against what the code imports."
      }), "\n", createVNode(_components.li, {
        children: "Derive the store declaration from a data inventory, and check the inventory against the rules."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-package",
      children: "The next package"
    }), "\n", createVNode(_components.p, {
      children: ["A month later someone adds a charting package for the partner dashboard. The commit fails until ", createVNode(_components.code, {
        children: "docs/dependencies.md"
      }), " has a row: why it is here, and that removing it would mean drawing two bars by hand. The push runs the deny list on the resolved tree; one transitive package is flagged as unclassified and goes on the short list for a person to check. It turns out fine."]
    }), "\n", createVNode(_components.p, {
      children: "Two hours, on the day it was added, with nothing left to discover eleven days before launch."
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

const url = "src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/ai-agents-dependency-license-copyright-privacy.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/ai-agents-dependency-license-copyright-privacy.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-dependency-license-copyright-privacy/ai-agents-dependency-license-copyright-privacy.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
