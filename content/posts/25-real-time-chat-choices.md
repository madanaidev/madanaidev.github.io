---
day: 25
slug: real-time-chat-in-mobile-apps-pubnub-quickblox-websockets
title: Real-time chat in mobile apps: PubNub, QuickBlox or your own WebSockets?
summary: I've shipped chat with PubNub, QuickBlox and plain WebSockets. How to choose, and the features that take longer than the chat itself.
tags: Real-time, iOS, Backend
hashtags: #RealTime #WebSockets #MobileDevelopment #iOSDev #SystemDesign
poster: {"type":"compare","kicker":"Real-time","title":"Buy chat or *build* chat?","sub":"Managed services vs your own WebSockets.","accent":["#60a5fa","#3ddc9a"],"left":{"title":"Managed (PubNub, QuickBlox)","items":["Live in days, not months","Presence and history included","Scales without your servers","Cost grows with usage","Their limits are your limits"]},"right":{"title":"Own WebSockets","items":["Full control of data","Fits your exact workflow","No per-message pricing","You run and scale it","Reconnects are your problem"]}}
---
Almost every app I've built in the last ten years has needed chat: a marketplace where buyers talk to sellers, a telehealth app where therapists message patients, an expert-consulting app with chat before a video call.

I've shipped it three ways: PubNub, QuickBlox and our own WebSockets. Here's how I choose.

## Use a managed service when

→ You need chat working in days, not months.
→ You want presence, typing indicators, message history and push for offline users included.
→ Your traffic is unpredictable and you don't want to run servers for it.

PubNub gave the multilingual marketplace I worked on reliable messaging without our team running real-time infrastructure. QuickBlox bundled chat with audio and video calling for a consulting app.

## Build your own when

→ Chat is part of a specific workflow, such as a therapist assigning exercises inside a conversation.
→ Data must stay in your own systems for compliance.
→ Message volume is high enough that per-message pricing hurts.

For the telehealth physiotherapy apps, real-time chat over WebSockets fit the admin and therapist workflow we needed.

## What takes longer than the chat itself

1. Reconnection. Mobile networks drop constantly. The app must reconnect, then fetch what it missed, without duplicates.
2. Message states. Sending, sent, delivered and read, and what happens when sending fails.
3. Ordering. Messages from two devices can arrive out of order; server timestamps and sequence numbers fix that.
4. Offline users. If the app is closed, a push notification has to carry the message, without leaking private content on the lock screen.
5. Media. Photos and files go to storage such as Amazon S3, with only a link in the message.
6. Moderation and reporting, especially in marketplaces.

## My rule of thumb

Start managed unless chat is your core product or compliance says no. You can move later; you can't get back the months spent building plumbing.

What did you use for chat in your last app, and would you choose it again?
