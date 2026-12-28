#!/usr/bin/env bash
# PreToolUse hook: only allows `git commit` if all checks pass.
set -uo pipefail

input="$(cat)"
command="$(jq -r '.tool_input.command // empty' <<<"$input")"
[[ "$command" =~ git[[:space:]]+([^\;\&\|]*[[:space:]])?commit([[:space:]]|$) ]] || exit 0

# Use the session's directory, which may be a different worktree.
cwd="$(jq -r '.cwd // empty' <<<"$input")"
cd "${cwd:-$CLAUDE_PROJECT_DIR}" || exit 0
cd "$(git rev-parse --show-toplevel)" || exit 0

if ! output="$(just check 2>&1)"; then
    printf 'Commit blocked, `just check` failed:\n\n%s\n' "$(tail -n 100 <<<"$output")" >&2
    exit 2
fi
