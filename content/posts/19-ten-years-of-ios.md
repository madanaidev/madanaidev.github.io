---
day: 19
slug: ten-years-of-ios-objective-c-to-swiftui
title: Ten years of iOS: from Objective-C to Swift 6 and SwiftUI
summary: I started iOS in 2016 with Objective-C. What changed in a decade, what stayed the same, and what I'd tell a developer starting today.
tags: iOS, Swift, Career
hashtags: #iOSDevelopment #Swift #SwiftUI #ObjectiveC #CareerJourney
poster: {"type":"flow","kicker":"10 years of iOS","title":"From *Objective-C* to Swift 6","sub":"What changed, and what never did.","accent":["#fb923c","#f472b6"],"items":["2016|Objective-C, then early Swift, as an intern","2017–2020|Swift apps for clients: calling, e-learning, RTL","2021–2024|SwiftUI, Combine, architecture and leading teams","2025–2026|Swift 6 concurrency, AI agents, open source","Always|Clear code, real tests, shipping to the store"]}
---
In 2016 I wrote my first iOS code as an intern. It was Objective-C, with square brackets everywhere and memory rules you had to respect.

Ten years and more than 20 published apps later, here's what changed, and what didn't.

## What changed

→ Objective-C to Swift. Optionals turned a whole class of crashes into compiler errors.
→ Storyboards to SwiftUI. Describing what the screen should look like, not how to change it step by step, made UI code smaller and easier to reason about.
→ Callbacks to async/await. Nested completion handlers gave way to code that reads top to bottom.
→ Data races to Swift 6. Strict concurrency checking now catches thread-safety bugs at compile time.
→ Manual releases to Fastlane and CI. A release went from an afternoon of clicking to one command.
→ Writing all the code to directing AI agents. Today I design systems where agents plan, code, review and test, and I review the evidence.

## What stayed exactly the same

→ Users don't care about your architecture. They care that the app is fast, clear and doesn't lose their data.
→ App Store review rewards apps that respect privacy and explain what they need.
→ The hardest bugs are still about state and timing.
→ Clear names and small functions beat clever code.
→ Real tests on real devices still catch what simulators miss.

## What I'd tell someone starting iOS today

1. Learn SwiftUI first, but learn enough UIKit to read older code. Most real apps contain both.
2. Understand Swift concurrency properly. It's the biggest change in years.
3. Ship something small to the App Store. The review process teaches you more than any tutorial.
4. Learn to work with AI tools, and learn to check their work.

From an intern writing Objective-C to a technical lead building AI agent systems, the constant has been shipping things people use.

iOS developers: what's the biggest change you've lived through?
