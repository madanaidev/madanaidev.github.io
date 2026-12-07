---
day: 23
slug: smartimageview-pinch-to-zoom-ios-and-android
title: One feature, two platforms: pinch-to-zoom for SwiftUI, UIKit and Jetpack Compose
summary: I built SmartImageView for iOS and its Android counterpart in Jetpack Compose. What porting a gesture-heavy component taught me about both platforms.
tags: Open Source, iOS, Android
hashtags: #OpenSource #SwiftUI #JetpackCompose #AndroidDev #iOSDev
poster: {"type":"compare","kicker":"Open source","title":"Pinch, zoom, *spring back*","sub":"SmartImageView on iOS and Android.","accent":["#22d3ee","#3ddc9a"],"left":{"title":"iOS","items":["SwiftUI: SmartZoomableImage","UIKit: drop-in for UIImageView","Zooms above other views","Guards against NaN scales","iOS 16+, Swift 5.9+"]},"right":{"title":"Android","items":["Jetpack Compose only","SmartZoomableImage composable","Same min and max zoom","Spring-back animation","No legacy View wrappers"]}}
---
Users expect to pinch a photo, zoom in, and have it spring back when they let go, just like the Photos app.

It sounds simple. It isn't. So I built it as open source, twice: SmartImageView for iOS, and SmartImageViewAndroid for Jetpack Compose. Both are MIT licensed.

## On iOS

→ SwiftUI: a `SmartZoomableImage` view with minZoomScale and maxZoomScale.
→ UIKit: `SmartImageView`, a drop-in replacement for UIImageView, with a delegate that tells you when zooming begins and ends.
→ While zooming, the image is lifted above every other view using the window, so it isn't clipped by its container.
→ When you release, a physics-based spring animation brings it home.

## The bugs nobody warns you about

Gesture code fails in strange ways. Pinch with two fingers, lift one, add another: some gesture recognizers report scales of infinity or NaN, and the image disappears. SmartImageView guards against infinite scales, NaN values and simultaneous touches, because users will always find the edge case.

## Porting to Android

The Android version is built entirely in Jetpack Compose, with no wrappers around the old View system. The same idea, a `SmartZoomableImage` composable with min and max zoom and the same spring-back, but different building blocks: Compose's transform gestures and animation APIs instead of UIKit's recognizers.

## What porting taught me

1. SwiftUI and Compose think alike. Both are declarative: state goes in, UI comes out. Skills transfer more than people expect.
2. Keep the API the same where you can. Same names and parameters mean developers on both teams can read each other's code.
3. Gestures are platform-specific. Don't fight the platform's gesture system; port the behaviour, not the code.
4. Test on real hardware. Touch handling on a simulator lies.

Building the same component on both platforms is one of the best ways to really learn the second one.

Do you build the same features natively on both platforms, or use cross-platform tools?
