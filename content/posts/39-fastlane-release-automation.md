---
day: 39
slug: release-automation-with-fastlane
title: From an afternoon of clicking to one command: iOS releases with Fastlane
summary: Manual releases are slow and error-prone. How I use Fastlane to build, sign, test and upload to TestFlight with one command, and the habits that keep it working.
tags: iOS, CI/CD, Fastlane
hashtags: #Fastlane #iOSDevelopment #CICD #DevOps #MobileDevOps
poster: {"type":"code","kicker":"Release automation","title":"Ship to TestFlight with *one command*","sub":"A Fastlane lane that builds, tests and uploads.","accent":["#3ddc9a","#8b8cff"],"file":"Fastfile","codeSize":24,"code":"lane :beta do\n  ensure_git_status_clean\n  match(type: \"appstore\", readonly: true)\n  run_tests(scheme: \"App\")\n  increment_build_number(\n    build_number: latest_testflight_build_number + 1)\n  build_app(scheme: \"App\")\n  upload_to_testflight(\n    skip_waiting_for_build_processing: true)\nend"}
---
Do you remember manual iOS releases? Bump the version, archive in Xcode, fight a signing error, export, upload, wait, and hope you picked the right scheme.

On the teams I lead, a release is one command: `fastlane beta`. Here's what goes into that.

## What the lane does

1. Makes sure there are no uncommitted changes, so what's released matches what's in Git.
2. Fetches the right signing certificates and profiles, read-only, using match. No more "it only builds on Ravi's Mac".
3. Runs the tests. A failing test stops the release.
4. Sets the next build number automatically from TestFlight.
5. Builds the app with the release configuration.
6. Uploads to TestFlight.

## Why it's worth the setup

→ Releases stop depending on one person who knows the steps.
→ Every build is made the same way, so "works on my machine" disappears.
→ Testers get builds more often, which means bugs are found earlier.
→ The same lane runs on CI, which I'll cover tomorrow.

## Habits that keep it working

→ Keep signing in match, stored encrypted, with read-only access on CI and developer machines.
→ Use App Store Connect API keys, not personal passwords with two-factor prompts that break automation.
→ Keep lanes small and composable: test, beta and release, each doing one job.
→ Version the Fastfile with the app, and review changes to it like code.
→ Generate screenshots and release notes with lanes too, especially for apps in many languages.

## The real benefit

Automation doesn't just save time. It removes fear. When releasing is easy and safe, teams release smaller changes more often, and smaller changes are easier to test and roll back.

How long does a release take on your team today?
