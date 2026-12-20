# Jimmy Horan's agent skills

Practical agent playbooks by [Jimmy Horan](https://x.com/jimmynhoran) (`@jimmynhoran`) for founder work in the space between product decisions, engineering operations, and distribution.

These skills turn recurring work into explicit workflows: what evidence to gather, how to reason about it, what to return, and where the agent must stop before making an external change. They are deliberately opinionated and personally curated rather than a general-purpose skill registry.

## Before you install

An agent skill is an instruction package, not a sandbox. Read the linked `SKILL.md` before using a skill, especially when it can merge code, change a website, submit a URL, or use an authenticated account. Your agent's permissions and confirmation rules still apply.

The skills use the standard `skills/<name>/SKILL.md` layout and are installable by compatible skill managers. Repository validation checks structure and packaging; it does not certify an agent's judgment or guarantee identical behavior across clients. Each catalog entry below calls out its prerequisites and external-write boundary.

## Install with skills.sh

The primary install path is the open [skills.sh CLI](https://skills.sh/docs/cli) ([source](https://github.com/vercel-labs/skills)). It requires Node.js and can run through `npx` without a global CLI install.

Start with one skill:

```bash
npx skills add jimmyhoran/skills --skill two-way-door
```

The interactive flow lets you choose the agent or agents that should receive it. To make the destination explicit, install into the current project:

```bash
npx skills add jimmyhoran/skills \
  --skill two-way-door \
  --agent claude-code \
  --agent codex
```

Project scope is the default. Use `--global` (`-g`) only when you want the skill available across all projects for the selected agent:

```bash
npx skills add jimmyhoran/skills \
  --skill two-way-door \
  --agent claude-code \
  --global
```

You can repeat `--skill` to install a small set, or use `--skill '*'` to install the whole collection. Selective installation is recommended: install the workflows you expect the agent to use.

### Verify, update, and remove

List project and global installs separately:

```bash
npx skills list
npx skills list --global
```

Update this example skill in project or global scope:

```bash
npx skills update --project two-way-door
npx skills update --global two-way-door
```

Remove it from the current project or from global scope:

```bash
npx skills remove two-way-door
npx skills remove --global two-way-door
```

The `skills` CLI collects anonymous install telemetry by default. Set `DISABLE_TELEMETRY=1` if you prefer to opt out; see the CLI's documentation for the current behavior.

## GitHub CLI preview

GitHub CLI also has preview support for agent skills. It is a useful secondary path, particularly for inspecting a skill before installation, but its interface is explicitly subject to change.

```bash
# Read the skill without installing it.
gh skill preview jimmyhoran/skills two-way-door

# Install at project scope for one agent.
gh skill install jimmyhoran/skills two-way-door \
  --agent codex \
  --scope project

# Or install at user scope.
gh skill install jimmyhoran/skills two-way-door \
  --agent claude-code \
  --scope user

# Inspect and update installs managed by GitHub CLI.
gh skill list
gh skill update --dry-run
gh skill update two-way-door
```

See the current [`gh skill` manual](https://cli.github.com/manual/gh_skill) before scripting this preview interface.

## Choose a skill by the job

### Make product decisions

#### [two-way-door](./skills/two-way-door/SKILL.md)

**Promise:** Match the amount of deliberation to the real cost of reversing a decision, using a calibrated 1-5 reversibility score.

- **Try:** `Use two-way-door on whether we should announce this pricing change next week.`
- **Expected output:** A compact decision statement, reversibility rating, dominant reason, and recommended deliberation depth. Multiple decisions are scored separately.
- **Needs:** The decision, its constraints, and any known blast radius. No special tools, accounts, or companion skills.
- **External writes:** None. It is an advisory workflow and does not make the decision or act on it.
- **Support:** Installable; repository checks validate its package, but there is no automated behavioral certification across agents.

#### [elon-mode](./skills/elon-mode/SKILL.md)

**Promise:** Switch the agent into first-principles, 10x-not-10% founder advice that commits to a call, names the trade-offs, the biggest risk, and what most people miss, and ends with a test you can run this week.

- **Try:** `Elon mode. I'm torn between a $180k enterprise pilot that needs six custom features and staying focused on self-serve. Which would you pick?`
- **Expected output:** The verdict first, then the matching playbook: a ranked pre-mortem with early warning signs, a competitor's structural gap with a 30-day plan, a scored A-versus-B call, three pricing tiers and one price test, three ranked revenue streams, a first-hire interview kit with a paid test task, or a 90-day plan with weekly milestones. Every answer that makes a call also names the trade-offs, the biggest risk, and what most people miss, and ends with one test that has a pass threshold, a deadline, and a decision rule, plus the assumptions it made. Context without a question gets a compressed sweep across the playbooks that apply. Outside facts are cited or labeled unchecked.
- **Needs:** The situation or decision, with whatever numbers you have. No tools, accounts, or companion skills are required. With web search or browsing it checks the competitor, price, and market facts a verdict depends on, which can make an answer take several minutes. It points to `two-way-door` for decisions that are hard to reverse.
- **External writes:** None. It advises; it does not contact anyone, change prices, or publish anything.
- **Support:** Installable; repository checks validate its package. In December 2026 it was tested in Claude Code with Opus 5.5 on scenario prompts covering every playbook, the full sweep, a freeform question, and a bare invocation, graded against written assertions and compared with the original prompt set. A `claude plugin eval` run in clean sessions also showed it triggering on all four of its cases, including one that never names the mode. [Pull request #6](https://github.com/jimmyhoran/skills/pull/6) summarizes the method and results. Other agents and models are untested, and there is no automated behavioral certification.
- **Credit:** Adapts [Sanskaar Singh's "Elon Musk Thinking Mode" prompt set](https://www.instagram.com/p/DgkRyW1jmC1/). Not affiliated with or endorsed by Elon Musk.

#### [feeling-first-design](./skills/feeling-first-design/SKILL.md)

**Promise:** Turn evidence about a consumer-product moment into an ethical, testable intervention for one useful emotional state shift.

- **Try:** `Use feeling-first-design to make our first-run budgeting flow feel safer and more motivating.`
- **Expected output:** The moment and evidence, one state-shift hypothesis with confidence, the smallest fitting intervention, a behavioral and user-reported test, guardrails, a stop condition, and an agency review.
- **Needs:** A product or flow, its audience, and the behavior or outcome being considered. Existing research or metrics help but are not required; no account or companion skill is required.
- **External writes:** None by default. It recommends experiments; it does not change the product or launch a test.
- **Support:** Installable; repository checks validate its package, but there is no automated behavioral certification across agents.

#### [backlog-triage](./skills/backlog-triage/SKILL.md)

**Promise:** Read your whole backlog in whatever tracker you use, then get the 10 issues to act on now and the 10 to close, merge, revise, split, or delete, with evidence for each. Built to run daily or weekly.

- **Try:** `Use backlog-triage on our Linear backlog for this week. We're focused on onboarding.`
- **Expected output:** Coverage and backlog-health lines, a ranked act-now table (why now, next action, effort, owner), a prune table (action, evidence, confidence), and a numbered list of proposed tracker changes. A list comes back shorter only when fewer issues qualify, and the report says why.
- **Needs:** Read access to the tracker through a connected MCP server (preferred), its CLI, or its API: for example [fp](https://fp.dev/), an authenticated [`gh`](https://cli.github.com/) session for GitHub Issues, or the official Linear or Trello MCP server. Other trackers work through their own MCP server, CLI, API, or an export you provide. `jq` helps with large backlogs. A structured question tool such as Claude Code's AskUserQuestion is preferred for approval; otherwise it asks in plain text. No companion skill is required.
- **External writes:** None until you approve. It then applies only the changes you chose: priority, order, labels, status, comments, closing or merging duplicates, and revising or splitting issues. Deletion needs a separate confirmation naming each item. A request that already says to apply the changes covers everything except deletion, and unattended runs only report.
- **Support:** Installable; repository checks validate its package. Its fp and GitHub CLI commands were checked against fp 0.24 and gh 2.95 in November 2026, and its Linear, Trello, and Jira access notes against their official documentation; no automated end-to-end test covers a real backlog.

### Run engineering operations

#### [dependabot-review](./skills/dependabot-review/SKILL.md)

**Promise:** Work through a batch of Dependabot PRs with dependency reasoning, CI and supply-chain evidence, conflict-aware ordering, and an honest final state.

- **Try:** `Review and merge the open Dependabot PRs. Read the Socket reports, fix legitimate failures, and keep main green.`
- **Expected output:** A per-PR table covering change, risk, CI, and scanner verdict, followed by merge order, fixes, conflict handling, the final status of each relevant workflow, and any temporary worktree or branch it kept and why.
- **Needs:** A local Git checkout; an authenticated [`gh`](https://cli.github.com/) session with access to the repository, pull requests, and Actions logs; and the repository's package manager and test toolchain. Socket or review-bot evidence is used only when that integration exists. No companion skill is required.
- **External writes:** This is an execution workflow. When the user explicitly asks it to merge, it may comment on PRs, push non-force fixes, merge and delete branches, and thereby trigger deployments. Review-only requests do not authorize those writes. Locally, it removes only the temporary worktrees and branches that the run created.
- **Support:** Installable; repository checks validate its package, but its authenticated, repository-specific behavior is not covered by an automated end-to-end test.

#### [worktree-cleanup](./skills/worktree-cleanup/SKILL.md)

**Promise:** Close out a finished worktree: confirm its work is merged and nothing is left undone, update the issues tied to it, stop what it is still running, and remove it. It asks before doing anything that could lose work.

- **Try:** `Use worktree-cleanup. The PR merged, so close everything out and tear down this worktree.`
- **Expected output:** An audit of merge state, unfinished work, and tracker state; one question per unresolved item with a recommended option; then the tracker updates and shell cleanup it performed, and a final report written before the worktree is removed.
- **Needs:** A local Git worktree and `git`, plus an authenticated [`gh`](https://cli.github.com/) session for pull-request and issue state. Orca-managed worktrees use the [Orca](https://onorca.dev/) CLI; other worktrees fall back to `git worktree`. [fp](https://fp.dev/), Linear (through Orca or a Linear MCP server), and GitHub Issues are checked only when the project already uses them. A structured question tool such as Claude Code's AskUserQuestion is preferred; otherwise it asks in plain text. No companion skill is required.
- **External writes:** Invoking it authorizes three things: updating or closing tracker items whose work it verified as merged, stopping shells and dev servers the worktree owns, and removing the worktree once nothing is unresolved (running the repository's Orca archive hook when Orca manages it). It commits, pushes, merges, closes a PR, discards changes, deletes an unmerged branch, creates follow-up issues, or stops another agent only when the user picks that option.
- **Support:** Installable; repository checks validate its package. Its command syntax was checked against the Orca 1.4 and fp 0.24 CLI references in November 2026, but no automated end-to-end test covers a real teardown.

#### [pr-rebase](./skills/pr-rebase/SKILL.md)

**Promise:** Rebase a branch or PR onto its base, resolve every conflict by understanding both sides, and prove the result still does what the original PR did before and after force-pushing.

- **Try:** `Use pr-rebase to rebase this PR onto main and get CI green.`
- **Expected output:** A rebased branch with CI watched to a final state, plus a report covering each conflict (both intents, the resolution, and how it was verified), changed or dropped commits, review findings, risk-by-risk verification against the original PR, anything still unverified, and the pre-rebase SHA for rollback.
- **Needs:** A local checkout with Git 2.44 or newer, bash or zsh, an authenticated [`gh`](https://cli.github.com/) session with push access to the PR's head branch, and the repository's own build, test, and run tooling. It uses Claude Code's `/code-review` when available and otherwise reviews the diff itself. No companion skill is required.
- **External writes:** Invoking it authorizes a force-push to that PR's head branch with an exact lease, pushing fixes for failures the rebase caused, and rerunning a failed CI job once. A local-only request stops before pushing, a dry run changes nothing, and a branch with no PR stays local unless the user confirms a remote branch. Overwriting commits it does not have, rewriting another author's commits, running a fork's code, merging, changing the base, rebasing stacked PRs, or bypassing a hook or required check happens only when the user picks that option.
- **Support:** Installable; repository checks validate its package. Its Git commands were exercised in local fixture repositories with Git 2.54 and its `gh` commands checked against gh 2.95 in November 2026, but no automated end-to-end test covers a real PR, CI run, or `/code-review`.

#### [website-speed](./skills/website-speed/SKILL.md)

**Promise:** Take a site as close to a Lighthouse Performance score of 100 on mobile and desktop as it can go without changing how it looks or behaves, one measured and reversible fix at a time, and give the cost in points of whatever still blocks 100; or run a check-only audit that ranks what to fix.

- **Try:** `Use website-speed on this repo. Build with npm run build, serve with npm start. Key pages: / and /pricing. The nav menu and signup form must keep working.`
- **Expected output:** A working branch with one commit per kept fix, each labelled with its score change, and a `perf/` folder holding the design lock (full-page screenshots plus interaction tests), the bundled Lighthouse and local HTTPS scripts, and `PERF.md`, a log of the baseline, stack research, and every attempt. Before reporting, it checks that the project's own build, linters, and tests still pass in a fresh clone. The final report gives before-and-after medians for every key page and form factor, measured over local HTTPS when production uses it, anything pinned or masked in the lock, PageSpeed Insights results when the site is deployed, and each remaining blocker with its cost in points and the options. A check-only run returns the measurements and a ranked fix list without changing anything.
- **Needs:** bash, Node.js at the version the current Lighthouse release needs (22.19 or newer for Lighthouse 13), npm with network access, `jq`, `openssl`, and Google Chrome or the Chrome for Testing build that Playwright installs. Fixing a site also needs its source and commands that build and serve it in production mode; the design lock installs Playwright into `perf/`, and its Chromium build and Lighthouse go to Playwright's and npm's shared caches. A PageSpeed Insights API key in an environment variable is optional. No companion skill is required.
- **External writes:** Invoking it authorizes local work only: a new branch, the `perf/` folder, source edits, local commits, and Lighthouse runs against local builds plus a few against the deployed site. Every Lighthouse and Playwright run loads pages like a visitor, so the site's analytics, ad, and pixel tags fire from your machine, hundreds of times over a task; interaction tests stub them. Deploying (previews included), pushing, opening a PR, changing hosting or CDN settings, upgrading across a major version, delaying analytics or consent scripts, and any visible change happen only with the user's approval. A check-only run changes nothing.
- **Support:** Installable; repository checks validate its package. In December 2026 it was run end to end on one small, deliberately slow static test site (Lighthouse 13.9.1, Playwright 1.66, Chrome 159, macOS) and graded by independent visual, behaviour, and Lighthouse checks: the site still looked and behaved the same, its design lock matched the original site byte for byte, and it reached 100 on desktop and 99 on mobile over local HTTPS, reporting the two remaining blockers (an analytics script and a font licence) with their costs. A small trigger test invoked it for all three speed requests and for neither of two near-misses. Fixes from a code review that followed (harness files renamed so a site's TypeScript build and test runners skip them, a stricter screenshot tolerance, a check that each page loads, narrower reverts) were checked by direct script tests, not a further end-to-end run. [Pull request #7](https://github.com/jimmyhoran/skills/pull/7) summarizes the method and results. It has not been tested on a production site, a framework build, or a hosted builder.

### Understand and grow distribution

#### [funnel-teardown](./skills/funnel-teardown/SKILL.md)

**Promise:** Connect the visible parts of an offer into four useful answers: why people buy, where they drop off, what is missing, and where revenue is being left behind.

- **Try:** `Tear down the funnel at https://example.com from the point of view of a skeptical first-time buyer.`
- **Expected output:** Evidence coverage, sharp component findings, the four-part synthesis, and either steal/exploit/avoid moves for a competitor or impact-versus-effort fixes for your own funnel.
- **Needs:** Public URLs and browser or web access. The user must supply gated assets such as emails, checkout screens, or in-app paywalls; otherwise the gaps stay explicitly unverified. No account or companion skill is required for the base teardown.
- **External writes:** None by default. It investigates and reports; it does not sign up, purchase, publish, or change the funnel.
- **Support:** Installable; repository checks validate its package, but live-site coverage and behavior vary with the evidence and tools available.

#### [map-citation-opportunities](./skills/map-citation-opportunities/SKILL.md)

**Promise:** Turn observed AI-search citations and recommendations into a verified, ranked backlog of legitimate visibility opportunities rather than a directory-submission dump.

- **Try:** `Map citation opportunities for our product across buyer-intent prompts in ChatGPT and Perplexity.`
- **Expected output:** Audit scope, a citation/mention/recommendation baseline when observable, recurring source patterns, a scored backlog, a now/next/later queue, content gaps, and a measurement plan.
- **Needs:** Product, buyer, market, and competitor context; browser or web access; and at least one AI answer surface with inspectable citations for a full audit. Without that surface it returns a clearly labeled partial reconnaissance. Optional execution companions include `search-discovery` from this repo and separate directory, AI SEO, outreach, or PR skills when available.
- **External writes:** Read-only mapping and verification by default. It does not create profiles, submit forms, request reviews, publish content, send pitches, or change production without separate authorization.
- **Support:** Installable; repository checks validate its package, but there is no automated behavioral test and full results depend on live citation-surface access.

#### [search-discovery](./skills/search-discovery/SKILL.md)

**Promise:** Diagnose indexability first, keep sitemaps truthful, and follow each search engine's current discovery or submission guidance without presenting a request as guaranteed indexing.

- **Try:** `Use search-discovery for the pages in this launch and tell me what is ready to submit.`
- **Expected output:** For each URL: change type, sitemap state, request or notification state, evidence, and the next check, with incomplete account prerequisites separated from completed actions.
- **Needs:** Production URLs and live web access. Authenticated Google Search Console or Bing Webmaster Tools access and verified site ownership are needed for their protected submission flows; sitemap or IndexNow changes also require access to the site's code or publishing system. No companion skill is required.
- **External writes:** Diagnosis is read-only. Updating sitemaps or `robots.txt`, configuring IndexNow, and submitting authenticated discovery requests happen only when the user authorizes them.
- **Support:** Installable; repository checks validate its package, but live submission flows are not automated and must be rechecked against current official guidance.

## Maintainer setup

Contributors and maintainers working from a clone can preview local development links with `./scripts/link-skills.sh`, then apply the reviewed plan with `./scripts/link-skills.sh --apply`. This is a maintainer convenience, not the public installation path. It targets Claude Code and Codex by default, supports selecting either agent, and refuses destination collisions instead of moving or retargeting existing content.

See [CONTRIBUTING.md](./CONTRIBUTING.md) before proposing a change and [SECURITY.md](./SECURITY.md) for confidential vulnerability reporting. The collection is available under the [MIT License](./LICENSE).
