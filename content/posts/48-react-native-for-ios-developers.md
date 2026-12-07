---
day: 48
slug: react-native-with-typescript-from-an-ios-developers-view
title: React Native with TypeScript, seen through an iOS developer's eyes
summary: What feels familiar, what feels strange, and where React Native fits next to SwiftUI and Flutter, from someone who's spent ten years in native iOS.
tags: React Native, TypeScript, iOS
hashtags: #ReactNative #TypeScript #iOSDevelopment #CrossPlatform #MobileDev
poster: {"type":"grid","kicker":"Cross-platform","title":"SwiftUI ideas, in *React Native*","sub":"A translation table for iOS developers.","accent":["#60a5fa","#a78bfa"],"items":["View → component|Both describe UI from state","@State → useState|Local state that redraws","@Observable → store|Shared state, many screens","Task { } → useEffect|Side effects on appear","Swift types → TypeScript|Catch mistakes before running","Native module|When JS isn't enough"]}
---
I've spent ten years in native iOS, and I've worked across React Native with TypeScript too. If you're an iOS developer looking at React Native, here's what I wish someone had told me.

## What feels familiar

SwiftUI and React come from the same idea: the UI is a function of state. Change the state, and the framework redraws what changed.

→ A SwiftUI view is like a React component.
→ @State is like useState.
→ A shared observable model is like a store or context.
→ A task that runs when a view appears is like useEffect.

If you know SwiftUI, React's mental model takes days, not months.

## What feels different

1. JavaScript's runtime. Your code runs in a JavaScript engine, talking to native views. Most of the time you won't notice; for heavy work on the UI thread, you will.
2. TypeScript is essential. Without types, a large React Native app becomes fragile fast. With strict TypeScript, it feels much closer to Swift.
3. Dependencies. The npm ecosystem is huge, but quality varies. Check maintenance, native code and the latest React Native support before adding a package.
4. Upgrades. Moving between React Native versions can touch native build files on both platforms. Plan for it.
5. Fast refresh. Seeing changes instantly without rebuilding is genuinely great.

## Where native knowledge still matters

→ Push notifications, deep links, permissions and in-app purchases all touch native configuration.
→ Signing, provisioning and App Store review are exactly the same.
→ When a feature needs platform APIs that no library covers, you write a native module in Swift or Kotlin.

That's why native developers make strong React Native developers: they can fix what's underneath.

## When I'd pick it

React Native suits teams with strong web and TypeScript skills who want to share code and knowledge with a React web app. Flutter suits teams starting fresh who want one UI toolkit everywhere. Native suits apps that live close to the platform.

iOS developers: have you tried React Native? What surprised you?
