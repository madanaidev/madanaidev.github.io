---
day: 49
slug: kotlin-and-jetpack-compose-for-ios-developers
title: Kotlin and Jetpack Compose for iOS developers: closer than you think
summary: Swift and Kotlin, SwiftUI and Compose: a side-by-side guide from building the same open-source component on both platforms.
tags: Android, Kotlin, iOS
hashtags: #Kotlin #JetpackCompose #AndroidDev #SwiftUI #iOSDevelopment
poster: {"type":"grid","kicker":"iOS → Android","title":"Swift ↔ Kotlin, *SwiftUI* ↔ Compose","sub":"Same ideas, different names.","accent":["#3ddc9a","#8b8cff"],"items":["let / var → val / var|Immutable by default","Optional → nullable type|String? in both","struct → data class|Values with equality","async/await → coroutines|suspend functions","View → @Composable|UI as a function of state","@State → remember { }|State that survives redraws"]}
---
When I built SmartImageViewAndroid, the Jetpack Compose version of my iOS pinch-to-zoom library, I expected Android to feel foreign. It didn't.

Swift and Kotlin were designed in the same era, with the same lessons learned. SwiftUI and Compose came out within weeks of each other in 2019, with the same core idea.

## The languages

→ let and var in Swift; val and var in Kotlin. Both encourage immutability.
→ Optionals: String? in both, with safe calls and defaults that look almost the same.
→ Swift structs and Kotlin data classes both model values with built-in equality.
→ Swift's async/await and Kotlin's coroutines with suspend functions both make asynchronous code read top to bottom.
→ Extensions, lambdas and generics work in very similar ways.

## The UI frameworks

→ A SwiftUI View and a @Composable function both describe UI from state.
→ @State in SwiftUI; remember with mutableStateOf in Compose.
→ Modifiers: .padding() and .frame() in SwiftUI; Modifier.padding() and Modifier.size() in Compose. In both, the order of modifiers matters.
→ VStack and HStack become Column and Row.
→ Lists: List or LazyVStack in SwiftUI; LazyColumn in Compose.

## What's genuinely different

1. Lifecycle. Android activities, configuration changes like rotation, and process death need more attention than on iOS.
2. Gestures and animation APIs have different building blocks. Port the behaviour, not the code.
3. Gradle. The build system takes some getting used to after Xcode.
4. Device variety. Many more screen sizes and manufacturers to test.

## Why learn both

As a technical lead, understanding both platforms means better estimates, better reviews and better decisions about what to share. And my open-source Mobile ADLC plugin supports native Android with Kotlin and Compose alongside iOS, which would have been hard to design knowing only one side.

If you're an iOS developer, build one small component in Compose. You'll be surprised how much transfers.

Do you work on one platform or both?
