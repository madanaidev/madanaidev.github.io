---
day: 11
slug: qa-agent-meaningful-tests-and-mock-data
title: Writing tests that mean something, with an AI QA agent
summary: AI can generate hundreds of tests that prove nothing. How my QA agent writes tests from acceptance criteria, builds realistic mock data and avoids the usual traps.
tags: AI Agents, Testing, iOS
hashtags: #SoftwareTesting #UnitTesting #XCTest #AIAgents #QA
poster: {"type":"list","kicker":"QA agent","title":"Tests that *prove* something","sub":"Rules my QA agent follows when it writes tests.","accent":["#3ddc9a","#60a5fa"],"items":["Start from acceptance criteria|One criterion, at least one test","Assert behaviour, not code|What the user sees or gets","Mock data from the contract|Realistic, including edge cases","Cover the unhappy path|Errors, empty states, timeouts","Run it for real|Results read from the report"]}
---
Ask an AI to "write tests" and you'll get plenty of them. Many will test that a variable equals the value it was just set to.

High coverage, zero confidence.

The QA agent in the life cycle I built follows a few rules that make its tests worth running.

## 1. Tests start from acceptance criteria

Every acceptance criterion in a story gets at least one test. If a criterion says "Log in stays disabled until the email is valid", there's a test that types an invalid email and checks the button, then a valid one and checks again.

That's the V-model in practice: requirements on one side, matching tests on the other.

## 2. Assert behaviour, not implementation

Good tests check what a user sees or what an API returns, not private variables. They survive refactoring, which is exactly when you need them.

## 3. Mock data comes from the contract

The agent builds mock data from the real API contract: required fields, realistic values, and the awkward cases, such as empty lists, very long names, missing optional fields and Arabic text for right-to-left layouts.

## 4. The unhappy path counts

→ Network errors and timeouts
→ Empty states
→ Expired sessions
→ Invalid input

Most production bugs I've fixed in 10 years lived here, not on the happy path.

## 5. The right test at the right level

Unit tests for view models and business rules: fast and many. UI tests for key user journeys: slower, so fewer and more important. On iOS that means XCTest and XCUITest.

## 6. It only counts if it ran

The tests are executed and the results are read from the real report, not from the agent's summary.

## What changed for the team

Developers stopped seeing tests as a chore after the feature, because the test plan existed before the code did.

What's your rule for deciding whether a test is worth keeping?
