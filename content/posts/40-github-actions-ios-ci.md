---
day: 40
slug: github-actions-ci-for-ios-apps
title: CI for iOS with GitHub Actions: every pull request built and tested
summary: A practical GitHub Actions setup for iOS: build and test on every pull request, cache dependencies, keep secrets safe and ship to TestFlight from main.
tags: iOS, CI/CD, GitHub Actions
hashtags: #GitHubActions #CICD #iOSDevelopment #DevOps #Xcode
poster: {"type":"code","kicker":"CI/CD","title":"Every pull request, *built and tested*","sub":"GitHub Actions for an iOS app.","accent":["#8b8cff","#22d3ee"],"file":".github/workflows/ios.yml","codeSize":23,"code":"on: [pull_request]\njobs:\n  test:\n    runs-on: macos-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/cache@v4\n        with:\n          path: ~/Library/Caches/org.swift.swiftpm\n          key: spm-${{ hashFiles('**/Package.resolved') }}\n      - run: bundle exec fastlane test"}
---
"It builds on my machine" isn't a quality gate.

On the projects I lead, every pull request is built and tested automatically before anyone reviews it. GitHub Actions makes that straightforward for iOS too.

## The setup

1. Trigger on every pull request. Reviewers only spend time on code that builds and passes tests.
2. Run on a macOS runner, since iOS builds need Xcode.
3. Pin the Xcode version, so a runner update doesn't change your build overnight.
4. Cache Swift Package Manager dependencies, keyed on Package.resolved. It saves minutes on every run.
5. Call the same Fastlane lane developers use, `fastlane test`. CI and local builds then behave the same.
6. Upload test results and failure screenshots as artifacts, so failures can be understood without re-running them locally.

## From main to TestFlight

A second workflow runs when code is merged to main: tests, then the beta lane uploads to TestFlight. Testers always have the latest build, and nobody has to remember to send it.

## Keep secrets safe

→ Store the App Store Connect API key and the match password as encrypted repository secrets.
→ Never print them in logs.
→ Give workflows only the permissions they need.
→ Be careful with workflows triggered by pull requests from forks: they shouldn't get your secrets.

## Make CI fast, or people will ignore it

→ Run unit tests on every PR, and the slower UI test suite on main or nightly.
→ Split long suites across jobs.
→ Fail fast on lint and build errors before running tests.

## What it changed

Code review conversations moved from "does this even compile?" to "is this the right design?", which is where human reviewers add value. My open-source plugin runs its 670+ regression tests on GitHub Actions on every push for the same reason.

What's the one check you'd never merge without?
