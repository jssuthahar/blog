import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_agents_md_generated_draft_vs_edited_file_png__ = new Proxy({"src":"/_astro/agents-md-generated-draft-vs-edited-file.BolL6dtz.png","width":1738,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-complete-playbook/images/agents-md-generated-draft-vs-edited-file.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-complete-playbook/images/agents-md-generated-draft-vs-edited-file.png");
							return target[name];
						}
					});

const __1___images_agents_md_anatomy_sections_png__ = new Proxy({"src":"/_astro/agents-md-anatomy-sections.CvohjA8g.png","width":1338,"height":1336,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-complete-playbook/images/agents-md-anatomy-sections.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-complete-playbook/images/agents-md-anatomy-sections.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The Complete AGENTS.md Playbook: Build AI Coding Agents That Work Like Your Best Engineer",
  "seoTitle": "The Complete AGENTS.md Playbook",
  "description": "What belongs in an AGENTS.md file (architecture, security, testing, AI rules), plus what to leave out, common mistakes and a reusable template.",
  "highlight": "A good AGENTS.md isn't a longer file, it's a more specific one. The difference between an agent that writes code like a stranger and one that writes code like it's been on your team for a year comes down to about a dozen sections, each answering one narrow question instead of vaguely covering everything.",
  "publishedAt": "2026-05-03T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "tags": ["GitHub Copilot", "AGENTS.md", "AI Coding Agents", "Enterprise", "Security", "Flutter"],
  "cover": "./images/agents-md-complete-playbook-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"GitHub Copilot, AGENTS.md\" above the title \"The complete AGENTS.md playbook\" and the line \"Generate the draft. Then write what only people know.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"/init draft, committed as-is: stack and folders, nothing else\", an arrow labelled \"no human edit\" to an amber box reading \"No business rules, no security: the parts no scan can infer\", and an arrow labelled \"one week\" to a red box reading \"A phone number in the logs, and a promo priced in a widget\".",
  "series": "agents-md-instructions",
  "seriesOrder": 3,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "Can GitHub Copilot generate AGENTS.md automatically?",
    "a": "Yes. Type /init in Copilot Chat and it does a good job on what it can see: dependencies, folder structure, patterns already consistent in the code. What it cannot see is your security policy, which of two competing patterns you want going forward, or a rule that lives only in someone's memory. Generate, then edit by hand."
  }, {
    "q": "Should I write AGENTS.md by hand or let Copilot generate it?",
    "a": "Do both, in that order. Generate first, then correct by hand. A blank file wastes the time Copilot would save you on the inferable parts. But shipping its draft as-is is risky, because it describes what your code looks like today, not what you decided it should look like. The human edit is what makes it correct."
  }, {
    "q": "How often should AGENTS.md be updated?",
    "a": "The same week a convention changes, not in some later cleanup sprint. A file that describes patterns the team abandoned months ago is worse than no file at all, because it actively steers new code toward decisions that are no longer correct."
  }, {
    "q": "Should AGENTS.md include business logic?",
    "a": "Rarely, and only as a boundary, not an explanation. 'Never charge a card before an order is confirmed' belongs in the file because it's a rule the agent must not break. The reasoning behind your pricing strategy or a roadmap doesn't. That belongs in a product doc, and putting it here makes the file harder to maintain."
  }, {
    "q": "What sections should an AGENTS.md file have?",
    "a": "At minimum: a project overview, architecture rules, the one approved state and data pattern, error handling, testing, and off-limits paths. Serious projects add security guidelines, business rules the agent must never break, and AI-specific instructions such as reuse before creating. Each section should answer one narrow question."
  }, {
    "q": "What should never go in AGENTS.md?",
    "a": "Secrets, API keys and credentials, real customer data, long explanations of why a decision was made, business strategy, and any rule that contradicts your linter or CI. The file is committed and read by every agent, so anything in it is effectively published to every tool and every future clone."
  }],
  "quiz": [{
    "q": "Copilot's /init writes an AGENTS.md draft in which every line is true. Why can it still let an agent log a customer's phone number?",
    "options": ["/init can't read Dart files", "/init drafts are always out of date", "Copilot ignores AGENTS.md", "The draft describes what the code looks like, but security rules and business rules are decisions only a person can add"],
    "answer": "D",
    "explain": "The draft gets the stack and folders right. It can't infer your security policy, which of two patterns you want going forward, or a rule that lives in someone's head. Generate first, then edit by hand.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Which of these belongs in AGENTS.md?",
    "options": ["The product roadmap, for context", "A boundary rule such as 'Never mark an order as paid without a confirmed payment gateway response'", "A test user's password, so the agent can run the app", "A long explanation of why the team chose BLoC"],
    "answer": "B",
    "explain": "Business rules belong as narrow boundaries the agent must not break. Secrets, customer data, strategy and long reasoning stay out, because the file is committed and every agent reads it.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "What does the audit in the article count to tell a useful AGENTS.md from a weak one?",
    "options": ["Total word count", "Number of code samples", "Sections, vague lines, hard rules, security mentions and runnable commands", "How many tools read it"],
    "answer": "C",
    "explain": "A useful file is made of hard rules, not descriptions. The edited file had eleven hard rules and zero vague lines, while the /init draft had two hard rules and five vague ones.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "You edit AGENTS.md in the middle of an agent session. When does the change take effect?",
    "options": ["In a new session, because the file is loaded into context at the start", "Immediately, on the next prompt", "After the next commit", "After a CI run"],
    "answer": "A",
    "explain": "The file is loaded before generation, not looked up mid-task. Start a new session so the update is actually part of what gets loaded.",
    "exam": "GH-300",
    "skill": "Understand GitHub Copilot data and architecture"
  }, {
    "q": "Why does the article say to 'pay tokens for rules, never for descriptions'?",
    "options": ["A line the agent could infer from the code costs the same tokens on every request as a hard rule, and stops nothing", "Descriptions are blocked by Copilot", "Rules are free and descriptions are billed", "Descriptions confuse the linter"],
    "answer": "A",
    "explain": "About 500 extra tokens per request bought eleven rules. A vague line costs the same and prevents no mistakes, which is why the audit counts vague lines and hard rules separately.",
    "exam": "GH-300",
    "skill": "Improve developer productivity with GitHub Copilot"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "one-week-with-a-generated-file",
    "text": "One week with a generated file"
  }, {
    "depth": 2,
    "slug": "the-audit-that-measured-the-gap",
    "text": "The audit that measured the gap"
  }, {
    "depth": 2,
    "slug": "what-agentsmd-is-and-why-you-need-it-now",
    "text": "What AGENTS.md is, and why you need it now"
  }, {
    "depth": 2,
    "slug": "readmemd-vs-agentsmd",
    "text": "README.md vs. AGENTS.md"
  }, {
    "depth": 2,
    "slug": "how-agents-actually-use-the-file",
    "text": "How agents actually use the file"
  }, {
    "depth": 2,
    "slug": "the-anatomy-of-a-well-designed-agentsmd",
    "text": "The anatomy of a well-designed AGENTS.md"
  }, {
    "depth": 3,
    "slug": "project-overview",
    "text": "Project overview"
  }, {
    "depth": 3,
    "slug": "architecture-rules",
    "text": "Architecture rules"
  }, {
    "depth": 3,
    "slug": "folder-structure",
    "text": "Folder structure"
  }, {
    "depth": 3,
    "slug": "coding-standards",
    "text": "Coding standards"
  }, {
    "depth": 3,
    "slug": "naming-conventions",
    "text": "Naming conventions"
  }, {
    "depth": 3,
    "slug": "error-handling-standards",
    "text": "Error handling standards"
  }, {
    "depth": 3,
    "slug": "security-guidelines",
    "text": "Security guidelines"
  }, {
    "depth": 3,
    "slug": "performance-expectations",
    "text": "Performance expectations"
  }, {
    "depth": 3,
    "slug": "testing-requirements",
    "text": "Testing requirements"
  }, {
    "depth": 3,
    "slug": "git-workflow",
    "text": "Git workflow"
  }, {
    "depth": 3,
    "slug": "pull-request-checklist",
    "text": "Pull request checklist"
  }, {
    "depth": 3,
    "slug": "documentation-expectations",
    "text": "Documentation expectations"
  }, {
    "depth": 3,
    "slug": "ai-specific-instructions",
    "text": "AI-specific instructions"
  }, {
    "depth": 3,
    "slug": "approved-and-forbidden-libraries",
    "text": "Approved and forbidden libraries"
  }, {
    "depth": 3,
    "slug": "business-rules-the-ai-must-never-violate",
    "text": "Business rules the AI must never violate"
  }, {
    "depth": 2,
    "slug": "things-that-should-never-go-in-the-file",
    "text": "Things that should never go in the file"
  }, {
    "depth": 2,
    "slug": "guidelines-for-a-genuinely-good-agentsmd",
    "text": "Guidelines for a genuinely good AGENTS.md"
  }, {
    "depth": 2,
    "slug": "common-mistakes-teams-make-writing-this-file",
    "text": "Common mistakes teams make writing this file"
  }, {
    "depth": 2,
    "slug": "can-copilot-generate-this-file-for-you",
    "text": "Can Copilot generate this file for you?"
  }, {
    "depth": 3,
    "slug": "if-you-let-copilot-generate-it-the-checklist",
    "text": "If you let Copilot generate it: the checklist"
  }, {
    "depth": 2,
    "slug": "keeping-it-in-sync-with-the-actual-project",
    "text": "Keeping it in sync with the actual project"
  }, {
    "depth": 2,
    "slug": "enterprise-governance-for-ai-coding-agents",
    "text": "Enterprise governance for AI coding agents"
  }, {
    "depth": 2,
    "slug": "a-complete-agentsmd-template",
    "text": "A complete AGENTS.md template"
  }, {
    "depth": 2,
    "slug": "a-worked-example-flutter-food-delivery",
    "text": "A worked example: Flutter food delivery"
  }, {
    "depth": 2,
    "slug": "dos-and-donts-condensed",
    "text": "Do’s and don’ts, condensed"
  }, {
    "depth": 2,
    "slug": "a-quick-checklist-before-you-commit-it",
    "text": "A quick checklist before you commit it"
  }, {
    "depth": 2,
    "slug": "how-efficient-is-a-good-agentsmd",
    "text": "How efficient is a good AGENTS.md?"
  }, {
    "depth": 2,
    "slug": "questions-a-tech-lead-will-ask-about-this",
    "text": "Questions a tech lead will ask about this"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "the-friday-edit",
    "text": "The Friday edit"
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
    input: "input",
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
      children: ["An AGENTS.md file is the set of rules every AI coding agent reads before it writes code in your repository. A good one is not longer than a bad one; it is more specific, and it contains the rules no tool can infer from the code. This playbook covers every section worth having, what to keep out, how far Copilot’s ", createVNode(_components.code, {
        children: "/init"
      }), " gets you, and a template to copy."]
    }), "\n", createVNode(_components.p, {
      children: ["Most AGENTS.md guides stop at “here’s what the file looks like”. That is the easy part. The hard part is what goes inside each section, and which sections earn their place at all. Why a team needs the file at all is covered in ", createVNode(_components.a, {
        href: "/blog/agents-md-pain-points-workload-savings/",
        children: "the pain points AGENTS.md removes"
      }), "; this is the how. The fastest way to see why the inside matters is a week in which a team skipped that part."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "A scenario, on a real app you can run",
      children: [createVNode(_components.p, {
        children: ["This week is a scenario played out on MSDevBuild Eats, the open-source Flutter food delivery app used across this blog. Its ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/AGENTS.md",
          children: createVNode(_components.code, {
            children: "AGENTS.md"
          })
        }), " is real, and the audit below runs against it."]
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
      })]
    }), "\n", createVNode(_components.h2, {
      id: "one-week-with-a-generated-file",
      children: "One week with a generated file"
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
            children: "Mon"
          }), createVNode(_components.td, {
            children: ["A developer runs ", createVNode(_components.code, {
              children: "/init"
            }), ", reads the draft, finds nothing obviously wrong, and commits it"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tue"
          }), createVNode(_components.td, {
            children: ["An agent builds a partner “export today’s orders” button and adds ", createVNode(_components.code, {
              children: "debugPrint(order.toJson())"
            }), " for debugging. Every order carries the customer’s name, phone number and address"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Wed"
          }), createVNode(_components.td, {
            children: "An agent adds a festival promo and calculates the discount inside the checkout widget, next to the button"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Thu"
          }), createVNode(_components.td, {
            children: ["Review catches both. The lint that forbids ", createVNode(_components.code, {
              children: "print"
            }), " does not catch ", createVNode(_components.code, {
              children: "debugPrint"
            }), ", and nothing in the file mentioned personal data or promos"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Fri"
          }), createVNode(_components.td, {
            children: "The tech lead runs the audit below and edits the file by hand"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The draft was not wrong. Everything in it was true: the stack, the folders, the packages. It simply described what the code looks like, and nothing a person had decided. The two mistakes of the week both lived in that gap."
    }), "\n", createVNode(_components.h2, {
      id: "the-audit-that-measured-the-gap",
      children: "The audit that measured the gap"
    }), "\n", createVNode(_components.p, {
      children: "A useful AGENTS.md is made of hard rules. A weak one is made of descriptions and vague advice. You can count the difference:"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "f"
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
            children: "AGENTS.md"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " \"sections:     $("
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
            children: " -c"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^## ' "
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
            children: ")\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " \"vague lines:  $("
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
            children: " -ciE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'best practice|clean code|as appropriate|where possible' "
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
            children: ")\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " \"hard rules:   $("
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
            children: " -ciE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '\\bnever\\b|\\bmust\\b|\\bdo not\\b|don.t' "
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
            children: ")\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " \"security:     $("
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
            children: " -ciE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'secret|api key|password|credential|token' "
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
            children: ")\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " \"commands:     $("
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
            children: " -cE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^\\s*(flutter|dart|npm|dotnet) ' "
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
            children: ")\""
          })]
        })]
      })
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: ["The ", createVNode(_components.code, {
              children: "/init"
            }), " draft in this scenario"]
          }), createVNode(_components.th, {
            children: "The app’s committed AGENTS.md"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Sections"
          }), createVNode(_components.td, {
            children: "6"
          }), createVNode(_components.td, {
            children: "9"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Vague lines"
          }), createVNode(_components.td, {
            children: "5"
          }), createVNode(_components.td, {
            children: "0"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Hard rules"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "11"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Security mentions"
          }), createVNode(_components.td, {
            children: "0"
          }), createVNode(_components.td, {
            children: "1"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Runnable commands"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "4"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The right-hand column is the real file, measured today. It shows what the human edit added: three sections, eleven hard rules, no vague lines. It also shows something honest: the committed file still has ", createVNode(_components.strong, {
        children: "one"
      }), " security mention, and that line is a statement that the app needs no API keys, not a rule. The export button could be written against it today. The worked example at the end of this playbook adds the missing section."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, the /init draft committed as-is, what the code looks like today: step 1, stack and folders correct, inferred from pubspec.yaml and lib; step 2, state with two patterns listed, because it saw an old Provider import; step 3, business rules none, they live in people's heads; step 4, security none, nothing about personal data in logs. The red outcome: an agent logs a customer's phone number. On the right, the same file edited by a person, what the team decided it should be: step 1, stack and folders kept, the draft got these right; step 2, state with one pattern, BLoC or Cubit, not Riverpod, not Provider; step 3, business rules written down, totals from Cart and promos via Promo; step 4, security written down, never log names, phones or addresses. The green outcome: hard rules an agent can check itself against.",
          src: __0___images_agents_md_generated_draft_vs_edited_file_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the generated draft and the edited file. The first half of each column is the same; the half that matters is the half only people can write."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "what-agentsmd-is-and-why-you-need-it-now",
      children: "What AGENTS.md is, and why you need it now"
    }), "\n", createVNode(_components.p, {
      children: "AGENTS.md is a plain-text file your AI coding agent reads automatically, before it writes anything. It describes how your project is actually built: the architecture, the conventions, the boundaries, the things a new contributor would otherwise learn the hard way."
    }), "\n", createVNode(_components.p, {
      children: "It’s not a persona. It’s not something you invoke. It’s context loaded behind the scenes, every session, the same way for every developer touching the repo."
    }), "\n", createVNode(_components.p, {
      children: "Why it matters now is pretty mechanical. Agents write a real share of new code today, and every generation is a decision. Which state pattern, which error style, which folder something belongs in. With no shared file, every one of those decisions gets made independently, by whichever session happens to be running. Multiply that across a team, or across your own sessions six months apart, and inconsistency stops being a risk. It’s the default."
    }), "\n", createVNode(_components.h2, {
      id: "readmemd-vs-agentsmd",
      children: "README.md vs. AGENTS.md"
    }), "\n", createVNode(_components.p, {
      children: "People mix these up constantly, so let’s be precise."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: "README.md"
          }), createVNode(_components.th, {
            children: "AGENTS.md"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Answers"
          }), createVNode(_components.td, {
            children: "“How do I run this?”"
          }), createVNode(_components.td, {
            children: "“How should this be built?”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Audience"
          }), createVNode(_components.td, {
            children: "Humans, mostly new contributors"
          }), createVNode(_components.td, {
            children: "AI coding agents, humans second"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Contains"
          }), createVNode(_components.td, {
            children: "Install steps, setup, deployment"
          }), createVNode(_components.td, {
            children: "Architecture, conventions, boundaries"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Read by"
          }), createVNode(_components.td, {
            children: "People, once, at the start"
          }), createVNode(_components.td, {
            children: "Agents, automatically, every session"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "An out-of-date README is an annoyance. Someone loses ten minutes finding the real install command. An out-of-date AGENTS.md is worse. It silently steers every future AI-generated feature toward the wrong pattern, for as long as it stays wrong."
    }), "\n", createVNode(_components.h2, {
      id: "how-agents-actually-use-the-file",
      children: "How agents actually use the file"
    }), "\n", createVNode(_components.p, {
      children: "The file gets loaded into context before generation. It’s not consulted mid-task like a lookup table."
    }), "\n", createVNode(_components.p, {
      children: "That has one practical consequence: everything in the file competes for the agent’s attention with your actual prompt and the code it’s looking at right now. A ten-line file with five sharp rules gets followed more reliably than a two-hundred-line file where those same five rules are buried in detail the agent has to weigh against everything else."
    }), "\n", createVNode(_components.p, {
      children: "It’s also why editing the file mid-session fixes nothing. Start a new session so the update is actually part of what gets loaded."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Layered diagram. An agent opens the repo knowing the language but nothing about this codebase, then passes down through three layers of AGENTS.md. Stack and layout gives the framework, versions, package manager and where the layers live. Conventions gives the patterns already chosen for state, errors, naming and testing. Hard rules gives constraints the agent can check itself against, including the specific thing never to do rather than generic advice, and the exact command that proves it. The result is code that reads like the rest of the repo.",
          src: __1___images_agents_md_anatomy_sections_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — what each section of the file is actually for. Specificity, not length."
      })]
    }), "\n", createVNode(_components.p, {
      children: "If you would rather see the idea first, generating and then editing the file is a short video:"
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['agents-md-generate-then-edit']
    }), "\n", createVNode(_components.h2, {
      id: "the-anatomy-of-a-well-designed-agentsmd",
      children: "The anatomy of a well-designed AGENTS.md"
    }), "\n", createVNode(_components.p, {
      children: "Here are the sections worth having, roughly in the order they matter. Not every project needs all of them. A solo side project might only want the first four. An enterprise codebase probably wants most of the list."
    }), "\n", createVNode(_components.h3, {
      id: "project-overview",
      children: "Project overview"
    }), "\n", createVNode(_components.p, {
      children: "Two or three lines: what it is, the core stack, target platforms. This exists purely to stop the agent from guessing the basics."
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "MSDevBuild Eats — a Flutter food delivery app. Flutter 3.x, Dart 3.x."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Web, Android, iOS and tablet from one codebase. Seeded in-memory demo"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "backend by default; Firebase is the optional second implementation."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["That one is lifted from my ", createVNode(_components.a, {
        href: "https://github.com/jssuthahar/food-delivery-app",
        children: "food delivery app"
      }), ", which I’ll keep using for the rest of the examples in this post so you can check every rule against real code."]
    }), "\n", createVNode(_components.h3, {
      id: "architecture-rules",
      children: "Architecture rules"
    }), "\n", createVNode(_components.p, {
      children: "Name the architecture out loud: Clean Architecture, MVVM, Feature-First, whatever’s actually in use. Say it in a way that leaves no room for a “reasonable” alternative."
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Clean Architecture, three layers, dependencies point inward only."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "lib/domain is pure Dart and imports no Flutter. Do not introduce a"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "different architectural pattern for new features, even a well-known one."
          })
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "folder-structure",
      children: "Folder structure"
    }), "\n", createVNode(_components.p, {
      children: "Show it. Don’t describe it in prose. A literal tree is faster for both humans and agents to read correctly."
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
            children: "lib/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── app/             # composition root: DI graph, router, app-wide cubits"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── core/            # shared services, errors, Result, theme, widgets"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── domain/          # pure Dart: entities, repository contracts, use cases"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── data/            # models, data sources, repository implementations"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "├── features/        # one folder per feature: bloc/ + presentation/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── cart/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   ├── orders/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "│   └── checkout/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "└── main.dart"
          })
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "coding-standards",
      children: "Coding standards"
    }), "\n", createVNode(_components.p, {
      children: ["The small, constant rules a linter won’t give you: prefer ", createVNode(_components.code, {
        children: "const"
      }), " constructors, keep functions short, avoid deeply nested conditionals. Whatever’s specific to how your team actually writes code day to day."]
    }), "\n", createVNode(_components.h3, {
      id: "naming-conventions",
      children: "Naming conventions"
    }), "\n", createVNode(_components.p, {
      children: "State the case convention per context: classes, files, variables, constants. “Follow standard conventions” means something different in every language, and it gets read differently every time."
    }), "\n", createVNode(_components.h3, {
      id: "error-handling-standards",
      children: "Error handling standards"
    }), "\n", createVNode(_components.p, {
      children: "One approach, stated plainly. This is one of the highest-impact sections in the whole file. If every feature handles failure differently, every feature also gets tested and reviewed differently."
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "API errors return a Result<T, Error> type. Never throw exceptions"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "across a repository boundary. Log unexpected errors through the"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "shared Logger service, never with print() or console.log()."
          })
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "security-guidelines",
      children: "Security guidelines"
    }), "\n", createVNode(_components.p, {
      children: "This is the section most AGENTS.md files skip, and it’s the one that costs the most when it’s missing. Say what must never happen: hardcoded secrets, credentials in client-side code, unsanitized input reaching a query. These feel obvious to you. They aren’t obvious to a model that has no view into your compliance requirements."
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Never hardcode API keys or secrets — use environment configuration."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "All user input must be validated before reaching the data layer."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Payment data never touches application logs, structured or otherwise."
          })
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "performance-expectations",
      children: "Performance expectations"
    }), "\n", createVNode(_components.p, {
      children: "Only where it’s genuinely a constraint, such as image loading strategy, pagination, list virtualization for long lists. Skip this if performance isn’t a distinguishing concern. Padding it with generic advice only weakens the sections that matter more."
    }), "\n", createVNode(_components.h3, {
      id: "testing-requirements",
      children: "Testing requirements"
    }), "\n", createVNode(_components.p, {
      children: "Name which test types apply and what triggers writing one. “Every new repository method needs a unit test” is something an agent can act on. “Write good tests” isn’t."
    }), "\n", createVNode(_components.h3, {
      id: "git-workflow",
      children: "Git workflow"
    }), "\n", createVNode(_components.p, {
      children: "Branch naming, commit message format, and whether the agent may commit directly or should only propose changes for review."
    }), "\n", createVNode(_components.h3, {
      id: "pull-request-checklist",
      children: "Pull request checklist"
    }), "\n", createVNode(_components.p, {
      children: "If your team has one, put it here. It gives the agent something concrete to check itself against before handing back a finished feature."
    }), "\n", createVNode(_components.h3, {
      id: "documentation-expectations",
      children: "Documentation expectations"
    }), "\n", createVNode(_components.p, {
      children: "Whether new public functions need doc comments, whether a new feature needs an entry in an internal docs folder. Often skipped, rarely enforced unless it’s written somewhere the agent reads."
    }), "\n", createVNode(_components.h3, {
      id: "ai-specific-instructions",
      children: "AI-specific instructions"
    }), "\n", createVNode(_components.p, {
      children: "This section does the most actual work, so it’s worth its own explanation. Generic coding standards apply to humans and agents alike. This section is specifically about agent behavior:"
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
            children: " Reuse existing components and services before creating new ones"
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
            children: " Never duplicate business logic already implemented elsewhere"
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
            children: " Do not introduce a new package or dependency without flagging it explicitly"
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
            children: " Do not modify generated code (build_runner, protobuf, etc.)"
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
            children: " When two valid approaches exist, prefer the one already used in this codebase"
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
            children: " Prefer consistency with existing code over a \"better\" alternative pattern"
          })]
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "approved-and-forbidden-libraries",
      children: "Approved and forbidden libraries"
    }), "\n", createVNode(_components.p, {
      children: "Name what’s already in use, and explicitly rule out the common alternatives an agent might otherwise reach for. “Use BLoC” is good. “Use BLoC, not Riverpod or Provider” closes the door the first version leaves open."
    }), "\n", createVNode(_components.h3, {
      id: "business-rules-the-ai-must-never-violate",
      children: "Business rules the AI must never violate"
    }), "\n", createVNode(_components.p, {
      children: "Narrow, boundary-only. Not an explanation of your business. A hard constraint the agent respects no matter how a prompt is worded."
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
            children: " Never mark an order as paid without a confirmed payment gateway response"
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
            children: " Never expose a user's full payment details in logs, responses, or error messages"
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
            children: " Refund logic must always go through the RefundService, never a direct database write"
          })]
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "things-that-should-never-go-in-the-file",
      children: "Things that should never go in the file"
    }), "\n", createVNode(_components.p, {
      children: "Worth stating as clearly as what belongs, because the failure mode here is different. This isn’t a weaker file. It’s a liability."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Keep out"
          }), createVNode(_components.th, {
            children: "Why"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Actual secrets, API keys, credentials"
          }), createVNode(_components.td, {
            children: "The file usually ends up in version control history permanently"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Detailed business strategy, roadmap, pricing rationale"
          }), createVNode(_components.td, {
            children: "Not a coding instruction, and it’s context most AI providers don’t need"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Personally identifiable information, real customer data"
          }), createVNode(_components.td, {
            children: "No reason for it to exist in a repo-level instructions file at all"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Long prose explaining ", createVNode(_components.em, {
              children: "why"
            }), " a decision was made"]
          }), createVNode(_components.td, {
            children: "Slows the agent down parsing for the actual rule — put reasoning in a design doc, the rule here"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Instructions that contradict your linter or CI config"
          }), createVNode(_components.td, {
            children: "Creates a standing conflict the agent can’t resolve either way"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "guidelines-for-a-genuinely-good-agentsmd",
      children: "Guidelines for a genuinely good AGENTS.md"
    }), "\n", createVNode(_components.p, {
      children: "If you remember nothing else, remember these. They’re the habits that separate a file that works from one that just exists."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Be specific enough that a violation would be obvious in review."
        }), " If a rule is vague enough that you can’t tell whether code broke it, the agent can’t either."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "One rule per line, one idea per rule."
        }), " Long compound sentences hide the actual instruction. Short bullets get followed."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Name one approved pattern, not a menu."
        }), " “Use BLoC for state” beats “we generally use BLoC but Riverpod is fine too.” The second one is permission to be inconsistent."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Write rules as constraints, not preferences."
        }), " “Never throw across a repository boundary” lands harder than “try to avoid throwing across boundaries.”"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Keep it short on purpose."
        }), " Every line competes for attention. If a section isn’t earning its place, cut it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Only write down what you’ve actually decided."
        }), " Don’t use the file to quietly win an architecture debate the team never had. That surfaces fast in review and it poisons trust in the rest of the file."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Test it."
        }), " Open a fresh agent session, ask it to describe your stack and conventions back to you. If it gets them wrong, the file is wrong."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Treat it like code, not docs."
        }), " Same PR, same review, same git history. More on this below."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "common-mistakes-teams-make-writing-this-file",
      children: "Common mistakes teams make writing this file"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Treating specificity as optional."
      }), " “Follow good practice” and “write clean code” show up constantly and mean almost nothing; what counts as good differs by team, by language, and sometimes by which senior engineer you ask. Every vague line is a line the agent has to interpret, and it’ll interpret it differently in different sessions."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Writing it once and calling it done."
      }), " A file describing last year’s architecture actively misdirects new code toward decisions that already got reversed."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Scope creep."
      }), " The file grows to cover onboarding, culture, meeting notes, roadmap context, because once someone’s already editing it, everything nearby feels like it belongs. It doesn’t. If a line isn’t a coding rule or a boundary, it’s probably in the wrong document."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Rules that sound official but were never agreed on."
      }), " It’s tempting to use the file to settle an architecture debate no one actually settled. That surfaces fast in review, and it undermines the whole file once one section turns out to be somebody’s personal preference dressed up as policy."]
    }), "\n", createVNode(_components.h2, {
      id: "can-copilot-generate-this-file-for-you",
      children: "Can Copilot generate this file for you?"
    }), "\n", createVNode(_components.p, {
      children: "Yes, partly. And “partly” is the whole answer, so it’s worth being precise about the line."
    }), "\n", createVNode(_components.p, {
      children: ["Type ", createVNode(_components.code, {
        children: "/init"
      }), " in Copilot Chat and it scans the repo and drafts a file from what it finds. It’s genuinely good at the inferable parts: your dependencies, an existing consistent folder structure, a pattern that’s already used uniformly across the code. (Same trick works for ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "Copilot’s own custom instructions file"
      }), ", the smaller, Copilot-specific cousin of this one.)"]
    }), "\n", createVNode(_components.p, {
      children: "What it can’t know:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Your security policy and any compliance rules specific to your industry"
      }), "\n", createVNode(_components.li, {
        children: "Which of two competing patterns already in your code is the one you actually want going forward"
      }), "\n", createVNode(_components.li, {
        children: "Business rules that live only in someone’s head or an old Slack thread"
      }), "\n", createVNode(_components.li, {
        children: "Which conventions are deliberate versus just what happened to get typed first"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["So the honest answer to “should I generate it or write it by hand?” is ", createVNode(_components.strong, {
        children: "both"
      }), ": generate first, then correct by hand. A blank file wastes the time Copilot would save you on the boring parts. But shipping Copilot’s draft untouched is risky, because it describes what your code looks like today, not what you’ve decided it should look like. The draft is a first pass. The human edit is what makes it correct."]
    }), "\n", createVNode(_components.h3, {
      id: "if-you-let-copilot-generate-it-the-checklist",
      children: "If you let Copilot generate it: the checklist"
    }), "\n", createVNode(_components.p, {
      children: "Run through every one of these before you commit the generated file. This is where the “human edit” actually happens:"
    }), "\n", createVNode(_components.ul, {
      class: "contains-task-list",
      children: ["\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Read every line."
        }), " Don’t trust it because it’s plausible. Plausible is exactly the failure mode."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Check which pattern it picked."
        }), " If your code has both BLoC and a leftover Provider import, Copilot may document both, or whichever it saw first. Name the one you’re standardizing on."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Add the security section."
        }), " Copilot almost never infers this. Write your real constraints: secrets handling, input validation, what must never be logged."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Add business rules by hand."
        }), " These live nowhere in the code, so Copilot cannot invent them. If you don’t add them, they don’t exist."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Delete the filler."
        }), " Generated drafts pad with generic “write clean code” advice. Cut anything that isn’t specific enough to catch a violation in review."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Confirm no secrets or real data got scooped up."
        }), " If the scan pulled an example key or a real endpoint into the draft, remove it now, before it’s in git history forever."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Resolve conflicts with your linter and CI."
        }), " Anything the draft says that fights your existing config becomes a standing argument the agent can’t win. Reconcile them."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Name owners and off-limits folders."
        }), " Add who owns the file and which folders (generated code, migrations) the agent must never touch."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " ", createVNode(_components.strong, {
          children: "Test it on a fresh session."
        }), " Ask a clean agent to describe the stack and conventions back. If it’s wrong, the file is wrong. Fix it before you rely on it."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Do that, and you’ve kept the time Copilot saved you without inheriting the risk of trusting a draft blind."
    }), "\n", createVNode(_components.h2, {
      id: "keeping-it-in-sync-with-the-actual-project",
      children: "Keeping it in sync with the actual project"
    }), "\n", createVNode(_components.p, {
      children: ["The practical version: treat AGENTS.md edits like code changes, not documentation edits. Same PR, same review. Ideally a lightweight rule: any PR that changes a core pattern (swapping a library, moving folders) updates the file in the ", createVNode(_components.em, {
        children: "same"
      }), " PR, not later. “Later” is where these files go stale."]
    }), "\n", createVNode(_components.h2, {
      id: "enterprise-governance-for-ai-coding-agents",
      children: "Enterprise governance for AI coding agents"
    }), "\n", createVNode(_components.p, {
      children: "At team scale, a few extra habits matter beyond writing the file well:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Ownership."
        }), " Someone specific owns the root file, usually whoever owns architecture decisions. Nested, squad-specific files can be owned by that squad, with the root file as the shared baseline."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Review, not unilateral edits."
        }), " Changes go through the same review as code, precisely because a quiet edit here changes behavior for every developer’s agent sessions at once, not just the editor’s."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Version history."
        }), " It’s just a file in the repo, so ", createVNode(_components.code, {
          children: "git blame"
        }), " already gives you an audit trail. Use it. When a rule changes, the commit message should say why."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Pair it with human onboarding."
        }), " AGENTS.md complements onboarding, it doesn’t replace it. It answers “how do I write code that fits,” not “why do we do things this way.” Pair it with whatever your team already does for the second question."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "a-complete-agentsmd-template",
      children: "A complete AGENTS.md template"
    }), "\n", createVNode(_components.p, {
      children: "Everything above, assembled into one file. Delete whatever doesn’t apply; most projects won’t need all of it."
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
            children: "# AGENTS.md"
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
            children: "## Project Overview"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[App name]. [Core stack]. ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Platforms"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]. ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Backend"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]."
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
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[Named pattern]. [One line on how features are organized.]"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Do not introduce a different architectural pattern for new features."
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
            children: "## Folder Structure"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[Literal tree of your actual structure]"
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
            children: "## Coding Standards"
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
            children: " ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Rule"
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
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Rule"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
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
            children: "## Naming Conventions"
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
            children: " Classes: ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "convention"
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
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Files: ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "convention"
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
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Constants: ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "convention"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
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
            children: "## Error Handling"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[One approach, stated as a rule, not a suggestion.]"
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
            children: "## Security Guidelines"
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
            children: " Never hardcode secrets or credentials"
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
            children: " [Project-specific security rule]"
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
            children: " [Project-specific security rule]"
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
            children: "## Performance Expectations"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[Only if genuinely a constraint for this project]"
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
            children: "## Testing Requirements"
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
            children: " [Test type]: [when it's required]"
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
            children: "## Git Workflow"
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
            children: " Branch naming: ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "convention"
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
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " Commit format: ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "convention"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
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
            children: "## Pull Request Checklist"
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
            children: " [ ] ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Item"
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
              color: "#E36209",
              "--shiki-dark": "#F69D50"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " [ ] ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Item"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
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
            children: "## Documentation Expectations"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[What needs doc comments, what needs a docs entry]"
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
            children: "## AI-Specific Instructions"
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
            children: " Reuse existing components before creating new ones"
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
            children: " Never duplicate business logic"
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
            children: " Do not introduce new dependencies without flagging it"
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
            children: " Do not modify generated code"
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
            children: " Prefer consistency with existing code over a \"better\" alternative"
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
            children: "## Approved Libraries"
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
            children: " ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "Library"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]: use for ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-light-text-decoration": "underline",
              "--shiki-dark": "#96D0FF",
              "--shiki-dark-text-decoration": "inherit"
            },
            children: "purpose"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Do not use: [explicitly ruled-out alternatives]"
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
            children: "## Business Rules (Hard Constraints)"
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
            children: " [Rule the AI must never violate]"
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
            children: " [Rule the AI must never violate]"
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
            children: "## Off-Limits"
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
            children: " [Folder/file the AI should never modify]"
          })]
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "a-worked-example-flutter-food-delivery",
      children: "A worked example: Flutter food delivery"
    }), "\n", createVNode(_components.p, {
      children: ["To make this concrete, here’s a chunk of the ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " from my ", createVNode(_components.a, {
        href: "https://github.com/jssuthahar/food-delivery-app",
        children: "food delivery app"
      }), ". Not an illustration: this is the committed file, and you can open the code behind every rule in it:"]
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
            children: "## Architecture"
          })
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
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "lib/domain (pure Dart — no package:flutter import), lib/data,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "lib/features/<feature>. Nothing in lib/features imports from lib/data."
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
            children: "## State management"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "BLoC / Cubit. Not Riverpod, not Provider, not setState."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Blocs are NOT registered in get_it — they resolve their use cases from"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "it and are created by BlocProvider at the screen that owns them."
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
            children: "## Error Handling"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Result<T> from every repository and use case. Never throw across a"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "repository boundary. Data sources throw AppException; repositories"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "translate to a Failure through mapErrorToFailure, in exactly one place."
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
            children: "## Business Rules (Hard Constraints)"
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
            children: " Order totals are recomputed from the Cart entity when the order is"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  created. Never trust a total posted from the checkout screen."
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
            children: " PlaceOrder creates the order AND clears the cart."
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
            children: " OrderStatus owns its own state machine. The partner's advance button,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  the customer timeline and the rider job card read that one definition."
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
            children: " Adding a dish from a second restaurant emits a pendingConflict state."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  Never silently replace the basket."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The audit found the gap this file still has. Here is the security section it should gain, written the same way:"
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
            children: "## Security (hard constraints)"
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
            children: " Never log an Order, User or Address object, or any field from them:"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  names, phone numbers, delivery addresses. Log ids only."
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
            children: " debugPrint counts as logging. So does an exception message built"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  from those fields."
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
            children: " Never commit a real Firebase project config, API key or test password."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  lib/firebase_options.dart is generated and stays out of review diffs."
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
            children: " Demo accounts use @msdevbuild.com addresses only. Never seed a real"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  customer's details, even in local data."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Tuesday’s export button breaks the first two lines of that section, which is exactly why they need to exist."
    }), "\n", createVNode(_components.p, {
      children: ["Notice how specific these are. None of them say “write secure code.” Every line is something an agent can actually check itself against, and several of them, like the ", createVNode(_components.code, {
        children: "get_it"
      }), " rule, are things no agent could ever infer by reading the code."]
    }), "\n", createVNode(_components.p, {
      children: ["That last one is worth pausing on. ", createVNode(_components.code, {
        children: "get_it"
      }), " is in the dependency list and blocs are in every feature folder, so the obvious conclusion is to register the blocs too. It’s wrong, and an agent finds that out only if you write it down. If you want to see whether the rules held, the app is running as a ", createVNode(_components.a, {
        href: "https://jssuthahar.github.io/food-delivery-app/",
        children: "live web build"
      }), " (", createVNode(_components.code, {
        children: "customer@msdevbuild.com"
      }), " / ", createVNode(_components.code, {
        children: "demo1234"
      }), ") and an ", createVNode(_components.a, {
        href: "https://appdistribution.firebase.dev/i/00432c5aa60de58b",
        children: "Android build"
      }), " from the same codebase."]
    }), "\n", createVNode(_components.h2, {
      id: "dos-and-donts-condensed",
      children: "Do’s and don’ts, condensed"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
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
            children: "Write rules as explicit constraints an agent can check itself against"
          }), createVNode(_components.td, {
            children: "Write vague guidance like “write clean code”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Name exactly one approved pattern for state and data"
          }), createVNode(_components.td, {
            children: "Offer a menu of “any of these is fine” options"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Keep every section short — cut anything not earning its place"
          }), createVNode(_components.td, {
            children: "Let the file swell to onboarding, culture, and roadmap notes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Update the file in the same PR that changes the pattern it describes"
          }), createVNode(_components.td, {
            children: "Let it drift for a “cleanup sprint” that never comes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Keep business-rule sections narrow — boundaries only"
          }), createVNode(_components.td, {
            children: "Explain business strategy or reasoning at length"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Review changes to this file like code"
          }), createVNode(_components.td, {
            children: "Let one person quietly edit shared rules unreviewed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Generate a first draft with Copilot, then fill in what only a human knows"
          }), createVNode(_components.td, {
            children: "Trust a generated draft without checking which pattern it picked"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Write down only what the team actually decided"
          }), createVNode(_components.td, {
            children: "Use the file to settle a debate no one agreed to settle"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "a-quick-checklist-before-you-commit-it",
      children: "A quick checklist before you commit it"
    }), "\n", createVNode(_components.ul, {
      class: "contains-task-list",
      children: ["\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Every rule is specific enough that a violation would be obvious in review"]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " The security section exists and names actual constraints, not generalities"]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Exactly one approved pattern is named for state and data, not several options"]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " No secrets, credentials, or real customer data anywhere in the file"]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Off-limits folders (generated code, migrations) are listed explicitly"]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " Someone specific owns updates, and changes go through review"]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " You tested it: a fresh agent session asked to describe the stack back gets it right"]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "how-efficient-is-a-good-agentsmd",
      children: "How efficient is a good AGENTS.md?"
    }), "\n", createVNode(_components.p, {
      children: "The file costs a fixed amount on every agent request. Every hard rule in it removes one class of mistake from every future request. That trade is what makes specificity cheap and vagueness expensive."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {}), createVNode(_components.th, {
            children: ["The ", createVNode(_components.code, {
              children: "/init"
            }), " draft"]
          }), createVNode(_components.th, {
            children: "The edited file"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Size"
          }), createVNode(_components.td, {
            children: "about 60 lines"
          }), createVNode(_components.td, {
            children: "108 lines, 4,548 characters"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Cost per agent request"
          }), createVNode(_components.td, {
            children: "roughly 600 tokens"
          }), createVNode(_components.td, {
            children: "roughly 1,100 tokens"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Hard rules an agent can check"
          }), createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "11, plus 4 security rules once added"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Mistakes of the scenario week it would have stopped"
          }), createVNode(_components.td, {
            children: "0 of 2"
          }), createVNode(_components.td, {
            children: "2 of 2"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "About 500 extra tokens per request bought eleven rules. A vague line costs the same tokens as a hard rule and stops nothing, which is why the audit counts them separately."
    }), "\n", createVNode(_components.p, {
      children: ["The rule underneath: ", createVNode(_components.strong, {
        children: "pay tokens for rules, never for descriptions"
      }), ". A line the agent could have inferred from the code is a line you pay for on every request and get nothing back."]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: ["“Can’t we just ship the ", createVNode(_components.code, {
            children: "/init"
          }), " output?”"]
        }), " Ship it as a first commit, then edit it the same week. It gets the stack right and the decisions wrong."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why a security section? We have a linter.”"
        }), " The linter catches ", createVNode(_components.code, {
          children: "print"
        }), ", not ", createVNode(_components.code, {
          children: "debugPrint"
        }), " of an order. The file is where “never log personal data” lives in words an agent reads before it writes."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How long should it be?”"
        }), " As long as the hard rules need and no longer. The audit’s “vague lines” count should be zero."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Who owns it?”"
        }), " Whoever owns the architecture. Changes go through review, because one edit changes every agent session on the team."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know it works?”"
        }), " Run the audit, then open a fresh agent session and ask it to list the rules back. Both should match what you intended."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "The difference between a useless AGENTS.md and an effective one is specificity, not length."
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.code, {
          children: "/init"
        }), " writes the half that describes the code. The half that decides, business rules and security, only a person can write."]
      }), "\n", createVNode(_components.li, {
        children: "Security, business-rule boundaries and AI-specific instructions are the sections most files skip and most projects need."
      }), "\n", createVNode(_components.li, {
        children: "Never put secrets, real customer data or long reasoning in the file. Keep it to rules and boundaries."
      }), "\n", createVNode(_components.li, {
        children: "Audit the file: count sections, vague lines, hard rules and security rules, and update it in the same pull request that changes a pattern."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-friday-edit",
      children: "The Friday edit"
    }), "\n", createVNode(_components.p, {
      children: "On Friday the tech lead spends forty minutes on the file. The Provider line goes. The business rules go in, word for word from what the team already knew. The security section goes in, the one shown in the worked example above."
    }), "\n", createVNode(_components.p, {
      children: ["The following Tuesday, an agent builds the rider’s “today’s deliveries” export. It logs the order ids and nothing else. The Wednesday promo change goes through ", createVNode(_components.code, {
        children: "Promo.discountFor"
      }), ". The audit reads nine sections, zero vague lines, fifteen hard rules, four security rules."]
    }), "\n", createVNode(_components.p, {
      children: "Neither mistake from the week before appears in review. Nobody had to remember to catch them."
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

const url = "src/content/blog/github-copilot-skills/agents-md-complete-playbook/agents-md-complete-playbook.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-complete-playbook/agents-md-complete-playbook.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/github-copilot-skills/agents-md-complete-playbook/agents-md-complete-playbook.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
