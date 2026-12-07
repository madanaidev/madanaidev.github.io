---
day: 55
slug: security-basics-every-app-developer-needs
title: Security basics every mobile and backend developer should own
summary: What my Cisco Network Security and CyberOps training changed about how I build apps: tokens, storage, transport, input and the attacks that actually happen.
tags: Security, iOS, Backend
hashtags: #AppSecurity #CyberSecurity #iOSDevelopment #OWASP #SecureCoding
poster: {"type":"list","kicker":"Security","title":"Security is *every* developer's job","sub":"The basics I check on every app.","accent":["#f472b6","#fbbf24"],"items":["Secrets in the Keychain|Never in UserDefaults or the bundle","HTTPS everywhere|Plus pinning where the risk is high","Short-lived tokens|Refresh, revoke, expire","Validate on the server|The app can be modified","Log events, never secrets|Useful logs without leaks"]}
---
For years I thought security was someone else's job. Then I studied for Cisco's Network Security and CyberOps Associate badges, and saw what attacks look like from the other side.

It changed how I build apps. Here are the basics I now check on every project.

## On the device

→ Secrets and tokens go in the Keychain. Never in UserDefaults, plain files or the app bundle.
→ No API keys for powerful services inside the app. Anything shipped in an app can be extracted. Put those calls behind your own server.
→ Sensitive screens can be hidden in the app switcher snapshot, and sensitive data cleared on logout.
→ Jailbreak and tampering checks raise the cost of attacks, but never rely on them alone.

## In transit

→ HTTPS everywhere, which App Transport Security enforces by default. Don't add exceptions casually.
→ Certificate pinning for high-risk apps, such as banking or health, with a plan to rotate certificates without breaking old app versions.

## On the server

→ Never trust the app. A modified app can send anything. Validate every input, check every permission, and calculate prices and totals on the server.
→ Short-lived access tokens with refresh tokens, and the ability to revoke sessions.
→ Rate limits on login, OTP and password reset endpoints.
→ Parameterized queries, always. String-built SQL is still one of the most common vulnerabilities.

## In your process

→ Secrets out of Git. Scan repositories for them, and rotate anything that leaked.
→ Dependencies updated and checked for known vulnerabilities.
→ Logs that record events, not passwords, tokens or personal data.
→ Security in code review. My reviewer agent flags secrets and risky patterns before human review even starts.

## The mindset shift

The CyberOps material taught me to think like an attacker for five minutes before shipping: what's the easiest way to abuse this feature? That one question has caught more problems than any tool.

What's one security habit you think every developer should have?
