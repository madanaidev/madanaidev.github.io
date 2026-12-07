---
day: 53
slug: rest-graphql-websockets-or-sse
title: REST, GraphQL, WebSockets or SSE? Picking the right API style
summary: I've built and consumed all four. What each is good at, when it hurts, and a simple way to choose for mobile and AI products.
tags: Backend, API Design, Architecture
hashtags: #APIDesign #REST #GraphQL #WebSockets #SystemDesign
poster: {"type":"grid","kicker":"API design","title":"Four API styles, *four jobs*","sub":"Pick by how data needs to move.","accent":["#22d3ee","#f472b6"],"items":["REST|Resources, caching, simplicity","GraphQL|Clients choose exactly what they need","WebSockets|Two-way, real-time: chat and calls","SSE|Server streams updates: AI replies, feeds","SOAP|Still out there in enterprise systems","My default|REST, plus real-time where needed"]}
---
Over ten years I've built and consumed REST, SOAP, GraphQL, WebSockets and Server-Sent Events. Each one is the right answer somewhere, and painful somewhere else.

## REST

Resources at URLs, standard HTTP methods, and responses that HTTP caches understand.
Great for: most business APIs, public APIs, anything cacheable.
Hurts when: screens need data from many resources, leading to many round trips, unless you design endpoints around screens.

## GraphQL

The client asks for exactly the fields it needs, across related data, in one request.
Great for: apps with many different screens and clients, and teams where frontend needs change fast.
Hurts when: caching, rate limiting and query cost need extra work, and simple APIs get more complex than necessary.

## WebSockets

A persistent two-way connection.
Great for: chat, live collaboration, call signalling, multiplayer anything.
Hurts when: mobile networks drop connections constantly, so you need reconnection, missed-message recovery and scaling for many open connections.

## Server-Sent Events (SSE)

The server streams updates to the client over a normal HTTP connection, one way.
Great for: live feeds, progress updates and streaming AI responses token by token, which is how many AI chat interfaces work.
Hurts when: the client needs to send a lot back; then you need WebSockets.

## SOAP

Still alive in enterprise and older systems. I've integrated SOAP services in client apps; the lesson is to wrap them once, behind a clean interface, so the rest of the app never sees XML.

## How I choose

1. Does the server need to push data? No: REST or GraphQL. One way: SSE. Both ways: WebSockets.
2. How many different clients and screens? Many and changing: consider GraphQL.
3. What does the team know and can operate well?

My usual answer: REST for the core API, designed around screens, plus WebSockets or SSE only where real-time truly matters.

What's your default, and what made you choose it?
