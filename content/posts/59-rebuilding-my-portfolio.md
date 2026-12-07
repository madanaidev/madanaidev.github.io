---
day: 59
slug: rebuilding-my-portfolio-with-a-living-portrait
title: I rebuilt my portfolio: a living portrait that speaks in my own voice
summary: How I turned one photo into an animated portrait with WebGL, gave it my recorded voice with lip sync, and built a blog that publishes itself every day.
tags: Web, Creative Coding, Portfolio
hashtags: #WebGL #FrontendDevelopment #Portfolio #CreativeCoding #WebDevelopment
poster: {"type":"stats","kicker":"Creative coding","title":"One photo, a *living* portrait","sub":"WebGL, my own voice and a self-publishing blog.","accent":["#8b8cff","#f472b6"],"stats":[["1","Photo, warped live by a WebGL shader"],["27","Projects, client names kept private"],["60","Days of posts, published automatically"],["0","Frameworks: plain HTML, CSS and JS"]]}
---
A portfolio is the first project a recruiter sees. Mine was a list of links. So I rebuilt it as something you'd remember.

## A portrait that comes alive

The hero of madanaidev.github.io is my own photo, but it moves.

→ A WebGL fragment shader warps the photo on a grid, so the head turns towards your mouse, breathes, smiles and talks.
→ The sunglasses lift onto my head when the portrait wakes up, revealing drawn eyes that blink and follow you.
→ At rest, it fades back to the original photo, so the real me is always one second away.

Getting the details right took the most time: the lips mustn't tear when the mouth opens, the glasses need the exact aviator shape with arms to the ears, and nothing should look patchy on any GPU.

## In my own voice

I recorded short clips, and the portrait speaks them. The Web Audio API measures the loudness of the recording frame by frame, and the mouth opens and closes with my actual voice. Rest your mouse on a section and it tells you what that section is about. Scroll away and a small face in the corner keeps talking. And yes, there's a mute button.

## A blog that publishes itself

The posts you're reading come from simple Markdown files. A small Python script builds the blog pages, RSS feed and sitemap. A GitHub Action runs every evening and publishes only the posts whose day has come, at the same time they go out on LinkedIn. Every poster is rendered from HTML with Playwright.

## What I kept simple on purpose

→ No frameworks: plain HTML, CSS and JavaScript, hosted free on GitHub Pages.
→ Fast on phones, with motion reduced for people who prefer less animation.
→ 27 projects presented by category, because client NDAs mean I don't publish client app names.

## Why bother

Because it shows, in one minute, what a CV can't: that I care about details, can work across graphics, audio, front end, back end and automation, and finish what I start.

Visit it, say hello to the portrait, and tell me what you think. What would you add to it?
