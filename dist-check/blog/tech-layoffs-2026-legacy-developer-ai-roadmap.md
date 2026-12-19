# Tech Layoffs 2026: A 2027 AI Roadmap for Legacy Developers

> Amazon, Meta and Microsoft cut jobs in 2026. Why legacy developers on COBOL, VB6 or PHP are hit, whether AI will replace them, and a 2027 roadmap.

- **Author:** Suthahar Jegatheesan (MSDEVBUILD)
- **Published:** 2026-12-17
- **Category:** Career
- **Tags:** Tech Layoffs 2026, AI Layoffs, Software Developer, Legacy Developer, Will AI Replace Developers, Developer Roadmap 2027, AI Engineer Roadmap, Microsoft AI Certification, Python for AI, System Design
- **Canonical URL:** https://blog.msdevbuild.com/blog/tech-layoffs-2026-legacy-developer-ai-roadmap/

---

**Highlight:** The layoffs are not removing developers who know legacy systems. They are removing the work that kept large legacy teams busy: framework upgrades, CRUD screens, routine tests and maintenance tickets, which AI agents now do in weeks. The developer who stays is the one who builds AI into the existing stack, designs the system around it and can show the result.

import ShortHighlight from '../../../../components/ShortHighlight.astro';
import StickScene from '../../../../components/StickScene.astro';

Tech layoffs in 2026 hit developers on legacy systems hardest, and not because of their skill. AI agents now do the upgrades, CRUD screens and routine tests that kept big teams busy, and budgets are moving to AI. To stay hireable in 2027, build AI into your stack, learn system design, and prove it with a certification and a project.

This is part 6 of the career series, after [what IT professionals should learn](/blog/it-professionals-what-to-learn-ai-era). Watch the 30-second version first.

<ShortHighlight slugs={['developer-layoff-ai-roadmap']} />

**Read it in four steps** (jump to whatever you need):

