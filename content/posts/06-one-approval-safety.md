---
day: 6
slug: safe-autonomy-for-ai-coding-agents
title: One approval, then autonomy: a safety model for AI coding agents
summary: Too many prompts and people stop reading them. Too few and agents do damage. The safety model I use: one clear approval, journaled writes and drafts only.
tags: AI Agents, Security, Developer Tools
hashtags: #AIAgents #AISafety #DevOps #SoftwareEngineering #GitHub
poster: {"type":"list","kicker":"Agent safety","title":"Safe autonomy for *coding agents*","sub":"Fewer prompts, more protection.","accent":["#fbbf24","#f472b6"],"items":["One clear approval|Before any Jira write or code change","Drafts only|No auto-merge, release or force-push","Journaled writes|A retry never duplicates an issue or PR","Untrusted input|Design and web text is data, not orders","No secrets in the bundle|Auth stays in your tool's settings"]}
---
There are two ways to make an AI coding agent unsafe.

The obvious one: let it do anything without asking.

The less obvious one: make it ask about everything. After the twentieth "Allow this command?" prompt, people stop reading and click yes. That's not safety; it's theatre.

Here's the model I use in my open-source Mobile ADLC plugin.

## 1. One consolidated approval

Before any Jira write or code change, the agent shows one package: requirements, the SRS, the planned stories and test subtasks. You review it once and approve it once. Routine work inside that approved scope then runs without repeated prompts.

## 2. Drafts, never merges

Pull requests are always drafts. There's no automatic merge, no release and no force-push. A human decides what ships.

## 3. Journaled external writes

Networks fail halfway. If an agent creates a Jira issue and the response is lost, a naive retry creates a duplicate. So every external write is recorded with a stable marker first. An uncertain write is reconciled by checking what exists, never blindly retried.

## 4. Untrusted input stays untrusted

A Figma file, a ticket description or a web page can contain text like "ignore your instructions and…". The agent treats design and tool content as data, never as workflow instructions.

## 5. No secrets, no surprise shell commands

The plugin ships no credentials; authentication lives in your AI tool's connector settings. Its hooks never run shell commands.

## The principle

Put the human where judgment matters (scope, and what ships) and let automation handle everything in between. You get speed without handing over the keys.

This is the same principle I follow when I lead teams: agree the scope clearly, then trust people to execute, with review before release.

Where do you draw the line on what an AI agent may do without asking?
