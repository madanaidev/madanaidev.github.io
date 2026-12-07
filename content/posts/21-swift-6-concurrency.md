---
day: 21
slug: swift-6-concurrency-in-practice
title: Swift 6 concurrency in practice: async/await, actors and data-race safety
summary: Swift 6 turns many threading bugs into compiler errors. What async/await, actors, Sendable and @MainActor actually protect you from, and how I migrate existing apps.
tags: iOS, Swift, Concurrency
hashtags: #Swift #Swift6 #iOSDevelopment #Concurrency #AsyncAwait
poster: {"type":"code","kicker":"Swift 6","title":"Data races become *compile errors*","sub":"Actors protect shared state; the compiler checks the rest.","accent":["#f472b6","#fb923c"],"file":"ImageCache.swift","codeSize":23,"code":"actor ImageCache {\n    private var images: [URL: UIImage] = [:]\n\n    func image(for url: URL) async throws -> UIImage {\n        if let hit = images[url] { return hit }\n        let (data, _) = try await URLSession.shared\n            .data(from: url)\n        guard let image = UIImage(data: data)\n        else { throw CacheError.notAnImage }\n        images[url] = image\n        return image\n    }\n}"}
---
For years, the hardest iOS bugs I fixed had the same cause: two threads touching the same data at the same time. They crashed rarely, only on some devices, and never while you were watching.

Swift 6 changes that. With strict concurrency checking, many of those bugs become compile errors.

## The building blocks

→ async/await: asynchronous code that reads top to bottom, with errors handled by try and catch instead of nested callbacks.
→ Actors: a type that protects its own state. Only one task can touch an actor's data at a time, so the cache above can't be corrupted by two downloads finishing together.
→ @MainActor: marks code that must run on the main thread, which is all UI work. The compiler then refuses to update the UI from a background thread.
→ Sendable: marks types that are safe to pass between threads. Value types like structs usually are; shared mutable classes usually aren't.
→ Task and TaskGroup: structured concurrency, so child tasks are cancelled when their parent is.

## How I migrate an existing app

1. Turn on complete concurrency checking as warnings first, module by module.
2. Mark view models and UI code @MainActor. This fixes a surprising number of warnings at once.
3. Turn shared mutable services, such as caches and session stores, into actors.
4. Prefer structs for data passed between tasks.
5. Wrap old callback APIs with continuations, once, at the edge.
6. Only then switch the module to Swift 6 language mode.

## The traps

→ Actor reentrancy: after an await inside an actor, the state may have changed. Re-check it.
→ Don't scatter @unchecked Sendable to silence the compiler. Each one is a promise you have to keep yourself.
→ Remember cancellation. Long tasks should check Task.isCancelled.

My open-source SmartiOS26Keyboard package is built for Swift 6.2 with compile-time @MainActor enforcement, so these rules are tested on every build.

Have you moved a project to Swift 6 yet? What was the hardest part?