1. **The problem:** [a fifteen-minute meeting](#the-fifteen-minute-meeting), [is this you?](#is-this-you) and [why it is happening](#why-are-software-developers-being-laid-off-in-2026).
2. **Your mindset:** [the four zones](#which-zone-are-you-in-comfort-fear-learning-or-growth), [a tea-break argument about AI](#will-ai-replace-developers-four-developers-one-tea-break) and [your career's software update](#the-fun-version-your-career-needs-a-software-update).
3. **The 2027 plan:** [predictions](#what-will-2027-look-like-for-developers), [the month-by-month roadmap](#the-2027-roadmap-month-by-month), [certifications](#which-microsoft-ai-certification-should-a-developer-take-in-2026) and [free Azure labs](#learn-azure-ai-hands-on-3d-simulations-and-labs).
4. **This week:** [laid off already?](#laid-off-this-month-the-first-30-days), [guidelines for developers and companies](#guidelines-for-developers-and-for-companies) and [your checklist](#your-checklist-for-this-quarter).

## The fifteen-minute meeting

Thursday, 9:40. An invite called "Org update" lands in your calendar. Your stomach drops before you open it.

You are a developer with nine years on a legacy insurance claims platform, placed there by a services company. You know the code better than anyone. Over six months:

- The client renewed the contract at a lower price.
- An AI agent did the four-month framework upgrade in three weeks.
- Unit tests nobody had time for were written in an afternoon.
- The team went from eleven developers to five.

The meeting lasts fifteen minutes. Your name is on the list of six.

Three weeks after your last day, the same client posts a job. The same stack, plus Azure OpenAI, RAG and agent tools. Same codebase. New skills on top. That gap is what this roadmap closes.

## Is this you?

Count how many of these feel familiar.

- You write COBOL, VB6, Classic ASP, PowerBuilder, Delphi, PL/SQL stored procedures or an old PHP version, or an enterprise framework that is three major versions behind.
- You have worked on the same application for five years or more.
- Most of your week is tickets, bug fixes and small changes to old screens.
- You know which job fails at month end, and why. Nobody else does.
- Your company talks about AI every week, but you have not used it on real work yet.
- Your last upgrade took months, and someone in a meeting said "an agent could do that now".
- At night you scroll LinkedIn and see another layoff post from someone you used to work with.
- You are good at your job, and you are still worried.

Three or more? This article is about you.

You are not behind because you are bad at your work. You are behind because the work you were hired for is the work AI learned first. That can be fixed, and the rest of this page shows how, one phase at a time.

In 19 years of shipping software I have seen this happen twice before: when desktop moved to the web, and when the web moved to mobile. Each time, the developers who kept their old knowledge and added the new layer were the ones teams fought to keep.

## Why are software developers being laid off in 2026?

The layoffs remove the routine work, not the developer's knowledge. Big legacy teams were sized for work AI agents now do fast, and the money saved goes to AI.

- **Layoffs are up.** [Crunchbase](https://news.crunchbase.com/layoffs/2026-layoff-numbers-rise-ai-shift-orcl-meta-amzn/) counted at least 94,046 US tech layoffs from January to August 2026, up 16.8% on 2025, as companies "redirected spending toward AI".
- **AI is the stated reason.** Layoffs.fyi founder Roger Lee told [Crunchbase](https://news.crunchbase.com/layoffs/2026-layoff-numbers-rise-ai-shift-orcl-meta-amzn/) that AI was cited in 33% of tech layoff events in 2026, up from just 1% in 2024.
- **Services firms feel it twice.** In mid-2025 TCS announced it would cut about 2% of its workforce, mostly middle and senior roles, and pricing pressure from clients has continued into 2026 ([Gulf News](https://gulfnews.com/business/markets/ai-overhaul-indias-tcs-to-cut-12000-jobs-this-year-after-growth-slows-in-q1-1.500212931)).
- **The upgrade work is automated.** [GitHub Copilot modernization](https://learn.microsoft.com/en-us/azure/developer/github-copilot-app-modernization/overview) upgrades old runtimes and frameworks to current versions, migrates apps to Azure, and fixes vulnerable dependencies on the way.

### Which companies cut jobs in 2026?

The biggest names are not small startups. These are the largest US tech layoffs from January to August 2026, from the [Crunchbase layoff tracker](https://news.crunchbase.com/layoffs/2026-layoff-numbers-rise-ai-shift-orcl-meta-amzn/):

| Company | Jobs cut, Jan to Aug 2026 |
| --- | --- |
| Amazon | 17,388, including a 16,000-person cut in January |
| Meta | 10,400, including 8,000 (10% of staff) in May |
| Microsoft | 4,800 |
| PayPal | 4,760 |
| Cisco and Cognizant | 4,000 each |
| Intuit | 3,000 |

Uber reportedly cut another 3,300 (10%) in early September. Crunchbase does not give a reason per company. Across the tracker, many cuts came as companies "redirected spending toward AI" and restructured to cut costs. Cognizant and TCS matter most if you work in IT services: their clients are the ones asking for the same project at a lower price.

<figure>

![Before and after on the same legacy services project. Before: eleven developer icons, with a framework upgrade taking four months and six people, unit tests never finished, and CRUD screens and tickets filling most of every week. In the middle, what changed: the contract renewed at a lower price, AI agents arrived for modernization and agent mode, and budget moved into AI projects. After: five developers and two AI agents, six crossed-out roles, the upgrade done in three weeks, tests written in an afternoon, and the people who stay are the ones who design the system, build AI features and own cost and security.](./images/why-legacy-developer-roles-shrink.png)

  <figcaption>Same project, same codebase: a lower price and AI agents turn a team of eleven into five.</figcaption>
</figure>

Legacy systems are not going away. Banks, insurers, airlines and governments will run COBOL, VB6 and old PHP code for years. What is fading is the job of only maintaining that code. Keep your stack. Add AI on top.

## Which zone are you in: comfort, fear, learning or growth?

Most developers on legacy systems sit between the fear zone and the learning zone. One small action decides which way you move.

<ShortHighlight slugs={['developer-comfort-zone-to-growth-zone']} />

<figure>

![Four nested rings. At the centre, the comfort zone: same app, same tickets, nine years, AI at work not yet. Around it, the fear zone, marked as where most developers are: "AI will replace me", "no time", "too old", layoff posts at midnight. Around that, the learning zone: Copilot daily, Python two hours a week, a first RAG app and free 3D labs. On the outside, the growth zone: AI-103 passed, an AI feature shipped, helping the next person across. A note reads: the way out of fear is one small action, one hour, one real task, this week.](./images/developer-comfort-zone-fear-zone-growth-zone.png)

  <figcaption>Comfort feels safe, fear feels stuck. Learning is where the roadmap starts.</figcaption>
</figure>

- **Comfort zone:** everything works, so nothing changes. That is the risk.
- **Fear zone:** you read about AI every night and do nothing in the morning.
- **Learning zone:** it feels uncomfortable because you are getting better.
- **Growth zone:** the same experience, with new work on top.

<StickScene scene="comfort-zone-to-growth-zone" height={240} label="A developer walks out of the comfort zone, freezes in the fear zone worrying that AI will replace them, takes one hour to learn at a laptop, and raises a shipped flag in the growth zone." caption="Comfort, fear, learning, growth: one hour is the step that gets you out of fear." />

## Will AI replace developers? Four developers, one tea break

Not wholesale. AI replaces routine tasks faster than whole jobs, so teams shrink instead of disappearing, and the people kept are the ones who check its work. Here is how that argument sounds over tea.

<ShortHighlight slugs={['will-ai-replace-developers-tea-break']} />

Picture a cafeteria in a Coimbatore tech park, 4 pm. Four developers, four cups of tea, and one question that keeps coming back: is AI good or bad for us?

**Suresh** (comfort zone) stirs his tea. "AI is overhyped. I asked it to fix one stored procedure and it invented a column that does not exist. Twelve years I have kept this system running. No chatbot is touching it."

**Sumathi** (fear zone) shows her phone. "Did you see? Another 4,000 layoffs this morning. AI will take all our jobs. I saved twenty Python courses last month." Then, quietly: "I have not opened one."

**Bhavin** (learning zone) laughs. "Two weeks ago I was like you, Sumathi. Now I use Copilot every day. Yesterday it wrote my unit tests in ten minutes. It got two wrong, and I caught both. That part felt good."

**Nikhil** (growth zone) has been quiet. "Last year I was Suresh. Same banking app, same tickets, seven years. Then I gave it one hour every evening, Python and the free 3D labs. In March I built a small AI search over 3,000 old loan PDFs. Nobody asked me to. Now I lead the modernization project."

Suresh puts his cup down. "So AI is good?"

"AI is a very fast junior developer," Nikhil says. "Confident, quick, and sometimes wrong. Someone has to check its work. The person who knows the legacy system checks it best. That is you, Suresh, if you want it."

<StickScene scene="ai-agent-code-review" label="A developer finds a wrong line in code an AI agent wrote, sends a note back, the agent fixes the line, and the developer stamps it reviewed." caption="The AI agent writes fast. You catch the wrong line, it fixes it, and you sign it off." />

Six months later, the team is restructured. Nikhil and Bhavin are on the AI modernization team. Sumathi has opened three of her courses and passed GH-300. Suresh? He asked Nikhil for the link to the 3D labs on Monday.

Here is the honest part:

| Who said it | What they got right | What they missed |
|---|---|---|
| Suresh: "AI is not good" | AI does make mistakes | Reviewing those mistakes is now the job |
| Sumathi: "AI will take my job" | The layoffs are real | Saving courses is not learning them |
| Nikhil: "AI is good for my career" | AI multiplies what you already know | Only because he started small and early |

AI is not good or bad for your career. It rewards the developer who uses it and checks it. Pick your chair at that table.

## The fun version: your career needs a software update

Think of your old phone. The hardware is fine. The battery still lasts the day. Then one morning your banking app says "this version is no longer supported".

You do not throw the phone away. You install the update.

Your experience is the hardware, and it is good. AI skills are the update. The only mistake is waiting until the "unsupported" message appears.

```text
Update available: You 2027
Size:      6 to 8 hours a week
Includes:  GitHub Copilot, Python, RAG and AI agents, system design
Fixes:     "AI will replace me" worry, an outdated CV
Requires:  no Azure subscription (free 3D labs included)

[ Install now ]     [ Remind me tomorrow ]  <- not recommended
```

### Six excuses we all use, and the honest reply

- **"I will start after this release."** There is always another release. Start with one hour this Saturday.
- **"My company does not allow AI."** Then learn it in the free simulations, where there is no company code at all.
- **"I am not a maths person."** You do not need maths to build a RAG app. You need to know how to call an API, and you already do.
- **"AI makes mistakes, so it is useless."** Your junior colleague made mistakes too. You reviewed their code. Same job.
- **"I am too old to start again."** You are not starting again. You are adding a layer to systems you already understand better than anyone.
- **"I am too busy."** You scrolled layoff news for forty minutes last night. That was your hour.

## What will 2027 look like for developers?

Smaller teams, AI in every job post, and more value on reviewing and designing than on typing code. Gartner expects generative AI to require [80% of the engineering workforce to upskill through 2027](https://www.gartner.com/en/newsroom/press-releases/2024-10-03-gartner-says-generative-ai-will-require-80-percent-of-engineering-workforce-to-upskill-through-2027).

These are my predictions for 2027, not guarantees. Each one comes with the step that keeps you ahead of it.

| My prediction for 2027 | Your step forward |
| --- | --- |
| Teams stay small. One developer plus agents does what three did. | Learn to give agents clear instructions and review their work |
| Almost every developer job post asks for AI skills, the way they ask for REST APIs today | Ship one RAG app or agent you can demo in five minutes |
| Reviewing and testing AI-written code becomes the core skill | Practise reading diffs, writing tests and spotting security holes |
| A big wave of legacy modernization runs on AI agents | Be the person who knows both the old system and the cloud target |
| Companies start asking what each AI feature costs | Learn tokens, caching and cost per request |
| Exams and tools keep changing every few months | Check the exam list before you study, and keep a public portfolio |

### A day in your life: 2026 vs 2027

The same developer, the same legacy system, one year apart.

```text
         2026                                   2027
09:00    Stand-up, 14 open tickets              Stand-up, agent closed 9 tickets overnight
10:00    Hand-write a DTO for a new screen      Review the agent's pull request, reject 2 files
12:00    Search an old wiki for a batch job     Ask the RAG search you built; answer in 5 sec
15:00    Manual test of the month-end report    Run 30 evaluation questions on the AI feature
17:00    Update the status sheet by hand        Design review: cost per 1,000 requests
```

Nothing on the left disappears overnight. It just stops being enough to stay on the team.

## What legacy developers need to upgrade

Keep what you know and upgrade the layer on top of it. Each row below can be learned free, and none of it needs an Azure subscription.

| You do this today | Upgrade to | Learn it free, no subscription |
| --- | --- | --- |
| Framework upgrades by hand | Directing and reviewing modernization agents | [GH-300 course](https://azure.msdevbuild.com/gh-300/) |
| CRUD APIs and screens | AI features: RAG and agents in your own language | [AI-103 Foundry labs](https://azure.msdevbuild.com/ai-103/labs/) |
| Deploying to on-premises servers or VMs | Container Apps, Functions, managed identity | [AI-200 course](https://azure.msdevbuild.com/ai-200/) |
| SQL queries only | Vector search for RAG | [Guided RAG project](https://azure.msdevbuild.com/projects/) |
| Manual testing | Evaluation sets for AI answers | [Foundry labs: evaluations](https://azure.msdevbuild.com/ai-103/labs/) |
| "It works on my machine" | Scaling, outages and cost per request | [Azure Simulator](https://azure.msdevbuild.com/simulator/) |
| Writing the code someone designed | Designing the system yourself | [System Design topics](https://www.msdevbuild.com/system-design/) |

## The 2027 roadmap, month by month

Six to eight hours a week, five phases from now to December 2027, and one thing to show at the end of each. Laid off already? Do the 30-day plan below first, then run these phases at double speed.

<figure>

![A roadmap in five phases from left to right, each with what to learn, the exam and what to show. Phase 0, December 2026, safety net: CV with numbers, savings, a list of routine tasks, no exam. Phase 1, January to March 2027, AI-assisted developer: GitHub Copilot daily and Python basics, exam GH-300. Phase 2, April to June 2027, AI in your stack: RAG and tool calling in your own stack, exam AI-103. Phase 3, July to September 2027, system design for AI: cloud backend, caching and cost per request, exam AI-200. Phase 4, October to December 2027, specialise and be visible: AI-500, SC-500 or AZ-104, public portfolio.](./images/ai-era-developer-roadmap-12-months.png)

  <figcaption>Five phases, one exit check each. Do not start a phase until the last one has something you can show.</figcaption>
</figure>

**Phase 0 · December 2026 · Safety net**
- Rewrite your CV around results: "cut the quarter-end batch from 6 hours to 40 minutes".
- Know your notice period, severance terms and how many months of savings you have.
- List last month's tasks and mark the ones an AI agent could do.

**Phase 1 · January to March 2027 · AI-assisted developer** · exam GH-300
- Use [GitHub Copilot](https://docs.github.com/en/copilot) on real work daily, with [custom instructions](/blog/github-copilot-custom-instructions).
- Run the modernization agent on an old project, on a side branch, and review every change. [GitHub Copilot agents for legacy applications](/blog/github-copilot-agents-for-legacy-applications) shows the setup.
- Start Python, two hours a week, in the free [Python Core course](https://www.msdevbuild.com/python/py-101/).

**Phase 2 · April to June 2027 · AI in your own stack** · exam AI-103
- Use the AI SDK for the language you already write. If your stack is supported, [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/), the successor to Semantic Kernel, is the natural choice. Either way, call models deployed in Microsoft Foundry.
- Build a RAG search over documents from your own domain, add one agent tool that calls an existing API, and test it with 30 questions.

**Phase 3 · July to September 2027 · System design for AI** · exam AI-200
- Learn caching, queues, retries, idempotency and cost per request ([how AI tokens drive cost](/blog/what-is-ai-token-cost-calculated)) with [System Design topics mapped to Azure](https://www.msdevbuild.com/system-design/) and the [Azure System Design series](/series/azure-production-issues/).
- Cut a live token bill in the [AI cost optimization course](https://www.msdevbuild.com/ai/cost-optimization/).
- Write a two-page design document for your app, with cost per 1,000 requests.

**Phase 4 · October to December 2027 · Specialise and be visible** · AI-500, SC-500 or AZ-104
- Pick one path: multi-agent (AI-500), security (SC-500) or operations (AZ-104).
- Put your project on GitHub, write two short articles, give one community talk.
- Practise system design interviews out loud, with a timer.

### How to keep improving every month

The roadmap gets you started. These habits keep you moving.

- **Every week:** one hour on release notes for the tools you use, one small build, one thing shared with a colleague.
- **Every month:** score yourself on four questions. Did I ship something? Did I learn one new thing? Did I review AI-written code carefully? Did anyone see my work?
- **Every quarter:** update your CV with one new result and one new skill. If you cannot add anything, the next quarter needs a project, not another course.

## Which Microsoft AI certification should a developer take in 2026?

Start with GH-300, then AI-103, the main AI certification for developers. Add AI-200 for the backend and AI-500 as the expert step.

<ShortHighlight slugs={['microsoft-ai-certification-path-2026']} />

<figure>

![A certification map. Optional entry exams AI-901 Azure AI Fundamentals and AZ-900 Azure Fundamentals on the left. GH-300 GitHub Copilot as the first step for every developer. Then AI-103 Azure AI Apps and Agents Developer, the main AI certification, with an arrow to AI-500 Multi-Agent AI Solutions Expert. A parallel line from AI-200 Azure AI Cloud Developer to AZ-104 Azure Administrator, and a branch to SC-500 Cloud and AI Security Engineer.](./images/microsoft-ai-certification-roadmap-developers.png)

  <figcaption>The Microsoft AI certifications that fit a software developer, current as of December 2026.</figcaption>
</figure>

| Exam | Certification | When | Free course |
| --- | --- | --- | --- |
| GH-300 | GitHub Copilot | Phase 1 | [GH-300](https://azure.msdevbuild.com/gh-300/) |
| AI-103 | Azure AI Apps and Agents Developer | Phase 2 | [AI-103](https://azure.msdevbuild.com/ai-103/) |
| AI-200 | Azure AI Cloud Developer | Phase 3 | [AI-200](https://azure.msdevbuild.com/ai-200/) |
| AI-500 | Multi-Agent AI Solutions Expert (needs AI-103) | Phase 4 | [AI-500](https://azure.msdevbuild.com/ai-500/) |

Watch for the 2026 retirements: AI-102 is now AI-103, AI-900 is AI-901 and AZ-204 is AI-200. The [Azure AI certification roadmap](https://azure.msdevbuild.com/ai-certifications/) keeps the current list. Pair every exam with a project.

## Learn Azure AI hands-on: 3D, simulations and labs

Click through Azure instead of reading about it. Every tool below is free, runs in the browser and needs no Azure account, so there is no bill to worry about.

<ShortHighlight slugs={['learn-azure-free-simulations-3d']} />

<figure>

![A map of the free hands-on tools on azure.msdevbuild.com in four groups. See it: the 3D Explorer and the Azure Simulator. Do it: Foundry practice labs, the architecture builder, troubleshooting labs and guided projects. Prove it: the mock exam, smart practice and 161 interview questions. Keep going: the study plan, games, cheat sheet and the offline app.](./images/msdevbuild-azure-hands-on-learning-tools.png)

  <figcaption>Free, in the browser, no Azure account. Pick the group that matches your phase.</figcaption>
</figure>

| Try this | What you do |
| --- | --- |
| [3D Explorer](https://azure.msdevbuild.com/ai-103/3d-explorer/) | Walk a datacenter, fail an availability zone, watch storage replicate across regions |
| [Azure Simulator](https://azure.msdevbuild.com/simulator/) | Pull the plug on a datacenter, survive a Black Friday spike, see a forgotten-VM bill |
| [Foundry labs](https://azure.msdevbuild.com/ai-103/labs/) | Deploy models, add guardrails and run evaluations in a simulated Microsoft Foundry |
| [Guided projects](https://azure.msdevbuild.com/projects/) | Build a RAG back end or an AI agent, step by step |
| [Mock exam](https://azure.msdevbuild.com/ai-103/mock-exam/) | A timed exam in the real format, then [smart practice](https://azure.msdevbuild.com/ai-103/practice/) on weak areas |
| [Interview questions](https://azure.msdevbuild.com/ai-103/interview/) | 161 questions with model answers and a mock interview |

### A 4-week Azure plan with no subscription

Worried about a surprise cloud bill? Learn the whole first month in simulations.

| Week | Do this | Free tool |
| --- | --- | --- |
| 1 | See regions, zones and datacenters, then fail one | [3D Explorer](https://azure.msdevbuild.com/ai-103/3d-explorer/) |
| 2 | Break things safely: outages, traffic spikes, bills | [Azure Simulator](https://azure.msdevbuild.com/simulator/) and [architecture builder](https://azure.msdevbuild.com/ai-103/architect/) |
| 3 | Deploy a model, add guardrails, run an evaluation | [Foundry labs](https://azure.msdevbuild.com/ai-103/labs/) |
| 4 | Build a RAG back end, then sit a timed mock exam | [Guided projects](https://azure.msdevbuild.com/projects/) and [mock exam](https://azure.msdevbuild.com/ai-103/mock-exam/) |

Open a real Azure account only when you deploy your own phase 2 project, and set a budget alert on day one.

Also free: the [architecture builder](https://azure.msdevbuild.com/ai-103/architect/), [troubleshooting labs](https://azure.msdevbuild.com/troubleshoot/), a [study plan](https://azure.msdevbuild.com/ai-103/study-plan/), [games](https://azure.msdevbuild.com/ai-103/games/), and an [offline app](https://azure.msdevbuild.com/app/) for phone and laptop.

Beyond Azure:

- **Python:** [83 interactive lessons](https://www.msdevbuild.com/python/), a [live playground](https://www.msdevbuild.com/python/playground/) and [career roadmaps](https://www.msdevbuild.com/python/roadmaps/).
- **AI engineering:** [hands-on AI courses](https://www.msdevbuild.com/ai/) run as live simulations.
- **System design:** [AI System Design](https://www.msdevbuild.com/system-design/ai/) and [Mobile System Design](https://www.msdevbuild.com/system-design/mobile/), with live playgrounds and failure drills.
- **30-second learning:** [short videos](/shorts/) on AI agents, Azure, Python and system design.

## Laid off this month? The first 30 days

First, breathe. A layoff is a budget decision, not a verdict on you. The knowledge you built over the years is still yours. Then take these steps in order.

1. **Days 1 to 3:** read the separation letter before signing. Check severance, notice pay, insurance and the experience letter.
2. **Days 4 to 7:** new CV and LinkedIn headline, such as "Legacy systems developer building AI features with Microsoft Foundry and RAG".
3. **Days 8 to 21:** build one small AI project in your stack and book GH-300 or AI-103.
4. **Days 22 to 30:** message twenty former colleagues with the role you want and what you just built.

## Guidelines for developers and for companies

The change works best when both sides do their part. Developers own their skills. Companies own the conditions to learn them.

<figure>

![Two panels of guidelines. For developers, do: use an approved AI tool every day, review every line the AI writes, own one AI feature end to end, write down what only you know. Don't: paste secrets or customer data into AI, wait for the company to plan your career, collect badges with no project. For companies, do: reskill before you replace, give approved AI tools and paid learning hours, pair legacy experts with AI agents, publish an AI and data policy. Don't: cut the people who hold system knowledge, buy AI tools with no time to learn them, measure people by tickets closed.](./images/ai-era-guidelines-developers-companies.png)

  <figcaption>Developers own their skills. Companies own the conditions to learn them.</figcaption>
</figure>

**For developers**
- Use an approved AI tool on real work every day, and review every line it writes.
- Own one AI feature from idea to production, so you can talk about it in any interview.
- Write down what only you know about the legacy system. That knowledge is what the agents are missing.
- Never paste secrets, customer data or company code into a tool your employer has not approved.

**For companies**
- Reskill before you replace. The person who knows the legacy system is your best modernization lead.
- Give approved AI tools and paid learning hours, such as four hours a week, not just a licence.
- Pair legacy experts with AI agents on modernization work, instead of cutting the experts first.
- Publish a clear AI and data policy, and measure outcomes, not tickets closed or lines of code.

## Your checklist for this quarter

Three things to remember:

- **AI replaces tasks, not people who know the system.** 2026 layoffs removed routine work; 2027 brings smaller teams and AI in almost every job post.
- **Add, do not switch.** Your stack plus Python and AI beats Python alone.
- **Every exam needs a project.** GH-300, AI-103, AI-200, then AI-500, each paired with something you can demo.

Then tick these off before the quarter ends:

- [ ] CV updated with numbers; I know my notice and severance terms.
- [ ] I use an approved AI coding assistant every day.
- [ ] I write some Python every week.
- [ ] I have started one AI feature in my own stack.
- [ ] I have tried the 3D Explorer and one Foundry lab.
- [ ] GH-300 or AI-103 is booked.

## Twelve months after the meeting

The developer from the meeting passed GH-300 in the first month, ran the Foundry labs, built a policy search over the old claims documents, and passed AI-103 eleven weeks after that meeting.

The interview for that job post lasted ninety minutes. Twenty were about the old stack. Seventy were about RAG, cost and what happens when the model is slow at quarter end.

The stack never changed. The work on top of it did. If you saw yourself in the list at the top, your 2027 can start this week, and by December you can be the person the next job post describes.

## Sources

- Crunchbase News, [Tech Layoffs Outpace 2025 As Big Companies Shift Spending To AI](https://news.crunchbase.com/layoffs/2026-layoff-numbers-rise-ai-shift-orcl-meta-amzn/), 25 September 2026.
- Gulf News, [AI overhaul: India's TCS to cut 12,000 jobs](https://gulfnews.com/business/markets/ai-overhaul-indias-tcs-to-cut-12000-jobs-this-year-after-growth-slows-in-q1-1.500212931), 27 July 2025.
- Gartner, [Generative AI will require 80% of engineering workforce to upskill through 2027](https://www.gartner.com/en/newsroom/press-releases/2024-10-03-gartner-says-generative-ai-will-require-80-percent-of-engineering-workforce-to-upskill-through-2027), 3 October 2024.
- Microsoft Learn, [GitHub Copilot modernization](https://learn.microsoft.com/en-us/azure/developer/github-copilot-app-modernization/overview) and [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/).
- Microsoft Learn, [AI-103 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) and [AI-200 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200).

---

## Frequently asked questions

### Why are software developers being laid off in 2026?

Developers are being laid off in 2026 mostly because routine work is shrinking. Framework upgrades, CRUD APIs, unit tests and maintenance tickets on legacy systems are now done by AI agents in weeks, and companies are moving budget into AI projects. Teams on long-running maintenance and services contracts feel it first.

### Will AI replace software developers?

Not wholesale. AI is replacing tasks faster than whole jobs, so teams get smaller rather than disappearing. Developers who direct AI agents, build AI features into existing systems, design for cost and failure, and answer for the result are the ones smaller teams keep.

### How can a legacy developer protect their job from AI layoffs?

Keep your stack and add AI on top. Use GitHub Copilot daily, learn Python as a second language, ship one RAG app or AI agent in the language you already use, learn system design and AI cost control, and earn a Microsoft AI certification that matches the work.

### Which Microsoft AI certification should a developer take first in 2026?

GH-300 (GitHub Copilot) first, because it changes your daily work at once. Then AI-103 (Azure AI Apps and Agents Developer), the main AI certification for developers. AI-200 covers the cloud backend, and AI-500 is the expert step once you hold AI-103.

### Can I learn Azure without an Azure subscription?

Yes. The free browser simulations on azure.msdevbuild.com cover most of the first month: a 3D Explorer for regions and zones, an Azure Simulator for outages and bills, and simulated Microsoft Foundry labs for models and guardrails. Open a real account only to deploy your own project, with a budget alert.

### Will tech layoffs continue in 2027?

Nobody can promise a number, but the pressure behind them stays: AI agents keep taking routine work and budgets keep moving to AI. Gartner expects 80% of the engineering workforce to need upskilling through 2027. Expect smaller teams, and job posts that ask for AI skills by default.
