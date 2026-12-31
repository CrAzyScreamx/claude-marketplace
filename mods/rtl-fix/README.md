# rtl-fix

A mod that displays Hebrew and Arabic text correctly in your messages and in Claude's replies. Most terminals don't handle right-to-left text, so it appears backwards; this mod reorders it for display. Messages without right-to-left text are left alone, and so are code blocks.

It only acts in the terminal. The desktop app, VS Code and mobile already lay out right-to-left text themselves, so messages there are untouched.

There's nothing to run. It works as soon as it's installed.

## Install

```
/plugin install rtl-fix --marketplace CrAzyScreamx/claude-marketplace
```

## Settings

| Setting | Default | Meaning |
|---|---|---|
| `mode` | `visual` | `visual` reorders the text, for terminals without right-to-left support (most of them). `marks` adds Unicode direction marks instead, for terminals that handle direction themselves. |

If text looks reversed with the mod on, your terminal probably does its own reordering: switch to `marks`.
