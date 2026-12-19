import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import 'clsx';

const __0___images_copilot_security_review_three_layers_png__ = new Proxy({"src":"/_astro/copilot-security-review-three-layers.DgHVoNu0.png","width":1338,"height":1174,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-security-agent-legacy-systems/images/copilot-security-review-three-layers.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-security-agent-legacy-systems/images/copilot-security-review-three-layers.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "Building a GitHub Copilot Security Agent for Legacy Systems (Honestly)",
  "description": "Learn what a GitHub Copilot security agent can find in a legacy system, what it can miss, and why scanners and people must still approve changes.",
  "publishedAt": "2026-09-07T00:00:00.000Z",
  "category": "copilot",
  "categories": ["ai", "devops"],
  "tags": ["GitHub Copilot security agent", "AI security review", "Legacy application security", "Copilot OWASP", "GitHub Copilot Skills", "CodeQL", "Dependabot", "Secret scanning", "GitHub Copilot Hooks", "Enterprise security", "Cybersecurity"],
  "seoTitle": "Copilot Security Agent for Legacy Systems",
  "cover": "./images/copilot-security-agent-legacy-systems-cover.jpg",
  "coverAlt": "Diagram showing a GitHub Copilot security agent with code analysis, vulnerability detection, secure coding guidance, policy enforcement, security logging, and risk reporting for a legacy system.",
  "highlight": "A GitHub Copilot security agent can help with review and triage, but it cannot approve security. It can find simple patterns and miss business-logic authorization flaws. AI advises, scanners block, and a person decides.",
  "series": "legacy-modernization",
  "seriesOrder": 3,
  "featured": true,
  "draft": false,
  "faq": [{
    "q": "Can GitHub Copilot do a security review?",
    "a": "Partly. A GitHub Copilot security agent can do a useful first review. It can find string-built SQL, possible secrets, and missing authorization attributes. It can explain a CVE and draft a fix. It can also miss business-logic flaws or report a bug that is not real."
  }, {
    "q": "What security issues does AI miss in a code review?",
    "a": "AI can miss serious problems. It may not know if user A can use user B's resource. It may miss broken access control in a multi-step workflow. It may also miss trust-boundary problems. These issues depend on business rules and context, not just code patterns."
  }, {
    "q": "Should AI approve security fixes?",
    "a": "No. Let the agent explain the risk and draft a fix. A security engineer must review and approve the fix. A scanner must check it too. A fix can look correct and still miss the real security boundary."
  }, {
    "q": "How do I make GitHub Copilot enforce our security rules?",
    "a": "You cannot make Copilot enforce rules by itself. Put your rules in a security Skill (SKILL.md). Then use CodeQL, Dependabot, and secret scanning with push protection as required checks. Use a hook to block secrets on the local machine."
  }, {
    "q": "What is the difference between a Copilot security agent and scanners like CodeQL or Dependabot?",
    "a": "The agent gives advice. It can explain issues, draft fixes, and sort alerts, but it can be wrong. CodeQL, Dependabot, and secret scanning run the same way each time. They can block a merge. Use scanners as your required gate."
  }],
  "quiz": [{
    "q": "An endpoint has [Authorize] but never checks who owns the order, so any logged-in user can cancel another customer's order. Why did the AI review give it a green tick?",
    "options": ["The AI reviewed the wrong file", "[Authorize] always checks ownership", "The AI saw the attribute; whether a user may use this particular resource is a business-logic authorization question a pattern can't answer", "The AI was in a free tier"],
    "answer": "C",
    "explain": "Authentication asks 'are you logged in?' Authorization asks 'can you use this resource?' That gap is where many serious legacy bugs live, and it needs a human security engineer.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "In the recommended design, which component can block a merge that adds string-built SQL?",
    "options": ["CodeQL code scanning set as a required status check", "The Copilot security agent", "The security Skill", "A comment in the PR template"],
    "answer": "A",
    "explain": "The AI advises, the scanner blocks, and a person decides. The agent can flag the pattern, but only a deterministic required check can stop the merge.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "Which tools should the security-review agent get?",
    "options": ["read, edit and runCommands", "Every tool", "edit only", "read and search only, so the reviewer can't change the code it reviews"],
    "answer": "D",
    "explain": "Least privilege applies to AI agents too. The agent's honesty rules also stop it making confident claims about authorization it can't verify.",
    "exam": "GH-300",
    "skill": "Configure privacy, content exclusions, and safeguards"
  }, {
    "q": "Which GitHub feature can stop a secret from entering the repository at push time?",
    "options": ["Dependabot", "Secret scanning with push protection", "Copilot code review", "Branch naming rules"],
    "answer": "B",
    "explain": "Push protection blocks the push before the secret lands. On a legacy repository, also scan the history, because old secrets may already be there.",
    "exam": "AZ-400",
    "skill": "Develop a security and compliance plan"
  }, {
    "q": "What does the article mean by 'AI security tools raise the floor, but not the ceiling'?",
    "options": ["They make every review perfect", "They only work on new code", "They replace pen tests", "They catch obvious flaws such as string-built SQL and hardcoded keys, but the flaws that hurt most are still human-judgment problems"],
    "answer": "D",
    "explain": "A green AI check can create false confidence that stops the human review. The human checklist asks what AI can't: can this caller use this resource, and is every step of a flow independently authorized?",
    "exam": "SC-100",
    "skill": "Design solutions that align with security best practices and priorities"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "where-security-debt-hides-in-legacy-systems",
    "text": "Where security debt hides in legacy systems"
  }, {
    "depth": 2,
    "slug": "what-an-ai-security-agent-is-genuinely-good-at",
    "text": "What an AI security agent is genuinely good at"
  }, {
    "depth": 2,
    "slug": "what-it-misses-and-where-it-is-dangerous",
    "text": "What it misses, and where it is dangerous"
  }, {
    "depth": 2,
    "slug": "the-architecture-advisory-ai-deterministic-gate-human-judgment",
    "text": "The architecture: advisory AI, deterministic gate, human judgment"
  }, {
    "depth": 2,
    "slug": "designing-the-two-agents",
    "text": "Designing the two agents"
  }, {
    "depth": 3,
    "slug": "the-security-agent-secure-coding-review",
    "text": "The Security agent: secure-coding review"
  }, {
    "depth": 3,
    "slug": "the-cybersecurity-agent-owasp-dependencies-api-security",
    "text": "The Cybersecurity agent: OWASP, dependencies, API security"
  }, {
    "depth": 2,
    "slug": "the-security-skill-encode-your-rules-not-generic-advice",
    "text": "The Security Skill: encode YOUR rules, not generic advice"
  }, {
    "depth": 2,
    "slug": "making-security-enforceable-not-advisory",
    "text": "Making security enforceable, not advisory"
  }, {
    "depth": 2,
    "slug": "a-legacy-security-hardening-workflow",
    "text": "A legacy security hardening workflow"
  }, {
    "depth": 3,
    "slug": "the-human-owned-security-checklist",
    "text": "The human-owned security checklist"
  }, {
    "depth": 2,
    "slug": "the-honest-limitations-and-a-warning-about-security-theater",
    "text": "The honest limitations, and a warning about security theater"
  }, {
    "depth": 2,
    "slug": "my-recommendation",
    "text": "My recommendation"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }, {
    "depth": 2,
    "slug": "conclusion",
    "text": "Conclusion"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    blockquote: "blockquote",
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
      children: "A pen test finished on a legacy order system I looked after. One finding stood out. Any logged-in user could view and cancel another customer’s order by changing an ID in the URL. The endpoint required login. It did not check who owned the order. The flaw had been in the code for years. Human reviews had missed it. Our AI review had missed it too. It gave the code a green tick and suggested two better names."
    }), "\n", createVNode(_components.p, {
      children: ["This stayed with me. Nobody was careless. The code was clean. It had an ", createVNode(_components.code, {
        children: "[Authorize]"
      }), " attribute, so it looked protected. The AI saw the attribute and moved on. To a pattern matcher, a logged-in endpoint can look safe. But authentication asks, “Are you logged in?” Authorization asks, “Can you use ", createVNode(_components.em, {
        children: "this"
      }), " resource?” The gap between these questions is where many serious legacy security bugs live. This is a business-logic authorization flaw. A simple pattern cannot find it."]
    }), "\n", createVNode(_components.p, {
      children: ["This article explains how to build a ", createVNode(_components.strong, {
        children: "GitHub Copilot security agent for legacy systems"
      }), " that helps without creating false confidence. I will be direct. Overselling AI in a security article is dangerous. My ", createVNode(_components.a, {
        href: "../github-copilot-automate-code-review-limits",
        children: "code-review-limits post"
      }), " makes the same point: AI can review how code is written. It cannot know if the code does the right thing. That difference matters even more in security."]
    }), "\n", createVNode(_components.p, {
      children: ["This is Part 4 of my legacy-modernization series about Copilot. It assumes you have read the ", createVNode(_components.a, {
        href: "../github-copilot-agents-for-legacy-applications",
        children: "article about Copilot agents for legacy applications"
      }), ". That article explains the full AI team pattern. Here, we focus on one role: security."]
    }), "\n", createVNode(_components.blockquote, {
      children: ["\n", createVNode(_components.p, {
        children: "One warning before we start. Copilot agents, Skills, and hooks can change. Their paths and frontmatter keys may change too. Skills in review are in public preview as I write this. The examples match the current GitHub docs. Check the latest docs before using them. In security work, correct setup matters more than a good demo."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "where-security-debt-hides-in-legacy-systems",
      children: "Where security debt hides in legacy systems"
    }), "\n", createVNode(_components.p, {
      children: "Legacy systems often hide security debt, because new code is written after people learn security lessons, old code was written before those lessons, and then nobody wants to change it. These are the problems I find most often."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Old login and session code."
        }), " Some systems use custom login code, tokens that never expire, or unsafe sessions. This code is hard to change because many other parts of the system depend on it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Dependencies with known CVEs."
        }), " A package may be several major versions old. An upgrade may break other parts of the app, so nobody upgrades it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "SQL injection from string concatenation."
        }), " For example: ", createVNode(_components.code, {
          children: "\"SELECT * FROM Orders WHERE Id = \" + id"
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Secrets in config and source code."
        }), " Connection strings and API keys may be in ", createVNode(_components.code, {
          children: "web.config"
        }), " or in the Git history."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Endpoints without the right authorization."
        }), " A user may be logged in but still allowed to access another user’s data. This was the problem in my pen test."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Permissions that are too broad."
        }), " A service account may be ", createVNode(_components.code, {
          children: "db_owner"
        }), " because it fixed a bug years ago."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Sensitive data without encryption."
        }), " Personal information, such as names, email addresses, and card data, may be stored in plain text or written to logs."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No audit logs."
        }), " When something goes wrong, there may be no record of who did what. You may find the breach months later."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Legacy security debt is not one bug but a set of old decisions, and the code is hard to change because nobody fully understands it, which is why an AI helper is useful and also why you must be careful about what you trust it to do."
    }), "\n", createVNode(_components.h2, {
      id: "what-an-ai-security-agent-is-genuinely-good-at",
      children: "What an AI security agent is genuinely good at"
    }), "\n", createVNode(_components.p, {
      children: "The value is real, and I use this kind of help every week."
    }), "\n", createVNode(_components.p, {
      children: "A GitHub Copilot security agent is useful for a first review. It is good at problems with clear patterns:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "SQL and input validation."
        }), " It can find queries built from strings and input that is not checked."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Hardcoded secrets."
        }), " A 32-character hex value assigned to ", createVNode(_components.code, {
          children: "apiKey"
        }), " may look like a secret. The agent can flag it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Missing authorization."
        }), " It can find an endpoint with no ", createVNode(_components.code, {
          children: "[Authorize]"
        }), " attribute. It can also find an action that is missing the attribute while similar actions have it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "OWASP categories."
        }), " It can group findings under categories such as injection, broken access control, and security misconfiguration."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "CVE explanations."
        }), " Give it a Dependabot alert. It can explain why the CVE may matter to your use of the package."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Fix suggestions."
        }), " It can write a parameterized query, change a config value, or add an ", createVNode(_components.code, {
          children: "[Authorize(Policy = ...)]"
        }), " line. A human must review the result."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Scanner results."
        }), " It can group many ", createVNode(_components.a, {
          href: "https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql",
          children: "CodeQL"
        }), " alerts into a shorter list. This is one of its best uses."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Security tests."
        }), " Ask it for a test that stops a user from cancelling another user’s order. It can create a useful first draft."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "This can save a lot of time. Nobody should ship string-built SQL in 2026, and an AI agent can help catch it, which raises the basic level of security. That is useful."
    }), "\n", createVNode(_components.h2, {
      id: "what-it-misses-and-where-it-is-dangerous",
      children: "What it misses, and where it is dangerous"
    }), "\n", createVNode(_components.p, {
      children: "Now for the hard part, which is why the article exists. AI can catch basic problems, yet it can still miss the flaws that cause real breaches."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Business-logic authorization flaws."
        }), " ", createVNode(_components.em, {
          children: "Can user A use user B’s resource?"
        }), " This was the problem in my pen test. The code looked correct. The user was logged in, and the endpoint had an attribute. The missing check was a business rule. AI cannot know that an order belongs to someone unless you give it that information."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Broken access control in a workflow."
        }), " Step 3 may trust that step 1 checked permissions. But step 3 may also be reachable by itself. Each file may look correct. The bug is between the files."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Threat modeling."
        }), " Who might attack the system? What are the trust boundaries? What happens if a token leaks? These questions need a view of the whole system."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Confident wrong answers."
        }), " AI may report a bug that is not real. For example, it may flag SQL injection even though the value was parameterized earlier. It may also say code is safe when it did not understand the code."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Here is how I explain it: ", createVNode(_components.strong, {
        children: "an AI security review is a smoke detector, not a fire marshal."
      }), " A smoke detector is cheap and always on. It can find smoke. It cannot tell you that the building has poor exits. You need a person who understands the whole system for that."]
    }), "\n", createVNode(_components.p, {
      children: "AI can make both kinds of mistakes: it can raise a false alarm and it can also miss a real problem, so each part of the process needs a clear owner. This table shows the approach."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Concern"
          }), createVNode(_components.th, {
            children: "Who owns it"
          }), createVNode(_components.th, {
            children: "Type"
          }), createVNode(_components.th, {
            children: "Can it block a merge?"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Concatenated SQL, missing validation"
          }), createVNode(_components.td, {
            children: "AI agent (advisory) + CodeQL"
          }), createVNode(_components.td, {
            children: "AI flags, scanner confirms"
          }), createVNode(_components.td, {
            children: "Only the scanner"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Hardcoded secret in a diff"
          }), createVNode(_components.td, {
            children: "Secret scanning + push protection"
          }), createVNode(_components.td, {
            children: "Deterministic"
          }), createVNode(_components.td, {
            children: "Yes — blocks the push"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Vulnerable dependency (known CVE)"
          }), createVNode(_components.td, {
            children: "Dependabot + dependency review"
          }), createVNode(_components.td, {
            children: "Deterministic"
          }), createVNode(_components.td, {
            children: "Yes — as a required check"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "OWASP-category triage, CVE explanation"
          }), createVNode(_components.td, {
            children: "AI agent (advisory)"
          }), createVNode(_components.td, {
            children: "Probabilistic"
          }), createVNode(_components.td, {
            children: "No"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Remediation draft, security tests"
          }), createVNode(_components.td, {
            children: "AI agent (advisory)"
          }), createVNode(_components.td, {
            children: "Probabilistic"
          }), createVNode(_components.td, {
            children: "No"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Business-logic authorization"
          }), createVNode(_components.td, {
            children: "Human security engineer"
          }), createVNode(_components.td, {
            children: "Judgment"
          }), createVNode(_components.td, {
            children: "Yes — human gate"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Broken access control across workflow"
          }), createVNode(_components.td, {
            children: "Human security engineer"
          }), createVNode(_components.td, {
            children: "Judgment"
          }), createVNode(_components.td, {
            children: "Yes — human gate"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Threat model, trust boundaries"
          }), createVNode(_components.td, {
            children: "Human security engineer"
          }), createVNode(_components.td, {
            children: "Judgment"
          }), createVNode(_components.td, {
            children: "Yes — human gate"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Accountability for what ships"
          }), createVNode(_components.td, {
            children: "Human security engineer"
          }), createVNode(_components.td, {
            children: "Judgment"
          }), createVNode(_components.td, {
            children: "Always human"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The design is simple. The AI gives advice, the scanner blocks bad changes, and a person makes the final decision. The rest of this article shows how to build it."
    }), "\n", createVNode(_components.h2, {
      id: "the-architecture-advisory-ai-deterministic-gate-human-judgment",
      children: "The architecture: advisory AI, deterministic gate, human judgment"
    }), "\n", createVNode(_components.p, {
      children: "This diagram shows the whole system. The AI agent gives a fast first review, the scanners form the blocking gate, and the human answers the questions that tools cannot answer."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Layered diagram. A change made by a developer or Copilot agent passes down through three layers. The advisory layer is probabilistic and never blocks: a security agent, a cybersecurity agent and a Security Skill. The enforcement layer is deterministic and blocks: hooks, CodeQL, Dependabot and secret scanning. The judgment layer is human: a security engineer owns authorization, access control, threat model and sign-off. Only then does the change reach merge and deploy.",
          src: __0___images_copilot_security_review_three_layers_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — There are three layers. The AI gives advice. The scanners block. The human makes the final decision."
      })]
    }), "\n", createVNode(_components.p, {
      children: "The agent cannot merge code by itself, and its work goes to the scanners and then to a person. This is deliberate. An AI pass must never be the last step before deployment."
    }), "\n", createVNode(_components.h2, {
      id: "designing-the-two-agents",
      children: "Designing the two agents"
    }), "\n", createVNode(_components.p, {
      children: ["The earlier article introduced security as one role on the AI team. I split that role into two agents. Each agent looks at a different layer. This keeps the work focused. Both are ", createVNode(_components.code, {
        children: ".agent.md"
      }), " files in ", createVNode(_components.code, {
        children: ".github/agents/"
      }), ". These roles are a pattern you build. GitHub does not ship them as a ready-made team."]
    }), "\n", createVNode(_components.h3, {
      id: "the-security-agent-secure-coding-review",
      children: "The Security agent: secure-coding review"
    }), "\n", createVNode(_components.p, {
      children: "This agent reviews the code against secure-coding rules, checking login, authorization, sensitive data, secrets, and input validation. It stays close to the diff."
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
            children: "---"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "name"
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
            children: "security-review"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "description"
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
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Advisory secure-coding reviewer for the legacy backend. Use when reviewing a"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  diff, PR, endpoint, or data-access code for secure-coding issues: SQL built by"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  string concatenation, missing input validation, hardcoded secrets, missing or"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  mis-scoped authorization, sensitive data in logs, weak session handling."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Reviews against the security Skill's rules. Trigger on \"security review\","
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  \"check this for security\", \"is this endpoint safe\"."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "tools"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'read'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'search'"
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
            children: "---"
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
            children: "# Security review agent (advisory only)"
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
            children: "You are an advisory first-pass security reviewer. You do NOT approve, sign off,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "or merge. A human security engineer owns every decision."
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
            children: "## What to check"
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
            children: " Are all SQL queries parameterized? Flag any string concatenation into SQL."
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
            children: " Is every endpoint authorized, and is the authorization scoped to the caller's"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  resources — not just \"is the user logged in\"?"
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
            children: " Are there secrets (keys, connection strings, tokens) in source or config?"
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
            children: " Is sensitive data (PII, card data) logged, returned, or stored unencrypted?"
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
            children: " Is input validated at the boundary before it reaches business logic?"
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
            children: "## How to report"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Output three sections, in order: BLOCKING (must fix), REVIEW (a human must"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "judge), QUESTIONS (for the author). For anything about *who is allowed to do"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "what*, do not conclude — put it in QUESTIONS and say a human must decide."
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
            children: "## Hard honesty rules"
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
            children: " If you are not sure, say so. Never declare code \"secure\"."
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
            children: " You cannot see business rules. You do not know who owns a resource. State that"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  authorization-logic questions are outside what you can verify."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Two parts are especially important: the ", createVNode(_components.code, {
        children: "tools"
      }), " line and the honesty rules. This agent gets only ", createVNode(_components.code, {
        children: "read"
      }), " and ", createVNode(_components.code, {
        children: "search"
      }), ". It cannot edit files or run commands. A reviewer should not change the code it reviews. Least privilege also applies to AI agents. The honesty rules stop Copilot from making a confident claim about authorization. That is how my pen-test bug got a green tick."]
    }), "\n", createVNode(_components.h3, {
      id: "the-cybersecurity-agent-owasp-dependencies-api-security",
      children: "The Cybersecurity agent: OWASP, dependencies, API security"
    }), "\n", createVNode(_components.p, {
      children: "This agent looks at the wider application, checking the OWASP Top 10, dependencies, APIs, and basic threats."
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
            children: "---"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "name"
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
            children: "cybersecurity-analysis"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "description"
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
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Advisory application-security analyst. Use when validating against OWASP Top"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  10, triaging dependency vulnerabilities and CVEs, reviewing API security"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  (authn, rate limiting, input handling), or doing lightweight threat analysis"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  on a feature. Explains scanner findings in plain language and drafts"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  remediation. Trigger on \"OWASP check\", \"triage this CVE\", \"threat model this\","
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  \"review our API security\"."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "tools"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'read'"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "'search'"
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
            children: "---"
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
            children: "# Cybersecurity analysis agent (advisory only)"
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
            children: "You analyse the application as an attacker would think about it. You do NOT"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "run scans yourself and you do NOT replace CodeQL, Dependabot, or a penetration"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "test. You explain, prioritise, and draft."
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
            children: "## What to do"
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
            children: " Map findings to OWASP Top 10 categories using a shared vocabulary."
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
            children: " Take Dependabot / dependency-review output and explain, per CVE, whether our"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  usage is actually exposed, and rank the upgrades by real risk."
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
            children: " Review API endpoints for authentication, rate limiting, and input handling."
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
            children: " Draft a lightweight threat sketch: assets, likely attackers, trust boundaries."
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
            children: "## How to report"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Prioritised list: risk, why it matters here, suggested fix, and confidence."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Always mark confidence. Separate \"the scanner found this\" (fact) from \"I think"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "this might be an issue\" (opinion)."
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
            children: "## Hard honesty rules"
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
            children: " Threat modeling here is a starting sketch for a human, not a real threat model."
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
            children: " You can produce false positives. Say when a finding needs human confirmation."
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
            children: " Never say the application is secure. That is not a claim any tool can make."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "How do they work together? The security agent reviews a diff during development and pull request review. The cybersecurity agent looks at a feature or release. Use it before a release, after a scanner alert, or when you design a new API. An orchestrator can send an endpoint review to the security agent and CVE work to the cybersecurity agent. Remember that you designed this split. These are not two employees. Both agents give advice. Neither one is a gate."
    }), "\n", createVNode(_components.h2, {
      id: "the-security-skill-encode-your-rules-not-generic-advice",
      children: "The Security Skill: encode YOUR rules, not generic advice"
    }), "\n", createVNode(_components.p, {
      children: ["On its own, a Copilot security agent gives general OWASP advice. Your rules make it more useful. A Skill is the playbook the agent uses. My ", createVNode(_components.a, {
        href: "../github-copilot-skills-deep-dive",
        children: "Copilot Skills explainer"
      }), " explains Skills in more detail. The ", createVNode(_components.a, {
        href: "../build-azure-copilot-skill-secure-cost-aware-bicep",
        children: "Azure secure-baseline Skill post"
      }), " shows the same idea for cloud rules."]
    }), "\n", createVNode(_components.p, {
      children: ["Here is part of a ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " file under ", createVNode(_components.code, {
        children: ".github/skills/secure-coding-standards/"
      }), ". It contains real rules."]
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
            children: "---"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "name"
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
            children: "secure-coding-standards"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#22863A",
              "--shiki-dark": "#8DDB8C"
            },
            children: "description"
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
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Our secure-coding rules and security review checklist for the legacy backend."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  Load when reviewing code for security or writing new data-access, auth, or"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  API code. Covers parameterized queries, per-resource authorization, secrets,"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "  PII handling, and audit logging."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "---"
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
            children: "# Secure coding standards (enforced by review + scanners)"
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
            children: "## Data access"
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
            children: " Parameterized queries or EF Core only. String-concatenated SQL is a BLOCKING"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  issue, no exceptions."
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
            children: " Never build a query from request input directly."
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
            children: "## Authorization — the one we get wrong most"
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
            children: " Every endpoint has an authorization policy. Authenticated is not authorized."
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
            children: " Every action on a resource must verify the caller OWNS or may access THAT"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  resource, not just that they are logged in. Check "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "`resource.OwnerId == userId`"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  (or the equivalent policy) before read, update, or delete."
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
            children: " When you cannot tell from the code who owns a resource, escalate to a human."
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
            children: "## Secrets"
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
            children: " No secrets in source or config. Ever. Connection strings, keys, tokens go to"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  Azure Key Vault and are read via managed identity."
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
            children: " A secret-shaped string in a diff is BLOCKING."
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
            children: "## Sensitive data (PII)"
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
            children: " Never log PII or card data. Never return more fields than the caller needs."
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
            children: " Sensitive columns are encrypted at rest."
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
            children: "## Audit logging"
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
            children: " Log security-relevant actions (login, permission change, data export) as"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  structured events with actor, action, resource, and timestamp. No PII in logs."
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
            children: "## Review checklist the agent must apply"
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
            children: " Any string-concatenated SQL? -> BLOCKING"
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
            children: " Every endpoint authorized AND scoped to the caller's resource? -> if unsure, HUMAN"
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
            children: " Any secret in source/config? -> BLOCKING"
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
            children: " Any PII logged or over-returned? -> BLOCKING"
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
            children: " Are security-relevant actions audit-logged? -> REVIEW"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The authorization rule is the most important one. It tells the agent to ", createVNode(_components.em, {
        children: "ask a human"
      }), " when it cannot tell who owns a resource. This turns the agent’s biggest blind spot into a clear question. The agent does not pretend to know."]
    }), "\n", createVNode(_components.h2, {
      id: "making-security-enforceable-not-advisory",
      children: "Making security enforceable, not advisory"
    }), "\n", createVNode(_components.p, {
      children: "Everything so far is advice. Advice cannot stop a bad merge, so the scanner layer does that job, and it is separate from the AI. My review-limits post makes the same point about code review. AI can advise, but security gates must be enforceable."
    }), "\n", createVNode(_components.p, {
      children: "Three scanners do the real blocking, all of them GitHub features, including features in GitHub Advanced Security. Check which features your plan supports:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "CodeQL / code scanning (SAST)."
        }), " It can find injection, unsafe deserialization, and similar problems. Make it a ", createVNode(_components.strong, {
          children: "required status check"
        }), ". Then a pull request cannot merge when it adds a serious alert."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Dependabot + dependency review."
        }), " Dependabot finds packages with known CVEs. Dependency review shows what a pull request adds. Make this a required check."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Secret scanning + push protection."
        }), " Secret scanning looks for keys and other credentials. Push protection can ", createVNode(_components.strong, {
          children: "block the push"
        }), " before a secret enters the repository. Also scan the history of a legacy repository. Old secrets may already be there."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Put these checks behind ", createVNode(_components.strong, {
        children: "branch protection"
      }), ". A pull request cannot merge until the checks pass and a human approves it."]
    }), "\n", createVNode(_components.p, {
      children: ["You can also check code on the developer’s machine with Copilot ", createVNode(_components.strong, {
        children: "Hooks"
      }), ". Hooks run shell commands outside the AI model. A ", createVNode(_components.code, {
        children: "preToolUse"
      }), " hook can deny a tool call. A ", createVNode(_components.code, {
        children: "sessionEnd"
      }), " hook can save a transcript. My ", createVNode(_components.a, {
        href: "../github-copilot-hooks-for-beginners",
        children: "Hooks for beginners post"
      }), " explains the details. Here is an example of ", createVNode(_components.code, {
        children: ".github/hooks/security-gate.json"
      }), " that blocks secrets and records the session:"]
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  \"version\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "1"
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "  \"hooks\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    \"preToolUse\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"match\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": { "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "\"tool\""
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
            children: "\"edit\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " },"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"run\""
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
            children: "\"scripts/hooks/scan-secrets.sh "
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: "$COPILOT_TOOL_FILE"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#F47067"
            },
            children: "\\\""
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
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"onNonZeroExit\""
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
            children: "\"deny\""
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"denyMessage\""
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
            children: "\"Blocked: a secret-shaped value or new vulnerable dependency was detected. Move secrets to Key Vault and re-run.\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ],"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "    \"sessionEnd\""
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: ": ["
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      {"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"run\""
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
            children: "\"scripts/hooks/audit-log.sh\""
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
              color: "#005CC5",
              "--shiki-dark": "#8DDB8C"
            },
            children: "        \"onNonZeroExit\""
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
            children: "\"warn\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    ]"
          })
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "}"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.code, {
        children: "preToolUse"
      }), " hook runs a secret and dependency scan before an edit is saved. A failed scan denies the edit. The result is the same each time. The ", createVNode(_components.code, {
        children: "sessionEnd"
      }), " hook records what the agent did. This helps with audits. Check the current docs before using these hook keys. The format has changed during the preview period."]
    }), "\n", createVNode(_components.p, {
      children: ["The whole model fits in one sentence: ", createVNode(_components.strong, {
        children: "the AI advises; the scanner blocks; the human decides."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "a-legacy-security-hardening-workflow",
      children: "A legacy security hardening workflow"
    }), "\n", createVNode(_components.p, {
      children: "The order matters when you secure a legacy system. Start with the cheap automated checks, then use human time on the smaller set of hard problems."
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Turn on the scanners first."
        }), " Use CodeQL, Dependabot, secret scanning, push protection, and a history scan. These checks find many basic problems without AI."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Use the cybersecurity agent to sort the alerts."
        }), " It can turn fifty alerts into a short list with a priority and an explanation."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Use the security agent on login, authorization, and data-access code."
        }), " Ask it to check the rules in your Skill."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Use human time on the hard questions."
        }), " Start with the highest-risk endpoints and use the checklist below."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Turn each confirmed bug into a test."
        }), " The agent can draft the test. A person must first confirm that the test fails on the old code. This is the characterization-test approach applied to security: pin the current behaviour in a test first, watch it fail on the old code, and only then change anything."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Add the checks to branch protection."
        }), " This stops the same debt from returning."]
      }), "\n"]
    }), "\n", createVNode(_components.h3, {
      id: "the-human-owned-security-checklist",
      children: "The human-owned security checklist"
    }), "\n", createVNode(_components.p, {
      children: "Copy this into your pull request template. AI cannot answer these questions, and they are the ones that often find serious bugs. If you remember one thing from this article, remember this list."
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
            children: "## Human security review (AI cannot answer these)"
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
            children: "Authorization & access control"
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
            children: " [ ] Can this action only be performed on resources the CALLER owns/may access?"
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
            children: " [ ] Did I try changing the ID to another user's resource — is it blocked?"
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
            children: " [ ] Across this multi-step flow, is every step independently authorized,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "      or does a later step trust an earlier one that is also reachable directly?"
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
            children: " [ ] Can a lower-privilege role reach a higher-privilege action by any path?"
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
            children: "Trust boundaries & threat model"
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
            children: " [ ] What is the worst thing an attacker does if this input/token is malicious?"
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
            children: " [ ] What data crosses a trust boundary here, and is it validated on the far side?"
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
            children: " [ ] If this credential leaks, what is the blast radius?"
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
            children: "Data & accountability"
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
            children: " [ ] Is any new PII stored/logged/returned that should not be?"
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
            children: " [ ] Are security-relevant actions audit-logged with actor and resource?"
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
            children: " [ ] Who signs off that this is safe to ship? (name a human)"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Every item on this list failed silently in the system from my pen test. A simple pattern matcher could not find any of them. That is the point."
    }), "\n", createVNode(_components.h2, {
      id: "the-honest-limitations-and-a-warning-about-security-theater",
      children: "The honest limitations, and a warning about security theater"
    }), "\n", createVNode(_components.p, {
      children: "Here are the limits again:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["A passing AI security review is ", createVNode(_components.strong, {
          children: "not"
        }), " security approval. It only means that the agent checked for some obvious problems."]
      }), "\n", createVNode(_components.li, {
        children: ["The agent can produce ", createVNode(_components.strong, {
          children: "false positives"
        }), " and ", createVNode(_components.strong, {
          children: "false negatives"
        }), ". Both are normal. Plan for both."]
      }), "\n", createVNode(_components.li, {
        children: ["It cannot know ", createVNode(_components.strong, {
          children: "who may do what"
        }), " in your business. This question needs a person."]
      }), "\n", createVNode(_components.li, {
        children: ["Roles, Skills, and hooks are a ", createVNode(_components.strong, {
          children: "pattern you build"
        }), ". They are not a security team that you install."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The main danger is security theater. A green AI check can make people feel safe while real bugs remain. This is worse than having no AI check because false confidence can stop the human review. Do not treat the AI result as the finish line. Keep the human gate and the required scanners. Use AI to find the simple problems."
    }), "\n", createVNode(_components.h2, {
      id: "my-recommendation",
      children: "My recommendation"
    }), "\n", createVNode(_components.p, {
      children: "After using this approach on real legacy systems, this is my advice."
    }), "\n", createVNode(_components.p, {
      children: ["Build both agents. Use them to sort alerts, explain CVEs, and draft fixes and security tests. This can save your team days. But set up the scanner layer ", createVNode(_components.em, {
        children: "first"
      }), " and make it required. That is what protects the repository. Use your security experts for authorization, access control, and threat modeling. Use AI to clear the simple work so people can focus on the hard questions."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A GitHub Copilot security agent helps with review and triage. It is not security approval."
      }), "\n", createVNode(_components.li, {
        children: "It can find clear patterns such as string-built SQL, secrets, and missing authorization attributes. It can miss business-logic authorization and broken access control."
      }), "\n", createVNode(_components.li, {
        children: "It can report a bug that is not real or say that unsafe code is safe. Plan for both errors."
      }), "\n", createVNode(_components.li, {
        children: "The safe design is an AI first review, a Skill with your rules, required scanners, and a human decision."
      }), "\n", createVNode(_components.li, {
        children: "Use branch protection and a Copilot hook to block secrets locally and record the session."
      }), "\n", createVNode(_components.li, {
        children: "The AI advises; the scanner blocks; the human decides."
      }), "\n", createVNode(_components.li, {
        children: "AI raises the floor (nobody ships the obvious flaw) but not the ceiling (the flaws that hurt are still human-judgment problems)."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "conclusion",
      children: "Conclusion"
    }), "\n", createVNode(_components.p, {
      children: ["The pen-test finding taught me this: ", createVNode(_components.strong, {
        children: "AI security tools raise the floor, but not the ceiling."
      }), " They can stop string-built SQL and hardcoded keys. That is valuable. But the flaw that let one customer cancel another customer’s order was not a pattern problem. It was a judgment problem. People still need to do that work."]
    }), "\n", createVNode(_components.p, {
      children: "Use the agents to find the obvious problems. Use scanners as the blocking wall. Let security experts answer the questions only they can answer. In the next article, I will connect these role agents into one team. The security agent will work with developer, tester, and architect roles. A person will still decide what ships. Build the tools. Keep the gate. Let people make the final judgment."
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

const url = "src/content/blog/legacy-modernization/github-copilot-security-agent-legacy-systems/github-copilot-security-agent-legacy-systems.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-security-agent-legacy-systems/github-copilot-security-agent-legacy-systems.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/legacy-modernization/github-copilot-security-agent-legacy-systems/github-copilot-security-agent-legacy-systems.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
