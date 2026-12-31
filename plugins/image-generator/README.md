# image-generator

Generates images through OpenRouter and saves them to your project.

## Install

```
/plugin install image-generator --marketplace CrAzyScreamx/claude-marketplace
```

## Setup

Needs Node.js and an [OpenRouter](https://openrouter.ai) API key in the `OPENROUTER_API_KEY` environment variable. For the current PowerShell window:

```powershell
$env:OPENROUTER_API_KEY = "sk-or-..."
```

Start Claude Code from that same window. Generating images spends your OpenRouter credits.

## Usage

```
/generate-image a sunset over mountains
/generate-image a minimalist cat logo --model google/imagen-4.0-generate-001
```

You can also just ask, for example "create a logo for this project".

| Option | Meaning | Default |
|---|---|---|
| `--model <id>` | Any OpenRouter image model | `black-forest-labs/flux.2-pro` |
| `--output-dir <dir>` | Where to save the image | Current directory |

Images are saved as `generated-image-<timestamp>.png`.
