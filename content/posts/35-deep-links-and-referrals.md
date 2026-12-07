---
day: 35
slug: deep-links-and-referrals-that-survive-the-app-store
title: Deep links and referrals that survive the App Store install
summary: A link should open the right screen whether the app is installed or not. How universal links, deferred deep links and Branch.io referrals work together.
tags: iOS, Growth, Deep Links
hashtags: #DeepLinking #iOSDevelopment #GrowthEngineering #UniversalLinks #MobileApps
poster: {"type":"flow","kicker":"Growth engineering","title":"One link, the *right screen*, every time","sub":"Universal links, deferred deep links and referrals.","accent":["#a78bfa","#fb923c"],"items":["User taps a shared link|From WhatsApp, email or social","App installed?|Universal link opens the screen","Not installed?|App Store, then first launch","Deferred deep link|Restores the original destination","Referral credited|The inviter gets their reward"]}
---
Someone shares a product from your app on WhatsApp. Their friend taps the link. What happens next decides whether you gain a user.

If the app is installed, it should open that exact product. If it isn't, it should go to the App Store, and after installing, the first launch should still show that product. That second part is where most apps fail.

## Universal links: when the app is installed

On iOS, universal links let a normal https link open your app directly. It needs:

→ An apple-app-site-association file on your domain, listing which paths the app handles.
→ The Associated Domains entitlement in the app.
→ Code that turns the incoming URL into a screen.

Use https links rather than custom URL schemes: they're verified, can't be claimed by another app, and fall back to your website if the app isn't there.

## Deferred deep links: when it isn't

After an App Store install, the original link is gone. Deferred deep linking remembers where the user was going and hands it to the app on first launch. That's hard to do reliably yourself, which is why I used Branch.io in a multilingual marketplace app.

## Referrals

The same mechanism powers referral programs: the link carries who invited whom, the install is attributed, and both users get their reward. Without deferred links, the referral is lost the moment the user opens the App Store.

## Lessons from building it

1. Have one router in the app that turns any URL into a destination. Push notifications, universal links and referrals should all use it.
2. Handle links while logged out: remember the destination, log in, then go there.
3. Validate everything in the link. A deep link is user input.
4. Test every path: installed, not installed, logged out, old app version.
5. Let marketing create links without needing a new app release.

Done well, deep links are invisible. Users just land where they expected.

What's the worst "this link opened the wrong screen" experience you've had?
