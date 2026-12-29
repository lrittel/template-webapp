# template-webapp

<!--
  Starter file from template-agents (generate_claude_md). Copier never
  overwrites it on update, so fill it in and keep it current.
-->

The agent workflow (tickets, agents, git rules) is in `.claude/rules/agent-workflow.md`, which Claude Code loads automatically. This file describes the project itself. The agents rely on it for the layout, the commands, and the code conventions.

## Layout

- `copier.yml`: the questions, and the files that depend on the answers (`_exclude`), the migrations and the messages.
- `template/`: the files of a generated project. Only `*.jinja` files are rendered; file names always are.
  - `template/backend/`: FastAPI. `template/web/`: React.
- `scripts/post-copy.sh`: runs after copying. It creates the repository, installs the dependencies and generates the API client.
- `test/<case>/run_test.sh`: checks one generated project. `create-test-projects` in the `Justfile` generates it in `test/<case>/files/` (ignored by Git), with the answers of that case.
- `run-copier.sh`, `flake.nix`: the `nix run` wrapper, and the dev shell.

## Commands

- `just check` generates every test project and runs its checks. Run it before you consider work done.
- `just create-test-projects` only generates the test projects, to inspect them.
- Both use the committed state (`--vcs-ref HEAD`): commit a change before testing it, and amend the commit if the check fails.
- Both need Nix, direnv and the network, so run them outside the Claude Code sandbox.

## Conventions

- Commit messages: Conventional Commits, with `!` for changes that existing projects have to act on.
- A renamed question needs an entry in `_migrations`, so that updates keep the recorded answer.
- A file that only some projects need goes in `_exclude`, with a condition on the answer.
- A new question or option needs a test case that covers it.
