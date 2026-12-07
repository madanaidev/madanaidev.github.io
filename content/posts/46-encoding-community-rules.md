---
day: 46
slug: encoding-community-rules-the-4-gotra-check
title: Encoding real-world rules in software: the automatic 4-gotra check
summary: Tradition, written as code. How I designed the matrimony rule that checks four family lines, why it runs on the server, and how to test rules that people care deeply about.
tags: Full-Stack, Backend, Domain Modeling
hashtags: #DomainDrivenDesign #Backend #Python #SoftwareDesign #CommunityTech
poster: {"type":"code","kicker":"Domain rules","title":"Tradition, *written as code*","sub":"The matrimony rule runs on the server, the same for everyone.","accent":["#fbbf24","#f472b6"],"file":"matching.py","codeSize":24,"code":"def four_gotras(m: Member) -> set[str]:\n    return {m.gotra, m.mother_gotra,\n            m.paternal_grandmother_gotra,\n            m.maternal_grandmother_gotra}\n\ndef gotra_check(a: Member, b: Member) -> Result:\n    shared = four_gotras(a) & four_gotras(b)\n    if shared:\n        return Result.blocked(shared)\n    return Result.ok()"}
---
Some of the most important rules in software don't come from engineers. They come from people's lives.

In the matrimony feature of Kumawat Setu, the community app I architected, families follow a tradition: a match is avoided when the two families share a gotra across four family lines. Families used to check this by hand, asking relatives and comparing notes. Now the app does it automatically.

## How the rule works in code

1. Each member's profile holds four gotras: their own, their mother's, their paternal grandmother's and their maternal grandmother's.
2. For two profiles, the app compares the two sets.
3. If any gotra is shared, the match is blocked, and the app shows which one, so families understand why.
4. If none is shared, the match can be suggested.

## Why it runs on the server

→ Every version of the app applies exactly the same rule.
→ A user can't skip it by editing the app.
→ If the community refines the rule, it changes in one place, for everyone, instantly.

## Designing rules people care about

1. Talk to the people who live the rule. The details, such as which family lines count, came from community members, not assumptions.
2. Make the result explainable. "Blocked because both families share gotra X" builds trust; a silent rejection doesn't.
3. Handle missing data honestly. If someone doesn't know a grandmother's gotra, the app says the check is incomplete rather than pretending it passed.
4. Normalize the data. The same gotra spelled differently in English and Hindi must still match, so gotras come from a shared, bilingual list, not free text.
5. Test with real cases. Each rule has tests for clear matches, clear blocks, missing data and spelling variations.

## The bigger lesson

This is domain modelling: understanding a real-world rule well enough to write it down precisely. Payroll overtime, insurance eligibility and community traditions are the same engineering problem. The code is short; the understanding is the work.

What's the most interesting real-world rule you've had to put into code?
