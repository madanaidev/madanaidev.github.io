---
day: 20
slug: swiftui-mvvm-architecture-that-scales
title: SwiftUI with MVVM: an architecture that still makes sense at 100 screens
summary: The SwiftUI and MVVM structure I use in production: thin views, testable view models, protocol-based services and a clear rule for where state lives.
tags: iOS, SwiftUI, Architecture
hashtags: #SwiftUI #iOSDevelopment #MVVM #CleanArchitecture #Swift
poster: {"type":"code","kicker":"iOS architecture","title":"Thin views, *testable* view models","sub":"SwiftUI + MVVM with the Observation framework.","accent":["#fb923c","#8b8cff"],"file":"OrdersViewModel.swift","codeSize":22,"code":"@MainActor @Observable\nfinal class OrdersViewModel {\n    private(set) var state: LoadState<[Order]> = .idle\n    private let api: OrdersService   // a protocol\n\n    init(api: OrdersService) { self.api = api }\n\n    func load() async {\n        state = .loading\n        do { state = .loaded(try await api.orders()) }\n        catch { state = .failed(error.userMessage) }\n    }\n}"}
---
SwiftUI makes the first screen easy. The fiftieth screen is where architecture decides whether a team moves fast or drowns.

Here's the structure I use for production SwiftUI apps.

## 1. Views stay thin

A view describes the screen for a given state and forwards user actions. No networking, no business rules, no date formatting buried in the body.

## 2. One view model per screen

The view model owns the screen's state and its actions. With the Observation framework, it's an `@Observable` class marked `@MainActor`, so UI state is always updated on the main thread and Swift 6 checks that for you.

## 3. Model loading states explicitly

Instead of three booleans like isLoading, hasError and isEmpty that can contradict each other, use one enum: idle, loading, loaded with data, or failed with a message. The view switches on it, and impossible states can't happen.

## 4. Services behind protocols

The view model talks to an `OrdersService` protocol, not to a concrete API client. In production it gets the real client; in tests and previews it gets a fake. That one decision makes every screen testable without a network.

## 5. Navigation is state too

Keep navigation in a small router or coordinator object with a path, rather than scattering NavigationLinks with hard-coded destinations. Deep links and push notifications then become "set this path".

## 6. Feature folders, not type folders

Group by feature, with a feature's view, view model and tests together, instead of one giant Views folder and one giant ViewModels folder.

## What this gives you

→ View models you can unit test in milliseconds.
→ SwiftUI previews that work offline with fake services.
→ New developers who know where every piece of code belongs.

Architecture isn't about patterns for their own sake. It's about making the next change cheap.

How do you structure state in your SwiftUI apps?
