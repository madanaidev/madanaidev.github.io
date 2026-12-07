---
day: 50
slug: building-a-next-morning-grocery-delivery-platform
title: Order by 11 PM, delivered next morning: building a fresh produce delivery platform
summary: As full-stack architect of VegFrooto, I designed ordering from local stores, a nightly cut-off, Razorpay and cash payments, VegCoins rewards and rider tracking in one app.
tags: Full-Stack, E-commerce, Architecture
hashtags: #Ecommerce #FullStack #Logistics #Razorpay #StartupTech
poster: {"type":"flow","kicker":"Full-stack architecture","title":"Order tonight, *fresh* tomorrow morning","sub":"VegFrooto: local stores, one nightly cut-off.","accent":["#3ddc9a","#fbbf24"],"items":["Order by 11 PM|Fruit and vegetables from local stores","Pay online or on delivery|Razorpay or cash","Nightly batching|Orders grouped per store and route","Riders deliver in the morning|Same app, rider mode","Track and earn|Order status and VegCoins rewards"]}
---
Fresh produce is a hard thing to sell online. It spoils, prices change daily, and customers want it in the morning, before they cook.

I'm the full-stack architect of VegFrooto, a platform for fresh fruit and vegetables from local stores. Customers order by 11 PM and get it the next morning. It's on Google Play, with a website too.

## Why a nightly cut-off

Instant delivery for groceries is expensive: riders make many small trips, and stores keep stock waiting. A next-morning model with a clear cut-off lets the system:

→ Batch orders per store overnight, so stores pick everything in one go.
→ Plan rider routes in advance, so one trip covers many homes.
→ Buy closer to actual demand, which means less waste.

The 11 PM cut-off is a business decision that simplified a lot of engineering.

## The pieces

1. Catalogue and prices from local stores, updated as prices change.
2. Ordering with the cut-off enforced on the server, using server time, not the phone's clock.
3. Payments through Razorpay or cash on delivery, with orders confirmed only after payment succeeds or cash is chosen.
4. VegCoins, a rewards system that brings customers back.
5. Order tracking from placed to packed to delivered.
6. A rider mode in the same app, so riders see their route and mark deliveries.

## Design choices I'd make again

→ One app with roles for customers and riders, sharing code and releases.
→ Order status as an explicit state machine, so the customer, store and rider always agree.
→ Payments verified on the server through Razorpay's confirmation, never trusting the app alone.
→ Rewards as a ledger of entries, not a single balance number, so every coin can be explained.

## The lesson

The best architecture decisions often aren't technical. Choosing "next morning" over "in 10 minutes" shaped the whole system, and made it workable for local stores.

What's a business decision that made your system dramatically simpler?
