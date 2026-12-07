---
day: 58
slug: agile-sprints-in-jira-that-actually-ship
title: Agile sprints in Jira that actually ship
summary: Sprints fail for predictable reasons: unclear stories, hidden testing work and constant interruptions. How I run sprints with Jira, from planning to a release every time.
tags: Agile, Jira, Delivery
hashtags: #Agile #Scrum #Jira #ProjectManagement #SoftwareDelivery
poster: {"type":"flow","kicker":"Agile delivery","title":"A sprint that ends in a *release*","sub":"How I run sprints with Jira.","accent":["#3ddc9a","#60a5fa"],"items":["Refine before planning|Stories ready, with acceptance criteria","Plan with testing included|Test subtasks are part of the estimate","Daily: blockers first|Not a status report","Done means tested and reviewed|Merged, built, on TestFlight","Demo and retro|Show the client, improve one thing"]}
---
I've run Jira sprints for years. Most sprints that fail don't fail because people are slow. They fail for the same few, fixable reasons.

## Reason 1: stories that aren't ready

If developers spend the first two days of a sprint asking what a story means, the sprint is already late.

Fix: refine before planning. A story enters a sprint only if it has acceptance criteria, designs and any API contracts it needs. It's the same standard I gave my AI agents for writing Jira stories.

## Reason 2: testing as an afterthought

"Development done, testing next sprint" is how sprints quietly overflow.

Fix: each story has its test subtasks, estimated with it. A story isn't done until its tests pass.

## Reason 3: a "done" that isn't done

Fix: one definition of done for everyone. Code reviewed, merged, built by CI, tests passing, and available on TestFlight or staging for the client to see.

## Reason 4: constant interruptions

Fix: a small, agreed buffer for urgent issues, and new requests go to the backlog, not into the middle of the sprint, unless the client agrees to swap something out.

## How the sprint runs

1. Planning: commit to what the team can finish, based on what it actually finished recently, not on hope.
2. Daily stand-up: start with blockers. It's a planning meeting, not a status report for a manager.
3. Mid-sprint check: if something won't make it, say so on day five, not day ten.
4. Demo: show working software to the client.
5. Retrospective: pick one thing to improve next sprint, and actually do it.

## Releases make it real

With Fastlane and GitHub Actions, every merged story reaches TestFlight automatically. The sprint ends with a build people can use, not a list of finished tickets.

## The goal

Agile isn't about ceremonies. It's about delivering something useful often enough that feedback can change what you build next.

What's the most common reason sprints slip on your team?
