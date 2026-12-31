# coding-guidelines

Rulebooks Claude reads before writing code, so every session follows the same stack, structure and tooling. Each one covers architecture rules, the commands to run, and testing.

## Install

```
/plugin install coding-guidelines --marketplace CrAzyScreamx/claude-marketplace
```

## Skills

| Skill | Use it for | Stack |
|---|---|---|
| `python-guidelines` | CLIs, libraries, APIs, desktop apps | Python 3.12+, uv, ruff, pyright, pytest |
| `react-guidelines` | Web frontends | React, TypeScript, Vite, pnpm, MUI |
| `hono-guidelines` | TypeScript backends on Node | Hono, zod, Drizzle, Postgres, Vitest, pnpm |
| `bun-guidelines` | TypeScript on Bun | Bun, strict TypeScript, `bun test` |
| `flutter-guidelines` | Android apps | Flutter, Riverpod, go_router, dio |
| `containerization-guidelines` | Dockerfiles | Multi-stage builds, non-root, hadolint |
| `cicd-guidelines` | Pipelines | GitHub Actions, actionlint |

## Usage

Claude picks the matching skill by itself when you ask for code in one of these stacks. To load one yourself:

```
/coding-guidelines:python-guidelines
```

Extra detail lives in each skill's `references/` folder and is read only when it applies. Every skill has a testing reference; `python-guidelines` also covers databases, APIs, caching and CustomTkinter.

## Requirements

- The Context7 MCP server, for current library docs.
- The `frontend-design` skill, for React and Flutter work.

For a stack that isn't listed, use `guideline-builder` from the `worktree-guidelines` plugin.
