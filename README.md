# amits-marketplace

A Claude Code marketplace with plugins (skills, agents and hooks) and mods (changes to Claude Code's own interface).

## Install

Run inside Claude Code:

```
/plugin install <name> --marketplace CrAzyScreamx/claude-marketplace
```

## Plugins

| Name | What it does |
|---|---|
| [worktree-guidelines](plugins/worktree-guidelines/README.md) | Builds features in a git worktree: interview, guideline check, then a code / type-check / review loop. Includes `guideline-builder`. |
| [coding-guidelines](plugins/coding-guidelines/README.md) | Rulebooks Claude reads before writing code: Python, React, Hono, Bun, Flutter, Docker, CI/CD. |
| [image-generator](plugins/image-generator/README.md) | Generates images through OpenRouter. |

`worktree-guidelines` works best with `coding-guidelines` installed, since its agents code and review against those rulebooks.

## Mods

| Name | What it does |
|---|---|
| [idle-handoff](mods/idle-handoff/README.md) | Saves a handoff summary before an idle session's prompt cache expires, and offers it to the next session. |
| [rtl-fix](mods/rtl-fix/README.md) | Displays Hebrew and Arabic text correctly. |
| [usage-alert](mods/usage-alert/README.md) | Shows 5-hour and weekly usage in the status line and alerts at 90%. |

## Layout

```
.claude-plugin/marketplace.json   the list of everything above
plugins/<name>/                   skills, agents, hooks
mods/<name>/                      interface mods
```

After changing anything, run `claude plugin validate .` and bump the `version` in that plugin's `plugin.json`.

## License

[MIT](LICENSE)
