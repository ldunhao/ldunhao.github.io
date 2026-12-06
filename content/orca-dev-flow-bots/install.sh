#!/usr/bin/env bash
# Installs the dev-flow package into bots that already exist in Orca.
# Bots must be created first in the Orca UI (see README.md). This script only copies files:
#   bots/<role>/SOUL.md                    -> ~/.orca/bots/<folder>/SOUL.md
#   skills/dev-flow/                       -> ~/.orca/bots/<folder>/skills/dev-flow/
#   permissions/claude/<role>.settings.json -> ~/.orca/bots/<folder>/.claude/settings.json
# Replaced files are moved to <bot folder>/.dev-flow-backups/<timestamp>/. Run with --dry-run to see what it would do.
set -euo pipefail

PKG="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BOTS_DIR="${ORCA_BOTS_DIR:-$HOME/.orca/bots}"
ROLES=(orchestrator scout planner plan-reviewer coder code-reviewer)
DRY=0
[[ "${1:-}" == "--dry-run" ]] && DRY=1
STAMP="$(date +%Y%m%d-%H%M%S)"

run() { if (( DRY )); then echo "  would: $*"; else "$@"; fi; }

# Backups go to <bot folder>/.dev-flow-backups/<stamp>/, never next to the original:
# Orca links every folder under skills/ as a skill, so a backup there would load as a duplicate skill.
backup() {
  local folder="$1" rel="$2" dest
  if [[ -e "$folder/$rel" || -L "$folder/$rel" ]]; then
    dest="$folder/.dev-flow-backups/$STAMP/$rel"
    run mkdir -p "$(dirname "$dest")"
    run mv "$folder/$rel" "$dest"
  fi
}

# Map bot name (from bot.json) -> folder. Orca may name the folder differently from the bot.
find_folder() {
  local role="$1" dir
  for dir in "$BOTS_DIR"/*/; do
    [[ -f "$dir/bot.json" ]] || continue
    if python3 - "$dir/bot.json" "$role" <<'PY'
import json, sys
name = json.load(open(sys.argv[1])).get("name", "")
sys.exit(0 if name.strip().lower() == sys.argv[2] else 1)
PY
    then echo "${dir%/}"; return 0; fi
  done
  return 1
}

[[ -d "$BOTS_DIR" ]] || { echo "No $BOTS_DIR — create the bots in Orca first (README.md, step 2)."; exit 1; }

missing=()
for role in "${ROLES[@]}"; do
  if ! folder="$(find_folder "$role")"; then missing+=("$role"); continue; fi
  echo "$role -> $folder"

  backup "$folder" SOUL.md
  run cp "$PKG/bots/$role/SOUL.md" "$folder/SOUL.md"

  run mkdir -p "$folder/skills"
  backup "$folder" skills/dev-flow
  run cp -R "$PKG/skills/dev-flow" "$folder/skills/dev-flow"

  agent="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("agent",""))' "$folder/bot.json")"
  if [[ "$agent" == "claude" ]]; then
    run mkdir -p "$folder/.claude"
    backup "$folder" .claude/settings.json
    run cp "$PKG/permissions/claude/$role.settings.json" "$folder/.claude/settings.json"
  else
    echo "  agent is '$agent', not claude: skipped .claude/settings.json (see permissions/antigravity/README.md)"
  fi
done

if (( ${#missing[@]} )); then
  echo
  echo "Not found in $BOTS_DIR (create them in Orca with exactly these names): ${missing[*]}"
  exit 2
fi
echo
echo "Done. Start a new chat with each bot so it picks up SOUL.md, the skill and the permissions."
