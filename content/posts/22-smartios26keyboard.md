---
day: 22
slug: smartios26keyboard-keyboard-handling-in-one-line
title: Keyboard handling in one line: why I built SmartiOS26Keyboard
summary: Every iOS app fights the keyboard covering text fields. My open-source Swift package fixes it in one line for UIKit and SwiftUI, with zero dependencies and Swift 6.2.
tags: Open Source, iOS, Swift
hashtags: #OpenSource #iOSDevelopment #Swift #SwiftUI #UIKit
poster: {"type":"code","kicker":"Open source","title":"The keyboard, solved in *one line*","sub":"SmartiOS26Keyboard: iOS 26+, UIKit and SwiftUI, no dependencies.","accent":["#8b8cff","#22d3ee"],"file":"MyApp.swift","codeSize":24,"code":"import SmartiOS26Keyboard\n\n// UIKit: one line in the app delegate\nSmartKeyboardManager.shared.isEnabled = true\n\n// SwiftUI: one modifier\nContentView()\n    .smartKeyboardEnabled(\n        resignOnTouchOutside: true,\n        toolbarEnabled: true\n    )"}
---
Every iOS developer has written this bug: the user taps a text field near the bottom of the screen, and the keyboard covers it.

You fix it on one screen with notifications, frame maths and scroll offsets. Then the next screen needs it too. Then a table view. Then a text view that grows as you type.

So I built SmartiOS26Keyboard, an open-source Swift package for automatic keyboard management on iOS 26 and later, released under the MIT license.

## What it does

→ Moves the focused text field or text view above the keyboard, in scroll views and table views too.
→ Dismisses the keyboard when you tap outside, if you want it to.
→ Adds a toolbar with previous, next and done buttons.
→ Handles the return key to move to the next field.

## Design decisions

1. One line to enable. `SmartKeyboardManager.shared.isEnabled = true` in UIKit, or one `.smartKeyboardEnabled()` modifier in SwiftUI.
2. Zero dependencies. A single Swift Package Manager target, nothing else pulled into your app.
3. Modern only. It targets iOS 26 and Swift 6.2, which let me use strongly typed keyboard notifications and drop years of workarounds for old iOS versions.
4. Thread safety by design. Everything is @MainActor, checked at compile time, so it can't be touched from a background thread.
5. Modular. Core avoidance, resign-on-tap, toolbar, appearance, return key handling and SwiftUI support are separate parts.

It's inspired by the classic IQKeyboardManager, which helped a generation of iOS developers, rebuilt for today's Swift.

## Why I open-source small tools

Small, focused libraries get used. They solve one annoying problem well, they're easy to read, and they show other developers how you write code, which says more than any CV line.

You can find it on GitHub under madanaidev/SmartiOS26Keyboard, with screenshots and a demo video.

What's the one iOS problem you've solved more times than you'd like to admit?
