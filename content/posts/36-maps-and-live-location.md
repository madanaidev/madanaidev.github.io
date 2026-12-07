---
day: 36
slug: maps-and-live-location-in-ride-hailing-apps
title: Live location in ride-hailing apps: what it takes to show a moving car smoothly
summary: Lessons from building rider and driver taxi apps: location updates, smooth car animation, battery use, and the trip state machine that holds it together.
tags: iOS, Maps, Real-time
hashtags: #MapKit #CoreLocation #iOSDevelopment #RealTime #RideHailing
poster: {"type":"flow","kicker":"Maps & location","title":"A moving car, *smooth* on every screen","sub":"Rider and driver apps for ride-hailing.","accent":["#fbbf24","#22d3ee"],"items":["Driver app sends location|Every few seconds while on a trip","Server relays in real time|Only to the matched rider","Rider app interpolates|Smooth movement between updates","Trip state machine|Requested → accepted → arriving → on trip → done","Battery-aware|Less often when idle"]}
---
In a ride-hailing app, the map is the product. If the car jumps around, freezes or points the wrong way, riders lose trust immediately.

I built a pair of taxi apps, one for riders and one for drivers, as contract work. Both went live on the App Store. Here's what made the map feel right.

## The driver app: a good location source

→ Use the accuracy you actually need. Turn-by-turn needs high accuracy while on a trip; an idle driver waiting for work doesn't.
→ Send updates on a schedule and when the position changes meaningfully, not on every GPS tick.
→ Keep sending when the app is in the background during a trip, which needs the right permission and background mode, explained clearly to drivers.

## The server: relay, don't broadcast

Each location update goes only to the rider matched with that driver, over a real-time channel. Nearby available cars for the map can be updated less often and with less precision.

## The rider app: smooth between updates

Updates arrive every few seconds. Moving the car marker straight to each new point looks jumpy. Instead:

1. Animate the marker from the old position to the new one over the update interval.
2. Rotate it to face the direction of travel, using the bearing between the points.
3. Ignore obviously wrong fixes, like a jump of a kilometre in two seconds.

## The trip state machine

Everything depends on a clear set of trip states: requested, accepted, arriving, arrived, on trip, completed, cancelled. Both apps and the server must agree on the current state, and every transition is explicit. Most "weird" bugs I fixed were really two parts of the system disagreeing about state.

## Battery and trust

→ Track only while it's needed, and say so in the app.
→ Stop background updates the moment the trip ends.

The same lessons apply to delivery tracking, field service and any app where something moves on a map.

What's the best real-time map experience you've used in an app?
