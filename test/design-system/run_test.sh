#!/usr/bin/env bash
set -euxo pipefail

test ! -e design-system
grep -q "design-system/" README.md web/CLAUDE.md
grep -q "git submodule update" .config/wt.toml

just check
