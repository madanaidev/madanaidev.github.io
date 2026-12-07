---
day: 1
slug: mobile-adlc-plugin-figma-to-tested-pr
title: I open-sourced an agent that turns a Figma design into a tested pull request
summary: The Mobile ADLC plugin takes a Figma design through requirements, Jira stories, code, tests and review, and ends in a draft PR. Here is how it works and why evidence matters more than claims.
tags: Open Source, AI Agents, iOS, Developer Tools
hashtags: #OpenSource #AIAgents #iOSDevelopment #SwiftUI #DeveloperTools
poster: {"type":"flow","kicker":"Open source","title":"From a *Figma design* to a tested pull request","sub":"An agentic development life cycle for AI coding agents. MIT licensed.","accent":["#8b8cff","#2fd6f0"],"items":["Design|Every region traced to its Figma node","Requirements & SRS|Acceptance criteria per component","Jira stories|With linked unit and UI test subtasks","Build|Swift · Kotlin · Dart · TypeScript","Test & compare|Simulator run vs the design","Review → draft PR|One story at a time"]}
---
AI can write code fast. Shipping it is another matter.

Most "AI built my app" demos stop at code that compiles. Real teams need more: requirements someone can review, tickets in Jira, tests that actually ran, and a pull request a human can trust.

So I built the Mobile ADLC plugin, an agentic app development life cycle, and released it as open source under the MIT license.

## What it does

You give it a Figma URL, or an offline export if you're on Figma's free plan. It then works through the same steps a good mobile team would:

1. Design analysis: it traces every screen region back to its Figma node, from the hero image to the quantity stepper.
2. Requirements and an SRS, with acceptance criteria per component. For example: "Log in stays disabled until the email is valid."
3. Jira stories, each with linked unit and UI test subtasks, shown as a preview before anything is created.
4. Architecture and implementation: Swift and SwiftUI with MVVM for iOS, plus experimental Kotlin, Flutter and React Native.
5. Unit and UI tests, run on a simulator, with the running app compared against the design at the same viewport.
6. Independent review, then one verified story, one commit and one draft PR at a time.

## The part I'm proudest of: evidence over claims

Agents are very good at saying "all tests pass". So the plugin doesn't take their word for it.

→ Test results are re-read from the real reports, such as .xcresult files, not from the agent's summary.
→ Screenshots and receipts are hash-checked. Skipped, duplicated or stale tests block completion.
→ Every artifact is validated against JSON Schemas, and the workflow state lives in a transactional SQLite store.
→ External writes are journaled, so a retry never creates a duplicate Jira issue or PR.

## Built for safety

There is one approval before any Jira write or code change. After that, routine work runs without endless prompts. PRs are always drafts, and nothing merges, releases or force-pushes on its own.

## Works with the tools you already use

One installer generates native files for Claude Code, Cursor, OpenAI Codex, Gemini CLI, Antigravity, OpenCode and Windsurf, all from a single set of skills.

Inside: 28 skills, 20 specialist agents, 19 JSON Schemas and 670+ regression tests. Native iOS has the full life cycle today; it's a release candidate, and I'm honest about what's still experimental.

Search GitHub for madanaidev/ios-adlc-plugin, try it on a small design, and tell me what breaks. Issues and pull requests are welcome.

What would you want an AI agent to prove before you merge its pull request?
