---
day: 27
slug: offline-first-sync-for-iphone-and-ipad-apps
title: Offline-first: keeping an iPhone app useful with no signal
summary: Field workers, travellers and patients don't always have a connection. How I design offline-first sync: local storage, a change queue, conflict rules and honest UI.
tags: iOS, Architecture, Data
hashtags: #OfflineFirst #iOSDevelopment #MobileArchitecture #CoreData #UX
poster: {"type":"flow","kicker":"Mobile architecture","title":"Works offline, *syncs* when it can","sub":"An offline-first data flow for mobile apps.","accent":["#22d3ee","#8b8cff"],"items":["Read from the local store|Instant, with or without network","Write locally first|Each change goes into a queue","Sync in the background|Send the queue, then fetch changes","Resolve conflicts by rule|Defined per field, not by luck","Show honest status|Saved on device vs synced"]}
---
The most frustrating thing an app can say is "No internet connection" when all you wanted was to read something you opened yesterday.

I've built iPhone and iPad apps with online and offline data sync for consulting, e-learning, hotel concierge and invoice approval clients. Here's the approach I use.

## 1. The local store is the source of truth for the UI

The screen always reads from the local database, such as Core Data or SQLite. The network's job is to keep that store up to date. The app opens instantly and works the same with or without signal.

## 2. Write locally, then queue

When the user changes something, save it locally straight away and add it to an outbox queue. The UI updates immediately. The queue is sent when there's a connection.

## 3. Sync in two directions

→ Push: send queued changes, each with a stable ID, so a retry can't create duplicates.
→ Pull: ask the server for everything changed since the last sync, using a timestamp or sync token.

## 4. Decide conflict rules up front

Two devices edit the same record offline. Who wins? There's no universal answer, so decide per type of data:
→ Last write wins, for simple settings.
→ Merge by field, when different fields changed.
→ Ask the user, for important business data like an approved invoice.

## 5. Be honest in the UI

Show what's saved on the device and what's synced. A small "waiting to sync" indicator builds more trust than pretending everything is uploaded.

## 6. Test the bad days

Airplane mode halfway through a sync. The app killed during an upload. Two devices editing at once. A sync after two weeks offline. These are where offline apps fail.

## The payoff

Offline-first apps feel faster even online, because nothing waits for the network. The same pattern, a local store, a queue and idempotent sync, is now how I design many mobile backends from the start.

Do the apps you build work offline? Which part was hardest?
