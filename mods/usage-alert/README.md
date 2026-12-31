# usage-alert

A mod that shows how much of your Claude usage limits you've spent, so you don't hit one by surprise.

- **Status line:** always shows current usage, for example `5-hour 42% · weekly 18%`.
- **Alert at 90%:** when a limit reaches 90%, you get a one-time notification and a red warning stays above the prompt until usage drops below 90% again.

There's nothing to run or configure. The threshold is the `THRESHOLD` constant in `hooks/register.tsx`.

## Install

```
/plugin install usage-alert --marketplace CrAzyScreamx/claude-marketplace
```
