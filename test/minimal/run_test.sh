#!/usr/bin/env bash
set -euxo pipefail

test ! -e backend/migrations
test ! -e backend/src/minimal/models
test ! -e .github/workflows/deployment-production.yml
test ! -e CLAUDE.md
test ! -e .claude

just check
just web build
