---
day: 51
slug: payments-in-mobile-apps-razorpay-and-stripe
title: Payments in mobile apps: lessons from Razorpay and Stripe integrations
summary: Taking money is where bugs cost the most. The payment flow I trust, why the server must confirm every payment, and how to handle the failures that happen in real life.
tags: Payments, Backend, Security
hashtags: #Payments #FinTech #Razorpay #Stripe #BackendEngineering
poster: {"type":"flow","kicker":"Payments","title":"The app asks, the *server* confirms","sub":"A payment flow that survives real networks.","accent":["#8b8cff","#3ddc9a"],"items":["Server creates the order|Amount decided on the server","App opens the checkout|Razorpay or Stripe SDK","User pays|Card, UPI, wallet or netbanking","Server verifies|Signature check or webhook","Order confirmed|Only after verification"]}
---
In most features, a bug annoys a user. In payments, a bug either loses money or takes money it shouldn't.

I've integrated Razorpay and Stripe in delivery, marketplace and e-commerce apps. Here's the flow I trust.

## 1. The server decides the amount

The app never sends "charge ₹450". It sends "I want to pay for order 123". The server calculates the total from its own prices, creates a payment order with the provider, and returns its ID. Otherwise a modified app could pay ₹1 for anything.

## 2. The app runs the checkout

The provider's SDK handles card details, UPI, wallets and authentication like OTPs. Card data never touches your servers, which keeps you out of most compliance scope.

## 3. The server verifies

When the app says "payment succeeded", the server checks it: a signature verification for Razorpay, or the payment status from Stripe. Better still, listen to the provider's webhooks, which arrive even if the app crashes after paying.

## 4. Only then is the order confirmed

## The real-life failures to design for

→ Paid, but the app closed before getting the result. The webhook confirms the order anyway.
→ The user taps "Pay" twice. Idempotency keys make sure they're charged once.
→ The payment is pending, as with some bank transfers and UPI. Show "processing", not "failed".
→ A refund or a dispute days later. Order status must handle it.
→ Webhooks arrive twice or out of order. Process each event once, by its ID.

## UX that builds trust

→ Show the final amount, with every fee, before the user pays.
→ Offer the payment methods your users actually use: in India, UPI and cash on delivery matter as much as cards.
→ After payment, show a clear receipt and send it by email or notification.

## And for digital goods

Remember that apps selling digital content on iOS must use Apple's in-app purchase, as I covered on Day 32. Razorpay and Stripe are for physical goods and services.

What's the strangest payment bug you've had to track down?
