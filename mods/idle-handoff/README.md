# idle-handoff

A mod that keeps you from losing your place when a session sits idle. It warns you before the prompt cache expires, saves a short handoff summary, and offers it to the next session in the same project.

## Install

```
/plugin install idle-handoff --marketplace CrAzyScreamx/claude-marketplace
```

## How it works

- **Idle:** 45 minutes after Claude's last reply, you get a warning. If you don't reply within 5 more minutes, a summary is saved.
- **`/exit` and `/clear`:** if there's unsaved work, you're asked whether to save a summary first.
- **Next session:** a band above the prompt offers to load, discard or postpone the saved summary.

One summary is kept per project. It's removed once you load or discard it.

## Commands

| Command | Action |
|---|---|
| `/handoff` or `/handoff load` | Load the saved summary into context |
| `/handoff save` | Save a summary now |
| `/handoff discard` | Delete the saved summary |

## Settings

| Setting | Default | Meaning |
|---|---|---|
| `idleWarnMinutes` | `45` | Idle time before the warning |
| `graceMinutes` | `5` | Time to reply before the summary is saved |
| `onIdle` | `summarize` | `summarize`, or `warn-only` to never save one |
| `onExit` | `ask` | `ask`, `always` or `never` save on `/exit` and `/clear` |
| `onStart` | `ask` | `ask`, `load` automatically, or `off` |
| `summaryWords` | `300` | Maximum summary length |
| `desktopNotify` | `true` | Also send a desktop notification (Linux only, through `notify-send`) |

Keep `idleWarnMinutes` + `graceMinutes` under 60. After that the prompt cache has expired and writing the summary costs more.
