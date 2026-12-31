---
name: guideline-builder
description: "Builds a missing `<lang>-guidelines` skill for a language/stack, packaged as a standalone plugin and registered in a marketplace, before any code is written. Use whenever no `<lang>-guidelines` skill exists yet for the stack about to be coded (React, FastAPI, Docker, CI/CD, or anything else) — invoke this FIRST, before any coder runs, then follow the generated skill."
---

# guideline-builder

When no `<lang>-guidelines` skill exists for the stack in play, build one — packaged as a standalone **plugin** — before any code is written. Do not start coding until the plugin exists and its SKILL.md has been read.

The generated skill's name MUST keep the `-guidelines` suffix (e.g. `react-guidelines`, `fastapi-guidelines`, `containerization-guidelines`). The coder resolves the guideline by that suffix — never rename this contract.

## Output contract — non-negotiable

Writing the SKILL.md is not the finish line. Both of these must happen, in order:
1. **Ask the placement question (step 6).** Don't end the run without asking whether to save it in a remote marketplace or locally.
2. **Package as a plugin and register it (step 7).** Never write a bare `SKILL.md` into a skills directory — especially not `~/.claude/skills/`. The output is a plugin folder (`<plugin>/.claude-plugin/plugin.json` + `skills/<stack>-guidelines/SKILL.md`) plus an entry in a marketplace's `plugins[]`. A lone SKILL.md is a failed run.

Caught yourself about to hand off after only writing a SKILL.md? Stop — steps 6–7 were skipped.

## Workflow

### 1. Classify & confirm
Decide which category is being built and confirm with the user:
- **frontend** — browser UI (React, Vue, Svelte, …).
- **backend** — server/API/CLI/library (Python, Go, Node API, …).
- **containerization** — Docker packaging.
- **ci-cd** — pipeline/automation config (GitHub Actions, GitLab CI, …).

Each category's exact skill-naming rule lives in its reference file (step 2) — read it there rather than repeating it here.

A mixed feature (frontend + backend + Docker + CI) = build one plugin per category.

### 2. Collect the stack — branch by category
Always collect: language, framework, runtime, test tool, lint/format/type tooling. If the user is unsure, propose the ecosystem standard and confirm.

Then **read the reference file for the category you classified in step 1** and ask its questions — do not inline them here:
- frontend → `references/frontend.md`
- backend → `references/backend.md`
- containerization → `references/containerization.md`
- ci-cd → `references/ci-cd.md`

Each reference file carries the category's naming rule, questions, and tooling.

### 3. Encode architecture rules
Adapt to the stack's idiom:
- Files stay small (≤ ~500 lines); split when they grow past that.
- Comments minimal — explain *why*, never *what*.
- Decompose into small, single-purpose functions/components.
- Logical, purpose-driven directory tree; no needless files.
- Clear naming per idiom (snake_case, camelCase, PascalCase).
- Fold in the category answers from step 2 as concrete rules.

**Adding an extension to a guideline** (any new rule/practice, whether building it now or extending an existing one): before writing it, ask the user which mode it takes —
- **Always-follow** → bake the rule directly into the SKILL.md body so the coder applies it on every run.
- **Conditional rule** → it only applies in a specific situation. Record it in the generated SKILL.md body under a "Conditional rules" heading (not a `references/` file), phrased as "when `<situation>`, do `<rule>`", so the coder applies it only when that situation occurs.

Default to asking per extension; don't assume. If the user says a class of extensions is always one mode, follow that without re-asking.

### 4. Encode the tooling
Pin the exact lint/format/type commands the category's reference file names (step 2), plus any ecosystem standard for the specific language in play. Encode the commands verbatim so the coder runs them.

### 5. Point at live docs
Instruct the generated skill to use the **Context7 MCP** for current, version-accurate docs of the libraries/frameworks in the stack — never rely on training data for API syntax, config, or migrations.

### 6. Ask name & placement
The **plugin name and skill name are separate**: the skill name is `<stack>-guidelines`, where `<stack>` is the bare framework/language (e.g. `react` → `react-guidelines`), and MUST end in `-guidelines`; the plugin name is a plain package name (e.g. `react-frontend`) — pick a sensible one and confirm with the user.

Then ask: **is there a remote marketplace you work with that you want this saved in?**
- **Yes** → they give its local path → that path is the marketplace root.
- **No** → save locally: use this marketplace's root.

If a plugin of that name already exists there (in `marketplace.json` or on disk), ask the user whether to **overwrite** it or pick a new name. Never overwrite without asking.

### 7. Write the plugin & register it
Create the plugin folder where the marketplace already keeps its plugins (e.g. `plugins/`), or directly under the root if it has none:
```
<plugin-name>/
  .claude-plugin/plugin.json              # name, description, version "1.0.0"
  skills/<stack>-guidelines/SKILL.md
  skills/<stack>-guidelines/references/   # only if SKILL.md points at reference files
```
- **SKILL.md**: terse, imperative rules (lean — no prose padding) with frontmatter: `name: <stack>-guidelines` plus a `description` that tells Claude to invoke it before writing this stack.
- **Register**: add `{ "name", "source", "description" }` to `plugins[]` in `<marketplace-root>/.claude-plugin/marketplace.json`; `source` is the plugin folder's path relative to the root, starting with `./`. Leave every other entry untouched; on overwrite, replace the existing entry instead of duplicating it.
- **No marketplace file yet**: ask the user for a marketplace name and owner, then create it as `{ "name", "owner": { "name" }, "plugins": [] }`.

Finish by running `claude plugin validate <marketplace-root>` and `claude plugin validate <plugin-folder>`, and fix any errors.

### 8. Hand off
- A freshly-written plugin is NOT installed as a loadable skill this session. Report the exact SKILL.md path and **read it back by path**; the coder loads the guidelines by reading that file until the plugin is installed in a later session.
- Then code through the loaded guidelines.
