---
day: 29
slug: location-based-clock-in-and-geofencing-on-ios
title: Location-based clock-in and geofencing on iOS, without draining batteries or trust
summary: How I use Core Location for clock-in and geofencing: the right accuracy, region monitoring, honest permission prompts and the limits to plan around.
tags: iOS, Core Location, Privacy
hashtags: #CoreLocation #iOSDevelopment #Privacy #Geofencing #Swift
poster: {"type":"code","kicker":"Core Location","title":"Know *where*, only when it matters","sub":"Region monitoring for a work site.","accent":["#3ddc9a","#fbbf24"],"file":"SiteMonitor.swift","codeSize":22,"code":"let site = CLCircularRegion(\n    center: CLLocationCoordinate2D(\n        latitude: 26.9124, longitude: 75.7873),\n    radius: 150,               // metres\n    identifier: \"site-jaipur-01\")\nsite.notifyOnEntry = true\nsite.notifyOnExit = true\n\nmanager.requestWhenInUseAuthorization()\nmanager.startMonitoring(for: site)\n// didEnterRegion → suggest clock-in"}
---
Location features can make an app feel magical, or make users uninstall it.

I've used Core Location for clock-in in a workforce app, geofencing in a security app, and live tracking in ride-hailing apps. Here's what I've learned about doing it well.

## Clock-in: one accurate fix, at the right moment

For clock-in you don't need tracking. You need one reliable location when the employee taps "Clock in".

→ Ask for "when in use" permission, at the moment it's needed, with a clear reason.
→ Request a single location with suitable accuracy, and check how accurate the fix actually is before trusting it.
→ Store the location with the clock-in record, and show the user what was saved.

## Geofencing: let iOS do the watching

Region monitoring lets iOS tell your app when the device enters or leaves an area, such as a work site, even when the app isn't running. iOS does the work efficiently, so you don't burn battery polling GPS.

Things to plan around:
→ An app can monitor a limited number of regions at once (20), so monitor the nearest sites and swap them as the user moves.
→ Very small radiuses are unreliable; around 100 to 200 metres works better.
→ Entry and exit events can arrive late. Use them to suggest an action, like "Looks like you've arrived. Clock in?", rather than as legal proof.
→ Background region monitoring needs "always" permission, which users rightly think hard about.

## Trust is a feature

1. Explain exactly why you need location, in the app, before the system prompt.
2. Use the least precise option that works. Approximate location is enough for many features.
3. Never track silently. If something runs in the background, say so in the UI.
4. Keep location data only as long as it's needed.

## The test that matters

Walk around. Simulators and simulated routes are useful, but real GPS in a building, a basement or a moving car behaves very differently.

What location feature have you built that users loved, or hated?
