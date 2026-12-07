---
day: 9
slug: tracing-every-ui-element-to-its-figma-source
title: Design fidelity starts with tracing every UI element to its Figma source
summary: Why my agent binds each screen region to a Figma node before writing code, and how that turns "looks a bit off" into a checkable list.
tags: AI Agents, Figma, iOS, Design
hashtags: #Figma #UIDesign #iOSDevelopment #AIAgents #DesignSystems
poster: {"type":"code","kicker":"Design to code","title":"Every pixel needs a *source*","sub":"How the agent binds each UI region to its Figma node.","accent":["#f472b6","#fb923c"],"file":"design-model.json","codeSize":24,"code":"{\n  \"screen\": \"ProductDetail\",\n  \"regions\": [\n    { \"id\": \"hero_image\",\n      \"figmaNode\": \"214:1187\",\n      \"kind\": \"image\", \"fullBleed\": true },\n    { \"id\": \"size_selector\",\n      \"figmaNode\": \"214:1203\",\n      \"kind\": \"segmented\",\n      \"options\": [\"500 g\", \"1 kg\"] },\n    { \"id\": \"qty_stepper\",\n      \"figmaNode\": \"214:1219\",\n      \"kind\": \"stepper\", \"min\": 1 }\n  ]\n}"}
---
"It looks a bit off" is the most expensive sentence in mobile development.

Nobody can test it, nobody can estimate it, and the fix-review-fix loop between design and development can eat days.

In my open-source Mobile ADLC plugin, the agent doesn't start with code. It starts by tracing the design.

## What design source tracing means

For every screen, the agent builds a design model: a list of regions, and for each one, the Figma node it comes from. For example, on a product screen:

→ the full-bleed hero photo,
→ the serif headline,
→ the image slider with page dots,
→ the size selector,
→ the quantity stepper,
→ the nutrition card.

Each region gets an ID, a kind (image, text, button, stepper…), its properties and the exact Figma node ID. Colours, fonts and spacing come from the file's design tokens, not from eyeballing a screenshot.

## Why it pays off later

1. Requirements become specific. "Selecting 1 kg updates the price to $9.00" can be traced to the size selector node.
2. Nothing gets silently dropped. If a region has no implementation, the trace shows it.
3. Visual checks get a target. After the build, the running app is captured on a simulator and compared with the design at the same viewport, region by region.
4. Changes are traceable. When the designer edits a node, you know exactly which code and tests it affects.

## What it can't do

Fonts are never included in a Figma export, so you add the font files yourself. And plain image or icon folders aren't enough: the agent needs the structured node tree to understand layout. When something is missing, it says so instead of guessing.

## The bigger idea

Traceability isn't bureaucracy. It's how you turn subjective feedback into a checklist. That works with or without AI.

Designers and developers: what causes the most back-and-forth on your team?
