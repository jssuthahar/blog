# GitHub Copilot PR Summary: How to Get Descriptions Reviewers Actually Read

> The GitHub Copilot PR summary: why an auto-generated description that restates the diff is noise, and how to get one reviewers actually read.

- **Author:** Suthahar Jegatheesan (MSDEVBUILD)
- **Published:** 2026-05-25
- **Updated:** 2026-10-01
- **Category:** GitHub Copilot
- **Tags:** GitHub Copilot, Copilot pull request summary, PR description, AI PR description, Pull request template, Code review, Developer productivity, Enterprise, .NET
- **Canonical URL:** https://blog.msdevbuild.com/blog/github-copilot-pr-summary-reviewers-actually-read/

---

**Highlight:** A GitHub Copilot PR summary reads your diff and drafts a description, but its default failure mode is restating the diff, which is exactly what the diff already shows. The summary a reviewer needs answers what the diff cannot: why the change exists, what the blast radius is, how it was tested, and where to look first. Let the AI draft the what. You supply the why. That split is the whole trick.

import Callout from '../../../../components/mdx/Callout.astro';
import ShortHighlight from '../../../../components/ShortHighlight.astro';

A GitHub Copilot PR summary reads your diff and drafts the pull request description for you. Left on its default, it restates the diff, which the reviewer can already read. The summary a reviewer actually reads answers what the diff cannot: why the change exists, what could break, and where to look first. This is how to get that one, shown on a pull request whose description said "fixes stuff".

Picture a pull request on the MSDevBuild Eats food delivery app titled "refactor cart pricing". The description says "fixes stuff". The diff touches eleven files: pricing moves from the cart widget into `PricingPolicy`, a few names change, tests are updated. Buried in the middle, one line renames a field in the cart's saved JSON, the `cart_state` key in `shared_preferences`.

The reviewer spends forty minutes reverse-engineering the intent, reviews the pricing move carefully, and approves. The JSON rename goes through. Testers on the previous build open the app and their saved cart fails to load, and rolling the web build back does not help: the new data is already on their phones.

A Copilot summary on default would have described that pull request as "refactored cart pricing and updated the cart model". True, and no help to the reviewer.

If Skills and custom instructions are new to you, start with [why Copilot Skills exist](/blog/github-copilot-skills-deep-dive). Read this alongside [the limits of AI code review](/blog/github-copilot-automate-code-review-limits); a good summary and a good review are two halves of the same handoff.

## One afternoon, one line nobody was told about

| Time | What happened |
| --- | --- |
| 13:00 | "refactor cart pricing" goes up. Description: "fixes stuff" |
| 13:20 | The reviewer opens the diff cold and starts with the widget changes |
| 13:55 | Pricing looks right. `cart_repository_impl.dart` is nearly skipped as "just the refactor" |
| 14:00 | Approved and merged. The web build deploys |
| 16:30 | Testers on the previous Android build report an empty cart after an app update and a downgrade |

## The commands that would have found the risk

The app's pull request template names the three things a rollback cannot undo. You can check a branch for all three before anyone reviews it:

```bash
# How big is it?
git diff --stat main...refactor/cart-pricing | tail -1

# Anything touching the saved cart's shape?
git diff main...refactor/cart-pricing -- lib | grep -nE "kCart|cart_state|toJson|fromJson"

# Security rules or the order status machine?
git diff --name-only main...refactor/cart-pricing | grep -E "firestore.rules|storage.rules|order.dart|pricing_policy"
```

On the scenario branch:

| Check | Result |
| --- | --- |
| Files changed | 11 |
| Lines touching the saved cart's JSON | 4, in `cart_repository_impl.dart` and the cart model |
| Security rules or `OrderStatus` | none |

Four lines out of several hundred, and they were the only ones that mattered. A description that said "Risk: the `cart_state` JSON shape changes; old builds will not read it" would have sent the reviewer there first.

<figure>

![Two step flows side by side for the same cart refactor. On the left, the description "fixes stuff", 11 files, no why and no risk: step 1, the reviewer reads the diff cold, reconstructing intent from code; step 2, pricing moves into PricingPolicy, reviewed carefully and looks fine; step 3, the cart_state JSON changes shape, one line in a file nearly skipped; step 4, approved on the second pass after 40 minutes, the risk still unnamed. The red outcome: old builds cannot read the saved cart. On the right, the template plus a Copilot draft plus the author, where Copilot writes what and the author writes why: step 1, why, one sentence and the issue, written by the author; step 2, changes grouped by layer, drafted by Copilot from the diff; step 3, risk, cart_state shape changes, flagged by the instructions and confirmed; step 4, reviewer focus on the migration, read that file first. The green outcome: 10 minutes, and a migration for old carts.](./images/copilot-pr-summary-cart-refactor-before-after.png)

