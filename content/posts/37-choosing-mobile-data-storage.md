---
day: 37
slug: core-data-sqlite-or-firebase-choosing-mobile-storage
title: Core Data, SQLite or Firebase? Choosing where your app's data lives
summary: I've shipped apps with Core Data, SQLite and Firebase. A practical guide to choosing, based on data shape, sync needs, offline use and team size.
tags: iOS, Data, Architecture
hashtags: #CoreData #SQLite #Firebase #iOSDevelopment #MobileArchitecture
poster: {"type":"grid","kicker":"Data storage","title":"Where should your app's *data* live?","sub":"Pick by data shape, sync needs and team.","accent":["#22d3ee","#fbbf24"],"items":["Core Data / SwiftData|Rich object graphs on Apple devices","SQLite|Full control, shared with Android","Firebase|Real-time sync without your own backend","Your API + local cache|Business data you control","UserDefaults|Small settings only","Keychain|Tokens and secrets, always"]}
---
"Which database should the app use?" comes up at the start of every project I lead. There's no single answer, but there is a good way to decide.

## Core Data, or SwiftData in newer apps

Best for rich object graphs on Apple platforms: related objects, change tracking, undo, and tight integration with SwiftUI.
Watch out for: threading rules, migrations, and the learning curve for new team members.

## SQLite, directly or through a library

Best when you want full control over queries, need the same schema on iOS and Android, or have large data sets with complex queries.
Watch out for: you write and maintain more code, including migrations.

## Firebase (Firestore or Realtime Database)

Best for real-time sync between users and devices without building a backend, especially for MVPs, chat and collaborative features. Its offline support is built in.
Watch out for: query limitations, costs that grow with reads, and business logic leaking into the app.

## Your own API plus a local cache

Best for business apps where the server owns the data: payroll, marketplaces, healthcare. The app keeps a local cache for speed and offline use.
Watch out for: you need to design sync and conflict rules, as I described on Day 27.

## The two that aren't databases

→ UserDefaults: small preferences only. Never tokens, never large data.
→ Keychain: always for passwords, tokens and secrets.

## How I decide

1. What shape is the data? Lots of relationships, or simple documents?
2. Who owns it? The user's device, or the business's server?
3. Does it need to sync between users in real time?
4. Must it work offline?
5. What does the team already know well?

The best database is often the one your team can debug at two in the morning.

What's your default choice for a new app, and why?
