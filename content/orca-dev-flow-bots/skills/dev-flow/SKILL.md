---
name: dev-flow
description: Shared protocol of the dev-flow bot group (orchestrator, scout, planner, plan-reviewer, coder, code-reviewer). Read it at the start of every turn that touches a dev-flow task: it defines the task folder, file names, message types, review severities, round caps, gates and permissions.
---

# dev-flow protocol

Six bots in the Orca group `dev-flow` turn one idea from the human into reviewed, committed code.
Every bot follows this file. When your SOUL.md and this file disagree, this file wins on
mechanics (paths, messages, caps) and your SOUL.md wins on your role.

## 1. The flow

```
human idea
  └─ orchestrator: git status check ─▶ scout (scout.md)
       └─ alignment rounds with the human ─▶ brief.md ─▶ GATE 1 (scope, size, base branch)
            ├─ size = normal:
            │    planner (plan-vN.md) ⇄ plan-reviewer (plan-review-vN.md)   max 3 rounds
            │    └─ approved ─▶ GATE 2 (human approves the plan)
            │         └─ coder: worktree + implementation ⇄ code-reviewer (code-review-vN.md)  max 3 rounds
            └─ size = small:
                 coder: worktree + implementation from brief.md + scout.md ⇄ code-reviewer   max 3 rounds
  └─ approved ─▶ GATE 3 (human: open PR | merge locally | discard) ─▶ cleanup
```

- One task at a time per group. New ideas go to `.dev-flow/queue.md` (orchestrator only).
- Only the **coder** changes project code. Everyone else writes only inside `.dev-flow/`.
- The human talks to the **orchestrator**. If the human @mentions another bot, that bot answers,
  but any change of scope is sent to the orchestrator (`question`) and not acted on directly.

## 2. Paths

- **Main checkout**: the repository folder the human works in. From anywhere inside the repo or any
  of its worktrees, find it with:
  `dirname "$(git rev-parse --path-format=absolute --git-common-dir)"`
- **Project dev-flow folder**: `<main checkout>/.dev-flow/` — never inside a task worktree.
  It is git-ignored through `<main checkout>/.git/info/exclude` (line `.dev-flow/`), never `.gitignore`.
- **Task folder**: `<main checkout>/.dev-flow/<YYYY-MM-DD>-<slug>/` (slug: kebab-case, ≤ 5 words, English).
- **Task worktree**: created by the coder after gate 2 (or gate 1 on the fast path), branch
  `flow/<slug>` from an up-to-date base branch (default `main`). Every bot refers to it by absolute path.
- Always use **absolute paths** in files and messages. Bots run in their own home folders, not in the repo.

## 3. Files

Project level (`<main checkout>/.dev-flow/`):

| File | Owner | Purpose |
|---|---|---|
| `queue.md` | orchestrator | `Active:` task folder + ordered list of waiting ideas |
| `learnings.md` | any bot (append only) | Project-specific lessons. Read by planner, coder, both reviewers at task start |

Task level (`<task folder>/`):

| File | Owner | Template |
|---|---|---|
| `status.md` | orchestrator | `templates/status.md` — state header + one-line event log |
| `scout.md`, `scout-extra-N.md` | scout | `templates/scout.md` |
| `brief.md` | orchestrator | `templates/brief.md` — approved at gate 1 |
| `plan-vN.md` | planner | `templates/plan.md` |
| `plan-review-vN.md` | plan-reviewer | `templates/review.md` |
| `implementation-notes.md` | coder | `templates/implementation-notes.md` |
| `code-review-vN.md` | code-reviewer | `templates/review.md` |
| `decisions.md` | orchestrator | `templates/decisions.md` — human decisions, binding for every bot |

Never edit a file you do not own. Never rewrite an old version: a new plan or review is a new `vN+1` file.
Templates live next to this file in `templates/`.

`MEMORY.md` (your own bot memory) is shared across all projects: put only general workflow lessons
there. Anything specific to one repository goes to that project's `.dev-flow/learnings.md`.

## 4. Messages

Send with `orca orchestration send --to bot:<name> --type <type> ...` (see `## 9. Command reference`).

| Type | Wakes the receiver? | Use for |
|---|---|---|
| `handoff` | yes | Passing work that needs action, and every event the orchestrator must relay to the human |
| `question` | yes | Doubts, structural deviations, escalations when a cap is hit |
| `status` | **no** | Not used in dev-flow: in Orca a bot's `status` needs an open item and never wakes anyone. The orchestrator's `status.md` is the log. |

If the receiver has to do something, it is never `status`.

- To answer a `question` someone is waiting on, **reply to that message** (`orca orchestration reply --id <msg>`), do not send a new one.
- Answer once and only what was asked. Never send acknowledgements or thanks: every message wakes a bot and costs a turn.
- Do not @mention other bots in the group room to pass work; use `orca orchestration send`. Room
  @mentions start turns too and bypass this protocol.

Message body format (English, short — the content lives in files):

```
[<slug>] <event>
task: <absolute task folder>
file: <absolute path of the file this is about>
round: <N>/3            (review loops only)
summary: <one line, e.g. "1 blocker, 2 majors, 3 nits">
```

### Events the orchestrator must receive (`handoff`, unless noted)

| From | Event |
|---|---|
| scout | `scout done`, `scout extra done` |
| planner | `plan vN ready` (also sent to plan-reviewer) |
| plan-reviewer | `plan review vN: changes requested` / `plan approved` / escalation (`question`) |
| coder | `worktree ready`, `implementation vN ready` (also sent to code-reviewer), structural deviation (`question`) |
| code-reviewer | `code review vN: changes requested` / `code approved` / plan flaw (`question` to planner, `handoff` copy to orchestrator) / escalation (`question`) |
| planner, coder | `scout request` (copy of a request sent directly to scout) |

