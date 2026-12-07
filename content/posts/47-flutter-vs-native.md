---
day: 47
slug: flutter-or-native-how-i-choose
title: Flutter or native? How I choose, after shipping both
summary: I've shipped native iOS apps for a decade and a Flutter app as an architect. The honest trade-offs, and the questions that decide it for each project.
tags: Flutter, iOS, Mobile Architecture
hashtags: #Flutter #iOSDevelopment #CrossPlatform #MobileDevelopment #Dart
poster: {"type":"compare","kicker":"Mobile strategy","title":"Flutter or native? *It depends* on these","sub":"Trade-offs from shipping both.","accent":["#22d3ee","#fb923c"],"left":{"title":"Flutter","items":["One codebase, two platforms","Fast UI iteration","Consistent look everywhere","Smaller team, lower cost","Plugins for native features"]},"right":{"title":"Native","items":["Newest platform features first","Deepest OS integration","Best performance headroom","Platform look and feel","Two codebases to maintain"]}}
---
"Should we build it in Flutter or native?" I get asked this on almost every new project.

I've built native iOS apps for ten years, and I'm the architect of a Flutter app on Google Play. Both are good. The right answer depends on the project.

## When I choose Flutter

→ The app needs to be on Android and iOS, and the team or budget is small.
→ The UI is custom and should look the same on both platforms.
→ The features are mostly forms, lists, content, chat and payments: things Flutter's ecosystem handles well.
→ Speed of iteration matters more than squeezing out the last bit of performance.

That's why Kumawat Setu is Flutter: a community app where most members use Android, built and maintained by a small team.

## When I choose native

→ The app depends on deep platform features: CallKit and PushKit calling, background audio, widgets, Live Activities, HealthKit, or the newest APIs on launch day.
→ Performance is the product, as in heavy media, AR or complex real-time graphics.
→ Users expect each platform's own look and behaviour.
→ The company already has strong native teams.

Calling apps, audio apps and anything that lives close to the operating system have usually been native for me.

## The questions I ask

1. Which platforms, and how soon?
2. Which native features does it need, now and in two years?
3. Who will maintain it, and what do they know?
4. How custom is the UI?
5. What happens when a plugin doesn't exist? Is someone able to write platform code?

## What people underestimate

→ Flutter still needs native knowledge for plugins, signing, store releases and platform bugs.
→ Native costs two codebases, but each is simpler and closer to the platform.
→ Mixed approaches exist: native apps with shared business logic, or Flutter modules inside native apps.

There's no winner. There's the right tool for a specific team, product and timeline.

Which do you prefer, and what made you choose it?
