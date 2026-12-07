---
day: 33
slug: background-audio-on-ios-with-avfoundation
title: Background audio on iOS: what a devotional music app taught me about AVFoundation
summary: Building a devotional audio app in free and pro editions: audio sessions, background playback, lock screen controls and the interruptions every audio app must handle.
tags: iOS, AVFoundation, Media
hashtags: #AVFoundation #iOSDevelopment #Audio #Swift #MobileApps
poster: {"type":"list","kicker":"iOS media","title":"Audio that keeps playing *when it should*","sub":"What every iOS audio app must handle.","accent":["#f472b6","#a78bfa"],"items":["The right audio session category|.playback for music apps","Background audio mode|Declared in the app's capabilities","Lock screen and Control Center|Now Playing info and remote commands","Interruptions|Phone calls, alarms and Siri","Route changes|Headphones unplugged means pause"]}
---
One of my early apps was a devotional audio app for Indian rituals and devotional music, for iPhone and iPad, in a free and a pro edition, both on the App Store.

People used it in the morning puja, often with the phone locked on a table. If the audio stopped when the screen locked, the app had failed. Here's what that taught me.

## 1. Choose the right audio session

The audio session tells iOS how your app's sound should behave. A music app needs the playback category, so audio continues when the silent switch is on and when the screen locks. Getting this wrong is the number one cause of "audio stops in my pocket".

## 2. Declare background audio

Turn on the background audio mode in the app's capabilities. Without it, iOS suspends your app shortly after it leaves the screen.

## 3. Lock screen and Control Center

Users expect play, pause, next and a progress bar on the lock screen. Set Now Playing information, such as title, artwork and duration, and respond to remote commands. It's also what makes headphone buttons and car controls work.

## 4. Interruptions

A phone call, an alarm or Siri interrupts your audio. When the interruption ends, iOS tells you whether it's appropriate to resume. Respect that: resuming loud music after a call the user ended on purpose is a bad experience.

## 5. Route changes

When headphones are unplugged, pause. Otherwise a private moment suddenly plays out loud on the speaker. iOS tells you when the audio route changes and why.

## 6. Free and pro editions

We shipped two editions. Today I'd use one app with an in-app purchase to unlock pro content. One codebase, one listing, and users keep their history when they upgrade.

## Lessons that still apply

→ Test on a real device, locked, with headphones, during a call.
→ Respect the user's context. Audio is personal.

Years later, the same lessons applied when I built video calling and AI voice work: audio sessions and interruptions are where audio apps succeed or fail.

What's the most annoying audio bug you've seen in an app?
