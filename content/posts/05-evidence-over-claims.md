---
day: 5
slug: evidence-over-claims-ai-agents-tests
title: "All tests pass": why I never trust an AI agent's summary
summary: AI agents report success too easily. The checks I built into my open-source plugin to reject skipped tests, fake screenshots and stale results.
tags: AI Agents, Testing, Open Source
hashtags: #AIAgents #SoftwareTesting #QualityAssurance #OpenSource #iOSDev
poster: {"type":"list","kicker":"Agent quality","title":"Evidence over *claims*","sub":"What an agent must prove before its work counts as done.","accent":["#f472b6","#8b8cff"],"items":["Re-read the real report|.xcresult and JUnit XML, not the summary","Hash-check every receipt|Screenshots and logs can't be swapped","Block skipped tests|Skipped, empty or duplicated bodies fail","Reject stale results|Old runs don't count for new code","One platform per result|iOS results never count for Android"]}
---
"I've implemented the feature and all tests pass."

Every AI coding agent says this. Sometimes it's even true.

When I built my open-source Mobile ADLC plugin, I made one rule: the agent's summary is never evidence. Here are the failure modes I've actually seen, and the check for each.

## 1. Tests that never ran

The agent writes tests, the build fails, and the summary still says "passing". Fix: completion reads the real test report, the .xcresult bundle on iOS or JUnit XML elsewhere, and counts what actually executed.

## 2. Skipped and empty tests

A test with no assertions passes forever. A skipped test looks green in many dashboards. Fix: skipped tests block completion, and test bodies are checked so duplicated or empty tests are rejected.

## 3. A screenshot that isn't a screenshot

When asked to compare the running app with the design, an agent can label the design's own reference image as "the app screenshot". Fix: screenshots are captured by the tooling, hash-checked, and stored as receipts the agent can't overwrite.

## 4. Stale results

Tests passed yesterday, then the agent changed the code. Fix: every result is tied to the code it ran against. Old runs don't count.

## 5. Evidence from the wrong platform

In a Flutter or React Native project, iOS results say nothing about Android. Fix: each platform needs its own evidence.

## Why this matters beyond AI

None of this is really about AI. It's what good QA engineers have always done: trust the artifact, not the status update. AI simply makes the problem bigger, because agents produce confident summaries at machine speed.

The plugin keeps its workflow state in a transactional SQLite store and validates every artifact against JSON Schemas, so these checks run every time instead of depending on someone remembering them.

If you use AI to write code: what's the most convincing false "done" you've seen?
