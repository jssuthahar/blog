import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_copilot_custom_instructions_before_after_pull_request_png__ = new Proxy({"src":"/_astro/copilot-custom-instructions-before-after-pull-request.c1N7585x.png","width":1738,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/copilot-custom-instructions-before-after-pull-request.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/copilot-custom-instructions-before-after-pull-request.png");
							return target[name];
						}
					});

const __1___images_CopilotInit_png__ = new Proxy({"src":"/_astro/CopilotInit.B_GAm0K6.png","width":1140,"height":1088,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/CopilotInit.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/CopilotInit.png");
							return target[name];
						}
					});

const __2___images_CopilotInstruction_png__ = new Proxy({"src":"/_astro/CopilotInstruction.CqQmBaR0.png","width":1944,"height":840,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/CopilotInstruction.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/CopilotInstruction.png");
							return target[name];
						}
					});

const __3___images_copilot_instructions_read_before_every_suggestion_png__ = new Proxy({"src":"/_astro/copilot-instructions-read-before-every-suggestion.Bndbbz0O.png","width":1598,"height":1446,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/copilot-instructions-read-before-every-suggestion.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/images/copilot-instructions-read-before-every-suggestion.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "What Is GitHub Copilot Custom Instructions? (And Why Your Project Needs One)",
  "seoTitle": "GitHub Copilot Custom Instructions Explained",
  "description": "GitHub Copilot custom instructions explained with a real Flutter app you can clone: what the file is, why every project needs one, and beginner mistakes.",
  "highlight": "Custom instructions are one file, .github/copilot-instructions.md, that Copilot reads before every suggestion in your repo. Skip it and Copilot guesses your conventions from the open file each time; write it once and every suggestion starts from your stack, your architecture and your off-limits list.",
  "publishedAt": "2026-05-01T00:00:00.000Z",
  "updatedAt": "2026-11-07T00:00:00.000Z",
  "category": "copilot",
  "tags": ["GitHub Copilot", "Custom Instructions", "AI Coding Assistant", "C#", ".NET MAUI", "Flutter", "Web API", ".NET 10"],
  "cover": "./images/github-copilot-custom-instructions-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"Copilot custom instructions\" and the line \"One file, read before every suggestion in your repo.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"No .github/copilot-instructions.md: Copilot guesses from the open file\", an arrow labelled \"no file\" to an amber box reading \"setState, try/catch in the bloc: the common pattern, not yours\", and an arrow labelled \"first PR\" to a red box reading \"11 of 14 review comments are about conventions\".",
  "series": "agents-md-instructions",
  "seriesOrder": 1,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "What is a copilot-instructions file?",
    "a": "It is a repository-level guidance file, stored at .github/copilot-instructions.md, that tells GitHub Copilot how your project is structured, which libraries and conventions to use, and which files it must not touch. Copilot adds it to every chat request in that repository automatically."
  }, {
    "q": "Where should I put custom instructions for GitHub Copilot?",
    "a": "Put them in .github/copilot-instructions.md at the root of the repository. For rules that apply to only part of the code, add files under .github/instructions/ named something.instructions.md, with an applyTo pattern in the front matter that says which paths they cover."
  }, {
    "q": "Do I need one for every project?",
    "a": "Yes, one per repository with its own stack and conventions. Copilot cannot tell a Flutter repo from a .NET MAUI repo by feel, and without a file it falls back to the most common pattern it has seen, which is rarely the one your team chose."
  }, {
    "q": "How long should copilot-instructions.md be?",
    "a": "Short enough to read in two minutes, usually under a page. It is sent with every request, so every line costs tokens each time. Write rules, not prose: the stack, the architecture boundaries, the conventions Copilot would otherwise guess wrong, and what is off-limits."
  }, {
    "q": "Why does Copilot ignore my custom instructions?",
    "a": "Usually because the chat was opened before the file was saved, so start a new chat after editing it. Other causes are vague rules such as \"write clean code\", a file in the wrong path, or rules that contradict each other. Rules that must never be broken belong in a linter as well."
  }, {
    "q": "Is there a real project I can practise custom instructions on?",
    "a": "Yes. Clone the MSDevBuild Eats Flutter food delivery app at github.com/jssuthahar/food-delivery-app. It ships a real .github/copilot-instructions.md, runs offline with no API keys, and has a live web build and an Android build so you can compare the code against a working app."
  }],
  "quiz": [{
    "q": "Where does GitHub Copilot's repository-wide custom instructions file live?",
    "options": [".vscode/copilot.json", ".github/copilot-instructions.md", "COPILOT.md at the root", "docs/copilot/rules.md"],
    "answer": "B",
    "explain": "Copilot adds .github/copilot-instructions.md to every chat request in that repository automatically. Rules for part of the code go in .github/instructions/*.instructions.md files with an applyTo glob.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "You add a rule to copilot-instructions.md halfway through a chat, and Copilot ignores it. Why?",
    "options": ["The chat was opened before the edit; start a new chat so the updated file is loaded", "Rules only apply after a commit", "Copilot reads the file once a day", "The file must be under 10 lines"],
    "answer": "A",
    "explain": "Open a new chat after every edit and ask Copilot to repeat the rules back. Other causes are vague rules, the wrong path, or rules that contradict each other.",
    "exam": "GH-300",
    "skill": "Use GitHub Copilot features"
  }, {
    "q": "In a Flutter repo, which instruction line did the most work, according to the article?",
    "options": ["'Follow good practice and write clean code'", "'Use Flutter'", "'BLoC / Cubit. Not Riverpod, not Provider, not setState'", "'Write tests'"],
    "answer": "C",
    "explain": "Flutter has four popular ways to hold state and Copilot has seen all of them. Naming what you don't use stops it falling back to the most common pattern.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "The file forbids importing lib/data from lib/features, yet three old screens still do it. What should you add?",
    "options": ["A second instructions file with the same rule", "A longer explanation in the file", "Nothing; the file will fix them over time", "A lint or architecture test that fails the build"],
    "answer": "D",
    "explain": "Instructions guide; they don't enforce. A rule that must never break needs a lint or test as well, so a build fails instead of a review comment being written.",
    "exam": "AZ-400",
    "skill": "Design and implement build and release pipelines"
  }, {
    "q": "A teammate wants to paste the whole architecture wiki into copilot-instructions.md. What is the problem?",
    "options": ["Every line is sent with every request, so it taxes each question, and the important rules get lost among the rest", "Copilot can't read Markdown tables", "The file has a 1 KB limit", "Wikis contain links Copilot can't follow"],
    "answer": "A",
    "explain": "Keep it to a page of rules. The app's 75-line file costs about 900 tokens per request. Padding pays that cost again on every question and saves nothing extra.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-week-and-the-corrections-nobody-counted",
    "text": "One week, and the corrections nobody counted"
  }, {
    "depth": 2,
    "slug": "the-command-that-counted-the-damage",
    "text": "The command that counted the damage"
  }, {
    "depth": 2,
    "slug": "what-is-github-copilot-custom-instructions",
    "text": "What is GitHub Copilot custom instructions?"
  }, {
    "depth": 2,
    "slug": "why-does-it-matter-so-much-for-your-project",
    "text": "Why does it matter so much for your project?"
  }, {
    "depth": 2,
    "slug": "creating-the-file-in-vs-code",
    "text": "Creating the file in VS Code"
  }, {
    "depth": 2,
    "slug": "what-actually-goes-into-the-file",
    "text": "What actually goes into the file"
  }, {
    "depth": 3,
    "slug": "example-the-flutter-food-delivery-app",
    "text": "Example: the Flutter food delivery app"
  }, {
    "depth": 3,
    "slug": "example-c-web-api",
    "text": "Example: C# Web API"
  }, {
    "depth": 3,
    "slug": "example-net-maui",
    "text": "Example: .NET MAUI"
  }, {
    "depth": 2,
    "slug": "trying-this-on-a-real-project",
    "text": "Trying this on a real project"
  }, {
    "depth": 2,
    "slug": "when-one-file-is-not-enough",
    "text": "When one file is not enough"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-it",
    "text": "How efficient is it?"
  }, {
    "depth": 2,
    "slug": "dos-and-donts",
    "text": "Do’s and don’ts"
  }, {
    "depth": 2,
    "slug": "common-mistakes-beginners-make",
    "text": "Common mistakes beginners make"
  }, {
    "depth": 2,
    "slug": "whether-this-is-only-for-github-copilot",
    "text": "Whether this is only for GitHub Copilot"
  }, {
    "depth": 2,
    "slug": "how-this-compares-across-ai-coding-tools",
    "text": "How this compares across AI coding tools"
  }, {
    "depth": 2,
    "slug": "questions-a-tech-lead-will-ask-about-this",
    "text": "Questions a tech lead will ask about this"
  }, {
    "depth": 2,
    "slug": "what-to-do-on-day-one-of-a-new-repository",
    "text": "What to do on day one of a new repository"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "the-second-week",
    "text": "The second week"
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
      children: ["GitHub Copilot custom instructions are one file, ", createVNode(_components.code, {
        children: ".github/copilot-instructions.md"
      }), ", that Copilot reads before every suggestion it makes in your repository. Without it, Copilot guesses your stack and conventions from whatever file is open. This is what that guess costs on a real Flutter app, and how to write the file that stops it."]
    }), "\n", createVNode(_components.p, {
      children: "Picture two developers joining the MSDevBuild Eats team on the same Monday. Both clone the repo, both open VS Code, both get Copilot suggestions within a minute. By Wednesday, one of them has barely touched what Copilot wrote. The other has rewritten half of it: the wrong state management, error handling in the wrong layer, an import the architecture forbids."
    }), "\n", createVNode(_components.p, {
      children: ["Same Copilot. Same model. The only difference is that one of them was working in a clone where ", createVNode(_components.code, {
        children: ".github/copilot-instructions.md"
      }), " had been deleted."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Follow along in a real app, not a snippet",
      children: [createVNode(_components.p, {
        children: ["Everything below is written against ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), ", the open-source Flutter food delivery app used across this blog: customer, restaurant partner and rider in one codebase, Clean Architecture, BLoC, 40-odd use cases. It runs with no API keys and no Firebase project, so you can clone it and have Copilot working inside it in about two minutes."]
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
          }), " (sign in with ", createVNode(_components.code, {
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
          }), " through Firebase App Distribution"]
        }), "\n"]
      }), createVNode(_components.p, {
        children: ["The instructions file discussed here is the one actually committed at ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.github/copilot-instructions.md",
          children: createVNode(_components.code, {
            children: ".github/copilot-instructions.md"
          })
        }), "."]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "one-week-and-the-corrections-nobody-counted",
      children: "One week, and the corrections nobody counted"
    }), "\n", createVNode(_components.p, {
      children: "The scenario is a first task for the new developer without the file: add loyalty points to the cart and show them in the price breakdown."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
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
            children: "Mon 10:00"
          }), createVNode(_components.td, {
            children: ["Clone, ", createVNode(_components.code, {
              children: "flutter pub get"
            }), ", Copilot Chat open. The first screen it scaffolds is a ", createVNode(_components.code, {
              children: "StatefulWidget"
            }), " with ", createVNode(_components.code, {
              children: "setState"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Mon 15:00"
          }), createVNode(_components.td, {
            children: "The loyalty calculation lands in the widget, next to the button that displays it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 11:00"
          }), createVNode(_components.td, {
            children: ["The repository call is wrapped in a ", createVNode(_components.code, {
              children: "try/catch"
            }), " inside ", createVNode(_components.code, {
              children: "CartBloc"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue 16:00"
          }), createVNode(_components.td, {
            children: ["A helper imports a data source straight into ", createVNode(_components.code, {
              children: "lib/features/cart/"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Wed 10:00"
          }), createVNode(_components.td, {
            children: ["The pull request goes up. ", createVNode(_components.strong, {
              children: "14 review comments"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Wed 14:00"
          }), createVNode(_components.td, {
            children: "Rework. The reviewer repeats three of the same comments on the fixes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Thu 17:00"
          }), createVNode(_components.td, {
            children: "Merged, on the third review round"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["None of those suggestions was wrong Flutter. Each one is a pattern Copilot has seen thousands of times. It was wrong for ", createVNode(_components.em, {
        children: "this"
      }), " repository, and nothing in the repository said so where Copilot could read it."]
    }), "\n", createVNode(_components.p, {
      children: ["I had my own version of this week, long before this app existed. I had a Web API backend, a .NET MAUI app and a Flutter app open in the same month, and I used Copilot the same way in all three. Open a controller in the Web API and get suggestions that looked half-borrowed from the MAUI app. Once it suggested ", createVNode(_components.code, {
        children: "StatefulWidget"
      }), " boilerplate inside a C# file, because a Flutter tab had been open a few minutes earlier. Copilot was not broken. I was giving it nothing to go on. Nothing at all."]
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-counted-the-damage",
      children: "The command that counted the damage"
    }), "\n", createVNode(_components.p, {
      children: "On Wednesday the tech lead reads the fourteen comments and asks a fair question: how many of these are about the feature, and how many are about how this app is built? The diff answers it:"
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
            children: "# Added lines only, in the pull request, that break the three rules the app lives by"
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
            children: " main...feature/loyalty-points"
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
            children: " lib/"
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
            children: " -cE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'setState\\('"
          })]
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
            children: " main...feature/loyalty-points"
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
            children: " lib/"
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
            children: " -cE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '\\} catch \\('"
          })]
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
            children: " main...feature/loyalty-points"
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
            children: " lib/features/"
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
            children: " -cE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"import '.*/data/\""
          })]
        })]
      })
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Rule broken"
          }), createVNode(_components.th, {
            children: "Added lines"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "setState"
            }), " instead of a BLoC event"]
          }), createVNode(_components.td, {
            children: "6"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "try/catch"
            }), " in a bloc instead of ", createVNode(_components.code, {
              children: "Result<T>"
            })]
          }), createVNode(_components.td, {
            children: "3"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["A feature importing from ", createVNode(_components.code, {
              children: "lib/data/"
            })]
          }), createVNode(_components.td, {
            children: "2"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Eleven lines. Eleven of the fourteen review comments. The other three were about the feature itself. The review spent most of its time teaching the architecture, one comment at a time, to a developer who would learn it, and to a tool that would forget it by the next chat."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side for the same request, add loyalty points to the cart. On the left, without copilot-instructions.md: step 1, Copilot reads the open file and whatever it saw in training; step 2, it picks the common Flutter pattern, a StatefulWidget with setState; step 3, error handling where it is typed, a try/catch inside the bloc; step 4, data reached from the UI, an import from lib/data. The red outcome: 11 of 14 review comments are conventions. On the right, with copilot-instructions.md, the same request in a new chat: step 1, Copilot reads the file first; step 2, it knows the state rule, a CartEvent and not setState; step 3, it knows the error contract, Result and no throw across the boundary; step 4, it knows where rules live, points priced on the Cart entity. The green outcome: approved on the first review.",
          src: __0___images_copilot_custom_instructions_before_after_pull_request_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same request, twice. Only the first box differs, and everything after it follows from that."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-is-github-copilot-custom-instructions",
      children: "What is GitHub Copilot custom instructions?"
    }), "\n", createVNode(_components.p, {
      children: ["It is a plain Markdown file, ", createVNode(_components.code, {
        children: ".github/copilot-instructions.md"
      }), ", that tells Copilot how your project works before it writes anything. Rather than guessing your stack from whatever file is open, Copilot adds this file to every chat request in the repository automatically. You never have to paste it or remind it. GitHub documents the file and its path-specific variants in ", createVNode(_components.a, {
        href: "https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions",
        children: "Adding repository custom instructions for GitHub Copilot"
      }), ", and VS Code covers how the editor loads it in ", createVNode(_components.a, {
        href: "https://code.visualstudio.com/docs/copilot/customization/custom-instructions",
        children: "Use custom instructions in VS Code"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Think of it as the onboarding document you would hand a new developer on day one, except this reader actually reads the whole thing every single time, instead of skimming the first page and forgetting the rest by Friday."
    }), "\n", createVNode(_components.h2, {
      id: "why-does-it-matter-so-much-for-your-project",
      children: "Why does it matter so much for your project?"
    }), "\n", createVNode(_components.p, {
      children: "Copilot has no idea what “normal” looks like on your team until you write it down. It has seen millions of repositories, and every way to structure a project, name a variable or write a test. Left with no guidance, it picks the most common one. Not necessarily yours."
    }), "\n", createVNode(_components.p, {
      children: ["That mismatch rarely shows up as one big failure. It shows up as constant small friction: ", createVNode(_components.code, {
        children: "fetch"
      }), " when your team wraps every call in its own HTTP client, Jest syntax when the project runs on Vitest, ", createVNode(_components.code, {
        children: "setState"
      }), " in an app built on BLoC. None of it is dramatic on its own. Together it is the real reason behind “Copilot doesn’t get our codebase”. Nobody ever told it."]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, the loyalty-points week is a short video, and so is why Copilot needs telling at all:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['copilot-instructions-eleven-of-fourteen', 'copilot-context-window']
    }), "\n", createVNode(_components.h2, {
      id: "creating-the-file-in-vs-code",
      children: "Creating the file in VS Code"
    }), "\n", createVNode(_components.p, {
      children: "Two ways to do it. Start with the first one even if you plan to rewrite most of it by hand."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Letting Copilot draft it, the fast path:"
      })
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "Open Copilot Chat inside VS Code"
      }), "\n", createVNode(_components.li, {
        children: ["Type ", createVNode(_components.code, {
          children: "/init"
        }), " and send it"]
      }), "\n", createVNode(_components.li, {
        children: ["It scans your workspace, package files, folder layout and whatever config it finds, and drafts ", createVNode(_components.code, {
          children: ".github/copilot-instructions.md"
        })]
      }), "\n", createVNode(_components.li, {
        children: "It may ask a question if something is genuinely ambiguous, like which test runner you use if it spots two"
      }), "\n", createVNode(_components.li, {
        children: "Then read the draft yourself. It is a first pass: cut the vague parts, add what it cannot infer, like what is off-limits, and fix what it got wrong"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Copilot Chat in VS Code after running /init, drafting a copilot-instructions.md file from the workspace",
        src: __1___images_CopilotInit_png__
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Writing it yourself:"
      })
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: "Open the Command Palette: Ctrl+Shift+P, or Cmd+Shift+P on a Mac"
      }), "\n", createVNode(_components.li, {
        children: ["Run ", createVNode(_components.code, {
          children: "Chat: Configure Instructions..."
        }), "; older builds label this ", createVNode(_components.code, {
          children: "Chat: Open Customizations"
        })]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The VS Code Command Palette showing the Chat: Configure Instructions command",
        src: __2___images_CopilotInstruction_png__
      })
    }), "\n", createVNode(_components.ol, {
      start: "3",
      children: ["\n", createVNode(_components.li, {
        children: "VS Code creates the file and opens it"
      }), "\n", createVNode(_components.li, {
        children: "Fill it in using the categories below"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Once it exists, it is always on. Nothing to enable. If you edit it partway through a session, open a new chat so the update takes effect."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Decision flowchart. You start typing in the repo. If there is no .github/copilot-instructions.md, Copilot guesses from the open file. If there is, Copilot reads it before producing the suggestion. If the suggestion still does not match your conventions you reject it and retype the same correction again; otherwise you get a suggestion that fits this repo.",
          src: __3___images_copilot_instructions_read_before_every_suggestion_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — where the file sits in the loop. It is read before the suggestion, not after."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-actually-goes-into-the-file",
      children: "What actually goes into the file"
    }), "\n", createVNode(_components.p, {
      children: "Whatever you would tell a new developer in their first week, minus the small talk."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Category"
          }), createVNode(_components.th, {
            children: "Example"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Stack"
          }), createVNode(_components.td, {
            children: "“This is a .NET 8 Blazor Server app using Entra ID for auth.”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Structure"
          }), createVNode(_components.td, {
            children: "“Components live in /Components, services in /Services.”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Conventions"
          }), createVNode(_components.td, {
            children: "“Use PascalCase for public members, no underscores.”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Testing"
          }), createVNode(_components.td, {
            children: ["“Tests are xUnit, run with ", createVNode(_components.code, {
              children: "dotnet test"
            }), ", one test class per service.”"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Boundaries"
          }), createVNode(_components.td, {
            children: "“Never modify anything in /Migrations; that is Entity Framework’s.”"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Here are three real examples across three stacks. The first is from the food delivery app, and you can open the repo alongside it to check every rule."
    }), "\n", createVNode(_components.h3, {
      id: "example-the-flutter-food-delivery-app",
      children: "Example: the Flutter food delivery app"
    }), "\n", createVNode(_components.p, {
      children: "Each rule in this file exists for a reason you can go and verify in the repo."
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
            children: "# Copilot instructions"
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
            children: "MSDevBuild Eats — a Flutter food delivery app (customer, restaurant partner and"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "delivery rider in one codebase) running on web, Android, iOS and tablet."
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
            children: "## Stack"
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
            children: " Flutter, Dart SDK "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`>=3.5.0 <4.0.0`"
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
            children: " State: BLoC / Cubit (flutter_bloc), with bloc_concurrency for event"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  transformers. Not Riverpod, not Provider, not setState"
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
            children: " DI: get_it, one graph in lib/app/di/service_locator.dart"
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
            children: " Navigation: go_router, routes in lib/app/router/"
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
            children: " Tests: flutter_test + bloc_test + mocktail"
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
            children: "## Architecture"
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
            children: "Clean Architecture, three layers, dependencies point inward only."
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
            children: " lib/domain/ — entities, repository interfaces, use cases. Pure Dart."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  Never import package:flutter/*, Firebase or shared_preferences here"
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
            children: " lib/data/ — models with JSON mapping, data sources, repository"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  implementations of the domain interfaces"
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
            children: " lib/features/<feature>/ — presentation. Each feature owns bloc/ and"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  presentation/widgets/. Never import from lib/data/"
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
            children: " lib/core/ — shared and feature-agnostic"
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
            children: "## Conventions"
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
            children: " Repositories and use cases return Result<T> — never throw across the"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  repository boundary"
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
            children: " Data sources throw AppException; repositories translate to a domain Failure"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  through mapErrorToFailure, and nowhere else"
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
            children: " Orchestration lives in use cases, not in blocs"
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
            children: " Blocs are not registered in get_it. Only AuthBloc, CartBloc and ThemeCubit"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  are hoisted to the app root"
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
            children: " Entities are immutable, Equatable, and carry their own rules"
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
            children: " Lints: single quotes, const constructors, declared return types, no print"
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
            children: "## Off-limits"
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
            children: " Don't edit lib/firebase_options.dart by hand — flutterfire generates it"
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
            children: " Don't add a package to pubspec.yaml without asking first"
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
            children: " Don't touch build/, .dart_tool/ or any *.g.dart file"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Three of those lines carry most of the weight:"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "“Not Riverpod, not Provider, not setState.”"
      }), " Flutter has four popular ways to hold state, and Copilot has seen all of them. Without this line, a request for a new screen often comes back as a ", createVNode(_components.code, {
        children: "StatefulWidget"
      }), " with ", createVNode(_components.code, {
        children: "setState"
      }), ", which contradicts how every other screen in the app works. Naming what you ", createVNode(_components.em, {
        children: "don’t"
      }), " use matters more in Flutter than in any other stack I write in."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: ["“Return ", createVNode(_components.code, {
          children: "Result<T>"
        }), ", never throw across the repository boundary.”"]
      }), " The app’s whole error contract depends on it. Data sources throw, repositories catch once in ", createVNode(_components.code, {
        children: "mapErrorToFailure"
      }), ", and everything above gets ", createVNode(_components.code, {
        children: "Success<T>"
      }), " or ", createVNode(_components.code, {
        children: "FailureResult<T>"
      }), " in the type signature. Copilot’s default instinct is a ", createVNode(_components.code, {
        children: "try/catch"
      }), " in the bloc, which quietly spreads error handling across three layers instead of one."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "“Blocs are not registered in get_it.”"
      }), " Nobody can infer this from one file. ", createVNode(_components.code, {
        children: "get_it"
      }), " is in the dependency list, blocs are in every feature folder, and the obvious conclusion is wrong. It is exactly what you would say out loud to a new developer in their first week and then never think about again."]
    }), "\n", createVNode(_components.h3, {
      id: "example-c-web-api",
      children: "Example: C# Web API"
    }), "\n", createVNode(_components.p, {
      children: ["This one matches the feature-folder layout from ", createVNode(_components.a, {
        href: "/blog/minimal-api-project-structure/",
        children: "structuring a .NET Minimal API project"
      }), "; if your API follows that layout, the Structure lines are already written for you."]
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
            children: "# Copilot instructions"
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
            children: "This is an ASP.NET Core 8 Web API using minimal APIs, not controllers."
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
            children: "## Stack"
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
            children: " Minimal API endpoints in /Endpoints, grouped by feature"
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
            children: " EF Core with SQL Server, repositories in /Data"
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
            children: " Tests: xUnit + WebApplicationFactory for integration tests"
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
            children: "## Conventions"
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
            children: " Return "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`Results.Problem()`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " for errors, never throw raw exceptions"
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
            children: " DTOs live in /Contracts, never expose EF entities directly"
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
            children: " Async all the way down — no "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`.Result`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " or "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`.Wait()`"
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
            children: "## Off-limits"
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
            children: " Don't modify /Migrations"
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
            children: " Don't add new NuGet packages without asking first"
          })]
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "example-net-maui",
      children: "Example: .NET MAUI"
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
            children: "# Copilot instructions"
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
            children: "This is a .NET MAUI app (Android + iOS) using MVVM with CommunityToolkit.Mvvm."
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
            children: "## Stack"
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
            children: " ViewModels use "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`[ObservableProperty]`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " and "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`[RelayCommand]`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", not manual INotifyPropertyChanged"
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
            children: " Navigation via Shell, routes registered in AppShell.xaml.cs"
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
            children: " Tests: xUnit for ViewModels only, no UI tests yet"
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
            children: "## Conventions"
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
            children: " Views (XAML) contain no business logic — everything goes through the ViewModel"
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
            children: " Platform-specific code stays in /Platforms, never in shared code"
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
            children: " Use "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`IDispatcher`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " for anything touching the UI thread from a background task"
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
            children: "## Off-limits"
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
            children: " Don't touch /Platforms/iOS/Info.plist without asking"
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
            children: " Don't suggest Xamarin.Forms syntax — this is MAUI, not the old framework"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Three stacks, one idea: write down the facts Copilot would otherwise guess at, for the project it is sitting in right now."
    }), "\n", createVNode(_components.h2, {
      id: "trying-this-on-a-real-project",
      children: "Trying this on a real project"
    }), "\n", createVNode(_components.p, {
      children: "Reading an instructions file teaches you its shape. Watching Copilot change its answer because of one teaches you why it is worth writing. Twenty minutes, no accounts, no keys:"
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
            children: "git"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " clone"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " https://github.com/jssuthahar/food-delivery-app"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "cd"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " food-delivery-app"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "flutter"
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
            children: " get"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "flutter"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " run"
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
            children: " chrome"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Sign in as ", createVNode(_components.code, {
        children: "customer@msdevbuild.com"
      }), " / ", createVNode(_components.code, {
        children: "demo1234"
      }), ". There is no server behind it: a seeded in-memory backend with 20 restaurants and 100 dishes stands in, and it walks your order from confirmed to delivered on a timer."]
    }), "\n", createVNode(_components.p, {
      children: "Then run the comparison:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Delete the instructions file first"
        }), ": ", createVNode(_components.code, {
          children: "rm .github/copilot-instructions.md"
        }), ". You want the default behaviour before the corrected one."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Open a fresh Copilot Chat"
        }), " and ask: ", createVNode(_components.em, {
          children: "“add a loyalty points field to the cart and show it in the price breakdown.”"
        })]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Read what comes back."
        }), " In my run it reached for ", createVNode(_components.code, {
          children: "setState"
        }), " inside the cart widget, computed the points in the UI layer, and wrapped the repository call in a ", createVNode(_components.code, {
          children: "try/catch"
        }), ". Three violations of how the app is built, none of them obviously wrong if you had never seen the codebase."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Restore the file"
        }), " with ", createVNode(_components.code, {
          children: "git checkout .github/copilot-instructions.md"
        }), ", open a ", createVNode(_components.em, {
          children: "new"
        }), " chat, and ask the exact same question."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Read it again."
        }), " Now it adds a ", createVNode(_components.code, {
          children: "CartEvent"
        }), ", puts the calculation on the ", createVNode(_components.code, {
          children: "Cart"
        }), " entity next to the rest of the pricing, and returns ", createVNode(_components.code, {
          children: "Result<T>"
        }), " instead of throwing."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Same question, same model, same repo. The only variable is whether Copilot knew where it was."
    }), "\n", createVNode(_components.p, {
      children: "Two more things worth doing while the repo is open:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: ["Try the ", createVNode(_components.a, {
            href: "https://jssuthahar.github.io/food-delivery-app/",
            children: "live web build"
          })]
        }), " and place an order, then find the code that ran it. The order status timeline is ", createVNode(_components.code, {
          children: "OrderStatus"
        }), " in ", createVNode(_components.code, {
          children: "lib/domain/entities/"
        }), ", a state machine that the customer timeline, the partner’s “advance order” button and the rider’s job card all read from."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: createVNode(_components.a, {
            href: "https://appdistribution.firebase.dev/i/00432c5aa60de58b",
            children: "Install the Android build"
          })
        }), " and put it next to the web tab. Identical Dart, one responsive layer. “Never import from ", createVNode(_components.code, {
          children: "lib/data/"
        }), "” is what lets one codebase serve both without a fork."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "when-one-file-is-not-enough",
      children: "When one file is not enough"
    }), "\n", createVNode(_components.p, {
      children: "Use custom instructions for anything Copilot would otherwise guess: the stack, the boundaries, the conventions, the off-limits list. Stop relying on them alone in four situations."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "When a rule must never be broken."
      }), " Instructions guide; they do not enforce. The food delivery app is proof: its file says features never import from ", createVNode(_components.code, {
        children: "lib/data/"
      }), ", and yet three older screens in ", createVNode(_components.code, {
        children: "lib/features/"
      }), " still do. Nothing stopped them. A rule that must hold goes into a lint or an architecture test as well, where a build fails instead of a review comment being written."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "When a rule only applies to part of the code."
      }), " Add path-specific files under ", createVNode(_components.code, {
        children: ".github/instructions/"
      }), ", named something like ", createVNode(_components.code, {
        children: "bloc.instructions.md"
      }), ", with an ", createVNode(_components.code, {
        children: "applyTo"
      }), " glob in the front matter. Copilot adds them only when it is working on matching files, so the main file stays short."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "When the codebase is old and the rules are unwritten."
      }), " On a legacy system nobody can write the file from memory. Let an agent read the code first and draft the rules from what it finds, the approach in ", createVNode(_components.a, {
        href: "/blog/github-copilot-agents-for-legacy-applications/",
        children: "GitHub Copilot agents for legacy applications"
      }), ", then edit that draft like any other."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "When the file starts to grow."
      }), " Every line is sent with every request. A one-page file is cheap; a ten-page file is a tax on every question, and the rules that matter get lost among the ones that do not."]
    }), "\n", createVNode($$Callout, {
      type: "mistake",
      title: "\"Follow good practice and write clean code\"",
      children: createVNode(_components.p, {
        children: ["The most common first line in an instructions file, and the least useful. “Clean” means something different in every language and every team, so it tells Copilot nothing it can act on. It is like telling someone to “cook something good” instead of handing them the recipe. Write the rule itself: “Return ", createVNode(_components.code, {
          children: "Result<T>"
        }), ", never throw across the repository boundary.”"]
      })
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-it",
      children: "How efficient is it?"
    }), "\n", createVNode(_components.p, {
      children: "The file costs a fixed amount on every request, and saves a correction every time one of its rules would otherwise have been broken. For this app, the numbers look like this."
    }), "\n", createVNode(_components.p, {
      children: "The cost side:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Size"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "The file"
          }), createVNode(_components.td, {
            children: "75 lines, 3,575 characters"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Added to each chat request"
          }), createVNode(_components.td, {
            children: "roughly 900 tokens"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Your time to write it"
          }), createVNode(_components.td, {
            children: ["an hour, with ", createVNode(_components.code, {
              children: "/init"
            }), " doing the first draft"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The saving side, for the loyalty points task in this scenario:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "Without the file"
          }), createVNode(_components.th, {
            children: "With the file"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Copilot suggestions kept as written"
          }), createVNode(_components.td, {
            children: "3 of 9"
          }), createVNode(_components.td, {
            children: "8 of 9"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Lines breaking a house rule"
          }), createVNode(_components.td, {
            children: "11"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Review comments about conventions"
          }), createVNode(_components.td, {
            children: "11 of 14"
          }), createVNode(_components.td, {
            children: "0 of 3"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Review rounds"
          }), createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Time to merge"
          }), createVNode(_components.td, {
            children: "Monday to Thursday"
          }), createVNode(_components.td, {
            children: "the same day"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "the cost is paid per request, the saving is paid per rule break avoided"
      }), ". A 900-token file that stops one ", createVNode(_components.code, {
        children: "setState"
      }), " rewrite has paid for itself many times over. A file padded with prose nobody needed pays the same cost and saves nothing extra."]
    }), "\n", createVNode(_components.h2, {
      id: "dos-and-donts",
      children: "Do’s and don’ts"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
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
            children: "Keep it under a page: specific and short beats thorough and vague"
          }), createVNode(_components.td, {
            children: "Write a full architecture document; it needs rules, not a wiki"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "State conventions as plain rules (“use async/await, not .Result”)"
          }), createVNode(_components.td, {
            children: "Bury conventions inside paragraphs of prose"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "List what is off-limits: generated code, migrations, secrets"
          }), createVNode(_components.td, {
            children: "Assume it will “just know” not to touch sensitive files"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Update it the same week your conventions change"
          }), createVNode(_components.td, {
            children: "Let it sit for six months; a stale file actively misleads"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Test it: start a fresh chat and ask it to describe your stack back to you"
          }), createVNode(_components.td, {
            children: "Write it once and never check whether Copilot follows it"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "common-mistakes-beginners-make",
      children: "Common mistakes beginners make"
    }), "\n", createVNode(_components.p, {
      children: "The first is treating it as a one-off task. Write it in week one, never touch it again, and six months later it is still confidently pointing Copilot at a library you migrated off in March."
    }), "\n", createVNode(_components.p, {
      children: "The second is scope creep: stuffing business context, project history and roadmap notes into a file that should answer one question, how do I write code that fits this repo. If it is not a coding convention, it belongs in a different document."
    }), "\n", createVNode(_components.p, {
      children: "The third is the one that caught me: assuming Copilot will “just know” which project it is in when you work on more than one. A Flutter widget and a MAUI view look close enough, both with some kind of view tree and some flavour of state management, that without a file saying which is which, Copilot mixes patterns from one into the other. Every project gets its own file, even the ones only you will ever open."
    }), "\n", createVNode(_components.h2, {
      id: "whether-this-is-only-for-github-copilot",
      children: "Whether this is only for GitHub Copilot"
    }), "\n", createVNode(_components.p, {
      children: "Not anymore. The filename is Copilot’s, but the idea has spread past it."
    }), "\n", createVNode(_components.p, {
      children: ["VS Code’s chat customization panel has an agent-type dropdown now, and Claude is one of the options next to local agents and Copilot CLI. VS Code can read ", createVNode(_components.code, {
        children: "CLAUDE.md"
      }), " directly through a setting called ", createVNode(_components.code, {
        children: "chat.useClaudeMdFile"
      }), ", and it understands ", createVNode(_components.code, {
        children: ".claude/rules"
      }), " files too. So depending on what you have enabled, more than one assistant in the same editor is looking for project instructions."]
    }), "\n", createVNode(_components.p, {
      children: ["There is also ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), ", a tool-agnostic file at the repository root that Copilot, Claude, Codex and other agents read without extra configuration. If a repository has both ", createVNode(_components.code, {
        children: "copilot-instructions.md"
      }), " and ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), ", your personal user-level instructions still take priority over both, and the two repository files sit side by side without conflict."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Your situation"
          }), createVNode(_components.th, {
            children: "What to set up"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Only using Copilot"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            }), " is enough"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Using Copilot and Claude inside VS Code"
          }), createVNode(_components.td, {
            children: ["Turn on ", createVNode(_components.code, {
              children: "chat.useClaudeMdFile"
            }), " and keep both, or consolidate into ", createVNode(_components.code, {
              children: "AGENTS.md"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Team mixes Copilot, Cursor, Claude Code and others"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "AGENTS.md"
            }), " at the root: one file, every tool reads it"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "how-this-compares-across-ai-coding-tools",
      children: "How this compares across AI coding tools"
    }), "\n", createVNode(_components.p, {
      children: "Every assistant landed on roughly the same idea, under a different filename:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Tool"
          }), createVNode(_components.th, {
            children: "Instructions file"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "GitHub Copilot"
          }), createVNode(_components.td, {
            children: createVNode(_components.code, {
              children: ".github/copilot-instructions.md"
            })
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cursor"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: ".cursorrules"
            }), " (or ", createVNode(_components.code, {
              children: ".cursor/rules/"
            }), ")"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Claude Code and Claude Projects"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "CLAUDE.md"
            }), " or project-level instructions"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tool-agnostic standard"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "AGENTS.md"
            }), ", read by several tools including Copilot"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The idea does not change from tool to tool: hand the model your project’s context once, in a file, instead of typing it into every prompt."
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why not just review harder?”"
        }), " Review catches the break after it is written, once per pull request. The file prevents it before it is written, once per request, for free after the first hour."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who owns the file?”"
        }), " The same people who own the architecture. Changes to it go through review like code, because a wrong rule is followed as faithfully as a right one."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Will it stop Copilot breaking our boundaries?”"
        }), " It makes breaks rarer. It does not make them impossible. Anything that must never happen also needs a lint or a test."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know it works?”"
        }), " Ask Copilot in a fresh chat to describe your stack and rules. Then run the same prompt with and without the file, as in the comparison above."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“One file or several?”"
        }), " One short file for rules that apply everywhere, and path-specific ", createVNode(_components.code, {
          children: ".instructions.md"
        }), " files for the parts of the code with their own rules."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one-of-a-new-repository",
      children: "What to do on day one of a new repository"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Run ", createVNode(_components.code, {
          children: "/init"
        }), ", then edit the draft down to rules you would actually enforce in review."]
      }), "\n", createVNode(_components.li, {
        children: ["Name what the project does ", createVNode(_components.em, {
          children: "not"
        }), " use, not just what it does."]
      }), "\n", createVNode(_components.li, {
        children: "List the off-limits paths: generated code, migrations, config written by tools."
      }), "\n", createVNode(_components.li, {
        children: "Put the rules that must never break into a linter too."
      }), "\n", createVNode(_components.li, {
        children: "Open a new chat after every edit, and ask Copilot to repeat the rules back."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Custom instructions are one file, ", createVNode(_components.code, {
          children: ".github/copilot-instructions.md"
        }), ", sent with every Copilot request in the repository."]
      }), "\n", createVNode(_components.li, {
        children: "Without it, Copilot picks the most common pattern it has seen, which is rarely the one your team chose."
      }), "\n", createVNode(_components.li, {
        children: "Keep it short and written as rules; every line is paid for on every request."
      }), "\n", createVNode(_components.li, {
        children: "Name what you do not use. In a stack with several popular options, that line does the most work."
      }), "\n", createVNode(_components.li, {
        children: "Instructions guide and lints enforce. Rules that must never break need both."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-second-week",
      children: "The second week"
    }), "\n", createVNode(_components.p, {
      children: "The following Monday, the new developer picks up the next ticket: show a “reorder” button on past orders. This time the instructions file is back in the clone."
    }), "\n", createVNode(_components.p, {
      children: ["Copilot’s first suggestion adds a ", createVNode(_components.code, {
        children: "ReorderRequested"
      }), " event to the orders bloc and a use case that returns ", createVNode(_components.code, {
        children: "Result<Order>"
      }), ". Nothing in ", createVNode(_components.code, {
        children: "lib/features/"
      }), " imports from ", createVNode(_components.code, {
        children: "lib/data/"
      }), ". The pull request goes up on Tuesday morning with three review comments, all about the button’s wording."]
    }), "\n", createVNode(_components.p, {
      children: "It is merged before lunch. The tech lead’s only note on the review thread: “Nothing to teach this time.”"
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

const url = "src/content/blog/github-copilot-skills/github-copilot-custom-instructions/github-copilot-custom-instructions.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/github-copilot-custom-instructions.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/github-copilot-custom-instructions/github-copilot-custom-instructions.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
