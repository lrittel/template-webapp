#!/usr/bin/env bash
# PostToolUse hook: formats the file that was just edited.
set -uo pipefail

file="$(jq -r '.tool_input.file_path // empty')"
[ -f "$file" ] || exit 0

cd "$CLAUDE_PROJECT_DIR" || exit 0
case "${file#"$PWD"/}" in
    web/src/generated/*) ;;
    backend/*.py)
        uv run black --quiet --workers 1 -- "$file"
        uv run isort --quiet -- "$file"
        ;;
    web/* | docs/adr/*.md)
        npx prettier --write --ignore-unknown --log-level warn -- "$file"
        ;;
esac

# Never block an edit because of its formatting.
exit 0
