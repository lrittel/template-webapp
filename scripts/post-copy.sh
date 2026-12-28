#!/usr/bin/env bash
# Runs in a freshly generated project (see `_tasks` in copier.yml).
#
# Everything here depends on network access and local tools, so a failure
# prints the command to run later instead of discarding the generated project.
set -uo pipefail

design_system_url="${1:-}"

# The Nix shell that provides copier sets this for its own Python version, which
# breaks the project's virtual environment.
unset PYTHONPATH

warn() {
    printf '\n[post-copy] %s\n' "$*" >&2
}

# Checks for .git itself instead of asking Git, which would also find a
# repository further up the directory tree. A worktree's .git is a file.
if [ ! -e .git ]; then
    git init --quiet --initial-branch=main || warn "Could not create a Git repository."
fi

if [ -n "$design_system_url" ] && [ -e .git ] && [ ! -e design-system ]; then
    if ! git submodule add -- "$design_system_url" design-system; then
        warn "Could not add the design system. Add it later with:"
        warn "  git submodule add -- '$design_system_url' design-system"
    fi
fi

# Nix only sees files that Git knows about.
[ -e .git ] && git add flake.nix flake.lock

if command -v just >/dev/null && command -v uv >/dev/null && command -v npm >/dev/null; then
    run=()
elif command -v nix >/dev/null; then
    run=(nix --extra-experimental-features "nix-command flakes" develop --command)
else
    warn "just, uv and npm (or Nix) are required. Install them, then run:"
    warn "  just setup && just generate-client && just format"
    exit 0
fi

if ! { "${run[@]}" just setup && "${run[@]}" just generate-client && "${run[@]}" just format; }; then
    warn "Could not install the dependencies. Run this later:"
    warn "  just setup && just generate-client && just format"
fi

exit 0
