import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_ship_agents_pipeline_owner_vs_four_agents_png__ = new Proxy({"src":"/_astro/ai-ship-agents-pipeline-owner-vs-four-agents.C5ZbvSHC.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/images/ai-ship-agents-pipeline-owner-vs-four-agents.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/images/ai-ship-agents-pipeline-owner-vs-four-agents.png");
							return target[name];
						}
					});

const __1___images_ai_monitoring_agent_incident_questions_first_png__ = new Proxy({"src":"/_astro/ai-monitoring-agent-incident-questions-first.D8_B8R_8.png","width":1018,"height":978,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/images/ai-monitoring-agent-incident-questions-first.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/images/ai-monitoring-agent-incident-questions-first.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "AI Agents for DevOps, Release, Monitoring and Analytics",
  "seoTitle": "AI DevOps and Release Agents",
  "description": "The four AI agents that ship software and keep it watched (DevOps, release management, monitoring and analytics) with working prompts and hooks.",
  "highlight": "Finishing the code and shipping the software are separate events. A DevOps agent makes the backend and signing of every build explicit, a release agent writes notes from requirements instead of commit messages, a monitoring agent lists the incident questions before the incident, and an analytics agent writes the event spec before the first event ships.",
  "publishedAt": "2026-09-25T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "devops",
  "tags": ["AI Coding Agents", "GitHub Copilot", "DevOps", "GitHub Actions", "Release Management", "Monitoring", "Analytics", "Flutter", "Firebase"],
  "series": "ai-agent-team",
  "seriesOrder": 5,
  "cover": "./images/ai-agents-devops-release-monitoring-analytics-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"Code complete is not shipped\" and the line \"DevOps, release, monitoring and analytics agents.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"The build works on a laptop, nobody owns the pipeline\", an arrow labelled \"it ships\" to an amber box reading \"Which backend? Which notes? No crash report, three event names\", and an arrow labelled \"the fix\" to a green box reading \"Four agents decide first, shipped, and watched\".",
  "draft": true,
  "faq": [{
    "q": "What should a DevOps agent produce that a developer would not?",
    "a": "The environment separation. A developer writes the build that works; a DevOps agent asks which backend, which signing key and which config each build uses, and makes the wrong combination impossible to build by accident, from a laptop or from CI."
  }, {
    "q": "Can an AI agent write release notes automatically?",
    "a": "It can draft them from merged pull requests, but notes generated from commit messages read like a diff. Give the agent the requirements files as well, so the notes describe what a user can now do rather than which files changed."
  }, {
    "q": "What is the real deliverable of a monitoring agent?",
    "a": "The list of questions you will want answered at two in the morning, written before the incident. Dashboards and alerts follow from that list. Instrumentation decided during an outage is instrumentation for the last outage."
  }, {
    "q": "Why do analytics events need a specification file?",
    "a": "Because event names drift within weeks: order_placed, OrderComplete and purchase all end up in the same product. Bad data cannot be fixed after it is collected, so the taxonomy has to exist before the first event ships, and a hook should refuse undefined events."
  }, {
    "q": "Do small teams need a separate release management agent?",
    "a": "Not at first. On a small team the DevOps agent can own versioning and the changelog. Split release management out when you have staged rollouts, more than one store, or anyone outside the team asking what changed."
  }, {
    "q": "How do you know which backend a Flutter build talks to?",
    "a": "Make it a build input instead of a code default. Pass it with --dart-define, fail the build if it is missing for a release, and show it on an About screen. Then anyone holding the APK can answer the question without reading the code."
  }],
  "quiz": [{
    "q": "Nobody can tell from an APK which backend it talks to. What does the DevOps agent recommend?",
    "options": ["Add a comment in the code", "Use a different app icon per backend", "Read BACKEND with String.fromEnvironment, pass it with --dart-define, fail a release build without it, and show it on the About screen", "Ask testers to check network logs"],
    "answer": "C",
    "explain": "The backend was a constructor default, invisible in the installed app. Making it a build input lets anyone holding the APK answer the question without reading the code.",
    "exam": "AZ-400",
    "skill": "Design and implement build and release pipelines"
  }, {
    "q": "Tester release notes read 'fix: null check in order repository'. How does the release agent fix that?",
    "options": ["It uses longer commit messages", "It writes notes from the merged PRs plus the requirements files, describing what a user can now do", "It removes release notes", "It copies the diff into the notes"],
    "answer": "B",
    "explain": "Notes generated from commit messages read like a diff. Give the generator the intent as well as the change, and always include the rollback step.",
    "exam": "AZ-400",
    "skill": "Design and implement build and release pipelines"
  }, {
    "q": "What is the real deliverable of the monitoring agent?",
    "options": ["A dashboard with every metric", "A crash reporting SDK", "A weekly uptime email", "The list of questions you'll want answered at 2am, written before the incident"],
    "answer": "D",
    "explain": "Dashboards and alerts follow from the questions. Instrumentation decided during an outage is instrumentation for the last outage. The first question, 'which build, which backend?', depends on the DevOps fix.",
    "exam": "AZ-400",
    "skill": "Implement an instrumentation strategy"
  }, {
    "q": "Why does the analytics agent write analytics/events.yaml before the first event ships?",
    "options": ["The SDK requires a YAML file", "Event names drift within weeks, bad data can't be fixed after collection, and a hook can refuse events the spec doesn't name", "To reduce app size", "To make events load faster"],
    "answer": "B",
    "explain": "Without a spec, order_placed, OrderComplete and purchase all end up in the same product. The app defines 14 events before any SDK is wired in.",
    "exam": "AZ-400",
    "skill": "Implement an instrumentation strategy"
  }, {
    "q": "What does the DevOps pre-commit hook block from entering the repository?",
    "options": ["google-services.json, GoogleService-Info.plist, keystores and service account JSON files", "Any file over 1 MB", "All YAML files", "Changes to pubspec.yaml"],
    "answer": "A",
    "explain": "Credentials and platform config belong in repository secrets, not git history. The Android workflow decodes the keystore from ANDROID_KEYSTORE_BASE64 and other repository secrets.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "from-code-complete-to-shipped-with-nobody-owning-it",
    "text": "From code-complete to shipped, with nobody owning it"
  }, {
    "depth": 2,
    "slug": "the-command-that-shows-what-a-build-cannot-tell-you",
    "text": "The command that shows what a build cannot tell you"
  }, {
    "depth": 2,
    "slug": "the-devops-agent",
    "text": "The DevOps Agent"
  }, {
    "depth": 2,
    "slug": "the-release-management-agent",
    "text": "The Release Management Agent"
  }, {
    "depth": 2,
    "slug": "the-monitoring-and-observability-agent",
    "text": "The Monitoring and Observability Agent"
  }, {
    "depth": 2,
    "slug": "the-analytics-agent",
    "text": "The Analytics Agent"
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
    "slug": "the-next-release",
    "text": "The next release"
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
      children: "Finishing the code and shipping the software are separate events, and the gap between them does not shrink when coding gets faster. Four agents close it. A DevOps agent makes the backend and signing of every build explicit. A release agent writes notes from requirements instead of commit messages. A monitoring agent writes the incident questions before the incident. An analytics agent writes the event spec before the first event ships."
    }), "\n", createVNode(_components.p, {
      children: "Picture three weeks before launch. A developer sends a build to a reviewer. It installs and it works. Nobody can say, from the APK alone, which backend it is talking to."
    }), "\n", createVNode(_components.p, {
      children: ["The code was finished in ", createVNode(_components.a, {
        href: "/blog/ai-coding-agent-team-software-project/",
        children: "week nine"
      }), ". The software is nowhere near shipped."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Four agents against two real pipelines",
      children: createVNode(_components.p, {
        children: [createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), " ships two ways from one commit: ", createVNode(_components.a, {
          href: "https://jssuthahar.github.io/food-delivery-app/",
          children: "GitHub Pages"
        }), " for web and ", createVNode(_components.a, {
          href: "https://appdistribution.firebase.dev/i/00432c5aa60de58b",
          children: "Firebase App Distribution"
        }), " for Android. The four agent prompts are committed in the ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app",
          children: "repository"
        }), " as ", createVNode(_components.code, {
          children: ".ai/prompts/devops.md"
        }), ", ", createVNode(_components.code, {
          children: "release.md"
        }), ", ", createVNode(_components.code, {
          children: "monitoring.md"
        }), " and ", createVNode(_components.code, {
          children: "analytics.md"
        }), ", and the analytics spec they produced is ", createVNode(_components.code, {
          children: "analytics/events.yaml"
        }), "."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "from-code-complete-to-shipped-with-nobody-owning-it",
      children: "From code-complete to shipped, with nobody owning it"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Week"
          }), createVNode(_components.th, {
            children: "What happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "10"
          }), createVNode(_components.td, {
            children: "A reviewer build goes out. Nobody can say which backend it uses"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "11"
          }), createVNode(_components.td, {
            children: "Testers receive a build whose release notes read “fix: null check in order repository”"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "12"
          }), createVNode(_components.td, {
            children: "Launch. A crash on one Android version closes the app at start-up. No crash reporting is wired up, so nobody knows"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "15"
          }), createVNode(_components.td, {
            children: "A support message mentions the crash in passing. Three weeks of those users are gone"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "16"
          }), createVNode(_components.td, {
            children: "Product asks for the order funnel. Events exist in two screens, under three names"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Not one of those weeks is a feature. Each is a decision that was never made because it was nobody’s job."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-shows-what-a-build-cannot-tell-you",
      children: "The command that shows what a build cannot tell you"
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
            children: "grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -n"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"this.backend\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/core/config/app_config.dart"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " -n"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"NOTES="
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\"\\$"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "(git log\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .github/workflows/android-distribute.yml"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " -nE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"crashlytics|sentry\""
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
            children: " ||"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"no crash reporting\""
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
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "17:    this.backend = Backend.demo,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "97:            NOTES=\"$(git log -1 --pretty=format:'%s')\""
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "no crash reporting"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Three real gaps in MSDevBuild Eats, each one a decision rather than a bug:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The backend is a constructor default."
        }), " ", createVNode(_components.code, {
          children: "AppConfig"
        }), " picks ", createVNode(_components.code, {
          children: "Backend.demo"
        }), " unless code says otherwise. No flavour, no build flag, nothing visible in the installed app. A build that talks to Firebase and one that runs the offline demo look identical."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Tester release notes fall back to the last commit subject."
        }), " When nobody types notes into the Android distribute workflow, testers get ", createVNode(_components.code, {
          children: "git log -1"
        }), ", which is a description of a diff."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "There is no crash reporting."
        }), " Nothing is wired up, so when the monitoring agent runs against this app, its list of questions it cannot answer today is most of its output."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The fourth, analytics, is the one MSDevBuild Eats got right early: ", createVNode(_components.code, {
        children: "analytics/events.yaml"
      }), " defines 14 events before any SDK is wired in, and a pre-commit check refuses any event the spec does not name."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, nobody owns the pipeline, so the build works and it ships: the backend is chosen by a code default, so the APK cannot say which it uses; tester notes are the last commit subject from git log -1; there is no crash reporting in pubspec.yaml, so a crash on launch is silent; events are named on the day, order_placed, OrderComplete and purchase. The red outcome: shipped, and blind. On the right, four agents before the first release, each deciding before it ships: DevOps sets the backend per build with --dart-define and shows it in About; release writes notes from requirements with a pre-push check on tag, version and CHANGELOG; monitoring writes incident questions first, with a pre-commit check against empty catch blocks; analytics writes events.yaml first, 14 events with one name per action. The green outcome: shipped, and watched.",
          src: __0___images_ai_ship_agents_pipeline_owner_vs_four_agents_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same release, with nobody owning the pipeline and with four agents deciding first."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-ship-agents-code-complete-not-shipped']
    }), "\n", createVNode(_components.h2, {
      id: "the-devops-agent",
      children: "The DevOps Agent"
    }), "\n", createVNode(_components.p, {
      children: "A DevOps agent’s contribution is not the workflow file. Copilot writes a passable GitHub Actions workflow with very little help. Its job is the questions that turn a build into a pipeline: which backend, which config, which key, which secret store, and what makes the wrong combination impossible rather than merely unlikely."
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats already does the signing part properly: the Android workflow decodes the keystore from ", createVNode(_components.code, {
        children: "ANDROID_KEYSTORE_BASE64"
      }), " and three other repository secrets, and ", createVNode(_components.code, {
        children: ".gitignore"
      }), " keeps ", createVNode(_components.code, {
        children: "google-services.json"
      }), ", ", createVNode(_components.code, {
        children: "*.jks"
      }), " and ", createVNode(_components.code, {
        children: "*.keystore"
      }), " out of git. What it does not do yet is make the backend a build input."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the platforms, the environments, an honest inventory of every secret and where it lives today, and the constraint that hurts."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " workflows per environment, a config layout where each environment is a build input, a secrets list mapped to repository secrets, and a plain statement of what still needs a person."]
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
            children: "<!-- .ai/prompts/devops.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Stack: Flutter + Firebase. Platforms: {platforms}."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Environments: {list}, each with its own Firebase project or backend."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Secrets today: {inventory, honestly, including any in the repo}"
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
            children: " A GitHub Actions workflow per environment. Build, test, artefact."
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
            children: " The config layout: which input each build reads, and how the"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   build fails loudly if an environment and a config disagree."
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
            children: " Every secret mapped to a repository secret. Name each one."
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
            children: " What cannot be automated yet, and what it would take."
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
            children: "Rules:"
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
            children: " No credential is ever committed. If one is in the repo today,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  list it in a migration section with the rotation step."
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
            children: " A production build must not be producible from a developer machine"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  without an explicit override. Say how you enforce that."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["For the backend gap, the agent’s answer is small: read it with ", createVNode(_components.code, {
        children: "String.fromEnvironment('BACKEND')"
      }), ", pass ", createVNode(_components.code, {
        children: "--dart-define=BACKEND=firebase"
      }), " in the release workflow, fail a release build where it is missing, and print it on the About screen."]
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
            children: "# .githooks/pre-commit: credentials and platform config never enter the repo"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "blocked"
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
            children: "'google-services\\.json|GoogleService-Info\\.plist|\\.keystore$|\\.jks$|\\.p12$|serviceAccount.*\\.json$'"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "staged"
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
            children: " --name-only"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --diff-filter=ACM"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " echo"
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
            children: "$staged"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -qE"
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
            children: "$blocked"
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
            children: " \"devops: credential or platform config staged for commit.\""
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
            children: " \"        These belong in repository secrets, not in git history.\""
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
      children: ["That is the check MSDevBuild Eats runs today, in ", createVNode(_components.code, {
        children: ".githooks/pre-commit"
      }), "."]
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
            children: "GitHub Actions · Flutter build configuration · Firebase environments · secret management"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new environment, a new platform, any change to build config"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A credential or platform config file is staged for commit"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-release-management-agent",
      children: "The Release Management Agent"
    }), "\n", createVNode(_components.p, {
      children: ["A changelog says ", createVNode(_components.code, {
        children: "fix: null check in order_repository.dart"
      }), ". Release notes say a customer can now cancel an order before the restaurant accepts it. Only one is useful to the person reading your store listing, and only one needs real input."]
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats has both sides of this. ", createVNode(_components.code, {
        children: "CHANGELOG.md"
      }), " was written with ", createVNode(_components.code, {
        children: ".ai/prompts/release.md"
      }), " and reads like a user would: “Browse 20 restaurants and 100 dishes… Watch the order move from confirmed to delivered.” The tester notes in the Android workflow fall back to the last commit subject. The fix for the second is to feed it from the first."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the merged pull requests since the last tag, the requirements files those PRs implemented, and the current version."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " the next version with the reason for the bump, release notes in user language, store metadata, a rollout plan, and the rollback step. The rollback step is not optional, and it is the one people skip. The same problem one level down is covered in ", createVNode(_components.a, {
        href: "/blog/github-copilot-pr-summary-reviewers-actually-read/",
        children: "the PR summary article"
      }), ": give the generator the intent, not only the change."]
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
            children: "<!-- .ai/prompts/release.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Since tag {last}: {merged PRs}. Requirements: docs/requirements/*.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Current version: {version}. Store: {Play / App Store}. Audience: {who}"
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
            children: " Next version, and one line on why that bump (breaking / feature / fix)."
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
            children: " Release notes in user language. What can a person now DO?"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   No file names. No internal terms. Under 500 characters for the store."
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
            children: " A staged rollout plan with the number that would make you stop."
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
            children: " The rollback step, written so someone who did not build this"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   can follow it at 2am."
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
            children: "Flag anything in this release that changes stored data shape."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Those cannot be rolled back by reinstalling an older build."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The last flag matters on this app in particular: the cart is persisted in ", createVNode(_components.code, {
        children: "shared_preferences"
      }), " under ", createVNode(_components.code, {
        children: "cart_state"
      }), ", and a release that changes its shape cannot be undone by installing the previous APK."]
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
            children: "# .githooks/pre-push: a tag needs a version bump and a changelog entry"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "tag"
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
            children: " describe"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --tags"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --exact-match"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " HEAD"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ") "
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
            children: "version"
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
            children: "grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -m1"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^version:'"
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
            children: " awk"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '{print $2}'"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "[ "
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
            children: "$tag"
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
            children: " ="
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"v${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "version"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "%%"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}\""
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
            children: " {"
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
            children: " \"release: tag "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$tag"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " does not match pubspec version "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$version"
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
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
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
            children: " -q"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"## ${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "version"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "%%"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " CHANGELOG.md"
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
            children: "  echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"release: no CHANGELOG entry for ${"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "version"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "%%"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "}\""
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
            children: "Semantic versioning · store listing rules · staged rollout · migration awareness"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A release tag"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "The tag, the version and the changelog disagree"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-monitoring-and-observability-agent",
      children: "The Monitoring and Observability Agent"
    }), "\n", createVNode(_components.p, {
      children: "Users whose app closes at start-up rarely complain. They uninstall, and retention drops by an amount that looks like normal variance. Without crash reporting, the first signal is a support message that mentions it in passing, weeks later."
    }), "\n", createVNode(_components.p, {
      children: ["The deliverable of this agent is not dashboards. ", createVNode(_components.strong, {
        children: "It is the list of questions you will want answered at two in the morning, written before the incident."
      }), " Dashboards and alerts fall out of that list."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow of five steps. One, a bad night in one sentence: orders are placed but restaurants never see them. Two, the questions you will ask at 2am: which build, which backend, which screen, since when? Three, the signal that answers each one: crash reports, logs, a placed versus seen count. Four, alerts with a first step: a threshold, who it wakes, and what they do first. Five, what you cannot answer today, written down before the incident and not during it.",
          src: __1___images_ai_monitoring_agent_incident_questions_first_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the monitoring agent works backwards from the questions, not forwards from the dashboards."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Notice the first question: ", createVNode(_components.em, {
        children: "which build, which backend?"
      }), " That is the DevOps gap again. A monitoring agent run against MSDevBuild Eats lists it as “cannot answer today” until the backend is a build input."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the architecture, the failure modes already known, and what a bad night looks like: payments failing, orders not arriving, the app not opening."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " what to instrument, alerts with thresholds and who they wake, the context every error report must carry, and the questions the current instrumentation cannot answer."]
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
            children: "<!-- .ai/prompts/monitoring.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "System: {architecture}. Known failure modes: {list}."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "A bad night looks like: {symptoms}"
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
            children: " The questions we will need answered during an incident."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Start here. Everything else follows from this list."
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
            children: " For each question: the signal that answers it, and where it comes from."
          })]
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
            children: " Alerts. Threshold, who it wakes, and what they should do first."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   An alert nobody acts on gets muted, so justify each one."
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
            children: " The context every error report must carry (build, backend, screen,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   device class). Never anything that identifies a person."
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
            children: " Questions from (1) that we cannot answer today."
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
            children: "Rank alerts by how much a false positive costs. Noisy alerting"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "is how teams learn to ignore real alerts."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Point 4 has a hard boundary. Attaching a user identifier to every error makes debugging easier, and that decision belongs to the privacy agent, not the monitoring agent."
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
            children: "# .githooks/pre-commit: a swallowed exception is an invisible incident"
          })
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
            children: "  grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -nE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'catch\\s*\\([^)]*\\)\\s*\\{\\s*\\}'"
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
            children: " \"monitoring: empty catch block. This failure will never be seen:"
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
            children: " \"Report it, map it to a Failure, or rethrow.\""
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
      children: ["MSDevBuild Eats has zero empty ", createVNode(_components.code, {
        children: "catch"
      }), " blocks in ", createVNode(_components.code, {
        children: "lib/"
      }), ", which is what the hook is for: keeping that number at zero."]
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
            children: [createVNode(_components.a, {
              href: "https://firebase.google.com/docs/crashlytics",
              children: "Crashlytics"
            }), " · structured logging · alert design · incident questions"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Before first release, after every incident"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "An exception is caught and discarded"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-analytics-agent",
      children: "The Analytics Agent"
    }), "\n", createVNode(_components.p, {
      children: "Three months of data collected under three names for one action is three months of data nobody can trust. There is no migration for events you never sent correctly."
    }), "\n", createVNode(_components.p, {
      children: ["So this agent’s deliverable is a specification, written before the events ship. MSDevBuild Eats has one: ", createVNode(_components.code, {
        children: "analytics/events.yaml"
      }), ", with two funnels, 14 events, and a ", createVNode(_components.code, {
        children: "forbidden_params"
      }), " list at the bottom. Its header is honest: “STATUS: specification only. No analytics SDK is wired up in this app.” The order funnel is derived from ", createVNode(_components.code, {
        children: "OrderStatus.trackingStages"
      }), ", so the funnel and the state machine cannot disagree."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the product questions. Not “add analytics”, but the questions someone will ask, such as where people abandon the order flow."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " the event spec, the funnel each event completes, and the questions the spec cannot answer."]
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
            children: "<!-- .ai/prompts/analytics.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Questions the business will ask: {questions}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Screens and flows: {list}"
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
            children: "Produce analytics/events.yaml:"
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
            children: " name (snake_case, verb_noun, past tense: order_placed)"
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
            children: " when it fires, exactly once, and from where"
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
            children: " parameters with types"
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
            children: " which funnel it belongs to and its position"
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
            children: " Funnels with a missing step. The gap makes the whole funnel unusable."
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
            children: " Events that would collect anything personal. List them separately;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   they need a privacy decision before they ship."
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
            children: " Questions from the list that this spec cannot answer."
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
            children: "Never propose two names for one user action."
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
            children: "# .githooks/pre-commit: no event may be logged that the spec does not define"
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
            children: " name "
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
            children: "              |"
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
            children: " \"logEvent\\(\\s*name:\\s*'[a-z_]+'\""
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
            children: "              |"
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
            children: " \"'[a-z_]+'\""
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
            children: " \"name: "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$name"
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
            children: " analytics/events.yaml"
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
            children: " \"analytics: '"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$name"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "' is not defined in analytics/events.yaml.\""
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
            children: "Event taxonomy · funnel design · Firebase Analytics · privacy boundaries"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new flow, a new product question"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Code logs an event the specification does not define"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Treating the pipeline as a week-one chore and then a week-nine emergency."
        }), " By then secrets have drifted into odd places, and rotating them is its own small project."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Release notes from commit messages."
        }), " A diff in prose. The requirements files sit right there, unused."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Wiring crash reporting after launch."
        }), " The weeks without it are weeks you have no data for, permanently."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Shipping events before the spec."
        }), " Three names for one action, and no way to reconcile them afterwards."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Every one is the same mistake: doing the thinking after the shipping instead of before."
    }), "\n", createVNode(_components.h2, {
      id: "what-changes-with-these-four",
      children: "What changes with these four?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Gap"
          }), createVNode(_components.th, {
            children: "Nobody owns it"
          }), createVNode(_components.th, {
            children: "With the agent"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Which backend is this build?"
          }), createVNode(_components.td, {
            children: "A constructor default"
          }), createVNode(_components.td, {
            children: "A build input, shown in About"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Tester release notes"
          }), createVNode(_components.td, {
            children: "Last commit subject"
          }), createVNode(_components.td, {
            children: ["Written from requirements; tag checked against ", createVNode(_components.code, {
              children: "CHANGELOG.md"
            })]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A crash at start-up"
          }), createVNode(_components.td, {
            children: "Found weeks later in support"
          }), createVNode(_components.td, {
            children: "An incident question with a signal and an alert"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Event names"
          }), createVNode(_components.td, {
            children: "Invented per screen"
          }), createVNode(_components.td, {
            children: ["14 events in ", createVNode(_components.code, {
              children: "events.yaml"
            }), ", undefined events refused"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Our CI already builds and signs. What is left for a DevOps agent?”"
        }), " The environment question. Signing is solved in MSDevBuild Eats; knowing which backend a build talks to is not."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Can we generate release notes from commits?”"
        }), " Drafts, yes. Final notes need the requirements, or they describe files instead of features."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“What do we instrument first?”"
        }), " Whatever answers the first question on the 2am list. For most apps: is the app opening, and are orders arriving."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Should every error carry the user ID?”"
        }), " Not by the monitoring agent’s decision. That is a privacy call."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Analytics before any SDK is wired up?”"
        }), " Yes. The spec costs an afternoon; renaming events after three months of data costs the data."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Ask “which backend does this build talk to?” of your last release and see if anyone can answer from the artefact."
      }), "\n", createVNode(_components.li, {
        children: "Make that answer a build input."
      }), "\n", createVNode(_components.li, {
        children: "Replace commit-subject release notes with notes fed from requirements."
      }), "\n", createVNode(_components.li, {
        children: "Write the five questions for your worst plausible night."
      }), "\n", createVNode(_components.li, {
        children: ["Write ", createVNode(_components.code, {
          children: "events.yaml"
        }), " before the next ", createVNode(_components.code, {
          children: "logEvent"
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Finishing the code and shipping the software are separate events."
      }), "\n", createVNode(_components.li, {
        children: "A DevOps agent’s value is environment separation, not workflow syntax. Make the wrong build impossible, not unlikely."
      }), "\n", createVNode(_components.li, {
        children: "Release notes need intent as input. From commits alone, they read like a diff."
      }), "\n", createVNode(_components.li, {
        children: "Write incident questions before the incident. Dashboards follow from them."
      }), "\n", createVNode(_components.li, {
        children: "An analytics spec has to exist before the first event ships."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-release",
      children: "The next release"
    }), "\n", createVNode(_components.p, {
      children: ["The next build of MSDevBuild Eats goes to testers with ", createVNode(_components.code, {
        children: "BACKEND=firebase"
      }), " printed on its About screen and notes that say what a user can now do. The release agent flags one change to the persisted cart shape and writes the rollback step for it. The monitoring agent’s list still has two questions marked “cannot answer today”, and both are written down."]
    }), "\n", createVNode(_components.p, {
      children: "Nobody has to reconstruct anything at eleven at night."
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

const url = "src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/ai-agents-devops-release-monitoring-analytics.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/ai-agents-devops-release-monitoring-analytics.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-devops-release-monitoring-analytics/ai-agents-devops-release-monitoring-analytics.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
