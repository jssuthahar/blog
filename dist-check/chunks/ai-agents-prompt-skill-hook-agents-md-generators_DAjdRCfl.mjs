import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import { $ as $$ShortHighlight } from './ShortHighlight_CO6_hVqf.mjs';
import 'clsx';

const __0___images_ai_meta_agents_staged_check_vs_library_audit_png__ = new Proxy({"src":"/_astro/ai-meta-agents-staged-check-vs-library-audit.DGoKM2G9.png","width":1778,"height":1102,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/images/ai-meta-agents-staged-check-vs-library-audit.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/images/ai-meta-agents-staged-check-vs-library-audit.png");
							return target[name];
						}
					});

const __1___images_ai_hooks_generator_rule_to_hook_png__ = new Proxy({"src":"/_astro/ai-hooks-generator-rule-to-hook.AjUwMyND.png","width":1278,"height":1338,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/images/ai-hooks-generator-rule-to-hook.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/images/ai-hooks-generator-rule-to-hook.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The Meta Agents: Prompt, Skill, Hook and AGENTS.md Generators",
  "seoTitle": "AI Agents That Build AI Agents",
  "description": "The four AI agents that build the other twenty-six (prompt engineering, skill builder, hooks generator and AGENTS.md generator) and what they cost.",
  "highlight": "Once a project has two dozen agent prompts, the prompts, skills and hooks become a codebase of their own, and they drift like one. Four meta agents maintain it: one fixes prompts with the smallest change, one builds skills from repeated review comments, one turns rules into hooks or refuses, and one moves shared rules into AGENTS.md before the copies drift apart.",
  "publishedAt": "2026-10-05T00:00:00.000Z",
  "updatedAt": "2026-10-01T00:00:00.000Z",
  "category": "copilot",
  "tags": ["AI Coding Agents", "GitHub Copilot", "Prompt Engineering", "Copilot Skills", "SKILL.md", "Hooks", "AGENTS.md", "Automation"],
  "series": "ai-agent-team",
  "seriesOrder": 9,
  "cover": "./images/ai-agents-prompt-skill-hook-agents-md-generators-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"The AI Engineering Team\" above the title \"Agents that build agents\" and the line \"Prompt, skill, hook and AGENTS.md generators.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"Twenty-six prompts, four styles, no owner\", an arrow labelled \"drift\" to an amber box reading \"A hook that checks staged files never audits what came before\", and an arrow labelled \"the fix\" to a green box reading \"Meta agents audit the library, say what not to output\".",
  "draft": true,
  "faq": [{
    "q": "What makes an AI agent prompt actually work?",
    "a": "A refusal condition. Telling an agent what not to output (do not report a finding without an exploit path, never invent a missing requirement) improves results more reliably than extra instruction about what to produce. Put it on its own line, where both a reader and a hook can find it."
  }, {
    "q": "How do you decide what belongs in a Copilot Skill?",
    "a": "Derive it from evidence, not intentions. Collect the review comments your team actually repeats and the bugs that recur. A skill written from what you think your standards are describes an aspiration; one written from repeated comments describes the codebase you have."
  }, {
    "q": "Why do some AGENTS.md rules never get followed?",
    "a": "Because they are not checkable. A rule like \"keep concerns separated\" cannot be verified by anything, so nothing enforces it and drift is invisible. If a rule cannot be turned into a script, the problem is usually the wording of the rule, not the tooling."
  }, {
    "q": "How fast does a pre-commit hook need to be?",
    "a": "Under about two seconds, and never flaky. Past that, people start passing --no-verify, and a bypassed hook is worse than no hook because it looks like protection. Move slow checks such as the analyzer to pre-push or CI."
  }, {
    "q": "Should a rule live in a prompt or in AGENTS.md?",
    "a": "In AGENTS.md if more than one agent needs it. Once the same rule is pasted into three prompt files it will drift, and the copy that gets updated is never the one the failing agent read."
  }, {
    "q": "Why does a new git hook miss problems that already exist?",
    "a": "Most pre-commit hooks check only the files being committed. A file added before the hook, or in the same commit, is never checked until someone edits it. When you add a hook, run its check once over the whole repository."
  }],
  "quiz": [{
    "q": "Across the whole prompt library, which single kind of change improved agent output the most?",
    "options": ["Longer instructions about what to produce", "Adding examples of good tone", "Refusal conditions: telling the agent what not to output, on a line of its own", "Switching to a larger model"],
    "answer": "C",
    "explain": "The security agent improved when told not to report a finding without an exploit path. The analyst improved when forbidden to invent a business rule. Hard boundaries are followed almost exactly; generation instructions loosely.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "monitoring.md contains 'Never anything that identifies a person' mid-sentence on line 18. Why does the refusal-condition hook still fail it?",
    "options": ["The hook ignores Markdown files", "The word 'Never' is misspelled", "The file is too long", "The hook looks for a line that starts with Do not, Never or If you cannot, and this refusal is buried mid-line"],
    "answer": "D",
    "explain": "The smallest fix is one line: lift the sentence onto its own line. The meaning doesn't change, and both the hook and the next reader can now find it.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "Where should the skill builder agent get the rules it puts in a SKILL.md?",
    "options": ["From a generic style guide", "From review comments the team has repeated three or more times, with right and wrong pairs from real files", "From what the team believes its standards are", "From the model's training data"],
    "answer": "B",
    "explain": "A skill written from intentions describes a codebase you don't have. Every rule worth keeping is something someone already said more than twice in a pull request, and noting the cause stops the rule being argued about.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }, {
    "q": "A pre-commit hook takes nine seconds. What happens within a fortnight?",
    "options": ["People start passing --no-verify by habit, which quietly disables every other hook too", "Nothing; developers wait", "Git disables it automatically", "It moves itself to CI"],
    "answer": "A",
    "explain": "A pre-commit hook has about two seconds and must never be flaky. Slow checks such as flutter analyze go in pre-push or CI. A bypassed hook is worse than none because it looks like protection.",
    "exam": "AZ-400",
    "skill": "Design and implement a source control strategy"
  }, {
    "q": "The same Firebase rule appears in five prompts in five wordings. What should happen?",
    "options": ["Keep all five so each agent has it", "Move the rule to AGENTS.md, which every agent reads, so there is one copy to update", "Delete it from every prompt", "Turn each copy into a separate skill"],
    "answer": "B",
    "explain": "When a rule changes, one copy gets updated and four go on teaching the old version. Once two agents need a rule, AGENTS.md is the deduplication layer.",
    "exam": "GH-300",
    "skill": "Apply prompt engineering and context crafting"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-does-a-prompt-library-look-like-after-a-few-months",
    "text": "What does a prompt library look like after a few months?"
  }, {
    "depth": 2,
    "slug": "the-command-that-audits-the-whole-library",
    "text": "The command that audits the whole library"
  }, {
    "depth": 2,
    "slug": "what-did-the-whole-library-teach",
    "text": "What did the whole library teach?"
  }, {
    "depth": 2,
    "slug": "the-prompt-engineering-agent",
    "text": "The Prompt Engineering Agent"
  }, {
    "depth": 2,
    "slug": "the-skill-builder-agent",
    "text": "The Skill Builder Agent"
  }, {
    "depth": 2,
    "slug": "the-hooks-generator-agent",
    "text": "The Hooks Generator Agent"
  }, {
    "depth": 2,
    "slug": "the-agentsmd-generator-agent",
    "text": "The AGENTS.md Generator Agent"
  }, {
    "depth": 2,
    "slug": "mistakes-worth-skipping",
    "text": "Mistakes worth skipping"
  }, {
    "depth": 2,
    "slug": "what-changes-with-the-meta-agents",
    "text": "What changes with the meta agents?"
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
    "slug": "the-next-prompt",
    "text": "The next prompt"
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
      children: ["Once a project has two dozen agent prompts, the prompts, skills and hooks become a codebase of their own, and they drift like one. Four meta agents maintain it. One fixes a prompt with the smallest change that works. One builds skills from the review comments your team actually repeats. One turns a rule into a hook, or says the rule is too vague to check. One moves shared rules into ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " before the copies drift apart."]
    }), "\n", createVNode(_components.p, {
      children: ["Picture the evening someone sits down to tidy the agent prompts on a project like MSDevBuild Eats. There are prompts for every role from ", createVNode(_components.a, {
        href: "/blog/ai-coding-agent-team-software-project/",
        children: "the earlier parts of this series"
      }), ". They were written over weeks by several people, each solving the problem in front of them. Nobody did anything wrong. Nobody owned the whole either."]
    }), "\n", createVNode($$Callout, {
      type: "tip",
      title: "The meta agents, on a real prompt library",
      children: createVNode(_components.p, {
        children: [createVNode(_components.strong, {
          children: "MSDevBuild Eats"
        }), " keeps fifteen agent prompts in ", createVNode(_components.a, {
          href: "https://github.com/jssuthahar/food-delivery-app/tree/main/.ai/prompts",
          children: createVNode(_components.code, {
            children: ".ai/prompts/"
          })
        }), ", two skills in ", createVNode(_components.code, {
          children: ".github/skills/"
        }), ", and the hooks that police them in ", createVNode(_components.code, {
          children: ".githooks/"
        }), ". The four meta prompts are committed too: ", createVNode(_components.code, {
          children: "prompt-engineer.md"
        }), ", ", createVNode(_components.code, {
          children: "skill-builder.md"
        }), ", ", createVNode(_components.code, {
          children: "hooks-generator.md"
        }), " and ", createVNode(_components.code, {
          children: "agents-md-generator.md"
        }), "."]
      })
    }), "\n", createVNode(_components.h2, {
      id: "what-does-a-prompt-library-look-like-after-a-few-months",
      children: "What does a prompt library look like after a few months?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "What you find"
          }), createVNode(_components.th, {
            children: "Why it happened"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Several house styles"
          }), createVNode(_components.td, {
            children: "Each author wrote the way they write"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Prompts that never say what shape the output takes"
          }), createVNode(_components.td, {
            children: "The first version worked once and was saved"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "The same rule in several prompts, worded differently"
          }), createVNode(_components.td, {
            children: "Copied when needed, updated where noticed"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A check that exists and has never run on old files"
          }), createVNode(_components.td, {
            children: "The hook only looks at what is being committed"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The last row is the subtle one, and it is real in MSDevBuild Eats."
    }), "\n", createVNode(_components.h2, {
      id: "the-command-that-audits-the-whole-library",
      children: "The command that audits the whole library"
    }), "\n", createVNode(_components.p, {
      children: ["The repository’s ", createVNode(_components.code, {
        children: "pre-commit"
      }), " hook has a rule: every prompt in ", createVNode(_components.code, {
        children: ".ai/prompts/"
      }), " must state a refusal condition, a line starting with ", createVNode(_components.em, {
        children: "Do not"
      }), ", ", createVNode(_components.em, {
        children: "Never"
      }), " or ", createVNode(_components.em, {
        children: "If you cannot"
      }), ". It checks only staged files. Run the same check once over everything:"]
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .ai/prompts/*.md"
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
            children: " -qiE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^(do not|never|if you cannot)'"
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
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"no refusal condition: "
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
              color: "#6F42C1",
              "--shiki-dark": "#F69D50"
            },
            children: "grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -niE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"never|do not\""
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .ai/prompts/monitoring.md"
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
            children: "no refusal condition: .ai/prompts/monitoring.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "18:   device class, backend mode). Never anything that identifies a person."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Fourteen prompts pass. ", createVNode(_components.code, {
        children: "monitoring.md"
      }), " fails, and not because it lacks a boundary. Its only refusal is mid-sentence on line 18, where neither the hook’s pattern nor a skimming reader will find it. The prompt and the hook arrived in the same commit, so the hook has never looked at it, and it will fail the next time anyone edits that file for an unrelated reason."]
    }), "\n", createVNode(_components.p, {
      children: "The other two library checks come back clean when run the same way: no rule repeated across three prompts, and every file path the two skills cite still exists."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Two step flows side by side. On the left, checked when staged, with the hook arriving in the same commit: 15 prompts in .ai/prompts, written over weeks by several people; a pre-commit refusal-condition check that looks only at the files you stage; monitoring.md is never staged again, so it is never checked; its only refusal is mid-sentence, on line 18, \"Never anything that…\". The red outcome: passes because nobody touched it. On the right, checked across the library, with the meta agents auditing what exists: run the check over every prompt once, not only what is staged today; 14 pass and monitoring.md fails, one finding rather than fifteen; the prompt agent makes the smallest diff, putting the refusal on its own line; duplicates none and dead skill paths none, so the other two checks pass. The green outcome: all 15 prompts state what not to output.",
          src: __0___images_ai_meta_agents_staged_check_vs_library_audit_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — the same refusal-condition rule, checked only on staged files and checked across the whole library."
      })]
    }), "\n", createVNode($$ShortHighlight, {
      slugs: ['ai-meta-agents-say-what-not-to-output']
    }), "\n", createVNode(_components.h2, {
      id: "what-did-the-whole-library-teach",
      children: "What did the whole library teach?"
    }), "\n", createVNode(_components.p, {
      children: "Almost every improvement that mattered was a refusal condition."
    }), "\n", createVNode(_components.p, {
      children: ["Look back through this series and the pattern is hard to miss. ", createVNode(_components.a, {
        href: "/blog/ai-agents-security-cybersecurity-penetration-testing/",
        children: "The security agent"
      }), " got useful when it was told not to report a finding it could not write an exploit path for. The business analyst agent got useful when it was forbidden to invent a business rule. The review agent stopped producing noise when uncited findings were dropped."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Telling an agent what to withhold changes output quality more than telling it what to produce."
      }), " Instructions about what to generate are followed loosely. A hard boundary about what not to emit is followed almost exactly, and it is the boundary that makes the output trustworthy enough to act on."]
    }), "\n", createVNode(_components.h2, {
      id: "the-prompt-engineering-agent",
      children: "The Prompt Engineering Agent"
    }), "\n", createVNode(_components.p, {
      children: "This one does not write prompts from scratch. It diagnoses prompts that underperform, which is a much easier job to do well."
    }), "\n", createVNode(_components.p, {
      children: ["The input that makes it work is not the prompt alone. It is ", createVNode(_components.strong, {
        children: "the prompt, plus a bad output, plus what you actually wanted."
      }), " Give it only the prompt and you get generic advice about being more specific. Give it the essay you did not want next to the table you did, and it finds the missing constraint."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the prompt file, one disappointing output, a description of the expected output, and how often it goes wrong."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " a revised prompt, the single change most responsible for the fix, and a test case you can rerun."]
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
            children: "<!-- .ai/prompts/prompt-engineer.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Prompt under review: {file}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "An output I did not want: {paste}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "What I wanted instead: {describe}. Frequency: {always / sometimes}"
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
            children: "Diagnose in this order:"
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
            children: " Is the OUTPUT SHAPE specified? Table, diff, file, list, length."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   Unspecified shape is the most common cause of a wrong-looking answer."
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
            children: " Are there REFUSAL CONDITIONS, each on its own line? What must this"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   agent decline to produce, and what should it say instead?"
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
            children: " Is any input missing that the agent has to guess at?"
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
            children: " Is the scope wider than one job? Two jobs in one prompt means"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   both are done at 70%."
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
            children: "Return: the revised prompt, ONE sentence on the change that mattered"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "most, and a test case that distinguishes good output from bad."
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
            children: "Do not rewrite the whole prompt when one constraint fixes it."
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["For ", createVNode(_components.code, {
        children: "monitoring.md"
      }), " the smallest change is one line: lift “Never anything that identifies a person” out of the middle of point 4 onto a line of its own, as ", createVNode(_components.code, {
        children: "Never include anything that identifies a person in an error report."
      }), " The meaning does not change. Both the hook and the next reader can now find it."]
    }), "\n", createVNode(_components.p, {
      children: "The last line of the prompt is not politeness. A prompt agent that returns a full rewrite every time leaves no way to learn which change worked."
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
            children: "# .githooks/pre-commit: a prompt without boundaries is a wish"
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
            children: " '^\\.ai/prompts/.*\\.md$'"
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
            children: " -qiE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '^(do not|never|if you cannot)'"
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
            children: " \"prompt: "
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
            children: " has no refusal condition.\""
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
            children: " \"State what this agent must NOT output, and what it says instead.\""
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
            children: "Output shaping · refusal conditions · scope narrowing"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A prompt that disappoints twice"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A prompt file states no boundary on its output"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-skill-builder-agent",
      children: "The Skill Builder Agent"
    }), "\n", createVNode(_components.p, {
      children: ["A prompt is for one job. A skill is knowledge many jobs load; ", createVNode(_components.a, {
        href: "/blog/github-copilot-skills-deep-dive/",
        children: "the Copilot Skills guide"
      }), " covers what a skill is and how it loads. This section is only about producing a good one."]
    }), "\n", createVNode(_components.p, {
      children: ["The common first mistake is the source material. A skill written from what you believe your standards are is a good document about a codebase you do not have. The version that works comes from evidence. ", createVNode(_components.strong, {
        children: "Collect your own review comments."
      }), " Every rule worth putting in a skill is something somebody has already said more than twice in a pull request, and that history is sitting in your repository host."]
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
            children: "gh"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " pr"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " list"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --state"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " merged"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --limit"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " 200"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " --json"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " number"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '.[].number'"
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
            children: " xargs"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -I"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "{} gh pr view {} --comments --json comments \\"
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
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '.comments[].body'"
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: " >"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " /tmp/review-comments.txt"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it gets:"
      }), " the repeated review comments, two or three exemplary files, and two that are not."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "What it returns:"
      }), " a ", createVNode(_components.code, {
        children: "SKILL.md"
      }), " with rules, each with a right-and-wrong pair from real code and a note on which comment caused it."]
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
            children: "<!-- .ai/prompts/skill-builder.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Evidence: review comments repeated 3+ times: {file}"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Good examples: {paths}. Code we would not repeat: {paths}"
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
            children: "Produce a SKILL.md where every rule is:"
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
            children: " Stated as an instruction, not a principle."
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "  \"No Firestore import outside lib/data/\", not \"separate concerns\"."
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
            children: " Backed by a SHORT right/wrong pair from the real files above."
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
            children: " Traceable: which review comment or bug caused this rule to exist."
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
            children: "Constraints:"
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
            children: " Do not include anything the evidence does not support."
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
            children: " Do not repeat what AGENTS.md already says. Cite it instead."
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
            children: " Keep it short enough to load in full; split by topic if it grows."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The traceability line pays off months later when someone asks why a rule exists. A rule with a cause gets respected. A rule without one gets argued about in every review."
    }), "\n", createVNode(_components.p, {
      children: "The skill’s examples cite real paths, and real paths move. MSDevBuild Eats checks that on every push; today all nine paths cited by its two skills still exist."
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
            children: "# .githooks/pre-push: skills rot when the code they cite moves"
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
            children: " skill "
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
            children: " ls-files"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '.github/skills/**/SKILL.md'"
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
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  for"
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: " path "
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
            children: " -oE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '(lib|test)/[a-zA-Z0-9_/]+\\.dart'"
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
            children: "$skill"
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
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "    [ "
          }), createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "-e"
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
            children: "$path"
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
            children: " {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "      echo"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " \"skill: "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$skill"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " references "
          }), createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "$path"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ", which no longer exists.\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "      exit"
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
            children: "    }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D73A49",
              "--shiki-dark": "#F47067"
            },
            children: "  done"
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
            children: "Evidence gathering from review history · rule writing · example selection"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "The same review comment appearing a third time"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A skill cites a file path that no longer exists"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-hooks-generator-agent",
      children: "The Hooks Generator Agent"
    }), "\n", createVNode(_components.p, {
      children: "This agent translates a rule into a script. It often comes back and says the rule cannot be translated, and that refusal is its most useful output."
    }), "\n", createVNode(_components.p, {
      children: ["“Handle errors properly” is a reasonable sentence. Ask what a script would look for, and the answer is nothing; the rule says nothing checkable. Rewritten as “no empty catch blocks, and every repository returns a ", createVNode(_components.code, {
        children: "Result"
      }), "”, it becomes two hooks that run in under a second. ", createVNode(_components.strong, {
        children: "If a rule cannot become a hook, the rule is usually vague rather than the tooling limited."
      })]
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Flowchart. Start: a rule from AGENTS.md or an ADR. Can a script check it? If no, rewrite it checkably. If yes, write a script over changed files only. Under two seconds? If no, move it to pre-push or CI. If yes, write two fixtures, one that fails and one that passes. End: install, then run once over the whole repo.",
          src: __1___images_ai_hooks_generator_rule_to_hook_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 2 — the hooks generator’s path from a rule to a hook, including the two places it says no."
      })]
    }), "\n", createVNode(_components.p, {
      children: ["The last box is the ", createVNode(_components.code, {
        children: "monitoring.md"
      }), " lesson. A hook that only checks changed files never audits what came before it. Run it once over the whole repository the day you install it."]
    }), "\n", createVNode(_components.p, {
      children: ["There is an operational budget too. A pre-commit hook has about two seconds. Past that, or if it is flaky, people start passing ", createVNode(_components.code, {
        children: "--no-verify"
      }), ", and a bypassed hook is worse than none because it looks like protection. MSDevBuild Eats keeps ", createVNode(_components.code, {
        children: "flutter analyze"
      }), " in ", createVNode(_components.code, {
        children: "pre-push"
      }), " for exactly this reason."]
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
            children: "<!-- .ai/prompts/hooks-generator.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Rule: \"{rule}\". Repo layout: {tree}. Stage: pre-commit / pre-push / CI"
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
            children: "First, answer honestly: can a script check this rule?"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "If not, say what makes it uncheckable and propose a checkable rewrite."
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Do NOT produce a hook that approximates a vague rule. A hook with"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "false positives gets disabled within a week."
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
            children: "If yes, produce:"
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
            children: " The script. Only staged or changed files."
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
            children: " A failure message that says what to DO, not what went wrong."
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
            children: " Two fixtures: one that must fail, one that must pass."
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
            children: " The measured runtime, and if it exceeds 2s at pre-commit,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   say which later stage it belongs in instead."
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
            children: " A one-off command that runs the same check over the whole repo."
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Point 2 changes adoption. “Violation of rule 4” makes someone go looking. “Move the import into a data source under ", createVNode(_components.code, {
        children: "lib/data/"
      }), "” makes them fix it and carry on."]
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
            children: "Shell and CI scripting · staged-file filtering · fixture testing"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new rule in AGENTS.md or an ADR"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "A hook has no fixtures or exceeds its time budget"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-agentsmd-generator-agent",
      children: "The AGENTS.md Generator Agent"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.a, {
        href: "/blog/agents-md-complete-playbook/",
        children: "The AGENTS.md playbook"
      }), " covers what belongs in this file. This section is about the role it plays once many agents exist: ", createVNode(_components.strong, {
        children: [createVNode(_components.code, {
          children: "AGENTS.md"
        }), " becomes the deduplication layer."]
      })]
    }), "\n", createVNode(_components.p, {
      children: ["When the same rule, say “Firebase stays behind the data layer”, appears in five prompts in five wordings, one gets updated when the rule changes and four go on teaching the old version. Once a rule is needed by more than one agent, it belongs in one file all of them read. Prompts hold the job. ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " holds the shared truth."]
    }), "\n", createVNode(_components.p, {
      children: "MSDevBuild Eats has a hook for exactly this, and today it finds nothing: no rule appears in three prompts. That is the result you want, and it stays that way only because the check runs."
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
            children: "<!-- .ai/prompts/agents-md-generator.md -->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "Inputs: repo tree, docs/adr/, .ai/prompts/*, existing AGENTS.md"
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
            children: " A duplication report FIRST: rules stated in more than one prompt,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   with each wording, and which one is newest."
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
            children: " AGENTS.md: overview, architecture, folder rules, naming, security,"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   testing, branch and release process. Every rule stated so it could"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "   become a hook."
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
            children: " Edits to each prompt: delete the duplicated rule, cite AGENTS.md."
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
            children: " Rules present in the code but written down nowhere."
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
            children: "Do not include rationale (that is an ADR), business logic beyond"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "boundaries, or anything that changes weekly."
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
            children: "# .githooks/pre-commit: a rule in three prompts belongs in AGENTS.md"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#24292E",
              "--shiki-dark": "#ADBAC7"
            },
            children: "dupes"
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
            children: "cat"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " .ai/prompts/"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: ".md"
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
            children: " grep"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -oiE"
          }), createVNode(_components.span, {
            style: {
              color: "#032F62",
              "--shiki-dark": "#96D0FF"
            },
            children: " '(never|do not|always) [a-z0-9 ._/-]{12,60}'"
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
            children: " sort"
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
            children: " uniq"
          }), createVNode(_components.span, {
            style: {
              color: "#005CC5",
              "--shiki-dark": "#6CB6FF"
            },
            children: " -c"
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
            children: " '$1 > 2 {$1=\"\"; print}'"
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
            children: "$dupes"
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
            children: " \"agents-md: these rules are repeated across prompts:\""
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
            children: "$dupes"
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
            children: " \"Move them into AGENTS.md before the copies drift apart.\""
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
            children: "Rule extraction · duplication detection · ADR reading"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Triggers on"
            })
          }), createVNode(_components.td, {
            children: "A new agent, a changed convention, any rule appearing twice"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: createVNode(_components.strong, {
              children: "Fails the build when"
            })
          }), createVNode(_components.td, {
            children: "The same rule is stated in three or more prompts"
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "mistakes-worth-skipping",
      children: "Mistakes worth skipping"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Writing the first skill from memory."
        }), " It describes the codebase you think you have. The review comments describe the one you do have."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Letting a prompt agent rewrite prompts wholesale."
        }), " Fast, and you learn nothing. Constrain it to the smallest change."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A pre-commit hook that takes nine seconds."
        }), " Within a fortnight people use ", createVNode(_components.code, {
          children: "--no-verify"
        }), " by habit, which quietly disables every other hook too."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Installing a hook and never running it over the existing files."
        }), " It guards the future and ignores the past."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "The same rule in five prompts."
        }), " One updated, four teaching a convention you dropped."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-changes-with-the-meta-agents",
      children: "What changes with the meta agents?"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Library problem"
          }), createVNode(_components.th, {
            children: "Without them"
          }), createVNode(_components.th, {
            children: "With them"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A buried refusal condition"
          }), createVNode(_components.td, {
            children: "Passes until someone edits the file"
          }), createVNode(_components.td, {
            children: "Found in a one-off audit, fixed with a one-line diff"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A skill citing moved code"
          }), createVNode(_components.td, {
            children: "Teaches a codebase you deleted"
          }), createVNode(_components.td, {
            children: [createVNode(_components.code, {
              children: "pre-push"
            }), " fails on the dead path"]
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A vague rule"
          }), createVNode(_components.td, {
            children: "Never enforced, never noticed"
          }), createVNode(_components.td, {
            children: "Rewritten until a script can check it"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "A rule in five prompts"
          }), createVNode(_components.td, {
            children: "Four stale copies"
          }), createVNode(_components.td, {
            children: ["One line in ", createVNode(_components.code, {
              children: "AGENTS.md"
            }), ", five citations"]
          })]
        })]
      })]
    }), "\n", createVNode(_components.h2, {
      id: "questions-a-tech-lead-will-ask-about-this",
      children: "Questions a tech lead will ask about this"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Are agents that build agents worth it on a small team?”"
        }), " Not at first. They earn their keep once there are more prompts than anyone can hold in their head, roughly a dozen."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“How do we know which prompt change fixed it?”"
        }), " Make the prompt agent return the smallest diff and one sentence on the change that mattered."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Where do skill rules come from?”"
        }), " Repeated review comments and recurring bugs. Evidence, not aspiration."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Why did our hook miss an old file?”"
        }), " It checks staged files only. Run it once over everything when you install it."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "“Prompt or AGENTS.md?”"
        }), " AGENTS.md the moment a second agent needs the rule."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "what-to-do-on-day-one",
      children: "What to do on day one"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Run your refusal-condition check over every prompt, not just staged ones."
      }), "\n", createVNode(_components.li, {
        children: "Move each refusal condition onto its own line."
      }), "\n", createVNode(_components.li, {
        children: "Export the last 200 merged PRs’ comments and count the repeats."
      }), "\n", createVNode(_components.li, {
        children: "Time every pre-commit hook and move anything over two seconds."
      }), "\n", createVNode(_components.li, {
        children: "Search your prompts for any rule stated three times."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Refusal conditions do more for agent output than any amount of instruction about what to produce. Put each one on its own line."
      }), "\n", createVNode(_components.li, {
        children: "Build skills from evidence. Your repeated review comments are a record of your real standards."
      }), "\n", createVNode(_components.li, {
        children: "A rule that cannot become a hook is usually a vague rule. Treat the refusal as feedback."
      }), "\n", createVNode(_components.li, {
        children: "A hook that checks staged files never audits the past. Run it over the whole repo once."
      }), "\n", createVNode(_components.li, {
        children: ["Once a rule is needed by two agents, move it to ", createVNode(_components.code, {
          children: "AGENTS.md"
        }), ". Copies drift silently."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "the-next-prompt",
      children: "The next prompt"
    }), "\n", createVNode(_components.p, {
      children: ["A month later someone adds a sixteenth prompt for a pricing agent. The commit fails: no refusal condition. They add ", createVNode(_components.code, {
        children: "Never change a price the server will recompute."
      }), " on its own line, and the commit passes. The duplication check notices that line is nearly identical to one in the backend API prompt, and the rule moves to ", createVNode(_components.code, {
        children: "AGENTS.md"
      }), " before a third copy appears."]
    }), "\n", createVNode(_components.p, {
      children: "The library grows by one prompt and no drift."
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

const url = "src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/ai-agents-prompt-skill-hook-agents-md-generators.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/ai-agents-prompt-skill-hook-agents-md-generators.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/ai-agent-team/ai-agents-prompt-skill-hook-agents-md-generators/ai-agents-prompt-skill-hook-agents-md-generators.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
