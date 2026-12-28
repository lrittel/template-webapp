#!/usr/bin/env bash
set -euxo pipefail

test -d backend/src/test_case/models
test -e .github/workflows/deployment-production.yml
test -e CLAUDE.md
test ! -e .gitmodules
grep -q "ghcr.io/example/test-case-backend:" docker-bake.hcl

# Documents that other tools add don't have to follow the Prettier style.
mkdir -p docs/other
printf "*  unformatted\n" > docs/other/note.md
ln -sf docs/other/note.md glossary.md

just check
just web build
