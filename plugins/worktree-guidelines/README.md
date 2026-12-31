# worktree-guidelines

Builds a feature in an isolated git worktree. Claude acts as the manager: it interviews you, makes sure a rulebook exists for every technology involved, splits the work, and delegates all the coding to agents.

## Install

```
/plugin install worktree-guidelines --marketplace CrAzyScreamx/claude-marketplace
```

## How it works

1. **Enter a worktree.** Ask Claude to build the feature in a worktree. A hook points it at the `worktree-manager` skill.
2. **Interview.** `feature-interviewer` asks only the questions that apply to the feature, skipping anything you've already answered.
3. **Guideline check.** Each stack needs a `<lang>-guidelines` skill. If one is missing, Claude offers to create it with `guideline-builder`.
4. **Split.** The feature is divided into tasks that never share a file.
5. **Build.** One workflow runs the loop, for at most 3 rounds:
   - coders work in parallel, one per task
   - a type checker runs per language, with coders fixing what it reports
   - one reviewer checks the whole feature, and its findings start the next round
6. **Report.** You get a summary of what was built, or the findings still open after round 3.

## Skills

| Skill | Purpose |
|---|---|
| `worktree-manager` | Runs the whole process above. |
| `feature-interviewer` | Collects frontend, backend, container and CI/CD details for each coder. |
| `guideline-builder` | Creates a missing `<lang>-guidelines` skill. Also works on its own, outside a worktree. |

### guideline-builder

Ask for it directly, for example "build guidelines for Go". It asks about your stack, libraries and tools, turns the answers into rules, and asks where to save the result. You get a plugin containing the rulebook, registered in the marketplace you chose. Claude can use it right away by reading the file; install the plugin to have it load in later sessions.

## Agents

| Agent | Role |
|---|---|
| `worktree-coder` | Writes the code, following the stack's guideline. |
| `worktree-type-checker` | Runs the type check and reports errors. Never edits. |
| `worktree-reviewer` | Reviews the feature against the guidelines. Never edits. |

## Hooks

- **Entering a worktree:** steers Claude to `worktree-manager`.
- **`git worktree add` in Bash:** blocked, because it skips the process. Claude uses its `EnterWorktree` tool instead, which creates worktrees under `.claude/worktrees/`.

## Requirements

- Node.js, for the hooks.
- The Context7 MCP server, for current library docs.
- Recommended: the `coding-guidelines` plugin, for ready-made rulebooks.
