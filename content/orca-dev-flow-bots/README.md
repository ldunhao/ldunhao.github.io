# orca-dev-flow-bots

A six-bot development flow for the Orca Agent IDE. You give an idea to the group `dev-flow`, and the
bots turn it into reviewed, committed code on a branch. They stop for your approval three times.

```
you ──▶ orchestrator ──▶ scout ──▶ (alignment rounds with you) ──▶ GATE 1: brief
                                    │
             normal ────────────────┤──────────────── small (fast path)
               planner ⇄ plan-reviewer  (≤3 rounds)      │
               GATE 2: plan                              │
                                    ▼                    ▼
                    coder (worktree flow/<slug>) ⇄ code-reviewer  (≤3 rounds)
                                    │
                    GATE 3: open PR | merge locally | discard ──▶ cleanup
```

| Bot | Role | Orca permission |
|---|---|---|
| `orchestrator` | Aligns with you (PT-BR), delegates, runs the gates, sends you one-line updates | Ask |
| `scout` | Reads the code; writes `scout.md` with facts and `path:line`, never solutions | Ask |
| `planner` | Writes `plan-vN.md`: one step = one commit, test cases, AC mapping | Ask |
| `plan-reviewer` | Breaks the plan against the brief and the real code | Ask |
| `coder` | The only bot that changes code, in its own worktree | Accept edits |
| `code-reviewer` | Reviews the diff, runs tests, lint and build, never fixes | Ask |

The whole protocol (paths, files, messages, severities, caps, gates, commands) is in
[`skills/dev-flow/SKILL.md`](skills/dev-flow/SKILL.md). Every bot gets that skill.

## Package layout

```
bots/<role>/SOUL.md                 who each bot is, how it works, what it must never do
skills/dev-flow/SKILL.md            the shared protocol
skills/dev-flow/templates/*.md      brief, scout, plan, review, implementation-notes, decisions, status, learnings, queue
permissions/claude/<role>.settings.json   Claude Code allow/ask/deny rules per role
permissions/antigravity/README.md   what to do for bots on Google models
install.sh                          copies everything into the bots after you create them
```

## Setup

### 1. Enable bots
Orca → Settings: bots are enabled (`botsEnabled` is already on). Orchestration workers are **not** needed.

### 2. Create the six bots in the Orca UI
Bots can only be created in the UI. For each one, use **exactly** the name below. The installer finds bots
by name. Paste the identity line, then choose the agent, model and permission.

| Name | Identity (paste) | Permission |
|---|---|---|
| `orchestrator` | Turns my ideas into a shared understanding, runs the dev-flow group and keeps me in control at three gates. | Ask |
| `scout` | Reads the codebase and reports the facts that matter for a task, with file and line evidence and no solutions. | Ask |
| `planner` | Turns an approved brief and the scout report into a step-by-step implementation plan with test cases. | Ask |
| `plan-reviewer` | Tries to break the implementation plan against the brief and the real code before any code exists. | Ask |
| `coder` | Implements the approved plan in a dedicated git worktree, one commit per step, and fixes review findings. | Accept edits |
| `code-reviewer` | Reviews the implementation, runs tests, lint and build, and reports bugs and missing tests without fixing them. | Ask |

Agent and model: your choice per bot. Claude bots run on the `claude` agent. Google models run on
`antigravity`, because Orca has retired the `gemini` agent. A reviewer on a different provider from the
author it reviews tends to catch more.

### 3. Run the installer

```sh
~/Templates/orca-dev-flow-bots/install.sh --dry-run   # check what it will do
~/Templates/orca-dev-flow-bots/install.sh
```

For each bot it replaces `SOUL.md`, installs `skills/dev-flow/`, and, for Claude bots, writes
`.claude/settings.json` with that role's rules. Replaced files are moved to `<bot folder>/.dev-flow-backups/<timestamp>/`.
Orca does not touch `SOUL.md`, `skills/` or `.claude/settings.json`. It regenerates `AGENTS.md`,
`CLAUDE.md` and `bot.json`, so never edit those.

