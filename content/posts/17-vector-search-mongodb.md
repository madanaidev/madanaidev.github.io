---
day: 17
slug: vector-search-with-mongodb-for-ai-agents
title: Vector search in MongoDB: giving AI agents a memory that understands meaning
summary: How vector search works, how to store embeddings next to your data in MongoDB Atlas, and why filtering and hybrid search matter more than the embedding model.
tags: AI Agents, Vector Search, MongoDB
hashtags: #MongoDB #VectorSearch #RAG #GenerativeAI #Databases
poster: {"type":"code","kicker":"Vector search","title":"Search by *meaning*, not keywords","sub":"A MongoDB Atlas Vector Search query, filtered to one project.","accent":["#3ddc9a","#a78bfa"],"file":"search.js","codeSize":23,"code":"db.docs.aggregate([\n  { $vectorSearch: {\n      index: \"docs_vector\",\n      path: \"embedding\",\n      queryVector: embed(question),\n      numCandidates: 200,\n      limit: 5,\n      filter: { project: \"payroll\" }\n  } },\n  { $project: {\n      text: 1, source: 1,\n      score: { $meta: \"vectorSearchScore\" }\n  } }\n])"}
---
Keyword search finds the word "refund". Vector search also finds "money back", "chargeback" and "return the payment".

That difference is why vector search sits at the heart of most AI agent memory and RAG systems.

## How it works, briefly

1. An embedding model turns a piece of text into a list of numbers, a vector, that captures its meaning.
2. Texts with similar meaning get vectors that are close together.
3. At query time, you embed the question and ask the database for the nearest vectors.

## Why I like keeping vectors in MongoDB

With MongoDB Atlas Vector Search, the embedding lives in the same document as the text and its metadata. No second database to keep in sync, and one query can combine meaning with normal filters like project, language or date.

## What actually decides quality

It's rarely the embedding model. In my experience it's these:

→ Chunking: split documents by meaning, so one chunk answers one question.
→ Filters: search only the right project, version or tenant. A perfect match from the wrong client is a data leak.
→ numCandidates vs limit: look at more candidates than you return. It improves recall for a small cost.
→ Hybrid search: combine vector results with full-text search for exact names, codes and IDs.
→ Re-indexing: when the source changes, the embeddings must change too.

## Databases still matter

The same rules from my MongoDB indexing, query optimization and sharding courses apply. Design indexes for your real queries, check your query plans, and plan how the data will be split before it gets big.

## Where I use it

Grounding coding agents in API contracts and project docs, searching knowledge bases, and building "ask the docs" features where users phrase things in their own words.

If you're building RAG: which has given you more trouble, chunking or retrieval quality?
