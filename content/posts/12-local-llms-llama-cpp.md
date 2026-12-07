---
day: 12
slug: running-local-llms-with-llama-cpp-and-gguf
title: Running AI models on my own Mac: what I learned with llama.cpp and GGUF
summary: Not every AI feature needs a cloud API. What quantization means, how much memory a model really needs, and when local models make sense, from benchmarking on a 24 GB Apple Silicon Mac.
tags: AI, Local LLMs, Apple Silicon
hashtags: #LocalLLM #LlamaCpp #AppleSilicon #GenerativeAI #OnDeviceAI
poster: {"type":"stats","kicker":"Local AI","title":"A capable LLM on *my own Mac*","sub":"Benchmarking quantized models with llama.cpp.","accent":["#fb923c","#f472b6"],"stats":[["24 GB","Unified memory on Apple Silicon"],["~4×","Smaller at 4-bit than at 16-bit"],["0","Requests leave the machine"],["GGUF","One file: weights + settings"]]}
---
For a voice AI research project, I needed to know: can a useful language model run on an ordinary laptop, with no cloud calls at all?

I benchmarked quantized models with llama.cpp on a 24 GB Apple Silicon Mac. Here's what I learned.

## Why run a model locally?

→ Privacy: the data never leaves the machine.
→ Cost: no per-token bill.
→ Latency: no network round-trip, which matters for real-time voice.
→ Offline: it keeps working without internet.

## Quantization in plain words

A model's weights are normally stored as 16-bit numbers. Quantization stores them with fewer bits, such as 8, 5 or 4. A 4-bit model is roughly a quarter of the size of the 16-bit version, so a 7-billion-parameter model drops from around 14 GB to around 4 GB.

You lose a little quality, but far less than you'd expect at 4 to 5 bits for most tasks.

## What GGUF is

GGUF is the file format llama.cpp uses. One file holds the quantized weights plus what's needed to run them, such as the tokenizer and settings. Download one file and run it.

## Why Apple Silicon works well

Apple Silicon has unified memory: the CPU and GPU share the same RAM, and llama.cpp uses the GPU through Metal. A 24 GB machine can hold a quantized mid-sized model plus room for the context window.

## What I measured, and what mattered

1. Tokens per second for generation, which decides whether a voice reply feels instant.
2. Time to first token, which users notice most.
3. Memory use as the context grows, because long conversations need more RAM than you think.
4. Quality on my actual task, not on general benchmarks.

## When I'd choose local vs cloud

Local: private data, offline use, predictable cost, short focused tasks.
Cloud: hard reasoning, long documents and the newest model capabilities.

Many good products use both: a small local model for fast, private steps and a cloud model for the hard ones.

Have you tried running a model locally? What did you use it for?
