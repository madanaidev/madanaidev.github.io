---
day: 10
slug: code-review-agent-static-analysis-and-security
title: What a code review agent should check, and what it should leave to humans
summary: My reviewer agent runs static analysis and hunts for vulnerabilities before code moves on. Here's its checklist, and the review questions I still keep for people.
tags: AI Agents, Code Review, Security
hashtags: #CodeReview #AppSecurity #AIAgents #CleanCode #SoftwareEngineering
poster: {"type":"compare","kicker":"Code review","title":"Agent review + *human* review","sub":"Split the work by what each does best.","accent":["#8b8cff","#f472b6"],"left":{"title":"The agent checks","items":["Lint and static analysis","Secrets and unsafe APIs","Missing error handling","Tests for each change","Style and naming rules"]},"right":{"title":"Humans decide","items":["Is this the right design?","Will it scale with the team?","Does it match the product goal?","Is it simple enough?","Should it ship now?"]}}
---
In the multi-agent life cycle I built, nothing moves from coding to testing without passing a reviewer agent.

It isn't there to replace human code review. It's there so human reviewers stop spending their attention on things a machine catches better.

## What my reviewer agent checks

1. Static analysis first. Lint, compiler warnings and analyzer findings are collected from real tools, not the model's opinion.
2. Secrets. Hard-coded API keys, tokens and passwords are flagged before they reach a commit.
3. Risky patterns. Force unwraps in Swift, unchecked inputs, SQL built from strings, unsafe deserialization, and network calls without TLS.
4. Error handling. Every network or database call needs a failure path a user would understand.
5. Tests for the change. New behaviour without a test is sent back.
6. Consistency. Naming, structure and architecture rules the team already agreed on.

The agent writes structured findings, each with a file, a line, a severity and a suggested fix, so another agent can repair them and the reviewer can check again.

## What I keep for humans

→ Is this the right design, or are we solving the wrong problem well?
→ Will the next developer understand it in six months?
→ Is it the simplest thing that works?
→ Does it match what the client actually needs?
→ Should it ship now, or wait?

These are judgment calls about trade-offs, people and products. An agent can raise them, but a person should decide.

## A tip from leading reviews

Whether the reviewer is a person or an agent, comments should be specific and actionable: what's wrong, why it matters, and a suggested fix. "This is bad" helps nobody.

What do you still catch in code review that no tool has ever caught for you?
