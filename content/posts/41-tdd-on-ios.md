---
day: 41
slug: test-driven-development-for-ios-view-models
title: Test-driven development on iOS: start with the view model
summary: TDD sounds slow until you try it where it fits. How I write tests first for view models and business rules on iOS, with fakes instead of the network.
tags: iOS, Testing, TDD
hashtags: #TDD #UnitTesting #iOSDevelopment #XCTest #SwiftTesting
poster: {"type":"code","kicker":"Testing","title":"Write the test *first*","sub":"A failing test for the behaviour you want, then the code.","accent":["#f472b6","#3ddc9a"],"file":"LoginViewModelTests.swift","codeSize":23,"code":"@MainActor\nfunc test_loginDisabled_untilEmailIsValid() {\n    let vm = LoginViewModel(auth: FakeAuth())\n\n    vm.email = \"madan@\"\n    XCTAssertFalse(vm.canLogIn)\n\n    vm.email = \"madan@example.com\"\n    vm.password = \"secret123\"\n    XCTAssertTrue(vm.canLogIn)\n}"}
---
Many iOS developers try test-driven development once, on a view controller full of UIKit code, and give up.

That's the wrong place to start. Start with the view model.

## Red, green, refactor

1. Red: write a test for one behaviour you want, and watch it fail.
2. Green: write the simplest code that makes it pass.
3. Refactor: clean up, with the test protecting you.

The test on the poster comes straight from an acceptance criterion: "Log in stays disabled until the email is valid." Write it first, and the view model's design follows from it.

## Why view models are the sweet spot

→ They hold the screen's state and rules, which is where the bugs are.
→ They don't need a simulator or a UI, so tests run in milliseconds.
→ With services behind protocols, a fake replaces the network, so tests are fast and never flaky.

## What I test first

→ Validation rules: email formats, required fields, limits.
→ State changes: loading, loaded, empty, failed.
→ Business rules: prices, discounts, quotas, overtime calculations.
→ Error handling: what the user sees when the network fails.

## Where TDD helps most

→ Bugs: write a failing test that reproduces the bug before fixing it. It can never come back unnoticed.
→ Tricky logic: dates, money and permissions.
→ Refactoring old code: tests first, then change with confidence.

## Where I'm pragmatic

UI layout is better checked with a few UI tests and snapshot or design comparisons than with test-first unit tests. And for a quick prototype, I don't TDD. I add tests once it becomes real.

## The real benefit

TDD isn't about coverage numbers. It forces small, testable designs, and it gives you a precise definition of "done" before you start. That's also why my AI agents write tests from acceptance criteria before the code.

Do you write tests first, after, or "when there's time"?
