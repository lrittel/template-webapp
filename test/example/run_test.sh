#!/usr/bin/env bash
set -euxo pipefail

test -d backend/src/test_case/models
test -e .github/workflows/deployment-production.yml
test -e CLAUDE.md
test ! -e .gitmodules

just check
just web build
