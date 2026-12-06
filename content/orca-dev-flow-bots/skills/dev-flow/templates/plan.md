# Plan v<N> — <slug>

> Based on `brief.md` and `scout.md`<, scout-extra-N.md>. Replaces plan v<N-1>.

## Approach
<One short paragraph: the overall idea and why this approach over the obvious alternatives.>

## Steps
<!-- Ordered. Each step = one commit. Use conventional commit messages. -->

### Step 1 — <title>
- **Commit:** `feat: <...>`
- **Files:** `path/a.ts` (edit), `path/b.ts` (new)
- **Changes:** <precise description: functions, components, props, data shapes>
- **Covers:** AC1

### Step 2 — <title>
- ...

## Test cases
| ID | Scenario | Input / setup | Expected result | Step |
|---|---|---|---|---|
| T1 | <happy path> | <...> | <...> | 1 |
| T2 | <edge: empty / null / error / limit> | <...> | <...> | 2 |

## Acceptance criteria mapping
| AC | Steps | Tests |
|---|---|---|
| AC1 | 1, 2 | T1, T2 |

## Out of scope
- <explicitly not done in this task>

## Risks
- <risk> → <mitigation>

## Assumptions
- <anything taken as true without confirmation — the plan-reviewer must check these>

## Responses to review
<!-- From v2 on: one line per finding of plan-review-v<N-1>. -->
| Finding | Response |
|---|---|
| F1 | fixed in Step 2 |
| F3 | disputed — <reason> |

## Changes since v<N-1>
- <...>
