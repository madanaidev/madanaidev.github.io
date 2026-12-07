---
day: 7
slug: ai-agents-that-write-jira-stories
title: Teaching an AI agent to write Jira stories a developer can actually pick up
summary: Vague tickets waste more time than slow code. How my agents turn requirements into Jira stories with acceptance criteria and linked test subtasks, previewed before anything is created.
tags: AI Agents, Agile, Jira
hashtags: #Jira #Agile #AIAgents #ProductManagement #Scrum
poster: {"type":"flow","kicker":"Agile + AI","title":"From requirement to a *ready* Jira story","sub":"What my agents produce before a single line of code.","accent":["#60a5fa","#a78bfa"],"items":["Requirement|Traced to its source: design, SRS or client note","User story|Who, what and why in one line","Acceptance criteria|Testable, one behaviour each","Test subtasks|Linked unit and UI tests","Preview|Nothing is created until you approve"]}
---
A developer can lose half a day to one vague ticket: "Implement login screen."

Which fields? What happens on a wrong password? Is the button disabled until the email is valid? Who decides?

When I built agents that plan work in Jira, the goal wasn't to create tickets faster. It was to create tickets nobody has to ask questions about.

## What a good agent-written story contains

1. A traceable source. Every story links back to where the requirement came from: a Figma node, a section of the SRS or a client note.
2. A real user story. Who wants it, what they want and why, in one line.
3. Acceptance criteria that can be tested. One behaviour per criterion, for example "Log in stays disabled until the email is valid", not "Login should work properly".
4. Linked test subtasks. A unit test subtask and a UI test subtask per story, so testing is planned work, not an afterthought.
5. Clear boundaries. What's out of scope is written down too.

## Preview first, create later

Agents that write straight to Jira make a mess fast. My agents first show a preview of every story and subtask. A human reviews the plan once and approves it. Only then are issues created, and each write is journaled so a retry never duplicates a story.

## Why test subtasks change everything

When test work is a subtask of the story, three things happen:
→ Estimates include testing, so sprints stop overflowing.
→ "Done" means tested, because the story can't close with open subtasks.
→ Reviewers can trace every criterion to a test, which is the heart of the V-model.

## The lesson for human teams too

Agents forced me to make our team's unwritten rules explicit. If a story isn't clear enough for an AI agent to implement, it usually isn't clear enough for a new developer either.

What's the most common thing missing from the tickets you pick up?
