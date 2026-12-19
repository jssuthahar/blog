import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import 'clsx';

const __0___images_it_students_skill_tiers_png__ = new Proxy({"src":"/_astro/it-students-skill-tiers.Ced8I9nH.png","width":1718,"height":802,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/it-students/it-skills-newcomers-ai-era/images/it-students-skill-tiers.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/it-students/it-skills-newcomers-ai-era/images/it-students-skill-tiers.png");
							return target[name];
						}
					});

const __1___images_it_skills_by_year_png__ = new Proxy({"src":"/_astro/it-skills-by-year.CL9wFMwe.png","width":1218,"height":806,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/it-students/it-skills-newcomers-ai-era/images/it-skills-by-year.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/it-students/it-skills-newcomers-ai-era/images/it-skills-by-year.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "New to IT? The Skills That Matter in the AI Era, and the Order to Learn Them",
  "seoTitle": "IT Skills for Newcomers in the AI Era",
  "description": "Fifteen skills for anyone new to IT in the AI era, sorted into the floor, foundations, emerging skills and specialisations, with a first step for each.",
  "highlight": "New AI skills such as context engineering, agents and AI evaluation sit on top of the old foundations, not instead of them. Learn the floor first (programming, data structures, operating systems, networking), then the foundations (databases, APIs, security, cloud basics, communication), then add the emerging AI skills. Leave specialisations until a finished project tells you which one you enjoy.",
  "publishedAt": "2026-11-09T00:00:00.000Z",
  "category": "career",
  "categories": ["ai"],
  "tags": ["New to IT", "IT Skills", "AI Era", "Context Engineering", "AI Agents", "AI Evaluation"],
  "series": "new-to-ai",
  "seriesOrder": 3,
  "cover": "./images/it-skills-newcomers-ai-era-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"New to AI\" above the title \"The skills that matter\" and the line \"Two job adverts, five years apart\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: an amber box reading \"A list of languages and frameworks\", an arrow labelled \"five years later\" to a red box reading \"AI tools, review, security, judgement\", and an arrow labelled \"how to get there\" to a green box reading \"Floor, foundations, then AI skills\".",
  "draft": false,
  "faq": [{
    "q": "What skills do I need to start a career in IT in the AI era?",
    "a": "Start with programming, data structures, operating systems and networking, then databases, APIs, secure development, cloud and CI/CD basics, communication and problem-solving. Add AI literacy alongside those, and then emerging skills such as AI-assisted development, context engineering, agents and AI evaluation."
  }, {
    "q": "Which IT skills are emerging because of AI?",
    "a": "Context engineering (giving a model the right files and rules), AI-assisted software development, building AI agents with limits and approval steps, and AI evaluation (measuring how often an AI feature is right). Few graduates have these yet, so they stand out, but only on top of solid foundations."
  }, {
    "q": "What is context engineering?",
    "a": "Context engineering is giving an AI model the right information to work with: the relevant files, your project rules and examples of good output. It matters more than a clever one-line prompt, and in a repository it usually means instruction files such as AGENTS.md or Copilot custom instructions."
  }, {
    "q": "Which programming language should I learn first?",
    "a": "Learn the language your course uses, or Python if you are choosing yourself, because it is readable and used across scripting, data and AI. Add JavaScript or TypeScript when you build for the web. The concepts transfer, so the first language matters less than learning one properly."
  }, {
    "q": "Do I need maths to work in AI?",
    "a": "It depends on the role. Machine learning engineers who build and tune models need linear algebra, probability and statistics. Developers who build applications on top of existing models need much less, though basic statistics helps when you measure how often an AI feature is right."
  }, {
    "q": "Should I specialise early in IT?",
    "a": "Not usually. Build the floor and foundations first, finish and deploy at least one real project, and let that experience show you which area you enjoy. Specialisations such as architecture, data engineering or cloud-native depth are easier to choose, and to learn, once the foundations hold."
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "two-job-adverts-five-years-apart",
    "text": "Two job adverts, five years apart"
  }, {
    "depth": 2,
    "slug": "how-do-it-skills-stack-up-in-the-ai-era",
    "text": "How do IT skills stack up in the AI era?"
  }, {
    "depth": 2,
    "slug": "the-15-skills-with-a-first-step-for-each",
    "text": "The 15 skills, with a first step for each"
  }, {
    "depth": 2,
    "slug": "which-it-skills-are-emerging-because-of-ai",
    "text": "Which IT skills are emerging because of AI?"
  }, {
    "depth": 2,
    "slug": "where-to-start-by-year",
    "text": "Where to start, by year"
  }, {
    "depth": 2,
    "slug": "questions-students-ask-about-what-to-learn",
    "text": "Questions students ask about what to learn"
  }, {
    "depth": 2,
    "slug": "your-skills-checklist",
    "text": "Your skills checklist"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "back-to-the-two-adverts",
    "text": "Back to the two adverts"
  }, {
    "depth": 2,
    "slug": "sources",
    "text": "Sources"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    code: "code",
    h2: "h2",
    input: "input",
    li: "li",
    p: "p",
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
      children: "New AI skills sit on top of the old IT foundations, not instead of them. If you are new to IT, learn the floor first (programming, data structures, operating systems and networking), then the foundations (databases, APIs, security, cloud basics and communication), then add emerging AI skills such as context engineering, agents and AI evaluation. Specialise last."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.a, {
        href: "/blog/future-of-it-industry-ai-newcomers/",
        children: "Part 1"
      }), " described what IT work looks like now and ", createVNode(_components.a, {
        href: "/blog/it-students-change-how-you-learn-ai-era/",
        children: "part 2"
      }), " how to learn for it. This part is the list of what to learn, and in what order."]
    }), "\n", createVNode(_components.h2, {
      id: "two-job-adverts-five-years-apart",
      children: "Two job adverts, five years apart"
    }), "\n", createVNode(_components.p, {
      children: "Imagine two adverts for the same graduate developer role at the same company, one from five years ago and one from this year. They are illustrative, but put together from the kind of wording you will see on any job board."
    }), "\n", createVNode(_components.p, {
      children: "The older one is short. It asks for a degree, one or two named languages, a framework, “knowledge of SQL” and “good communication skills”. Mostly tools."
    }), "\n", createVNode(_components.p, {
      children: "The newer one still asks for the degree, the language and SQL. Then it adds lines the old one never had. “Experience using AI coding assistants, and reviewing their output.” “Awareness of secure development practices.” “Able to explain technical decisions to non-technical colleagues.” “Comfortable writing tests and working with CI pipelines.”"
    }), "\n", createVNode(_components.p, {
      children: "Nothing was removed. What was added is judgement: checking, securing, testing, explaining. That is the pattern behind every skill in this article."
    }), "\n", createVNode(_components.h2, {
      id: "how-do-it-skills-stack-up-in-the-ai-era",
      children: "How do IT skills stack up in the AI era?"
    }), "\n", createVNode(_components.p, {
      children: "Think of IT skills as four layers. Each layer stands on the one below it."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Four stacked layers of IT skills. At the bottom, the floor: programming, data structures and algorithms, operating systems and networking. Above it, foundations: AI literacy, APIs, databases, secure development, cloud and CI/CD basics, communication and problem-solving. Above that, emerging skills: context engineering, AI-assisted development, AI agents and AI evaluation. At the top, specialisations: architecture, data engineering, cloud-native depth and UX.",
          src: __0___images_it_students_skill_tiers_png__
        })
      }), createVNode("figcaption", {
        children: "Skip the floor and the AI skills on top have nothing to stand on."
      })]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The floor"
        }), " is not optional: programming, data structures and algorithms, operating systems and networking. It is how you tell when AI output is wrong."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Foundations"
        }), " are what every IT role now expects, and AI makes them matter more."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Emerging skills"
        }), " barely appeared in job descriptions three years ago. Few newcomers have them. That is why they stand out."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Specialisations"
        }), " are where you go deep later."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.a, {
        href: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
        children: "WEF Future of Jobs Report 2025"
      }), " lists AI and big data, networks and cybersecurity, and technological literacy among the fastest-growing skills, with analytical thinking still the most sought-after core skill. That list maps almost exactly onto the foundations and emerging layers."]
    }), "\n", createVNode(_components.h2, {
      id: "the-15-skills-with-a-first-step-for-each",
      children: "The 15 skills, with a first step for each"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "#"
          }), createVNode(_components.th, {
            children: "Skill"
          }), createVNode(_components.th, {
            children: "Layer"
          }), createVNode(_components.th, {
            children: "A good first step"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1"
          }), createVNode(_components.td, {
            children: "AI literacy and generative AI"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: "Explain tokens, context windows and hallucination to a friend in plain words"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "2"
          }), createVNode(_components.td, {
            children: "API integration and backend development"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: "Build a REST API with authentication and one external integration"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "3"
          }), createVNode(_components.td, {
            children: "Database design and management"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: "Design a schema for a real app and explain every index you add"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "4"
          }), createVNode(_components.td, {
            children: "Cybersecurity and secure development"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: ["Read the ", createVNode(_components.a, {
              href: "https://owasp.org/www-project-top-ten/",
              children: "OWASP Top 10"
            }), ", then find two of them in your own old code"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "5"
          }), createVNode(_components.td, {
            children: "Cloud computing basics"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: "Deploy one app on a free tier and write down every setting you changed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "6"
          }), createVNode(_components.td, {
            children: "DevOps, CI/CD and automation basics"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: ["Add a ", createVNode(_components.a, {
              href: "https://docs.github.com/en/actions",
              children: "GitHub Actions"
            }), " pipeline that runs your tests on every push"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "7"
          }), createVNode(_components.td, {
            children: "Communication and technical documentation"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: "Rewrite one README so a new student can run the project in ten minutes"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "8"
          }), createVNode(_components.td, {
            children: "Critical thinking and problem-solving"
          }), createVNode(_components.td, {
            children: "Foundation"
          }), createVNode(_components.td, {
            children: "Solve one problem a week by hand before asking AI, then compare"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "9"
          }), createVNode(_components.td, {
            children: "Prompt and context engineering"
          }), createVNode(_components.td, {
            children: "Emerging"
          }), createVNode(_components.td, {
            children: "Write an instructions file for your repo and compare output with and without it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "10"
          }), createVNode(_components.td, {
            children: "AI-assisted software development"
          }), createVNode(_components.td, {
            children: "Emerging"
          }), createVNode(_components.td, {
            children: "Build one feature with an assistant, then review its diff as if a classmate wrote it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "11"
          }), createVNode(_components.td, {
            children: "AI agents and agentic workflows"
          }), createVNode(_components.td, {
            children: "Emerging"
          }), createVNode(_components.td, {
            children: "Build an agent that calls one real API and asks before it changes anything"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12"
          }), createVNode(_components.td, {
            children: "AI evaluation and testing"
          }), createVNode(_components.td, {
            children: "Emerging"
          }), createVNode(_components.td, {
            children: "Write 30 test questions with expected answers for an AI feature and score it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "13"
          }), createVNode(_components.td, {
            children: "Software architecture and system design"
          }), createVNode(_components.td, {
            children: "Specialisation"
          }), createVNode(_components.td, {
            children: "Draw the architecture of an app you use daily"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "14"
          }), createVNode(_components.td, {
            children: "Data engineering and analytics"
          }), createVNode(_components.td, {
            children: "Specialisation"
          }), createVNode(_components.td, {
            children: "Build a small pipeline from a public dataset to a dashboard"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "15"
          }), createVNode(_components.td, {
            children: "Human-centred design and UX"
          }), createVNode(_components.td, {
            children: "Specialisation"
          }), createVNode(_components.td, {
            children: "Watch three people use your app without helping, and note every hesitation"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Cloud and DevOps appear twice in spirit: everyone needs the basics, and going deep on cloud-native platforms or pipelines becomes a specialisation of its own."
    }), "\n", createVNode(_components.h2, {
      id: "which-it-skills-are-emerging-because-of-ai",
      children: "Which IT skills are emerging because of AI?"
    }), "\n", createVNode(_components.p, {
      children: "Four, and they are the newest and least understood, so each gets a few lines."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Context engineering."
      }), " What a model can see matters more than how cleverly you word the request. Giving it the right files, your project’s rules and examples of good output is the skill. In a repository that means instruction files such as ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), "; the ", createVNode(_components.a, {
        href: "/blog/agents-md-complete-playbook/",
        children: "AGENTS.md playbook"
      }), " and the ", createVNode(_components.a, {
        href: "/blog/github-copilot-custom-instructions/",
        children: "guide to GitHub Copilot custom instructions"
      }), " show what goes in them."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "AI-assisted development."
      }), " Using a coding assistant such as ", createVNode(_components.a, {
        href: "https://docs.github.com/en/copilot",
        children: "GitHub Copilot"
      }), " to plan, write, test and review, with you approving every change. The skill is the approving: reading the diff as carefully as you would read a classmate’s."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "AI agents."
      }), " An agent calls tools and takes steps on its own. It can also call the wrong tool, loop, or act on bad input. The skill employers want is not “has used an agent”. It is building one with limits, logging and a human approval step where the action matters."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "AI evaluation."
      }), " A normal function returns the same answer every time. An AI feature does not. Being able to say “this summariser is right on 27 of 30 test documents, and here are the three it gets wrong” is rare in a newcomer, and it stands out."]
    }), "\n", createVNode(_components.h2, {
      id: "where-to-start-by-year",
      children: "Where to start, by year"
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "A four-stage timeline of what IT skills to focus on. First year: the floor, plus AI literacy, databases and problem-solving. Second year: APIs, security, cloud basics and documentation, plus building one feature with an AI assistant. Final year: CI/CD, two finished projects, and one emerging AI skill. Graduate or career changer: fill gaps in the floor, then show one emerging skill in one finished project.",
          src: __1___images_it_skills_by_year_png__
        })
      }), createVNode("figcaption", {
        children: "A skill a term is enough, as long as each one is finished before the next."
      })]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "First year:"
        }), " the floor, plus AI literacy, databases and problem-solving. Use AI only to review your own attempts."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Second year:"
        }), " APIs, security, cloud basics and documentation. Build one feature with an assistant and review every line of it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Final year:"
        }), " CI/CD, and two finished, deployed projects. Add one of context engineering, agents or evaluation, whichever fits those projects."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Recent graduate or career changer:"
        }), " fill the gaps in the floor first, honestly, then show one emerging skill in one finished project."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Leave specialisations until you have finished and deployed at least one real project, because choosing between architecture, data engineering, cloud-native platforms and design is far easier once you have felt which part of a real project you enjoyed and which part you kept putting off. That project will tell you which one you enjoy far better than a course description will."
    }), "\n", createVNode(_components.h2, {
      id: "questions-students-ask-about-what-to-learn",
      children: "Questions students ask about what to learn"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Which programming language should I learn first?"
      }), " The one your course uses. If you are choosing for yourself, pick Python. It is readable, and it is used for scripting, data and AI. Add JavaScript or TypeScript when you build for the web, and Java or C# if your target employers use them. Concepts carry over. The first language matters far less than learning one properly."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Do I need maths for AI?"
      }), " It depends on the job. Building and tuning models, as a machine learning engineer does, needs linear algebra, probability, statistics and some calculus. Building applications on top of existing models needs much less, although basic statistics helps when you measure how often an AI feature is right."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Should I learn AI first, or web development first?"
      }), " Web or app development, in most cases. AI features live inside applications, and you cannot add a useful AI feature to an app you cannot build. Once you can build and deploy a small app, adding an AI feature to it is the natural next step."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Is prompt engineering worth learning?"
      }), " As a skill, yes. Learn it in its fuller form, context engineering. As a job title on its own, it is rare and fading; employers expect it as part of a developer’s or analyst’s toolkit."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Are certifications worth it?"
      }), " Yes, with a condition. They help most in cloud and security, where employers recognise them. They help most when a project sits beside them that uses what the certificate covered. A certificate on its own shows you studied; the project shows you can do it."]
    }), "\n", createVNode(_components.h2, {
      id: "your-skills-checklist",
      children: "Your skills checklist"
    }), "\n", createVNode(_components.p, {
      children: "Tick a line only when you could show someone the proof: a project, a test, a write-up."
    }), "\n", createVNode(_components.ul, {
      class: "contains-task-list",
      children: ["\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I can write a program from a blank file without AI."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I can design a small database and explain every index."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I can build an API that checks who is calling it."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I can name the OWASP Top 10 risks and have found one in my own code."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I have deployed something to a cloud free tier."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I have a pipeline that runs my tests on every push."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I have written an instructions file for an AI assistant and seen the difference it makes."]
      }), "\n", createVNode(_components.li, {
        class: "task-list-item",
        children: [createVNode(_components.input, {
          type: "checkbox",
          disabled: true
        }), " I have measured an AI feature against test cases, not just tried it a few times."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "AI skills sit on top of the old foundations. The floor (programming, data structures, operating systems, networking) is not optional."
      }), "\n", createVNode(_components.li, {
        children: "The newer job adverts add judgement to the fundamentals: reviewing AI output, security, testing and explaining."
      }), "\n", createVNode(_components.li, {
        children: "The four emerging skills are context engineering, AI-assisted development, agents with limits, and AI evaluation."
      }), "\n", createVNode(_components.li, {
        children: "Learn in order: floor, foundations, one emerging skill, then a specialisation chosen from experience."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "back-to-the-two-adverts",
      children: "Back to the two adverts"
    }), "\n", createVNode(_components.p, {
      children: "Read the newer advert again and notice what it does not ask for. It does not ask for ten frameworks or a list of AI tools. It asks whether you can build, check, secure and explain."
    }), "\n", createVNode(_components.p, {
      children: "A newcomer who has the floor, most of the foundations and one emerging skill they can show in a finished project fits that advert. Not because they collected every skill on this list, but because they built them in an order that holds."
    }), "\n", createVNode(_components.h2, {
      id: "sources",
      children: "Sources"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["World Economic Forum, ", createVNode(_components.a, {
          href: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
          children: "The Future of Jobs Report 2025"
        }), ", 7 January 2025."]
      }), "\n", createVNode(_components.li, {
        children: ["OWASP, ", createVNode(_components.a, {
          href: "https://owasp.org/www-project-top-ten/",
          children: "Top 10"
        }), "."]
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

const url = "src/content/blog/it-students/it-skills-newcomers-ai-era/it-skills-newcomers-ai-era.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/it-students/it-skills-newcomers-ai-era/it-skills-newcomers-ai-era.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/it-students/it-skills-newcomers-ai-era/it-skills-newcomers-ai-era.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
