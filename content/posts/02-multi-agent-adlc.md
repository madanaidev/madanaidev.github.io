---
day: 2
slug: multi-agent-adlc-requirements-to-tested-code
title: How I built a team of AI agents that takes a requirement to tested code
summary: An architect, a coder, a reviewer and a QA agent, each with one job. How the orchestration works, why RAG and MCP matter, and what I learned building it alone.
tags: AI Agents, Multi-Agent Systems, Architecture
hashtags: #AIAgents #MultiAgentSystems #SoftwareEngineering #MCP #RAG
poster: {"type":"flow","kicker":"Multi-agent AI","title":"Four agents, one job: *tested code*","sub":"The agentic development life cycle I designed and built at work.","accent":["#a78bfa","#22d3ee"],"items":["Architect|Schema and API design","Coder|Full-stack implementation","Reviewer|Static analysis and vulnerabilities","QA|Test cases and mock data","V-model|Every requirement mapped to a test"]}
---
One AI model doing everything is like one engineer doing every job on a team. It works on small tasks, then falls apart.

At work I designed and built, as the sole developer, a multi-agent orchestration that takes a project from requirements to tested code. It earned our team the AI Innovation Excellence award at Matellio. Here's how it's put together.

## One agent, one responsibility

→ Architect agent: reads the requirement and designs the schema and API contracts.
→ Coder agent: writes the full-stack implementation against those contracts.
→ Reviewer agent: runs static analysis and looks for vulnerabilities before anything moves on.
→ QA agent: writes the test cases and the mock data to run them.

Small, focused agents are easier to prompt, easier to test and much easier to debug. When something goes wrong, you know which agent to look at.

## The flow

1. The agents review the requirement and flag anything unclear.
2. They create Jira tickets for the work.
3. They open a branch and pick up a ticket.
4. Each ticket goes through V-model development: every requirement on the left side has a matching test on the right.
5. The ticket is done only when its full test cases pass.

## Why RAG and MCP are not optional

An agent that guesses your API is worse than no agent. RAG (retrieval-augmented generation) grounds every agent in the real API contracts, documentation and existing code of the project, so it writes against what exists, not what sounds plausible.

MCP (Model Context Protocol) gives the agents controlled access to files, databases and external APIs. Instead of pasting context into a prompt, the agent asks for exactly what it needs.

## What I learned

→ Orchestration is the product. The models are interchangeable; the hand-offs between agents are where quality is won or lost.
→ Define "done" as evidence, such as passing tests, never as the agent saying it's done.
→ Keep a human checkpoint where it matters: requirements and the final review.
→ Start with one workflow end to end before adding more agents.

Building this alone taught me more about software delivery than any single app I've shipped, because you have to make every unwritten rule of a good team explicit.

If you're building with agents: do you use one big agent, or a team of small ones?
