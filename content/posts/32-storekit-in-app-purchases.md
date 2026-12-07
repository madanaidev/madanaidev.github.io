---
day: 32
slug: in-app-purchases-and-subscriptions-with-storekit
title: In-app purchases and subscriptions with StoreKit: what I wish I'd known earlier
summary: I've added in-app purchases to devotional, consulting and content apps. How StoreKit 2 simplifies purchases, why the server must verify them, and the cases that break revenue.
tags: iOS, StoreKit, Monetization
hashtags: #StoreKit #InAppPurchase #iOSDevelopment #Subscriptions #AppStore
poster: {"type":"code","kicker":"Monetization","title":"Purchases that *never* get lost","sub":"StoreKit 2: buy, verify, unlock, finish.","accent":["#fbbf24","#3ddc9a"],"file":"Store.swift","codeSize":23,"code":"func buy(_ product: Product) async throws {\n    let result = try await product.purchase()\n    guard case .success(let verification) = result,\n          case .verified(let tx) = verification\n    else { return }   // cancelled, pending, unverified\n\n    await entitlements.unlock(tx.productID)\n    await tx.finish()\n}\n// Also listen to Transaction.updates at launch"}
---
In-app purchases look simple: show a price, take the money, unlock the feature. Then the support emails start. "I paid but nothing unlocked." "I bought it on my iPad, where is it on my iPhone?"

I've added in-app purchases and subscriptions to devotional audio, expert consulting and content apps. Here's what makes them reliable.

## StoreKit 2 made the basics much better

With StoreKit 2, products are fetched and purchased with async/await, and every transaction comes with a signed, verifiable result. The flow is:

1. Load products from the App Store, never hard-code prices.
2. Call purchase and wait for the result.
3. Only unlock if the transaction is verified.
4. Finish the transaction after the content is delivered.

## The cases that break revenue

→ Purchases that complete while the app isn't watching: "Ask to Buy" approvals, payment issues fixed later, renewals. Listen to Transaction.updates as soon as the app launches.
→ Pending purchases: show "waiting for approval", not an error.
→ Restore and multiple devices: entitlements should come from current transactions, so a new device unlocks automatically, with a restore button as a backup.
→ Refunds and expired subscriptions: content should lock again.
→ Not finishing transactions, which makes them come back every launch.

## Verify on the server for anything valuable

If purchases unlock server content, such as consultations or courses, the server should verify the transaction with Apple, ideally using App Store Server Notifications to hear about renewals and refunds. Never trust "the app says I paid".

## App Store review tips

→ Show the price and what the user gets, clearly, before they buy.
→ Subscriptions need clear terms and a working restore button.
→ Test with sandbox accounts and StoreKit testing in Xcode, including failures and refunds.

Monetization is a feature like any other: it needs tests, edge cases and honest UX.

Which part of in-app purchases has given you the most trouble?
