---
day: 4
slug: rag-grounding-agents-in-real-api-contracts
title: Why my AI agents don't invent APIs: RAG grounded in real contracts
summary: Retrieval-augmented generation keeps coding agents honest. How I index API contracts, docs and code, and the retrieval mistakes that cause hallucinated endpoints.
tags: AI Agents, RAG, Vector Search
hashtags: #RAG #GenerativeAI #AIAgents #VectorSearch #SoftwareEngineering
poster: {"type":"flow","kicker":"RAG","title":"Ground the agent, *stop the guessing*","sub":"Retrieval-augmented generation for coding agents.","accent":["#3ddc9a","#22d3ee"],"items":["Index|API contracts, docs and code","Chunk by meaning|One endpoint or type per chunk","Retrieve|Hybrid: keywords + vectors","Cite|The agent shows its source","Verify|Generated code checked against the contract"]}
---
The most expensive AI bug I've seen isn't a crash. It's a confident agent calling an API endpoint that doesn't exist.

Large language models are trained to sound right. Without your project's real contracts in front of them, they fill the gaps with something plausible. Plausible isn't the same as correct.

That's why every agent in the life cycle I built uses RAG (retrieval-augmented generation).

## What gets indexed

→ API contracts: OpenAPI specs, request and response schemas, error codes.
→ Project documentation and decisions: what was agreed, and why.
→ The existing code: models, services, naming conventions.

## What makes retrieval work for code

1. Chunk by meaning, not by length. One endpoint, one data type or one function per chunk. A chunk that cuts a schema in half is worse than useless.
2. Keep metadata: file path, service name, version. It lets you filter before you search.
3. Use hybrid search. Exact names like `createInvoice` need keyword matching; questions like "how do we refund an order?" need vector similarity. Use both.
4. Retrieve less, but better. Five precise chunks beat thirty loosely related ones that bury the answer.
5. Make the agent cite its source. If it can't point to the contract it used, treat the output as a guess.

## The final safety net

Retrieval reduces hallucination; it doesn't remove it. So the generated code is checked against the contract: types, required fields and status codes. Tests then run against mock data built from the same contract.

## Lessons

→ Stale indexes are silent killers. Re-index when contracts change, ideally from CI.
→ Most "the model is bad" complaints are really retrieval problems.
→ Evaluation matters: keep a set of questions with known answers and measure retrieval quality, not just the final output.

I've also been sharpening this with MongoDB's courses on RAG and vector search, which I'll share on Day 8.

How do you keep AI-generated code in line with your real APIs?
