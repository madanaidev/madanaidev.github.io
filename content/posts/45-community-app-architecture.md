---
day: 45
slug: architecting-a-verified-community-app-end-to-end
title: Architecting a verified community app end to end, with FastAPI and Flutter
summary: As principal architect of Kumawat Setu, I designed news, matrimony, private chat, jobs, scholarships, a family tree and a digital Samaj ID in English and Hindi. Here's the architecture.
tags: Full-Stack, Flutter, FastAPI, Architecture
hashtags: #FullStack #Flutter #FastAPI #SoftwareArchitecture #CommunityTech
poster: {"type":"grid","kicker":"Full-stack architecture","title":"One verified app for a *whole community*","sub":"Kumawat Setu: English and Hindi, Flutter + FastAPI.","accent":["#fb923c","#3ddc9a"],"items":["Verified members|Trust comes first","News and events|For the whole community","Matrimony|With an automatic 4-gotra check","Private chat|Between verified members","Jobs and scholarships|Opportunities, shared","Family tree + Samaj ID|A digital identity"]}
---
Most apps do one thing. A community app has to do many things for the same people, and all of them depend on trust.

I'm the principal architect and full-stack developer of Kumawat Setu, a verified community app in English and Hindi, available on Google Play. I designed the whole build, and scaffolded it with multi-agent workflows.

## What it does

→ News and events for the community.
→ Matrimony, with an automatic 4-gotra check.
→ Private chat between members.
→ Jobs and scholarships.
→ A family tree.
→ A digital Samaj ID.

## The stack, and why

→ Flutter for the app: one codebase for a community where most members use Android, with iOS possible later.
→ Python with FastAPI for the backend: typed models, automatic API documentation and fast development.
→ FastAI for machine-learning features.
→ A relational database, because family trees, memberships and matches are full of relationships.

## Design decisions that mattered

1. Verification first. Every feature, especially matrimony and chat, only works between verified members. The data model was designed around a member's verification status from day one.
2. Bilingual by design. Every label, notification and piece of server content exists in English and Hindi, and older members can use the app comfortably in Hindi.
3. One identity, many features. The Samaj ID, the family tree and the matrimony profile all hang off one member record, so nothing is entered twice.
4. Privacy by default. Contact details and photos are shared only when the member chooses.
5. Rules in the backend. Community rules, like the gotra check, run on the server so every app version applies them the same way.

## How agents helped

I used multi-agent workflows to scaffold the build: generating models, endpoints, screens and tests from the requirements, which I then reviewed and refined. It let one architect move at the pace of a small team, while I focused on the decisions that needed judgment.

Tomorrow: how the 4-gotra check works as a rule engine.

Have you built something for your own community? What did you learn?
