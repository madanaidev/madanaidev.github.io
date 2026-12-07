---
day: 43
slug: code-documentation-developers-actually-read
title: Documentation developers actually read: doc comments, Jazzy and DocC
summary: Documentation that lives next to the code stays true. How I write doc comments, generate browsable docs with Jazzy and DocC, and decide what's worth documenting.
tags: iOS, Documentation, Engineering Culture
hashtags: #Documentation #iOSDevelopment #Swift #DeveloperExperience #CleanCode
poster: {"type":"code","kicker":"Developer experience","title":"Docs that live *next to the code*","sub":"Doc comments become browsable documentation.","accent":["#a78bfa","#22d3ee"],"file":"PayrollCalculator.swift","codeSize":23,"code":"/// Calculates overtime for one employee's week.\n///\n/// Hours above `weeklyLimit` are paid at\n/// `rate * overtimeMultiplier`.\n///\n/// - Parameters:\n///   - timesheet: Approved entries for the week.\n///   - rate: Hourly rate in the payroll currency.\n/// - Returns: Overtime pay, never negative.\nfunc overtimePay(for timesheet: Timesheet,\n                 rate: Decimal) -> Decimal"}
---
Most documentation is out of date the day after it's written, because it lives somewhere other than the code.

On teams I lead, the documentation that matters lives next to the code, and is generated from it.

## Doc comments for the "why" and the contract

A good doc comment says what a function promises, not how it works line by line:
→ What it does, in one sentence.
→ The rules that aren't obvious, like "hours above the weekly limit are paid at the overtime rate".
→ What each parameter means, including units and currency.
→ What it returns, and what it guarantees, such as "never negative".
→ What can go wrong.

## Generate browsable docs

→ Jazzy turns Swift and Objective-C doc comments into a website. I've used it with Fastlane, so docs are regenerated with each release.
→ DocC, Apple's own tool, builds documentation and tutorials into Xcode and can publish them as a static site.

Either way, the docs come from the code, so they can't drift far from it.

## What's worth documenting

1. Public APIs of shared modules and SDKs.
2. Business rules: payroll, pricing, permissions. The code shows what; the comment explains why.
3. Workarounds: "We do X because iOS version Y has bug Z." Future you will be grateful.
4. Architecture decisions, in short decision records: what we chose, the alternatives and why.

## What isn't

Comments that repeat the code, like "increments the counter". They add noise and go stale.

## READMEs still matter

Every repository I own starts with a README: what it is, how to run it, how to test it, and where to start reading. My open-source libraries include screenshots and copy-paste examples, because that's what developers read first.

Good documentation is a gift to the next developer, and that's usually you, six months later.

What's the best piece of documentation you've ever found in a codebase?