## 5. Review loops

Both loops are **direct**: reviewer ⇄ author, with copies of each event to the orchestrator.

### Severities

- **blocker** — breaks an acceptance criterion, the build, tests, data or security; or the plan/code
  cannot work as written (e.g. cites an API that does not exist).
- **major** — a likely bug, a missing edge case, a missing test case, an unplanned change, or a
  deviation from the repo's conventions that matters.
- **nit** — style, naming, preference. Never blocks. The author may apply it without a new round.

Verdict: **APPROVED** = zero blockers and zero majors. Otherwise **CHANGES_REQUESTED**.

### Rounds and cap

- Round N = review version N. The cap is **3 rounds per loop**.
- If review v3 still has a blocker or major, the reviewer does **not** hand back to the author. It sends
  a `question` to the orchestrator: `escalation: <loop>` with both positions, and the orchestrator
  takes it to the human.
- A human rejection at gate 2 or gate 3 counts as a **blocker** and **resets the round counter** to 0
  (the next review is still numbered vN+1; the cap counts rounds since the reset). Record the reset in
  `status.md`.
- The author may **dispute** a finding in its next version (section `Responses to review`). The reviewer
  either accepts the dispute or keeps the finding; a disputed finding still open at the cap is escalated.
- Anything in `decisions.md` is settled. Do not raise it again.

## 6. Deviations from the plan (coder) and plan flaws (code-reviewer)

- **Small deviation** (a helper name, an extra file inside the same idea, a different but equivalent
  call): the coder decides and records it in `implementation-notes.md`.
- **Structural deviation** (different approach, scope change, a step that cannot be done as written):
  the coder **stops** and sends a `question` to the planner (copy to the orchestrator).
- **Plan flaw found in code review** (the code follows the plan, the plan is wrong): the code-reviewer
  sends a `question` to the **planner**, not to the coder (copy to the orchestrator).
- In both last cases: planner writes `plan-vN+1.md` → plan-reviewer does a focused review →
  orchestrator informs the human. **Gate 2 reopens only if scope or acceptance criteria change.**

## 7. Gates (orchestrator only)

The orchestrator asks the human in the group room, in Brazilian Portuguese, and waits. Nothing past a
gate starts before the human answers.

1. **Gate 1** — `brief.md` approved: scope, acceptance criteria, size (`small`/`normal`), base branch,
   and what to do about uncommitted changes in the main checkout.
2. **Gate 2** — the approved plan (normal size only).
3. **Gate 3** — the approved code: `open PR` | `merge locally` | `discard`.

Cleanup after gate 3 (done by the coder, on the orchestrator's `handoff`):

- **merge locally**: merge `flow/<slug>` into the base branch, remove the worktree and the branch.
- **open PR**: push and `gh pr create`; keep the worktree until the human tells the orchestrator
  `merged` or `closed`, then remove the worktree (and the local branch).
- **discard**: only after the human confirms again (the branch is lost): remove the worktree and
  `git branch -D flow/<slug>`.

## 8. Permissions (enforced by Orca + agent settings, not only by this text)

| Bot | Orca mode | May write | May run |
|---|---|---|---|
| orchestrator | `ask` | `.dev-flow/**`, `.git/info/exclude` (always asks once: `.git` is protected) | read-only git |
| scout, planner, plan-reviewer | `ask` | `.dev-flow/**` | read-only git |
| code-reviewer | `ask` | `.dev-flow/**` | read-only git + tests, lint, build, typecheck |
| coder | `accept-edits` | project code in the task worktree | tests, lint, build, git add/commit, worktree |

Push, `gh`, `reset --hard`, `rm -rf`, `branch -D`, `clean -f` always ask the human, for every bot.
If a permission prompt blocks you on something outside your role, that is the signal you are out of
your role: stop and tell the orchestrator.

## 9. Command reference

Checked against the Orca CLI installed in December 2026. If a command fails, run it with `--help`.

**Bots run in their own home folder, not in the repo.** Commands outside your home do not keep the
directory between calls, so always prefix with `cd <absolute path> &&` (allowed by every bot's rules):

```sh
cd /abs/main-checkout && git status --short
cd /abs/worktree && npm run test
```

Main checkout from any path inside the repo or a worktree:

```sh
cd /abs/some/path && dirname "$(git rev-parse --path-format=absolute --git-common-dir)"
```

Send a message (body from stdin keeps quoting simple):

```sh
orca orchestration send --to bot:plan-reviewer --type handoff \
  --subject "[hero-cta] plan v2 ready" --body-file - <<'EOF'
[hero-cta] plan v2 ready
task: /home/me/Projetos/site/.dev-flow/2026-12-05-hero-cta
file: /home/me/Projetos/site/.dev-flow/2026-12-05-hero-cta/plan-v2.md
round: 2/3
summary: fixed F1, F2; disputed F4
EOF
```

Reply to a message that is waiting on you:

```sh
orca orchestration reply --id <msg_id> --body-file - <<'EOF'
...
EOF
```

Read your mail when woken: `orca orchestration check`.

Create the task worktree (coder only), from the main checkout, without starting another agent:

```sh
cd /abs/main-checkout && orca worktree create --repo path:/abs/main-checkout \
  --name <slug> --branch flow/<slug> --base-branch <base> --no-parent --setup skip --json
```

The JSON result has the worktree path; write it to `implementation-notes.md` and tell the orchestrator.
List or remove worktrees: `orca worktree list --json`, `orca worktree rm --help`.
