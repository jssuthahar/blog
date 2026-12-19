import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_pentest_agent_second_rider_identity_png__ = new Proxy({"src":"/_astro/ai-pentest-agent-second-rider-identity.CH3hXnvC.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/images/ai-pentest-agent-second-rider-identity.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/images/ai-pentest-agent-second-rider-identity.png");
							return target[name];
						}
					});

const __1___images_ai_cybersecurity_agent_credentials_blast_radius_png__ = new Proxy({"src":"/_astro/ai-cybersecurity-agent-credentials-blast-radius.DUWrxy46.png","width":1058,"height":922,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/images/ai-cybersecurity-agent-credentials-blast-radius.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/images/ai-cybersecurity-agent-credentials-blast-radius.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Security, Cybersecurity and Penetration Testing AI Agents",
  "seoTitle": "AI Agents for App Security",
  "description": "Three AI security agents that disagree on purpose (code security, system cybersecurity and penetration testing) with prompts and hooks.",
  "highlight": "A Firestore rule can read correctly and still let any rider read every customer's phone number, because a review uses one identity and an attack needs two. Split security into three agents: one reviews code and the deployed rules with an exploit path per finding, one ranks credentials by blast radius, and one writes attack tests that run in CI.",
  "publishedAt": "2026-09-28T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "tags": ["AI Coding Agents", "GitHub Copilot", "Security", "Cybersecurity", "Penetration Testing", "Firebase", "Firestore Rules", "Threat Modelling", "OWASP"],
  "series": "ai-agent-team",
  "seriesOrder": 6,
  "cover": "./images/ai-agents-security-cybersecurity-penetration-testing-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"Read the rules. Then attack them.\" and the line \"Security, cybersecurity and penetration testing agents.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"The rules read fine, riders need to see orders\", an arrow labelled \"one identity\" to a red box reading \"Any rider, any order, every customer's phone and address\", and an arrow labelled \"two identities\" to a green box reading \"A second rider in the emulator, the attack fails on every push\".",
  "draft": true,
  "faq": [{
    "q": "What is the difference between a security agent and a cybersecurity agent?",
    "a": "A security agent reviews the code and rules you wrote: authorization logic, input handling, what a request is allowed to do. A cybersecurity agent reviews the system around that code: identity, secrets, CI, third parties, and how far an attacker gets once one credential leaks."
  }, {
    "q": "Can an AI agent replace a penetration tester?",
    "a": "No. It covers the repetitive layer well (broken object-level authorization, missing checks, enumeration), which is most of what a first pen test finds. It will not chain three small weaknesses into one attack. Before you handle payments at scale, hire a person."
  }, {
    "q": "Why can an AI security review miss open Firestore rules?",
    "a": "Two common reasons. It reviewed the rules file in the repository while production ran an older deployment, or it read a rule that sounds right with only one identity in mind. Pin the review to the deployed rules and test every rule with a second signed-in user of the same role."
  }, {
    "q": "How do you stop a security agent from producing a list of generic risks?",
    "a": "Require an exploit path for every finding: who signs in, what request they send, and what comes back that should not. A finding that names a category without a path is a reminder that the category exists, and it buries the findings that matter."
  }, {
    "q": "What should the output of an AI penetration testing agent be?",
    "a": "Attack tests that stay in CI, not a report. A report describes one afternoon. A suite that signs in as one user, asks for another user's data and fails the build when it succeeds keeps working every time someone edits the rules."
  }, {
    "q": "Is a Firebase API key in a mobile app a security problem?",
    "a": "No. The Firebase web API key identifies the project and is public by design; the security rules are the boundary. A cybersecurity agent should say so and move on, and spend its attention on credentials with real blast radius, such as a CI service account or a signing key."
  }],
  "quiz": [{
    "q": "What must every finding from the security agent include?",
    "options": ["An OWASP category name", "An exploit path: who signs in, what request they send, and what comes back that shouldn't", "A CVSS score", "A link to a blog post"],
    "answer": "B",
    "explain": "Without a path you get 'consider validating user input', which is true of every app. With one you get the rider finding, which gets fixed the same day.",
    "exam": "SC-500",
    "skill": "Manage and monitor security posture"
  }, {
    "q": "A test with an anonymous user passes against the isRider() rule. Which test fails?",
    "options": ["A test as the restaurant owner", "A test as the customer who placed the order", "A second signed-in rider reading an order assigned to the first rider", "A test with an expired token"],
    "answer": "C",
    "explain": "signedIn() denies anonymous users, so that test passes. A permissive rule and a correctly behaving app look identical from inside the app; only a second identity of the same role shows the difference.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "A colleague files an incident because the Firebase web API key is in the APK. What does the cybersecurity agent say?",
    "options": ["Rotate the key immediately", "The key identifies the project and is public by design; the rules are the boundary. It ranks the CI service account first instead", "Remove Firebase from the app", "Obfuscate the APK"],
    "answer": "B",
    "explain": "Teams fear the credential they can see and miss the one that can do damage. Rank credentials by blast radius, not visibility. FIREBASE_SERVICE_ACCOUNT in CI can actually act on the project.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "Which GitHub Actions pattern can hand repository secrets to anyone who opens a pull request from a fork?",
    "options": ["A pull_request_target workflow that checks out the pull request's own head code", "A workflow triggered on push", "A workflow_dispatch trigger", "A scheduled workflow"],
    "answer": "A",
    "explain": "The app's PR workflow uses pull_request, so forks can't reach its secrets. The hook blocks pull_request_target combined with a checkout of github.event.pull_request.head.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "What should the penetration testing agent deliver?",
    "options": ["A PDF report", "A list of OWASP categories", "A one-off scan of production", "Attack tests that run against the emulator on every push and fail the build when an attack succeeds"],
    "answer": "D",
    "explain": "A report describes one afternoon; a suite keeps working after the next rules edit. It runs on your own emulator or staging, with two accounts per role, never production. Hire a person before payments at scale.",
    "exam": "SC-500",
    "skill": "Manage and monitor security posture"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "a-clean-review-and-an-open-door",
    "text": "A clean review, and an open door"
  }, {
    "depth": 2,
    "slug": "the-command-that-turns-a-reading-into-an-exploit-path",
    "text": "The command that turns a reading into an exploit path"
  }, {
    "depth": 2,
    "slug": "why-three-security-agents-instead-of-one",
    "text": "Why three security agents instead of one?"
  }, {
    "depth": 2,
    "slug": "the-security-agent",
    "text": "The Security Agent"
  }, {
    "depth": 2,
    "slug": "the-cybersecurity-agent",
    "text": "The Cybersecurity Agent"
  }, {
    "depth": 2,
    "slug": "the-penetration-testing-agent",
    "text": "The Penetration Testing Agent"
  }, {
    "depth": 2,
    "slug": "mistakes-worth-skipping",
    "text": "Mistakes worth skipping"
  }, {
    "depth": 2,
    "slug": "what-changes-with-three-agents",
    "text": "What changes with three agents?"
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
    "slug": "the-next-rules-change",
    "text": "The next rules change"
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
      children: "A Firestore rule can read correctly and still let any rider read every customer’s phone number, because a review uses one identity and an attack needs two. Security needs three agents that disagree on purpose: one reviews the code and the deployed rules with an exploit path for every finding, one ranks credentials by blast radius, and one writes attack tests that run on every push."
    }), "\n", createVNode(_components.p, {
      children: "MSDevBuild Eats has three roles: customer, restaurant partner and rider. Riders need to see orders, because they collect and deliver them. The rule that allows it reads sensibly:"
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
      "data-language": "javascript",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "allow "
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "read"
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
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: " signedIn"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "() "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "&&"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " ("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  resource.data.userId "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " request.auth.uid "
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
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "  ownsRestaurant"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "(resource.data.restaurantId) "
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
              color: "#6F42C1",
              "--shiki-dark": "#DCBDFB"
            },
            children: "  isRider"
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
            children: ");"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Read it once and it says “customers, the restaurant, and riders can read an order”. Read it as an attacker and it says something else."
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "Three security agents against real rules",
      children: [createVNode(_components.p, {
        children: ["The rules, prompts and workflows in this article are committed in ", createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), ", an open-source Flutter app: ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/firebase/firestore.rules",
          children: createVNode(_components.code, {
            children: "firebase/firestore.rules"
          })
        }), ", ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/security-review.md",
          children: createVNode(_components.code, {
            children: ".ai/prompts/security-review.md"
          })
        }), ", ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/cybersecurity.md",
          children: createVNode(_components.code, {
            children: ".ai/prompts/cybersecurity.md"
          })
        }), " and ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/blob/main/.ai/prompts/pentest.md",
          children: createVNode(_components.code, {
            children: ".ai/prompts/pentest.md"
          })
        }), "."]
      }), createVNode(_components.p, {
        children: "Each prompt carries a “do not report this” clause. The catalogue is world-readable by design and the missing Firebase API key is deliberate. An agent that flags both every week gets ignored by the third."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "a-clean-review-and-an-open-door",
      children: "A clean review, and an open door"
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
            children: "Week 2"
          }), createVNode(_components.td, {
            children: "The orders rule is written so riders can see the orders they deliver"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 6"
          }), createVNode(_components.td, {
            children: "A security review reads the rules file. “Customers, owners and riders”: looks right"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 9"
          }), createVNode(_components.td, {
            children: "The app only ever asks for the orders a rider is assigned to, so nothing goes wrong in use"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Week 12"
          }), createVNode(_components.td, {
            children: "Someone signs in as a second rider and asks for an order they were never assigned. It comes back, with the customer’s name, phone number and address"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "A permissive rule and a correctly behaving app look identical from inside the app. Only a second identity shows the difference."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-turns-a-reading-into-an-exploit-path",
      children: "The command that turns a reading into an exploit path"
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
            children: " \"isRider()\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " firebase/firestore.rules"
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
            children: " \"customerName\\|customerPhone\\|deliveryAddress\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " lib/data/models/order_model.dart"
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
            children: " head"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -3"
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
            children: "32:    function isRider() {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "76:        isRider()"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "84:        isRider() ||"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "15:    required super.deliveryAddress,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "22:    super.customerName,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "23:    super.customerPhone,"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.code, {
        children: "isRider()"
      }), " checks the caller’s role and never compares the order to the caller. Every order document carries ", createVNode(_components.code, {
        children: "customerName"
      }), ", ", createVNode(_components.code, {
        children: "customerPhone"
      }), " and ", createVNode(_components.code, {
        children: "deliveryAddress"
      }), ". Put together, that is an exploit path, not a category: ", createVNode(_components.strong, {
        children: ["sign in as any rider, read ", createVNode(_components.code, {
          children: "orders/{any id}"
        }), ", receive a stranger’s name, phone number and home address."]
      }), " Line 84 does the same for updates."]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, the rules read by one reviewer with one identity: \"riders need to see orders\" is a reasonable requirement; allow read with isRider() reads like it does exactly that; the app only asks for the right orders, so nothing ever goes wrong in use; the review comes back clean, because no second rider was ever tried. The red outcome: any rider reads any customer's phone. On the right, the rules attacked with two riders in the emulator: riderA is assigned order o-1 and riderB is not; riderB reads orders/o-1 and the test expects permission-denied; the test fails because the read succeeds, which is an exploit path rather than a category; the rule becomes isAssignedRider() and the test stays in CI on every push. The green outcome: the attack fails on every push.",
          src: __0___images_ai_pentest_agent_second_rider_identity_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same rule, read with one identity and attacked with two."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-security-agents-read-then-attack']
    }), "\n", createVNode(_components.h2, {
      id: "why-three-security-agents-instead-of-one",
      children: "Why three security agents instead of one?"
    }), "\n", createVNode(_components.p, {
      children: "Because they ask different questions, need different inputs, and are supposed to contradict each other."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Agent"
          }), createVNode(_components.th, {
            children: "Question it asks"
          }), createVNode(_components.th, {
            children: "Input"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Security"
            })
          }), createVNode(_components.td, {
            children: "Is this code, and are these rules, correct?"
          }), createVNode(_components.td, {
            children: "The diff, the deployed rules, the auth model"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Cybersecurity"
            })
          }), createVNode(_components.td, {
            children: "If one credential leaks, how far does the attacker get?"
          }), createVNode(_components.td, {
            children: "Architecture, identity, secrets, CI, third parties"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Penetration Testing"
            })
          }), createVNode(_components.td, {
            children: "Can I actually break what those two approved?"
          }), createVNode(_components.td, {
            children: "A staging or emulator environment, two test identities per role"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "Merge them and you get the generic security review everyone has read: a list of OWASP categories, no exploit paths, and a recommendation to follow secure coding practice. Three narrow agents produce three specific answers, and the disagreements between them are the useful part. The rider rule passes a read-through and fails an attack."
    }), "\n", createVNode(_components.h2, {
      id: "the-security-agent",
      children: "The Security Agent"
    }), "\n", createVNode(_components.p, {
      children: "This agent reviews what you wrote: code, rules, authorization logic, input handling, and the places a client value is trusted that should not be."
    }), "\n", createVNode(_components.p, {
      children: ["The constraint that makes it useful is the same shape as the one that fixed code review in ", createVNode(_components.a, {
        href: "/blog/ai-agents-testing-code-review-performance-ui/",
        children: "the testing and review agents"
      }), ". There, every finding had to cite a rule. Here, ", createVNode(_components.strong, {
        children: "every finding has to carry an exploit path"
      }), ": who signs in, what request they send, what comes back. No path, no finding."]
    }), "\n", createVNode(_components.p, {
      children: "Without that constraint you get “consider validating user input”, which is true of every app ever written. With it, you get the rider path above. One of those gets fixed the same day."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the diff, the rules ", createVNode(_components.strong, {
        children: "as deployed"
      }), " rather than as committed, the auth model, and a one-line classification of what data is sensitive."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " findings ranked by exploitability, each with the path, the fix, and the test that proves the fix."]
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
            children: "<!-- .ai/prompts/security-review.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Scope: this diff, plus the rules as currently DEPLOYED (attached)."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Sensitive data: {classification}. Auth model: {roles and how they are proved}"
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
            children: "For every finding, give:"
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
            children: " The exploit path. Concretely: who signs in, what request they send,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   what they get back that they should not."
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
            children: " Severity, justified by what the attacker gains, not by category name."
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
            children: " The fix, as a diff."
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
            children: " The test that fails before the fix and passes after."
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
            children: "If you cannot write step 1, do not report the finding."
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
            children: "Specific to Firebase:"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " `request.auth != null`"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " is authentication, not authorization. So is a"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  role check alone. Treat both as findings unless a second condition"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  ties the document to the caller."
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
            children: " Check every rule against a second signed-in user of the SAME role,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  not only against an anonymous one."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The last line is the rider finding, compressed. An anonymous user is denied by ", createVNode(_components.code, {
        children: "signedIn()"
      }), ", so an anonymous test passes. A second rider is not. How far this kind of review can be trusted is covered in ", createVNode(_components.a, {
        href: "/blog/github-copilot-security-agent-legacy-systems/",
        children: "a Copilot security agent for legacy systems"
      }), ": the agent is a first pass, and the deterministic checks are what you rely on."]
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
            children: "# .githooks/pre-commit: new Android permissions need a written justification"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " android/app/src/main/AndroidManifest.xml"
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
            children: " 'android\\.permission\\.[A-Z_]+'"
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
            children: " docs/security/permissions.md"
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
            children: " \"security: new permission "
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
            children: " has no entry in docs/security/permissions.md\""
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
            children: " \"Write why it is needed and what it exposes, then commit again.\""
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
      children: "Permissions creep the way dependencies do. One library wants location, another wants contacts, and eighteen months later the store listing asks for things nobody can explain. MSDevBuild Eats runs this check today."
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
            children: ["Firestore rules · ", createVNode(_components.a, {
              href: "https://owasp.org/www-project-mobile-top-10/",
              children: "OWASP Mobile Top 10"
            }), " · auth models · secure input handling"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Every diff that touches rules, auth or data access"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A permission appears with no written justification"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-cybersecurity-agent",
      children: "The Cybersecurity Agent"
    }), "\n", createVNode(_components.p, {
      children: "Different job. This one does not read widget code. It asks what happens when something outside the code goes wrong."
    }), "\n", createVNode(_components.p, {
      children: ["The classic contrast: someone spots the Firebase API key in the client bundle and raises it as an incident. It is not one. That key identifies the project, and ", createVNode(_components.a, {
        href: "https://firebase.google.com/docs/projects/api-keys",
        children: "Firebase is designed on the assumption that it is public"
      }), "; the rules are the boundary. Meanwhile a credential that can actually act on the project sits quietly in CI, and nobody raises it, because it is not visible in an app anyone can download."]
    }), "\n", createVNode(_components.p, {
      children: "Teams fear the credential they can see and miss the one that can do damage. This agent ranks credentials by blast radius, not visibility."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Step flow ranking four credentials from highest to lowest blast radius. One, FIREBASE_SERVICE_ACCOUNT, which acts on the project from CI and has the highest blast radius. Two, the ANDROID_KEYSTORE secrets, which can sign an update that installs over the real app. Three, a test account password, which exposes one user's data if the rules hold. Four, the Firebase web API key, which is public by design because the rules are the boundary. A note below reads: ranked by what an attacker can do with it, not by how easy it is to see.",
          src: __1___images_ai_cybersecurity_agent_credentials_blast_radius_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the MSDevBuild Eats credentials, ranked by what an attacker could do with each."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["MSDevBuild Eats has exactly these. The Android workflow holds four keystore secrets and ", createVNode(_components.code, {
        children: "FIREBASE_SERVICE_ACCOUNT"
      }), ", used to push builds to App Distribution. The pull request workflow triggers on ", createVNode(_components.code, {
        children: "pull_request"
      }), ", not ", createVNode(_components.code, {
        children: "pull_request_target"
      }), ", so a fork cannot reach any of them. That is the kind of answer this agent exists to produce: specific, ranked, and honest about what is already fine."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the architecture, the identity model, every credential and where it lives, the CI configuration, and the third parties with access."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " credentials ranked by blast radius, a rotation plan for the top three, and what an attacker gets from each."]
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
            children: "<!-- .ai/prompts/cybersecurity.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Architecture: {system}. Identity: {who authenticates, how, and to what}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Credentials: {every key, token and service account, and where it lives}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "CI: {workflows, who can trigger them}. Third parties: {vendors and scope}"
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
            children: " Every credential ranked by BLAST RADIUS (what an attacker does with it),"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   not by how exposed it is. Say plainly which ones are public by design."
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
            children: " For the top three: the rotation procedure, and what breaks during rotation."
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
            children: " CI attack surface. Who can run a workflow, what secrets it sees, and"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   whether a fork's pull request can reach any of them."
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
            children: " Third-party access nobody has reviewed in six months."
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
            children: " What an attacker gets from a stolen device with the app installed."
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
            children: "Do not report the presence of a public-by-design key as a vulnerability."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Say why it is safe and move on."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Point 3 finds real problems in small teams, and the classic is a workflow triggered by ", createVNode(_components.code, {
        children: "pull_request_target"
      }), " that checks out the pull request’s own code. That hands repository secrets to anyone who can open a pull request from a fork."]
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
            children: "# .githooks/pre-commit: the CI pattern that leaks secrets to forks"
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
            children: " -E"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^\\.github/workflows/.*\\.ya?ml$'"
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
            children: " 'pull_request_target'"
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
            children: " ||"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " continue"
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
            children: " -qE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " 'ref:\\s*\\$\\{\\{\\s*github\\.event\\.pull_request\\.head'"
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
            children: " && {"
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
            children: " \"cybersecurity: "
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
            children: " runs pull_request_target and checks out fork code.\""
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
            children: " \"That workflow can hand repository secrets to any fork. Split it.\""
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
            children: "Threat modelling · secret rotation · CI attack surface · identity and blast radius"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new credential, a new vendor, any CI change"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A workflow exposes secrets to untrusted code"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-penetration-testing-agent",
      children: "The Penetration Testing Agent"
    }), "\n", createVNode(_components.p, {
      children: "The third agent’s job is to disbelieve the first two. It runs against your own emulator or staging environment, with your own test accounts, on a system you own, and everything below assumes exactly that."
    }), "\n", createVNode(_components.p, {
      children: "The test that finds the rider problem is small. Sign in as rider B. Ask for an order assigned to rider A. Assert that it fails. A dozen lines."
    }), "\n", createVNode(_components.p, {
      children: "That test usually does not exist because writing it feels like paranoia. The rule has been read. But reading an authorization rule and knowing what it does is like reading a regular expression and knowing what it matches: easy to be confident, easy to be wrong."
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the deployed rules, the API contract, and two test identities ", createVNode(_components.strong, {
        children: "per role"
      }), " that own different data."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " attack tests. ", createVNode(_components.strong, {
        children: "The output is a test suite, not a report."
      }), " A report describes one afternoon. A suite that runs on every push keeps working after the next person edits the rules."]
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
            children: "<!-- .ai/prompts/pentest.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Target: our own emulator or staging project, never production."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Accounts: two per role (customerA/B, partnerA/B, riderA/B), different data."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Scope: Firestore rules and the API contract attached."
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
            children: "Write executable tests, one per attack, that FAIL if the attack succeeds:"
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
            children: " Object-level authorization. As each A, read and write every document"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   owned by the matching B. One test per collection per role."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   This is the boring one and it is where real findings live."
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
            children: " Field-level. Can a caller change a field only the server should set:"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   order status, price, role?"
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
            children: " Enumeration. Can a caller learn a document exists without reading it?"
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
            children: " Client-trust. Every value the client sends: what happens if it lies?"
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
            children: "Output runnable tests against the emulator, not prose."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "End with what you could NOT test and needs a person."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "“Two per role” is the line that matters. With one rider account, the rider rule passes every test the agent can write."
    }), "\n", createVNode(_components.p, {
      children: "The honest limit belongs here. An agent doing this finds broken object-level authorization, missing checks and enumeration, which is most of what a first pen test finds anywhere. It will not chain three small weaknesses into one real attack. Before you take payments at scale, hire a person."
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
            children: "# CI on every push: the attack suite runs against the emulator"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "firebase"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " emulators:exec"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --only"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " firestore,auth"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"npm run test:attacks\""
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
            children: " \"pentest: an attack succeeded. Someone edited the rules and\""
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
            children: " \"opened access. See the failing test for the exact request.\""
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
            children: "Firebase emulator suite · authorization testing · enumeration and IDOR patterns"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "Every push, every rules change, before every release"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "Any attack in the suite succeeds"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Reviewing the repository instead of production."
        }), " If the deployed rules are older than the committed ones, everything downstream is correct and useless. Pull the deployed rules before any review."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Testing with one account per role."
        }), " The rider rule passes every single-rider test."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Accepting findings without exploit paths."
        }), " A list of categories makes everyone feel diligent and changes nothing."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Ranking credentials by visibility."
        }), " The public API key gets the afternoon; the CI service account gets nothing."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Treating reading as testing."
        }), " Reading a rule is not knowing what it does."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-changes-with-three-agents",
      children: "What changes with three agents?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Finding"
          }), createVNode(_components.th, {
            children: "One review, one identity"
          }), createVNode(_components.th, {
            children: "Three agents"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rider reads any order"
          }), createVNode(_components.td, {
            children: "“Looks right”"
          }), createVNode(_components.td, {
            children: "Exploit path from the security agent; failing test from the pen test agent"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Firebase API key in the bundle"
          }), createVNode(_components.td, {
            children: "Raised as an incident"
          }), createVNode(_components.td, {
            children: "Marked public by design, attention moves on"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "FIREBASE_SERVICE_ACCOUNT"
            }), " in CI"]
          }), createVNode(_components.td, {
            children: "Not mentioned"
          }), createVNode(_components.td, {
            children: "Ranked first, with a rotation plan"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Rules edited next month"
          }), createVNode(_components.td, {
            children: "Re-reviewed by eye, if anyone remembers"
          }), createVNode(_components.td, {
            children: "The attack suite fails the push"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“We reviewed the rules. Why test them?”"
        }), " Because the rider rule passes a review and fails an attack. Reading is not testing."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Is the API key in our app a breach?”"
        }), " No. It identifies the project. The rules are the boundary; spend the time there."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Which credential do we rotate first?”"
        }), " The one with the largest blast radius, which is usually a CI service account, not the one that looks scary."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Can the pen test agent run against production?”"
        }), " No. Your own emulator or staging, your own accounts, always."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Does this replace a professional pen test?”"
        }), " It replaces the repetitive part of one. Hire a person before payments at scale."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Search your rules for role checks that never compare the document to ", createVNode(_components.code, {
          children: "request.auth.uid"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: "Create two test accounts per role in the emulator."
      }), "\n", createVNode(_components.li, {
        children: "Write the B-reads-A test for your most sensitive collection."
      }), "\n", createVNode(_components.li, {
        children: "List every credential and rank it by what an attacker could do with it."
      }), "\n", createVNode(_components.li, {
        children: ["Check your workflows for ", createVNode(_components.code, {
          children: "pull_request_target"
        }), " with a fork checkout."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A permissive rule and a correctly behaving app look identical from inside the app. Only a second identity reveals the difference."
      }), "\n", createVNode(_components.li, {
        children: "Pin security review to what is deployed, and test with two identities of the same role."
      }), "\n", createVNode(_components.li, {
        children: "Require an exploit path for every finding. Categories without paths bury the findings that matter."
      }), "\n", createVNode(_components.li, {
        children: "Rank credentials by blast radius, not visibility."
      }), "\n", createVNode(_components.li, {
        children: "A penetration testing agent should produce tests that live in CI, not a report that ages."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-rules-change",
      children: "The next rules change"
    }), "\n", createVNode(_components.p, {
      children: ["A month later someone adds a ", createVNode(_components.code, {
        children: "reviews"
      }), " update rule so restaurants can reply to reviews. The pen test agent’s suite already has partnerA and partnerB. The new test, partner B replying to a review of partner A’s restaurant, fails on the first push. The rule gains an ", createVNode(_components.code, {
        children: "ownsRestaurant"
      }), " check before it merges."]
    }), "\n", createVNode(_components.p, {
      children: "Nobody had to remember to review it."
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

const url = "src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/ai-agents-security-cybersecurity-penetration-testing.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/ai-agents-security-cybersecurity-penetration-testing.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-security-cybersecurity-penetration-testing/ai-agents-security-cybersecurity-penetration-testing.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