Re-run the installer whenever you change this package.

### 4. Antigravity bots
If any bot runs on Antigravity, follow [`permissions/antigravity/README.md`](permissions/antigravity/README.md).
Its allow list is global, so this needs a manual step.

### 5. Create the group
Create a bot group named **`dev-flow`** with the six bots. Set **Room replies → `orchestrator`**.
With that setting, only the orchestrator gets your room messages, unless you @mention another bot.

### 6. First run in a project
Post an idea in `dev-flow`. On the first task in a repo, the orchestrator adds `.dev-flow/` to
`.git/info/exclude`. Orca asks you to approve that edit once, because `.git` is a protected path.

## Things to check on the first real task

- **Coder worktree path.** The coder may edit without prompts under `~/orca/workspaces/**`. That is
  where Orca seemed to place workspaces on this machine, but the exact location of `orca worktree create`
  has not been confirmed. After the first `worktree ready`, look at the path in `implementation-notes.md`.
  If it is elsewhere, change the `Edit(~/orca/workspaces/**)` rule in
  `permissions/claude/coder.settings.json` and re-run the installer.
- **Check commands.** The code-reviewer and the coder may run `npm|pnpm|yarn run test|lint|build|typecheck|check*`,
  plus `npx tsc/vitest/jest/eslint`. Other stacks (Gradle, pytest, cargo…) need lines added to the
  `checks` of those two settings files.
- **Prefix rules are not a sandbox.** Claude Code checks commands by prefix. The deny lists block the obvious
  forms (`git push`, `reset --hard`, `rm -rf`…), but a creatively written command can still get through.
  The `ask` and `accept-edits` modes are the real safety net. Keep them.

## Where things end up in a project

```
<repo>/.dev-flow/                         git-ignored via .git/info/exclude (local only, no backup)
  queue.md                                active task + waiting ideas
  learnings.md                            project-specific lessons, read at every task start
  2026-12-05-hero-cta/
    status.md  scout.md  brief.md  plan-v1.md  plan-review-v1.md  plan-v2.md ...
    implementation-notes.md  code-review-v1.md ...  decisions.md
```

## Design decisions (agreed 2026-12-05)

- **Bots and the group**
  - Persistent bots in one group; the orchestrator is the room's default responder.
  - Scope changes always go through the orchestrator.
  - One task at a time; new ideas are queued.
- **Before the plan**
  - The scout runs **before** alignment, so the questions are based on the code.
  - The planner and the coder may ask the scout directly, with the orchestrator copied.
- **Review loops**
  - Loops are direct (reviewer ⇄ author), with every event copied to the orchestrator.
  - At most 3 rounds per loop, then escalation to you. Your decision goes to `decisions.md` and is final.
  - Findings are `blocker` / `major` / `nit`; only blockers and majors trigger a new round.
  - A rejection at a gate counts as a blocker and resets the round counter.
- **Gates and git**
  - Three gates: the brief, the plan (normal size only), and the code with the PR / merge / discard choice.
  - Nothing is pushed or merged before gate 3.
  - Fast path for small tasks: no planner or plan reviewer, no gate 2.
- **Who does what**
  - Only the coder changes code, in a worktree `flow/<slug>` created through Orca.
  - Plan deviations: small ones are noted by the coder; structural ones go back to the planner. Plan flaws
    found in code review go to the planner, not the coder. Gate 2 reopens only if the scope changes.
- **Files and language**
  - Task files are kept in the main checkout's `.dev-flow/`, never inside a worktree.
  - You get feedback in Brazilian Portuguese. Files, code, commits and messages between bots are in English.
- **Messages**
  - Bots send `handoff` or `question`, because those wake the receiver. `status` is not used, since in Orca it wakes no one.
