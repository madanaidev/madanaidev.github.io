---
day: 18
slug: choosing-between-claude-gemini-and-openai
title: Claude, Gemini or OpenAI? How I choose a model for each job
summary: There's no single best model. The questions I ask before choosing a model for a feature, and why I design agent systems so the model can be swapped.
tags: AI, LLM, Architecture
hashtags: #LLM #Claude #Gemini #OpenAI #AIEngineering
poster: {"type":"list","kicker":"AI engineering","title":"Pick the model *per task*, not per company","sub":"The questions I ask before choosing a model.","accent":["#f472b6","#fbbf24"],"items":["How hard is the reasoning?|Planning and code vs simple extraction","How much context?|One file or a whole repository","How fast must it answer?|Voice needs speed, reports can wait","What does it cost at scale?|Price per task, not per token","Can the data leave the device?|If not, run a local model"]}
---
"Which AI model is the best?" is the wrong question.

I've built with the Claude, Gemini and OpenAI APIs, and with local GGUF models through llama.cpp. The right choice depends on the task, and it changes every few months as models improve.

## The questions I ask

1. How hard is the reasoning? Multi-step planning, architecture and code generation need the strongest models. Classifying a ticket or extracting fields from a form doesn't.
2. How much context does it need? Reasoning over a whole repository or long documents needs a large context window, or good retrieval so it doesn't.
3. How fast must it respond? A voice agent needs a quick first word. A nightly report can take its time.
4. What does it cost at scale? Measure cost per completed task, including retries, not just the price per token.
5. Can the data leave the device? For private data or offline use, a local model may be the only option.
6. How does it behave with tools? For agents, reliable tool calling and following structured output schemas matter as much as raw intelligence.

## Design so the model can change

The worst architecture is one where the model is hard-coded everywhere. In the agent systems I build:

→ Each agent's role, tools and output schema are defined separately from the model it runs on.
→ Outputs are validated against JSON Schemas, so a different model has to meet the same contract.
→ An evaluation set with known answers lets me compare models on my real tasks before switching.

## A practical mix

Often the best system uses several models: a strong model for planning and review, a faster one for routine steps, and a local one for private or offline work.

## My rule

Choose with your own evaluation, not with leaderboards. A model that wins a benchmark can still lose on your codebase.

Which model do you use most at work, and what made you choose it?
