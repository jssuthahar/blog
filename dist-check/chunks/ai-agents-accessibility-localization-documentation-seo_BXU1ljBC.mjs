import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_accessibility_agent_favourite_button_name_png__ = new Proxy({"src":"/_astro/ai-accessibility-agent-favourite-button-name.e3fPJXoI.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/images/ai-accessibility-agent-favourite-button-name.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/images/ai-accessibility-agent-favourite-button-name.png");
							return target[name];
						}
					});

const __1___images_ai_localization_agent_concatenation_to_icu_png__ = new Proxy({"src":"/_astro/ai-localization-agent-concatenation-to-icu.Do-RLdl7.png","width":1058,"height":978,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/images/ai-localization-agent-concatenation-to-icu.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/images/ai-localization-agent-concatenation-to-icu.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "AI Agents for Accessibility, Localization, Documentation and SEO",
  "seoTitle": "AI Accessibility and SEO Agents",
  "description": "Four AI agents for the work that decides who can use your product (accessibility, localization, documentation and SEO) with prompts and hooks.",
  "highlight": "A favourite button that looks exactly like a heart can announce itself to a screen reader as nothing but \"button\", and it will pass every code review. Four agents cover work that is invisible from inside the team: accessible names and contrast, strings a translator can actually translate, documentation that cannot drift, and pages that both rank and get quoted.",
  "publishedAt": "2026-10-02T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "web",
  "tags": ["AI Coding Agents", "GitHub Copilot", "Accessibility", "Localization", "Documentation", "SEO", "AEO", "Flutter", "WCAG"],
  "series": "ai-agent-team",
  "seriesOrder": 8,
  "cover": "./images/ai-agents-accessibility-localization-documentation-seo-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"It looks like a heart. It says button.\" and the line \"Accessibility, localization, documentation and SEO agents.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"A favourite button passes review, it looks exactly right\", an arrow labelled \"screen reader on\" to a red box reading \"TalkBack reads button, silent for the team\", and an arrow labelled \"the fix\" to a green box reading \"A hook flags, an agent confirms: Add to favourites, button\".",
  "draft": true,
  "faq": [{
    "q": "Can an AI agent make an app accessible on its own?",
    "a": "It can fix the mechanical layer (missing labels, contrast ratios, tap target sizes, focus order), which is most of the findings by count. It cannot tell you whether a flow makes sense to somebody who cannot see the screen. That still needs a person with a screen reader, and the agent can write the short script they follow."
  }, {
    "q": "What is the difference between localization and translation?",
    "a": "Translation swaps words. Localization removes the assumptions your code makes about language: that word order is fixed, that a label fits in the same width, that plurals work like English, that dates and currency read one way. A string built by concatenation cannot be translated at all."
  }, {
    "q": "Which documentation is worth automating?",
    "a": "The parts that go stale: setup steps, configuration, API contracts and indexes. Leave the reasoning to people. An agent can regenerate how to run the project, but if it writes why the team chose an architecture, it will invent a reason that reads well and was never true."
  }, {
    "q": "What is the difference between SEO and AEO?",
    "a": "SEO gets a page ranked in search results. AEO, answer engine optimization, gets it quoted by AI assistants and AI overviews. Ranking rewards depth and links; quoting rewards short, self-contained answers under headings phrased as real questions."
  }, {
    "q": "Why measure page titles in pixels instead of characters?",
    "a": "Because search results truncate by width, not by count. A title full of capitals and wide letters is cut off well before a title of the same length in narrow letters. Character limits are a rough proxy that fails on exactly the titles people care about."
  }, {
    "q": "How do you find Flutter buttons with no accessible name?",
    "a": "Search for interactive widgets such as IconButton, InkWell and GestureDetector that have no semanticLabel, tooltip or Semantics wrapper nearby. A simple script finds candidates; an agent then confirms each one, because a Tooltip a few lines above or a Text child already gives the control a name."
  }],
  "quiz": [{
    "q": "A heart-shaped favourite button announces itself to TalkBack as just 'button'. What fixes it?",
    "options": ["A bigger icon", "A red colour for the heart", "Wrapping the InkWell in Semantics with a label that changes with state, such as 'Add to favourites' or 'Remove from favourites'", "A tooltip that appears on long press only on web"],
    "answer": "C",
    "explain": "A control must announce what it does. The manual test script then tells a person what to listen for: swipe to the heart, hear 'Add to favourites, button', double-tap, hear the label change.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "A script finds 15 interactive widgets with no semanticLabel nearby. Why does an agent have to confirm each one?",
    "options": ["The script misses IconButtons", "Scripts can't read Dart", "A Tooltip a few lines above, a Text child or a tooltip parameter may already give the control a name", "Agents are faster than scripts"],
    "answer": "C",
    "explain": "Checking the first five by hand found four already named and one real bug, _FavouriteButton. A hook with false positives and no exceptions file gets switched off within a week.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "Why can't 'Order ${order.id} → ${order.status.label}' be translated properly?",
    "options": ["Arrows aren't allowed in ARB files", "It is an English sentence assembled from fragments in fixed English word order, so a translator can't reorder it", "Order IDs can't be localised", "It's too long"],
    "answer": "B",
    "explain": "Localization removes assumptions your code makes about language: word order, width, plurals and formats. Rewrite it as one parameterised ICU message with a description for the translator.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }, {
    "q": "Which documentation should a documentation agent generate, and which should it leave to people?",
    "options": ["Generate what goes stale, such as setup and config, from real sources; leave the 'why' to people and accept a TODO over an invented reason", "Generate everything, including architecture reasoning", "Generate nothing; agents can't read config", "Generate only the README title"],
    "answer": "A",
    "explain": "Setup steps, configuration and API contracts can be regenerated from workflows and config. An agent asked to explain a decision will write convincing reasoning nobody ever had.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot responsibly"
  }, {
    "q": "Why should page titles be measured in pixels rather than characters?",
    "options": ["Search engines count bytes", "Pixels are easier to count", "Characters are ignored by AI overviews", "Search results truncate by rendered width, so wide letters and capitals get cut off sooner"],
    "answer": "D",
    "explain": "A title in wide capitals is cut off well before one of the same length in narrow letters, and the site suffix uses part of the budget. AEO is a separate job: short, self-contained answers under question headings.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "why-do-accessibility-and-localization-get-found-last",
    "text": "Why do accessibility and localization get found last?"
  }, {
    "depth": 2,
    "slug": "the-command-that-finds-unnamed-controls",
    "text": "The command that finds unnamed controls"
  }, {
    "depth": 2,
    "slug": "the-accessibility-agent",
    "text": "The Accessibility Agent"
  }, {
    "depth": 2,
    "slug": "the-localization-agent",
    "text": "The Localization Agent"
  }, {
    "depth": 2,
    "slug": "the-documentation-agent",
    "text": "The Documentation Agent"
  }, {
    "depth": 2,
    "slug": "the-seo-and-aeo-agent",
    "text": "The SEO and AEO Agent"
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
    "slug": "the-next-screen",
    "text": "The next screen"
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
      children: "A favourite button that looks exactly like a heart can announce itself to a screen reader as nothing but “button”, and it will pass every code review. Four agents cover work that is invisible from inside the team. The accessibility agent covers names and contrast. The localization agent covers strings a translator can actually translate. The documentation agent covers setup that cannot drift. The SEO and AEO agent covers pages that both rank and get quoted."
    }), "\n", createVNode(_components.p, {
      children: "Picture a week before launch. Someone turns on TalkBack and opens MSDevBuild Eats. On the home screen, every restaurant card has a heart in its corner. Swipe to it, and the phone says “button”. Not “add to favourites”. Just “button”, on every card."
    }), "\n", createVNode(_components.p, {
      children: ["It passed review every time, because to everyone reading the code, an ", createVNode(_components.code, {
        children: "InkWell"
      }), " around a heart icon looks exactly like a favourite button."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A real repository, open alongside",
      children: [createVNode(_components.p, {
        children: ["Every widget and string quoted below is in ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), ", an open-source Flutter food delivery app."]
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
        }), "\n"]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "why-do-accessibility-and-localization-get-found-last",
      children: "Why do accessibility and localization get found last?"
    }), "\n", createVNode(_components.p, {
      children: "Because the team cannot see the failure. Everyone testing has the screen reader off, the font at default size, and the device in the language the app was written in. Under those conditions the bugs do not exist."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "When"
          }), createVNode(_components.th, {
            children: "What the team sees"
          }), createVNode(_components.th, {
            children: "What a user sees"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Every review"
          }), createVNode(_components.td, {
            children: "A heart icon on each restaurant card"
          }), createVNode(_components.td, {
            children: "TalkBack: “button”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Every demo"
          }), createVNode(_components.td, {
            children: "“Order o-1042 → Preparing”"
          }), createVNode(_components.td, {
            children: "A sentence no translator can reorder"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Every PR"
          }), createVNode(_components.td, {
            children: "Text at default size"
          }), createVNode(_components.td, {
            children: "Labels clipped at 200% font scale"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Launch week"
          }), createVNode(_components.td, {
            children: "Nothing wrong"
          }), createVNode(_components.td, {
            children: "All three, at once"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "A crash announces itself. These are silent for everyone on the team and loud for everyone who is not. That asymmetry is why a mechanical check beats good intentions."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-finds-unnamed-controls",
      children: "The command that finds unnamed controls"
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
            children: " \"IconButton(\\|GestureDetector(\\|InkWell(\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib"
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
            children: "  awk"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '/IconButton\\(|GestureDetector\\(|InkWell\\(/{start=NR; buf=\"\"}"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "       start && NR<=start+8 {buf=buf $0}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "       start && NR==start+8 { if (buf !~ /semanticLabel|Semantics\\(|tooltip:/) print FILENAME \":\" start; start=0 }'"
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
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "done"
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
            children: " wc"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -l"
          })]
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
        children: createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "15"
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: ["Fifteen interactive widgets in ", createVNode(_components.code, {
        children: "lib/"
      }), " have no ", createVNode(_components.code, {
        children: "semanticLabel"
      }), ", ", createVNode(_components.code, {
        children: "tooltip"
      }), " or ", createVNode(_components.code, {
        children: "Semantics"
      }), " within eight lines. That number is a list of candidates, not fifteen bugs, and checking the first five by hand shows why the agent has to confirm each one:"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "restaurant_hero.dart:215"
        }), " is an icon-only ", createVNode(_components.code, {
          children: "InkWell"
        }), ", but its ", createVNode(_components.code, {
          children: "_CircleAction"
        }), " wraps it in a ", createVNode(_components.code, {
          children: "Tooltip"
        }), " a few lines above the window. ", createVNode(_components.strong, {
          children: "Named."
        })]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "food_detail_screen.dart:150"
        }), " and ", createVNode(_components.code, {
          children: "home_header.dart:159"
        }), " have a ", createVNode(_components.code, {
          children: "Text"
        }), " child inside the ", createVNode(_components.code, {
          children: "InkWell"
        }), ". ", createVNode(_components.strong, {
          children: "Named."
        })]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "home_header.dart:206"
        }), " is a widget that takes a ", createVNode(_components.code, {
          children: "tooltip"
        }), " parameter. ", createVNode(_components.strong, {
          children: "Named."
        })]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "restaurant_card.dart:343"
        }), " is ", createVNode(_components.code, {
          children: "_FavouriteButton"
        }), ": an ", createVNode(_components.code, {
          children: "InkWell"
        }), " around a heart ", createVNode(_components.code, {
          children: "Icon"
        }), ", inside a ", createVNode(_components.code, {
          children: "Material"
        }), ", with nothing above it. ", createVNode(_components.strong, {
          children: "No name."
        }), " This is the button TalkBack reads as “button”."]
      }), "\n"]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, reviewed by eye, with everyone testing with the screen reader off: _FavouriteButton on a restaurant card is an InkWell around a heart Icon; it passes review because it looks exactly like a heart; it has no Tooltip and no Semantics, so there is nothing for a screen reader to say; TalkBack reads it aloud as \"button\". The red outcome: silent for the team, loud for the user. On the right, checked at commit, where a hook flags and the agent confirms: the hook flags interactive widgets with no name, 15 across lib; the agent sorts real misses from controls named by a Tooltip above or a Text inside; the fix wraps it in Semantics with the label \"Add to favourites\" or \"Remove from favourites\"; and a four-step manual TalkBack script covers what no agent can judge. The green outcome: \"Add to favourites, button\".",
          src: __0___images_ai_accessibility_agent_favourite_button_name_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same favourite button, reviewed by eye and checked at commit."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-reach-agents-heart-says-button']
    }), "\n", createVNode(_components.h2, {
      id: "the-accessibility-agent",
      children: "The Accessibility Agent"
    }), "\n", createVNode(_components.p, {
      children: "Start with what this agent can honestly do, because accessibility tooling is often oversold."
    }), "\n", createVNode(_components.p, {
      children: "It can find missing semantic labels, contrast ratios below the threshold, tap targets under the minimum, broken focus order, images with no description, and text that breaks at large font scales. By count, that is most of the findings on most screens."
    }), "\n", createVNode(_components.p, {
      children: ["What it cannot do is tell you whether the ", createVNode(_components.em, {
        children: "experience"
      }), " works: whether the order flow is followable without seeing the layout, whether an error message means anything read aloud out of context. That is a person with a screen reader, and no agent replaces them."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the widget code, the design tokens with their colour values, and one line on what the screen is for."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " findings with the fix as a diff, plus a short manual test script for the human pass."]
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
            children: "<!-- .ai/prompts/accessibility.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Screen: {file}. Purpose: {one line}. Tokens: lib/core/theme/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Target: WCAG 2.2 AA, Android and iOS."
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
            children: "Check and report with the fix as a diff:"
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
            children: " Every interactive widget: does it announce a name that says what it"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   DOES? \"button\" is a failure. So is an icon name like \"chevron\"."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   A Tooltip above or a Text child counts as a name; check before flagging."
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
            children: " Contrast of every text and icon colour against its actual background,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   with the computed ratio. Include disabled and placeholder states."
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
            children: " Tap targets under 48dp, and targets closer together than 8dp."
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
            children: " Focus and reading order. Does it match the visual order?"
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
            children: " Text at 200% font scale: what overflows or truncates?"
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
            children: "Then write a MANUAL test script: the four things a person must try with"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "TalkBack and VoiceOver that you could not check. Be specific about"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "what \"correct\" sounds like."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["For ", createVNode(_components.code, {
        children: "_FavouriteButton"
      }), ", the fix is a few lines: wrap the ", createVNode(_components.code, {
        children: "InkWell"
      }), " in ", createVNode(_components.code, {
        children: "Semantics(button: true, label: isFavourite ? 'Remove from favourites' : 'Add to favourites')"
      }), ", so the announcement changes with the state. The manual script then says exactly what to listen for: swipe to the heart, hear “Add to favourites, button”, double-tap, hear “Remove from favourites, button”."]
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
            children: "# .githooks/pre-commit: an icon-only control must announce itself"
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
            children: " --diff-filter=ACM"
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
            children: " '\\.dart$'"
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
            children: "  awk"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '/IconButton\\(|GestureDetector\\(|InkWell\\(/{start=NR; buf=\"\"}"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "       start && NR<=start+8 {buf=buf $0}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "       start && NR==start+8 {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "         if (buf !~ /semanticLabel|Semantics\\(|tooltip:|Text\\(/)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "           print FILENAME \":\" start \" interactive widget with no accessible name\""
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "         start=0 }'"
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
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "done"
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
            children: " ."
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " && {"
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
            children: " \"a11y: add a semanticLabel, a Tooltip, or wrap it in Semantics().\""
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
            children: " \"      If a Tooltip sits further up, add it to docs/a11y-exceptions.md.\""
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.code, {
        children: "Text("
      }), " match and the exceptions file exist because of what the hand check showed: a hook with false positives and no escape gets switched off. The ", createVNode(_components.a, {
        href: "https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility",
        children: "Flutter accessibility guide"
      }), " covers the semantics API in full."]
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
            children: "WCAG 2.2 AA · Flutter semantics · contrast maths · screen reader behaviour"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Any new screen or interactive widget, any palette change"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "An interactive widget has no accessible name and no listed exception"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-localization-agent",
      children: "The Localization Agent"
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats is English-only today: there is no ", createVNode(_components.code, {
        children: "lib/l10n"
      }), ", no ", createVNode(_components.code, {
        children: "flutter_localizations"
      }), " in ", createVNode(_components.code, {
        children: "pubspec.yaml"
      }), ", and 96 ", createVNode(_components.code, {
        children: "Text('…')"
      }), " strings written directly in ", createVNode(_components.code, {
        children: "lib/features"
      }), ". That is a fair choice for a demo. It also means the localization agent’s first job is to say how much work a second language is, honestly, before anyone promises one."]
    }), "\n", createVNode(_components.p, {
      children: "The most useful thing it finds is not the hard-coded strings. It is the sentences built from fragments:"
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
            children: "// lib/features/partner/bloc/partner_bloc.dart:125"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "successMessage"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: ":"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'Order "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "${"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "order"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "id"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "}"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " → "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "${"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "order"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "status"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "label"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#ADBAC7"
            },
            children: "}"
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
            children: ","
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["This is an English sentence assembled in English word order, inside a bloc. A translator receives it in pieces, or not at all, and cannot reorder it. The rider dashboard has the plural version: ", createVNode(_components.code, {
        children: "'${state.available.length} waiting for a rider'"
      }), " reads fine for 2 and needs a different form in many languages for 1 or 0."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Localization is not translation. It is the removal of assumptions your code makes about language"
      }), ": that word order is fixed, that a label fits the same width, that plurals behave like English, that dates and currency read one way."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow of five steps. One, the string 'Order $order.id → $order.status.label' in partner_bloc.dart line 125, in English word order. Two, the localization agent flags it, because a sentence built from fragments cannot be translated. Three, it becomes one ICU message with placeholders, orderStatusChanged with id and status. Four, a description for the translator: a toast after a status change, a noun phrase. Five, the width is checked at plus 35 percent, so the snackbar still fits in a longer language.",
          src: __1___images_ai_localization_agent_concatenation_to_icu_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — one real string, from English fragments to a message a translator can work with."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The other common miss is translator context. A key called ", createVNode(_components.code, {
        children: "order_label"
      }), " with the value “Order” gives a translator no way to know whether it is a noun on a heading or a verb on a button, and many languages use different words for each."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the screen code, any existing ", createVNode(_components.code, {
        children: ".arb"
      }), " files, and the target locales."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " extracted keys with a description for each, concatenations and format assumptions flagged, and a width report for the labels most likely to overflow."]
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
            children: "<!-- .ai/prompts/localization.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Locales: {list}. Existing: lib/l10n/*.arb (if any). Files: {list}"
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
            children: " Extract every user-visible string, including those built in blocs."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   For each key, write a DESCRIPTION for the translator: part of speech,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   where it appears, character limit if the layout has one."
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
            children: " Flag every string assembled by concatenation or interpolation across"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   sentence parts. Rewrite as a single parameterised ICU message."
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
            children: " Flag plural handling. Use ICU plural syntax, never"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "   `count == 1 ? 'item' : 'items'`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "."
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
            children: " Flag every date, time, number and currency formatted by hand."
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
            children: " Estimate which labels overflow at +35% length."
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
            children: "Never translate. Produce keys, descriptions and findings only."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The last instruction matters more than it sounds. Translations that are almost right to a native speaker are worse than obviously missing ones, because nobody reports them."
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
            children: "# .githooks/pre-commit: no new hard-coded user-visible strings (once l10n is adopted)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[ "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-d"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " lib/l10n ] "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "||"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " exit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 0"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "offenders"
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
            children: "\"\""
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
            children: " --diff-filter=ACM"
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
            children: " '^lib/features/.*\\.dart$'"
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
            children: "  git"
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
            children: " -qE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"Text\\(\\s*'[A-Z][a-z ]{3,}\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " && offenders"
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
            children: "\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$offenders"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " $f"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\""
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
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[ "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-z"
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
            children: "$offenders"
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
            children: " ] "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "||"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " { "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"l10n: new hard-coded string in:"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$offenders"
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
            children: "; "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "exit"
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
            children: "; }"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The first line is deliberate. A hook that fails 96 existing strings on day one gets disabled; one that only blocks ", createVNode(_components.em, {
        children: "new"
      }), " strings, once localization is adopted, stops the number growing."]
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
            children: "ICU message format · ARB files · locale-aware formatting · layout under text growth"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Any new user-visible string, any new locale"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A new hard-coded string is added after localization is adopted"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-documentation-agent",
      children: "The Documentation Agent"
    }), "\n", createVNode(_components.p, {
      children: ["A README that says ", createVNode(_components.code, {
        children: "flutter pub get"
      }), ", then ", createVNode(_components.code, {
        children: "flutter run"
      }), ", is a whole week of a new joiner asking questions. Which backend? Where does the config come from? Why does the Android build need signing secrets? Every answer exists in someone’s head."]
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats sits at the other end: a 476-line ", createVNode(_components.code, {
        children: "README.md"
      }), ", plus ", createVNode(_components.code, {
        children: "docs/SETUP.md"
      }), ", ", createVNode(_components.code, {
        children: "docs/DEPLOYMENT.md"
      }), " and ", createVNode(_components.code, {
        children: "docs/ARCHITECTURE.md"
      }), ". That creates the opposite risk. The more documentation exists, the more of it can be quietly wrong."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Automate the documentation that goes stale; keep the documentation that needs judgement."
      }), " Setup steps, configuration and API contracts drift the moment code changes, and an agent can regenerate them from the real sources. The reasoning behind an architecture cannot be regenerated, only invented."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the repo, the workflow files, the config files and the scripts. Real sources, not prose."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " a setup section derived from what the build actually requires, a configuration table, and a list of statements in the existing docs that the sources no longer support."]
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
            children: "<!-- .ai/prompts/documentation.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Sources of truth: pubspec.yaml, .github/workflows/, lib/core/config/,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "firebase/, .githooks/. Read these, not the existing docs."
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
            children: " Setup: the exact steps to a running app on a clean machine, derived"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   from what the workflows actually do. Include what a person must"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   obtain from someone else (access, keys, project invitation)."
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
            children: " Configuration: every switch the app reads (backend, flags), where it"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   is set, and its default. Never print a real secret."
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
            children: " Statements in README.md and docs/ that the sources contradict."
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
            children: " Anything the workflows do that a developer cannot do locally, and why."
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
            children: "Do NOT write rationale, architecture explanations, or \"why\" sections."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "If a reason is not stated in the repo, leave a TODO with the question."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The last rule exists because an agent asked to explain a decision will write a paragraph of convincing, well-written reasoning nobody ever had. A TODO with the right question is more useful than a confident answer that is false. ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " follows the same rule, and ", createVNode(_components.a, {
        href: "/blog/agents-md-complete-playbook/",
        children: "the AGENTS.md playbook"
      }), " covers what belongs in it."]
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
            children: "# .githooks/pre-commit: a new build-time switch must be documented before it is used"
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
            children: " v "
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '*.dart'"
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
            children: " '^+'"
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
            children: " \"String\\.fromEnvironment\\('[A-Z_]+'\""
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
            children: " \"'[A-Z_]+'\""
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
            children: " \"'\""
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
            children: " sort"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -u"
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
            children: "$v"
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
            children: " docs/SETUP.md"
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
            children: " \"docs: '"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$v"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "' is read by the app but is not in docs/SETUP.md.\""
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
            children: " \"The next person to clone this repo will hit it on day one.\""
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
      children: ["This pairs with ", createVNode(_components.a, {
        href: "/blog/ai-agents-devops-release-monitoring-analytics/",
        children: "the DevOps agent’s change"
      }), ": once the backend becomes a ", createVNode(_components.code, {
        children: "--dart-define"
      }), ", the first new variable is ", createVNode(_components.code, {
        children: "BACKEND"
      }), ", and this hook makes sure the setup guide mentions it the same day."]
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
            children: "Reading config as source of truth · onboarding paths · drift detection"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new build switch, a workflow change, a new ADR"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Code reads a build-time variable that the setup guide does not mention"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-seo-and-aeo-agent",
      children: "The SEO and AEO Agent"
    }), "\n", createVNode(_components.p, {
      children: ["Every mobile product has a web surface: a landing page, a help centre, a blog. This is the one agent in the series that can be shown running on a real site, because it runs on this one. Two scripts gate every article published here: ", createVNode(_components.code, {
        children: "check:seo"
      }), " measures the search-facing fields, and ", createVNode(_components.code, {
        children: "check:aeo"
      }), " measures whether a page can be quoted."]
    }), "\n", createVNode(_components.p, {
      children: ["The first lesson: ", createVNode(_components.strong, {
        children: "search results truncate by pixel width, not by character count."
      }), " A title in wide capitals gets cut off well before one of the same length in narrow lowercase, and the site suffix on every page uses part of the budget."]
    }), "\n", createVNode(_components.p, {
      children: "The second is newer. A reader who gets their answer from an AI overview never visits the page. What survives is whether the answer carried your name with it. That is answer engine optimization, and it rewards a different structure: headings phrased as the questions people type, a two-sentence answer directly under each, and FAQ entries that make sense lifted out of the page."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the page, the target query, and what already ranks for it."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " title and description inside the width budget, a FAQ block of real questions, internal links to related pages, and the sections that are not quotable as written."]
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
            children: "<!-- .ai/prompts/seo-aeo.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Page: {file}. Target query: {query}. Already ranking: {competitors}"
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
            children: "SEO:"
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
            children: " Title and description, measured by RENDERED WIDTH, not characters."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Include the site suffix in the measurement."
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
            children: " The query in the title, the first 100 words, and one heading,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   written the way a person writes, not stuffed."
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
            children: "AEO:"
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
            children: " Headings phrased as the exact question someone types. Under each,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   answer in the first two sentences, then explain."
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
            children: " Three to six FAQ entries. Real queries only. Each answer must make"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   sense lifted out of the page with no surrounding context."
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
            children: " At least one answer to the sceptical question: when NOT to do this,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   what it costs. Competing pages skip it, so that is what gets quoted."
          })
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
            children: " Sections that are not quotable as written, and why."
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
            children: "Do not add keywords to prose that reads worse for having them."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Point 5 tends to matter most. Pages that answer only the enthusiastic question all say the same thing, so an answer engine has no reason to prefer any of them."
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
      "data-language": "json",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D",
              "--shiki-dark": "#768390"
            },
            children: "// package.json on this blog: the same gates, run before publish"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "\"check:seo\""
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
            children: "\"node tools/guards/check-seo.mjs\""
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
            children: "\"check:aeo\""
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
            children: "\"node tools/guards/check-aeo.mjs\""
          })]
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
            children: "Rendered-width measurement · answer engine structure · internal linking · schema"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Every page, before publish"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A published page exceeds the width budget or has no FAQ block"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Treating accessibility as a phase."
        }), " A launch-week audit instead of a commit-time check, so every finding is expensive by the time it is seen."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A hook with false positives and no escape."
        }), " It gets disabled within a week, and then catches nothing."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Extracting strings without context for translators."
        }), " Correct keys, grammatically fine translations, and the wrong tone everywhere."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Letting an agent write the “why” sections."
        }), " It produces reasoning you never had, well enough that nobody questions it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Optimising for ranking and ignoring quoting."
        }), " An AI overview answers your question without naming you."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-changes-with-these-four",
      children: "What changes with these four?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Problem"
          }), createVNode(_components.th, {
            children: "Found by"
          }), createVNode(_components.th, {
            children: "With the agent"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Favourite button reads “button”"
          }), createVNode(_components.td, {
            children: "A user, after launch"
          }), createVNode(_components.td, {
            children: ["Hook candidate, agent confirms, ", createVNode(_components.code, {
              children: "Semantics"
            }), " label, manual script"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: "'Order ${id} → ${status}'"
            })
          }), createVNode(_components.td, {
            children: "A translator who cannot reorder it"
          }), createVNode(_components.td, {
            children: "One ICU message with a description"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Docs that contradict the code"
          }), createVNode(_components.td, {
            children: "A new joiner’s first week"
          }), createVNode(_components.td, {
            children: "Statements the sources do not support, listed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A page that is never quoted"
          }), createVNode(_components.td, {
            children: "Nobody"
          }), createVNode(_components.td, {
            children: "Question headings, two-sentence answers, FAQ"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is a script enough for accessibility?”"
        }), " For finding candidates, yes. For deciding which are real, no: a ", createVNode(_components.code, {
          children: "Tooltip"
        }), " above or a ", createVNode(_components.code, {
          children: "Text"
        }), " inside already names a control."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“We only ship in English. Do we need the localization agent?”"
        }), " Not yet for translation. Yes for stopping new concatenated sentences, which are what make a second language expensive later."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Our README is long. Isn’t that enough?”"
        }), " Length is not accuracy. The agent’s job is the statements the code no longer supports."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is AEO different work from SEO?”"
        }), " Same page, different structure. Ranking rewards depth; quoting rewards self-contained answers."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who runs the manual screen reader pass?”"
        }), " A person, from a four-step script the agent writes. Ten minutes per screen."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Run the unnamed-control loop on your app and check the first five by hand."
      }), "\n", createVNode(_components.li, {
        children: "Turn on TalkBack or VoiceOver and listen to your busiest screen for two minutes."
      }), "\n", createVNode(_components.li, {
        children: "Search for interpolated English sentences in blocs and widgets."
      }), "\n", createVNode(_components.li, {
        children: "Ask the documentation agent which statements in your README the code contradicts."
      }), "\n", createVNode(_components.li, {
        children: "Rewrite one FAQ answer so it makes sense with no surrounding context."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Accessibility and localization defects are silent for the team and loud for everyone else. A mechanical check beats good intentions."
      }), "\n", createVNode(_components.li, {
        children: "A script finds candidates; an agent confirms them. Both are needed, and a person still runs the screen reader."
      }), "\n", createVNode(_components.li, {
        children: "A sentence built from fragments cannot be translated. Localization removes assumptions; it does not swap words."
      }), "\n", createVNode(_components.li, {
        children: "Automate the documentation that goes stale. Leave the reasoning to people, and accept a TODO over an invented explanation."
      }), "\n", createVNode(_components.li, {
        children: "Search truncates by pixels. Answer engines quote self-contained blocks. Two jobs on the same page."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-screen",
      children: "The next screen"
    }), "\n", createVNode(_components.p, {
      children: ["A new rider earnings screen goes up for review. The hook flags two icon-only controls; the agent confirms one is already in a ", createVNode(_components.code, {
        children: "Tooltip"
      }), " and adds a ", createVNode(_components.code, {
        children: "Semantics"
      }), " label to the other. The localization agent turns ", createVNode(_components.code, {
        children: "'${count} deliveries this week'"
      }), " into an ICU plural before it ever ships. The manual script takes eight minutes."]
    }), "\n", createVNode(_components.p, {
      children: "Nothing on that screen says “button” on its own."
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

const url = "src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/ai-agents-accessibility-localization-documentation-seo.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/ai-agents-accessibility-localization-documentation-seo.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-accessibility-localization-documentation-seo/ai-agents-accessibility-localization-documentation-seo.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
