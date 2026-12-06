# Permissions for bots on Antigravity (Google models)

Orca runs Antigravity bots as `agy acp` and maps the bot's permission mode to an ACP session mode
(`ask` → default, `accept-edits` → accept-edits, `auto` → auto, `full-access` → skip permissions).
Use the same Orca modes as for Claude bots: `ask` for the five reviewing/reading roles, `accept-edits`
for the coder.

## The difference from Claude Code

Antigravity has **no per-bot settings file**. Its allow list lives in one global file,
`~/.gemini/antigravity-cli/settings.json` → `permissions.allow`, shared by **every** agy session
on this machine (all bots, and agy used directly).

Consequences:

- Only add grants that are safe for **every** role: reading, read-only git, writing inside a project's
  `.dev-flow/`. Never add commit, push or project-code write grants there.
- The coder's extra rights on Antigravity come from its `accept-edits` mode, not from this file.
  Commands that are not allowed will ask you.

## Grant syntax (not tested yet)

Grants are **prefixes**, written like this, and `*` wildcards are discouraged:
`command(<prefix>)`, `read_file(<absolute path>)`, `write_file(<absolute path>)`.
This is taken from agy's built-in `automation` skill. Path grants with a directory prefix have **not** been
tested in `settings.json` yet. Check them with one bot before relying on them.

There is no "any `.dev-flow` folder" glob, so the `.dev-flow` grant is **per project**. Add it the first time
you use dev-flow in a project.

Suggested additions to `permissions.allow`, keeping the existing entries:

```json
"command(git status)",
"command(git log)",
"command(git diff)",
"command(git show)",
"command(git rev-parse)",
"command(git ls-files)",
"command(git grep)",
"command(git branch --show-current)",
"command(orca orchestration send)",
"command(orca orchestration reply)",
"command(orca orchestration check)",
"command(orca worktree list)",
"read_file(~/Projetos)",
"write_file(~/Projetos/portifolio/.dev-flow)"
```

For a code-reviewer on Antigravity, also add the project's check commands, which are harmless for
everyone: `command(npm run test)`, `command(npm run lint)`, `command(npm run build)`.

Prefixed commands are a risk: a `cd <dir> && git diff` call may not match `command(git diff)`.
If agy keeps asking, approve it once from the prompt. Agy records the exact form it uses, and you can
copy that form into this list.
