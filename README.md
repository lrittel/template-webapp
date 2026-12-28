# My Template for Web Apps

A [Copier](https://copier.readthedocs.io) template for web apps with a FastAPI
backend and a React frontend.

## Usage

```bash
# Without Nix
copier copy --trust "https://github.com/lrittel/template-webapp.git" <destination>

# With Nix
nix run "github:lrittel/template-webapp" -- copy --trust <destination>
```

`--trust` is required because the template runs
[`scripts/post-copy.sh`](scripts/post-copy.sh). It creates the Git repository,
adds the design system, installs the dependencies and generates the API client.
This needs `just`, `uv` and `npm`, or Nix.

Run `copier update --trust` in a project to apply changes to the template.

## Contents

- **Backend**: FastAPI, pytest, mypy, ruff, black
- **Database** (optional): SQLModel, Alembic, PostgreSQL
- **Web**: React, TypeScript, Vite, Tailwind, shadcn/ui, TanStack Query, Vitest
- **API client**: generated from the backend's OpenAPI schema with orval
- **Tooling**: Nix flake, Just, uv, npm workspaces, pre-commit, gitlint, Renovate
- **Docker**: development stack with hot reload, production stack with Caddy
- **CI**: checks, images on ghcr.io, optional deployment

## Questions

- `project_name`: also determines the Python module and image names
- `description`: one sentence for the README
- `github_repo`: the repository as `owner/name`; the images are published under its owner
- `python_version`: `3.14` or `3.13`
- `use_database`: add the database and an example resource
- `use_deployment`: add the workflow that updates a deployment repository
- `use_claude`: add `CLAUDE.md` files and Claude Code hooks
- `design_system_url`: Git URL of a design system to add as a submodule in
  `design-system/`, empty for none

## Development

`just run-tests` generates a project for every test case in `test/` and runs all
of its checks. It needs Nix and direnv.
