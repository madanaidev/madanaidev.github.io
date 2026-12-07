---
day: 16
slug: journaling-external-writes-for-ai-agents
title: Retries that don't create duplicates: journaling an agent's external writes
summary: When an agent creates a Jira issue and the response is lost, a naive retry makes a duplicate. The write journal pattern I use to make agent actions safe to retry.
tags: AI Agents, Reliability, Backend
hashtags: #DistributedSystems #Idempotency #AIAgents #BackendEngineering #Reliability
poster: {"type":"code","kicker":"Reliability","title":"Safe to retry: the *write journal*","sub":"Record the intent, then write, then reconcile.","accent":["#fbbf24","#60a5fa"],"file":"effects.py","codeSize":23,"code":"def create_issue(journal, jira, story):\n    marker = f\"adlc:{story.id}\"      # stable key\n    entry = journal.get(marker)\n    if entry and entry.done:\n        return entry.issue_key      # already done\n    if entry:                       # uncertain write\n        found = jira.search(marker)\n        if found:\n            return journal.finish(marker, found)\n    journal.start(marker)\n    key = jira.create(story, label=marker)\n    return journal.finish(marker, key)"}
---
Here's a bug that every agent builder hits sooner or later.

The agent asks Jira to create an issue. Jira creates it. Then the network drops before the response arrives. The agent thinks it failed, retries, and now you have two identical stories. Do that across 20 stories and your board is a mess.

The same applies to pull requests, comments and payments. In my open-source Mobile ADLC plugin, every external write goes through a journal.

## The pattern

1. Give every write a stable marker. It's built from what you're creating, such as the story ID, not from a random value or the time.
2. Record the intent before writing. The journal says "about to create the issue for story 12".
3. Attach the marker to the thing you create, for example as a Jira label or hidden text in a PR body.
4. Record the result. Once you get the key back, the journal marks it done.
5. Reconcile uncertain writes. If the journal shows a write started but never finished, search for the marker first. If it exists, adopt it. Only create it again if it truly isn't there.

The key rule: an uncertain write is reconciled, never blindly retried.

## Why it matters even more for agents

Agents retry a lot. They lose context, get restarted and re-run steps. Without a journal, each restart is a chance to duplicate work in a shared system that other people see.

The plugin keeps this journal in a transactional SQLite store alongside the rest of the workflow state, so a crash halfway through a step can't leave it half-written.

## Where else I use this idea

→ Payment requests with idempotency keys, so a double tap never charges twice.
→ Offline-first mobile sync, where a queued change might be sent more than once.
→ Push notification jobs that must not notify a user twice.

It's an old distributed-systems idea. AI agents just make it impossible to ignore.

Have you ever been bitten by a duplicate created by a retry?
