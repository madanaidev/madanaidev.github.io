---
day: 31
slug: building-a-multilingual-marketplace-app
title: Buy, sell, rent and book: lessons from a multilingual marketplace app
summary: A marketplace for goods, vehicles, property and services in 14+ languages: how chat, support, referrals and media storage fit together, and what I'd do the same again.
tags: iOS, Marketplace, Architecture
hashtags: #Marketplace #iOSDevelopment #Ecommerce #MobileApps #ProductEngineering
poster: {"type":"grid","kicker":"Marketplace","title":"One app to buy, sell, rent *and book*","sub":"In English, Arabic and 12+ more languages.","accent":["#fb923c","#22d3ee"],"items":["Goods · vehicles · property|Buy, sell or rent","Services|Hourly, daily, fixed or on demand","PubNub chat|Buyers talk to sellers","Zendesk|In-app customer support","Branch.io|Referral links that survive installs","Amazon S3|Photos and media at scale"]}
---
A marketplace is really several apps sharing one login.

I led iOS delivery for a marketplace where people buy, sell or rent goods, vehicles and property, and book services hourly, daily, at a fixed price or on demand. It runs in English, Arabic and more than 12 other languages, with ratings for products, clients and sellers.

## The building blocks

→ Listings that adapt to the category. A car needs mileage and year; a flat needs rooms and area; a service needs availability. We designed listings around category-specific fields instead of one giant form.
→ Booking models for services: hourly, daily, fixed and on demand each need different calendars and pricing.
→ PubNub chat so buyers and sellers can talk before they commit.
→ Zendesk for in-app support, so users get help without leaving the app.
→ Branch.io referral links that keep working through the App Store install, so the inviter gets credit.
→ Amazon S3 for photos and media, with the app uploading directly and the API storing only references.
→ Ratings in three directions: products, clients and sellers. Trust is the real product of a marketplace.

## Lessons

1. Design for the long tail of categories. Hard-coding each category doesn't scale; configuration from the server does.
2. Make posting a listing effortless. A marketplace dies without supply.
3. Upload images in the background, resized on the device first, with progress. Big photo uploads on mobile networks are the top cause of abandoned listings.
4. Localize everything, including categories, notifications and server error messages, not just the app's labels. Right-to-left Arabic must feel native.
5. Plan moderation and reporting from day one.

## What I'd do the same again

Using proven services for chat, support, referrals and storage. It let a small team spend its time on what made the marketplace different, instead of rebuilding infrastructure.

Have you built a marketplace? Which side was harder to grow, buyers or sellers?
