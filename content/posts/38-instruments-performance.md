---
day: 38
slug: finding-slow-code-with-xcode-instruments
title: Stop guessing, start measuring: finding slow code with Xcode Instruments
summary: Users notice a janky scroll before any crash. How I use Instruments to find what's slow, leaking or draining the battery, and the fixes that come up again and again.
tags: iOS, Performance, Xcode
hashtags: #iOSDevelopment #Performance #Xcode #Instruments #Swift
poster: {"type":"list","kicker":"Performance","title":"Measure first, *then* optimise","sub":"The Instruments I reach for most.","accent":["#fb923c","#3ddc9a"],"items":["Time Profiler|Where the main thread spends its time","Allocations & Leaks|Memory that grows and never comes back","Animation Hitches|Frames that miss the deadline","Network|Too many or too large requests","Energy Log|What drains the battery"]}
---
"The app feels slow" is a real bug report, even if it's frustratingly vague.

Early in my career I fixed performance by guessing. Now I open Instruments first. It's almost always something different from what I'd have guessed.

## The tools I use most

→ Time Profiler: shows where the CPU spends its time. Filter to the main thread first; anything heavy there makes the UI stutter.
→ Allocations and Leaks: memory that grows every time you open a screen and never comes back usually means a retain cycle, often a closure capturing self strongly.
→ Animation Hitches: shows frames that missed their deadline while scrolling or animating.
→ Network: how many requests a screen makes, and how big they are.
→ Energy Log: what's keeping the device awake.

## The fixes that come up again and again

1. Decoding and resizing images on the main thread. Do it in the background, at the size actually displayed.
2. Formatters created in a loop. Date and number formatters are expensive; reuse them.
3. Heavy work in view updates. In SwiftUI, a view body runs often, so keep it cheap.
4. Too many network calls. A list that requests details for every row as it scrolls. Batch it.
5. Retain cycles in closures and delegates, which keep whole screens alive after they're closed.
6. Doing everything at launch. Defer what isn't needed for the first screen.

## How I work

1. Reproduce the slowness on a real device, ideally an older one. Simulators run on your Mac's fast CPU.
2. Record a short trace of exactly the slow action.
3. Fix the biggest cost first, measure again, and stop when it's good enough.
4. Add a performance test for things that must stay fast.

## Why it matters

Users rarely write "your scroll drops frames" in a review. They just use the app less. Performance is a feature you only notice when it's missing.

What's the most surprising performance problem you've found with a profiler?
