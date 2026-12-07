---
day: 42
slug: testflight-and-app-store-review-lessons
title: 20+ apps through App Store review: what gets approved first time
summary: Lessons from more than 20 apps on the App Store and Google Play: the rejections that keep happening, how to use TestFlight well, and a pre-submission checklist.
tags: iOS, App Store, Release
hashtags: #AppStore #TestFlight #iOSDevelopment #AppReview #MobileApps
poster: {"type":"list","kicker":"App Store","title":"Approved the *first time*","sub":"My checklist before every submission.","accent":["#60a5fa","#3ddc9a"],"items":["A demo account that works|Reviewers can't test what they can't log in to","Every permission explained|Clear reasons in plain language","Nothing broken or placeholder|No 'coming soon' screens","Restore purchases and account deletion|Both required where they apply","Notes for the reviewer|Explain anything unusual"]}
---
More than 20 apps I've worked on are live on the App Store and Google Play. Some went through review in a day. A few taught me hard lessons.

Here's what I've learned.

## The rejections that keep happening

1. The reviewer couldn't log in. Always provide a working demo account, with data in it, and make sure it doesn't expire.
2. Permissions without a reason. Every camera, location, contacts or microphone request needs a clear explanation of why.
3. Incomplete features. "Coming soon" screens, broken links and placeholder text get rejected.
4. In-app purchase rules. Digital content must use Apple's in-app purchase, with clear pricing and a restore button.
5. No account deletion. If users can create an account in the app, they must be able to delete it in the app.
6. Metadata that doesn't match. Screenshots must show the real app.

## Using TestFlight properly

→ Internal testers for every build, automatically, from CI.
→ External testers for real users before a big release. External builds need a short beta review, so plan for it.
→ Clear "what to test" notes with each build. Testers who know what changed find more bugs.
→ Crash reports and feedback screenshots from TestFlight are gold. Read them.

## My pre-submission checklist

→ Demo account tested that day.
→ Every permission prompt has a clear reason.
→ No debug menus, test data or placeholder content.
→ Purchases, restore and account deletion work.
→ Review notes explain anything unusual, like hardware, regional features or why a permission is needed.
→ Tested on the smallest and largest supported devices, and the oldest supported iOS version.

## If you're rejected

Read the guideline cited, fix exactly that, and reply politely in App Store Connect. If you believe it's a misunderstanding, explain it clearly with steps. Reviewers are people working through a queue.

What's the strangest App Store rejection you've received?
