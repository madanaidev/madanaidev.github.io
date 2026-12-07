---
day: 34
slug: push-notifications-done-right
title: Push notifications done right: useful, timely and respectful
summary: Push notifications can bring users back or make them uninstall. How I design them: permission timing, rich and silent pushes, deep links, privacy and measuring what works.
tags: iOS, Push Notifications, UX
hashtags: #PushNotifications #iOSDevelopment #UX #MobileApps #APNs
poster: {"type":"list","kicker":"Engagement","title":"Notifications people *want* to get","sub":"Design rules for push on mobile.","accent":["#60a5fa","#f472b6"],"items":["Ask at the right moment|After the user sees the value","Every push opens the right screen|Deep link, never just the home screen","Private on the lock screen|No sensitive details in the preview","Let users choose|Categories and quiet hours","Measure opens, not sends|Then send less, better"]}
---
Every app I've built has had push notifications. I've seen them double engagement, and I've seen them get an app deleted in a week.

The difference is almost never technical. It's design.

## 1. Ask for permission at the right moment

Asking on first launch, before the user knows what the app does, gets a "Don't Allow" that's very hard to undo. Ask when the value is obvious, for example after someone books an appointment: "Want a reminder before your session?"

## 2. Every notification opens the right place

A notification about a message should open that conversation, not the home screen. Treat every push as a deep link, and test each type.

## 3. Respect privacy on the lock screen

In health, finance and chat apps, the preview can be seen by anyone near the phone. Keep sensitive details out: "You have a new message from your therapist", not the message itself.

## 4. Use the right kind of push

→ Alert pushes for things the user should see.
→ Rich notifications with images or actions, like "Approve" on an invoice, so simple tasks don't even need the app opened.
→ Silent pushes to refresh content in the background, so the app is up to date when opened. iOS limits these, so don't rely on them for anything urgent.
→ VoIP pushes only for incoming calls, as I explained on Day 24.

## 5. Let users choose

Notification categories in the app's settings, such as messages, offers and reminders, mean users can turn off the noise without turning off everything.

## 6. Measure what matters

Count opens and the actions that follow, not how many you sent. Then send less, and better.

## Engineering notes

→ Tokens change, so refresh them on launch and remove stale ones on the server.
→ Send through a queue with retries, and never notify a user twice for the same event.
→ Test with the app in the foreground, background and killed.

What's a notification you actually look forward to getting?
