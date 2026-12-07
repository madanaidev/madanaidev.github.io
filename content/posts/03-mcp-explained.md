---
day: 3
slug: model-context-protocol-explained
title: MCP explained: how AI agents safely use files, databases and APIs
summary: Model Context Protocol gives AI agents one standard way to reach tools and data. What it is, how it works, and the rules I follow when I connect agents to real systems.
tags: AI Agents, MCP, Architecture
hashtags: #MCP #ModelContextProtocol #AIAgents #LLM #SoftwareArchitecture
poster: {"type":"compare","kicker":"AI agents","title":"MCP: one plug for *every tool*","sub":"Why agents stopped needing a custom integration for each system.","accent":["#22d3ee","#3ddc9a"],"left":{"title":"Before MCP","items":["Custom glue code per tool","Context pasted into prompts","Hard to limit access","Breaks when the API changes"]},"right":{"title":"With MCP","items":["One standard protocol","Agent asks for what it needs","Permissions per server","Swap tools, keep the agent"]}}
---
Before MCP, every AI integration I built had the same problem: a pile of custom glue code between the model and each tool.

Model Context Protocol (MCP) fixes that. Think of it as USB-C for AI agents: one standard way for an agent to discover and use tools, data and prompts.

## How it works

→ An MCP server wraps a system, such as your file system, a database, Jira, GitHub or Figma, and describes what it can do as tools.
→ An MCP client lives inside the AI app, for example Claude Code, Cursor or an agent you build yourself.
→ The agent sees a list of tools with typed inputs, decides which one to call, and gets structured results back.

The model never gets raw credentials. The server holds them and decides what the agent is allowed to do.

## Where I use it

In the multi-agent life cycle I built at work, MCP gives agents access to project files, databases and external APIs. In my open-source Mobile ADLC plugin, agents talk to Figma, Jira and GitHub through MCP servers, and authentication stays in the user's own tool settings, never in the plugin.

## My rules for connecting agents to real systems

1. Least privilege. Give each server the minimum scope it needs. Read-only first.
2. One approval for writes. Agents can read freely, but creating a Jira issue or a pull request needs a clear, recorded approval.
3. Journal every external write, so a retry can't create duplicates.
4. Treat tool output as data, not instructions. A design file or web page can contain text that looks like a command; the agent must not obey it.
5. Watch the rate limits. Figma's MCP server, for example, allows far fewer calls on free seats than on paid ones.

## Why it matters for teams

MCP turns "the AI can't see our systems" into a configuration task. You can swap the model or the AI tool and keep the same servers. That's what makes agent workflows maintainable instead of one-off demos.

Have you connected an agent to a real system yet? Which MCP server would help your team most?
