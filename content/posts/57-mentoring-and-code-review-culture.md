---
day: 57
slug: mentoring-engineers-through-code-review
title: Mentoring through code review: how I help engineers grow without slowing delivery
summary: Code review is the best mentoring tool a team already has. How I review, how I give feedback, and how I help developers become reviewers themselves.
tags: Leadership, Mentoring, Code Review
hashtags: #Mentoring #CodeReview #TechLeadership #EngineeringCulture #CareerGrowth
poster: {"type":"list","kicker":"Mentoring","title":"Review the code, *grow* the engineer","sub":"How I turn code review into mentoring.","accent":["#a78bfa","#f472b6"],"items":["Explain the why|A rule without a reason won't stick","Ask before telling|'What happens if this is nil?'","Label the weight|Must fix, should fix, or just a thought","Praise specifically|Name what was done well","Rotate reviewers|Juniors review seniors too"]}
---
Ten years ago, a senior developer left a comment on my code that I still remember: "This works. Can you see the case where it doesn't?"

He didn't tell me the answer. I found it, and I never wrote that bug again.

As a technical lead, I mentor engineers, review code and coordinate design, backend, DevOps and QA. Code review is my most important mentoring tool.

## How I review

1. Explain the why. "Use a protocol here" teaches nothing. "Use a protocol here, so we can test this without the network" teaches a principle.
2. Ask questions before giving answers. "What happens if this array is empty?" builds the habit of asking it yourself.
3. Label the weight of each comment. Must fix, should fix, or just a thought. Otherwise every comment feels like a blocker.
4. Be specific about good work. "Nice" is forgettable. "Splitting this into a view model made it easy to test" tells them what to repeat.
5. Review promptly. A pull request waiting two days teaches people to make huge pull requests.

## Small pull requests, on purpose

Small changes get better reviews and faster feedback. I encourage pull requests that do one thing and can be reviewed in 15 minutes.

## Growing reviewers, not just coders

→ Junior developers review senior developers' code too. They learn by reading good code and asking questions, and their questions often find real issues.
→ We agree on standards together and write them down, so reviews are about the code, not personal taste.
→ Automate the boring parts. Linters, CI and my reviewer agent handle formatting and obvious issues, so human reviews focus on design and understanding.

## Beyond reviews

→ Pairing on hard problems.
→ Letting people own a feature end to end, including the client demo.
→ Short write-ups after tricky bugs, shared with the team.

The best sign a team is growing: reviews start catching things I would have missed.

What's the most useful piece of feedback you've ever had on your code?
