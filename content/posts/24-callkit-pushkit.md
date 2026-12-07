---
day: 24
slug: callkit-and-pushkit-calls-that-ring-when-the-app-is-closed
title: CallKit and PushKit: making VoIP calls ring when your app is closed
summary: How incoming VoIP calls reach an iPhone that's locked with your app killed, the strict rule Apple enforces since iOS 13, and the mistakes that get calls dropped.
tags: iOS, Real-time, VoIP
hashtags: #iOSDevelopment #CallKit #PushKit #VoIP #Swift
poster: {"type":"flow","kicker":"iOS calling","title":"How a VoIP call *wakes* a locked iPhone","sub":"CallKit + PushKit, step by step.","accent":["#3ddc9a","#22d3ee"],"items":["Caller starts a call|Your server learns who to ring","VoIP push via PushKit|High priority, wakes your app","Report to CallKit at once|Native incoming-call screen","User answers|Audio session and media connect","Call in Recents|Like a normal phone call"]}
---
A calling app has one job that matters more than any other: when someone calls, the phone rings. Even if it's locked. Even if your app was closed hours ago.

I've built audio and video calling on iOS with CallKit and PushKit, using QuickBlox and TokBox (now Vonage). Here's how it works and where it goes wrong.

## The flow

1. The caller starts a call. Your server knows which user to ring.
2. Your server sends a VoIP push through Apple's push service using PushKit. VoIP pushes are high priority and wake your app, even from a killed state.
3. Your app must immediately report the incoming call to CallKit.
4. iOS shows the native incoming-call screen, the same one as a regular phone call.
5. When the user answers, you configure the audio session and connect the media.
6. The call appears in the phone's Recents, and Bluetooth and CarPlay work.

## The rule that breaks apps

Since iOS 13, every VoIP push must result in a call reported to CallKit, straight away. If you receive a VoIP push and don't report a call, iOS may kill your app, and if you keep doing it, stop delivering your VoIP pushes altogether.

So VoIP pushes are only for calls. Use normal pushes for messages, missed-call notices and everything else.

## Mistakes I've seen, and fixed

→ Doing network work before reporting the call. Report first, then fetch details and update the call.
→ Configuring the audio session too early, which causes silent calls. Activate audio when CallKit tells you the call is connected.
→ Not handling a call that's cancelled before it's answered, which leaves a phone ringing for a call that's gone.
→ Forgetting that the VoIP token is different from the normal push token.

## Why native integration matters

With CallKit, your app's calls behave like phone calls: the lock screen, Do Not Disturb, Bluetooth headsets, and switching between calls. Users trust it because it looks and feels like the phone itself.

Have you built calling into an app? What was the hardest part to get right?
