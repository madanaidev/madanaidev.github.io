---
day: 15
slug: one-skill-set-seven-ai-coding-tools
title: One set of skills, seven AI coding tools: how my plugin avoids vendor lock-in
summary: Claude Code, Cursor, Codex, Gemini CLI, Antigravity, OpenCode and Windsurf all expect different files. How one installer generates each tool's native format from a single source.
tags: Open Source, AI Agents, Developer Tools
hashtags: #ClaudeCode #Cursor #GeminiCLI #OpenSource #DeveloperTools
poster: {"type":"list","kicker":"Open source","title":"Write the skills once, run them in *seven tools*","sub":"One installer generates each tool's native files.","accent":["#8b8cff","#3ddc9a"],"items":["Claude Code|Skills, agents and commands","Cursor|Rules, commands and AGENTS.md","OpenAI Codex|Skills and AGENTS.md","Gemini CLI|Commands and GEMINI.md","Antigravity · OpenCode · Windsurf|Workflows, rules and agents"]}
---
Every AI coding tool wants its instructions in a different place.

Claude Code reads skills and agents from .claude. Cursor wants rules. Codex reads AGENTS.md. Gemini CLI uses GEMINI.md and its own commands. Antigravity, OpenCode and Windsurf each have their own layout too.

When I built my open-source Mobile ADLC plugin, I didn't want to pick one tool and lock everyone else out. So it has one source of truth and one installer.

## How it works

→ The plugin's 28 skills and 20 specialist agents are written once, as plain Markdown with a shared structure.
→ The installer reads them and generates each tool's native files: skills, agents, commands, rules or workflows.
→ It can install into one project, so everyone who clones the app repo gets the same setup, or globally for all your projects.

```
./install.sh --host all --project /path/to/your-app
./install.sh --host claude --host cursor --project /path/to/your-app
./install.sh --host claude --global
```

## Rules I followed so it's safe to run in real repos

1. Dry run first. `--dry-run` shows every file it would write.
2. Never overwrite what it didn't create, unless you pass `--force`.
3. Respect existing files. If you already have an AGENTS.md or GEMINI.md, your content stays; the plugin adds its own clearly marked section.
4. Keep the engine in the project, so the generated files work for every teammate, not just on my machine.

## Being honest about support

The workflow is developed and validated on Antigravity. The other tools use generated adapters that read the same skills and scripts, but I label them as not separately certified. I'd rather say that clearly than over-promise.

## Why this matters

Teams rarely agree on one AI tool. Some developers love Cursor, others live in the terminal with Claude Code or Codex. If your process only works in one tool, it won't survive a team. Write the process once, and let people keep their tools.

Which AI coding tool does your team use, and is everyone on the same one?