<figcaption>Figure 1 — the same pull request, described two ways. The diff is identical; only the reviewer's first ten minutes change.</figcaption>

</figure>

If you would rather see the idea first, it is a short video:

<ShortHighlight slugs={['copilot-pr-summary-why-not-what']} />

<Callout type="tip" title="The template and the instructions, committed">
Both files below are live in the [food delivery app](https://github.com/jssuthahar/food-delivery-app), filled in for that codebase rather than left generic, which is what makes the "Risk & rollback" section useful instead of decorative.

- [`.github/pull_request_template.md`](https://github.com/jssuthahar/food-delivery-app/blob/main/.github/pull_request_template.md): six sections, and the risk prompt names the three things in this app a rollback genuinely cannot undo
- [`.github/copilot-instructions.md`](https://github.com/jssuthahar/food-delivery-app/blob/main/.github/copilot-instructions.md): the "PR summary guidance" section at the bottom is the instruction block from further down this article

The risk section is the one worth stealing. Generic templates ask "is this risky?", which everyone answers "no". This one asks about a `shared_preferences` key changing shape, because the old build reads the new data and reinstalling does not fix it.
</Callout>

## Who is a PR description actually for?

The reframe that changes everything: A pull request description is not written for the author. The author already knows what they did. It is written for two other people:

1. **The reviewer**, right now, who has to decide whether this is safe to merge.
2. **Future-you**, a year from now, staring at `git blame` on a line that just caused an incident, trying to remember why it exists.

Neither of them can read your mind. Both of them can already read the diff. So the description has exactly one job: **add everything the diff cannot say.**

A good PR description answers five things, and only the first is in the diff:

| Question | Who answers it | In the diff? |
|---|---|---|
| **What** changed | The diff, or the AI summary | Yes |
| **Why** it changed | The author | No |
| **Risk / blast radius** | The author | No |
| **How it was tested** | The author | No |
| **Where the reviewer should focus** | The author | No |

Look at that table for a second. The diff, and therefore the AI, owns exactly one row. The four rows that decide whether a review goes well are all things only a human knows. That is not a limitation of Copilot. That is the shape of the problem.

> In short: the diff shows *what*. The description exists to add *why*, *risk*, *test evidence*, and *where to look*. An AI summary that only does "what" has restated the diff.

## What the GitHub Copilot PR summary does today

To be accurate about the current feature, because it moves fast: On github.com, when you open or edit a pull request, you click into the description field, select the Copilot icon in the toolbar, and choose **Summary**. Copilot reads the diff and generates a prose overview of the change plus a bulleted list of what changed, with the files each bullet touches. There is also a "pull request assistant" style experience in the IDE and in Visual Studio that drafts the description from your commits and diff.

A few honest details that matter in practice:

- It is **not** in the Copilot Free tier. You need a paid Copilot license.
- It works best from a **blank** description field. Historically it ignores text you have already typed, so half-filling a template and then hitting Summary can wipe or override your work. Draft first, then edit.
- It reads the **diff and changed files**. That is its entire world. It does not read your Jira ticket, your incident history, your Slack thread, or the rollback plan in your head.

That last point is the whole story. Because the AI only sees the diff, its default output is a very fluent restatement of the diff. It will tell you a `CalculateRefund` method was added and `OrdersController` was modified. Both true. Both already visible one tab over. This is the failure mode I want you to design around.

<figure>

![Decision flowchart for a Copilot-drafted pull request description. It passes three questions: does it say anything the diff does not, in which case the answer is that it merely restated a diff the reviewer already has; does it say why rather than just what, otherwise the reviewer reads all eleven files to find out; and does it flag the risky part, otherwise the migration in the middle goes unnoticed. Surviving all three gives a description a reviewer actually reads.](./images/pr-summary-restates-the-diff-or-explains-it.png)

<figcaption>Figure 2 — three questions a description has to survive. Most fail the first.</figcaption>

</figure>

## The core problem: a summary that restates the diff is noise

I need to be blunt here, because the marketing around this feature never is. An auto-generated summary that parrots the diff does not save review time. It costs it. Now the reviewer reads a paragraph of prose *and* the diff, and the prose added nothing. Worse, fluent prose creates false confidence. It *looks* like context, so people skim it and assume the risky part was covered when it never was. That is precisely how the reviewer nearly missed the migration.

The fix is not to abandon the AI. It is to change what the AI is drafting *into*. If you give Copilot a structured target (a template with the right sections and instructions to fill them), the generated draft stops being a diff echo and starts being a real first draft that a human finishes. Let me show you the machinery.

## The PR template that forces the right content

The single most effective thing you can commit today is a pull request template. Drop this file in your repo at `.github/pull_request_template.md` and every new PR opens pre-loaded with these sections. It costs nothing and it changes behaviour immediately, because an empty section is an obvious, embarrassing gap that people fill in.

```markdown

## Summary

## Why

Closes #

## Changes

## Risk & rollback

## Testing

## Reviewer focus

```

Notice what the template does. It makes "Why", "Risk & rollback", and "Reviewer focus" *mandatory-looking*. It puts `Closes #` right where the author has to type a ticket number. And it explicitly hands the "Changes" section to the AI, so the human effort goes where the human is irreplaceable. The template is the contract. The AI fills one clause of it.

One production note from experience: keep this template short. I have seen teams build a fourteen-section template with checkboxes for accessibility, i18n, telemetry, and six other concerns. Everyone ticks every box without reading. A template that demands too much gets satisfied dishonestly. Six sections people actually complete beat fourteen they rubber-stamp.

## Steering Copilot with custom instructions

The template shapes the human. Custom instructions shape the AI. If your team uses repository custom instructions (the same mechanism covered in [Copilot custom instructions](/blog/github-copilot-custom-instructions)), you can tell Copilot how to write the summary so its draft lands in the right shape instead of as a diff dump.

An instruction block that works: It goes in your repo-level Copilot instructions:

```markdown
# PR summary guidance for Copilot

When drafting a pull request description:

- Follow the structure in .github/pull_request_template.md.
- Write the "Changes" section as a short, grouped list of what changed
  and why each group of changes was made — not a file-by-file diff dump.
- Do NOT restate the obvious. "Modified OrdersController" tells the
  reviewer nothing they cannot see in the diff.
- Flag anything that looks risky in its own line: database migrations,
  schema changes, deleted endpoints, changed public method signatures,
  new external calls, changes to auth or money calculations.
- Leave the "Why", "Risk & rollback", and "Reviewer focus" sections
  for the author to complete. Add a "[author: fill this in]" marker.
- Never invent a reason for the change. If the intent is not clear
  from the diff, say so instead of guessing.
```

Two lines in there do most of the work. "Flag anything that looks risky in its own line" is what would have surfaced the reviewer's migration instead of hiding it in a bullet. And "Never invent a reason" is the guardrail against the AI's worst habit: writing a confident, plausible, wrong explanation of *why* you made a change. I will come back to that.

A caveat: how strictly Copilot honours your template and instructions is still improving, and there is active community discussion about it. Treat the generated draft as a starting point, not a finished artifact. The point is not perfect obedience. The point is a better first draft.

## Bad summary vs good summary: the same PR

To make this concrete, take an orders change: adding a refund calculation. Same diff, two descriptions.

What the default AI summary tends to produce:

```markdown
## Summary
This pull request adds refund calculation to the Orders service.

## Changes
- Added CalculateRefund method to OrderService
- Modified OrdersController to expose a new POST /orders/{id}/refund endpoint
- Added RefundRequest and RefundResult models
- Updated OrdersDbContext
- Added RefundServiceTests
```

Read it as the reviewer would. Every line is true. Every line is already in the diff. And the one thing that will hurt in production, "Updated OrdersDbContext", is sitting quietly in the middle, giving no hint that it is a migration that changes a stored column. This summary passed the effort test and failed the reviewer.

And the version where the AI drafted the "Changes" and the author did their two minutes of irreplaceable work:

```markdown
## Summary
Adds a refund endpoint so support can issue partial refunds without a DB script.

## Why
Support has been running manual SQL to refund customers since launch (see
INC-2291). This closes that hole. Closes #874.

## Changes
- New POST /orders/{id}/refund endpoint and RefundRequest/RefundResult models.
- CalculateRefund refunds the amount the customer actually PAID
  (post-discount), not the pre-discount total — this was the bug in INC-2291.
- Migration on OrdersDbContext: adds a nullable RefundedAmount column.

## Risk & rollback
- Contains a DB migration (nullable column, additive — safe to roll forward).
- Touches money. If the calculation is wrong we over- or under-refund
  real customers. Rollback: revert the deploy; the column can stay, it is nullable.

## Testing
- Unit tests cover full refund, partial refund, and the post-discount case
  from INC-2291.
- Manually tested against a staging order with a 15% discount applied.

## Reviewer focus
- Please check CalculateRefund against the INC-2291 scenario specifically.
- Confirm the migration is additive and won't lock the table on deploy.
```

The second one is not longer for the sake of it. Every extra line is a thing the diff could not say. The migration is announced, not hidden. The money risk is stated. The exact scenario to scrutinise is named. the reviewer now starts his review from context, not from confusion. The AI wrote maybe half of that. The half that saved the afternoon was the author's.

## The efficiency payoff, and how it ties to review

This is where the summary and [AI-assisted review](/blog/github-copilot-automate-code-review-limits) meet. When the description carries the *why* and the *risk*, the reviewer's attention shifts from decoding to judging. That is the entire point of a review: human judgment. A bad description wastes it on archaeology.

The workflow shift, before and after:

```
BEFORE (empty or diff-restatement description)
Author: opens PR, writes "fixes stuff"
   -> Reviewer: reads diff cold
   -> Reviewer: guesses intent, opens the ticket, pings the author on Slack
   -> Author (3 hours later, different time zone): answers
   -> Reviewer: re-reads, finally reviews the actual design
   -> ~40 min of reviewer time, most of it spent reconstructing context

AFTER (AI-drafted + author-supplied why/risk)
Author: opens PR, hits Summary, fills Why + Risk + Focus (2 min)
   -> Reviewer: reads a description that answers the questions up front
   -> Reviewer: goes straight to the flagged migration and the money math
   -> ~10 min, spent on judgment, not archaeology
```

For a team split across time zones, that chat round-trip in the "before" flow is not three minutes. It is often the next working day. A good description is what keeps an async team from blocking on a question the description should have answered. That, plus cleaner `git` history and honest changelogs, is the real return. Not "AI writes my PRs for me." Better handoffs between humans.

## Where the AI still gets it wrong

I would be doing exactly the thing I criticise in AI hype if I did not lay out the limits plainly. Where a Copilot PR summary fails, from real use:

- **It restates the diff and calls it a summary.** The default output describes *what* and skips *why*. On its own it is often net-negative for review time.
- **It hallucinates the "why".** The single most dangerous failure. The AI cannot know your intent, so if you let it, it writes a confident, plausible, wrong reason for the change. A reviewer who trusts that reason reviews against the wrong goal.
- **It buries the risky change.** Without instruction, a migration or a saved-data shape change gets one bullet among ten routine ones, exactly like the cart refactor.
- **It cannot assess risk.** It does not know that this table has 40 million rows, that this endpoint is on the checkout path, or that a similar change caused last quarter's incident. Risk needs context the diff does not carry.
- **It has no rollback plan.** Rollback is an operational decision, not a code fact. The AI has nothing to draw on.
- **It can leak sensitive detail.** If a secret, a customer identifier, or an internal URL is in the diff, the summary can surface it into a description that is more visible and more copy-pasted than the diff itself.

None of these are reasons to switch the feature off. They are the map of which parts the human must own.

## Rolling this out on a team

You do not adopt this by telling people to "write better PRs". You adopt it by changing the defaults. The order to do it in:

1. **Commit the PR template.** Add `.github/pull_request_template.md` with Summary / Why / Changes / Risk & rollback / Testing / Reviewer focus. This alone lifts the floor for every PR, with or without Copilot.
2. **Commit the custom instructions.** Add the Copilot instruction block so generated summaries target your template and flag risky changes instead of restating the diff.
3. **Make the culture rule explicit.** The author owns the *why*. The AI drafts the *what*. Write that sentence down somewhere the team sees it. Tools do not create the norm; the team does.
4. **Optionally, add a CI gate.** A lightweight check that fails a PR whose description is empty or still all template comments. Do not over-tune it. The goal is to catch "fixes stuff", not to police prose.
5. **Pair it with the AI review setup.** The AI review runs the mechanical checklist; the good description points the human reviewer at the judgment call. Together they cover both layers.

Step 3 is the one teams skip, and it is the one that matters most. I have watched a perfect template fill up with `[author: fill this in]` markers that nobody replaced, because nobody agreed the author was on the hook for them.

## Do's and don'ts

| Do | Don't |
|---|---|
| Use the AI for the first draft of "what changed" | Ship a summary that just restates the diff |
| Keep a short, committed PR template | Build a 14-section template people rubber-stamp |
| Write the "why" and ticket link yourself | Trust an AI-invented reason for the change |
| State the risk and rollback explicitly | Let the AI describe risk it cannot assess |
| Name where the reviewer should focus | Bury a migration in a list of routine bullets |
| Review the draft before requesting review | Paste secrets or customer data into the summary |

## How efficient is a good description?

The author spends about two minutes on the why, the risk and the focus. The reviewer gets most of their first half hour back, and it goes to judgment instead of archaeology.

| | "fixes stuff" | Template + Copilot draft + author |
| --- | --- | --- |
| Author's time on the description | seconds | about 2 minutes |
| Reviewer's time before real review starts | about 30 minutes | under 5 |
| Risky lines found | on the second pass, or not at all | first, because the description names them |
| Questions back to the author | several, often the next day | usually none |

The rule underneath: **two minutes of the author's context saves the reviewer's first half hour**, because the author is the only person who already knows why.

## Questions a tech lead will ask about this

1. **"Can Copilot write the whole description?"** It can write the changes section. It cannot know why the change exists or what a rollback cannot undo, and if you let it, it will guess.
2. **"Won't people leave the template markers in?"** Some will. A small CI check that fails a pull request whose description is empty or still all template comments catches it.
3. **"How long should the description be?"** As short as the six sections allow. Most are ten lines.
4. **"Who is responsible if the description is wrong?"** The author. The AI drafts; the author signs.
5. **"What goes in Reviewer focus?"** The one or two files where a mistake is expensive, named. The cart refactor's answer was one file.

## What to do on day one

- Commit `.github/pull_request_template.md` with Summary, Why, Changes, Risk & rollback, Testing and Reviewer focus.
- Name your app's own un-rollback-able changes in the Risk prompt, the way the food delivery app names `shared_preferences`.
- Add the PR summary guidance block to `copilot-instructions.md`.
- Agree, out loud, that the author owns the why.
- Run the risk `grep` on your own branches before you ask for review.

## Key takeaways

- A Copilot PR summary on default restates the diff; the reviewer can already read the diff.
- The description earns its place with what the diff cannot say: why, risk, rollback and focus.
- Copilot drafts the changes; the author writes the why and signs the risk.
- A committed template plus summary instructions change the default for the whole team.
- Name the changes a rollback cannot undo, and check branches for them before review.

## The next cart change

A month later, the same developer changes how the cart stores applied promos. Copilot drafts the Changes section, grouped by layer. The author writes two lines by hand:

"Why: promos need an expiry so stale codes stop applying. Risk: the `cart_state` JSON gains a field; old builds ignore it, and a migration fills it for existing carts. Reviewer focus: `cart_repository_impl.dart`, the migration."

The reviewer opens that file first, reads the migration, asks one question about a null expiry, and approves in twelve minutes. Nobody's cart disappears.

*(These Copilot features change quickly. The exact buttons, tiers and behaviour above were current when written; check the GitHub Copilot documentation for what is live when you read this.)*

Sources:
- [Creating a pull request summary with GitHub Copilot — GitHub Docs](https://docs.github.com/en/copilot/how-tos/copilot-on-github/copilot-for-github-tasks/create-a-pr-summary)
- [Let GitHub Copilot draft your pull request description — Visual Studio Blog](https://devblogs.microsoft.com/visualstudio/let-github-copilot-draft-of-your-pull-request-description/)

---

## Frequently asked questions

### What is a GitHub Copilot PR summary?

It is a pull request description GitHub Copilot generates by reading your diff. On github.com you click the Copilot icon in the description field and select Summary; it produces a prose overview plus a bulleted list of changes and the files they touch. It is a first draft of the "what", never the why.

### Can Copilot write my pull request description automatically?

Yes, for the mechanical part. Copilot drafts the summary of what changed from the diff, in the IDE or on github.com (not in the Copilot Free tier, and best from a blank description). It cannot write the parts that matter most (the reason, the risk, and the rollback plan), because those are not in the diff.

### Why are AI PR summaries often useless?

Because they restate the diff and call it a summary. The reviewer can already read the diff. "Added CalculateRefund method, modified OrdersController" adds nothing. A useful summary explains why the change exists, what could break, and how it was verified, and AI cannot know that unless your template asks for it.

### How do I make Copilot follow our PR template?

Commit a pull_request_template.md with the sections you want, and add repository custom instructions telling Copilot to fill those exact sections instead of restating the diff. Template support is still improving, so edit the "why" and "risk" sections yourself before you request review.

### Should the AI or the author write the PR description?

Both, in that order. Let the AI draft the summary of changes so you are not staring at a blank box. Then the author owns the intent: the why, the risk, the rollback, the ticket link, and the one line telling the reviewer where to focus. The author is still accountable for what the description claims.

### What should a pull request description include?

A one-line summary, why the change exists with a link to the issue, the key changes grouped by layer, the risk and how to roll back, how it was tested, and where the reviewer should focus. The diff already shows what changed, so the description earns its place with the why, the risk and the focus.
