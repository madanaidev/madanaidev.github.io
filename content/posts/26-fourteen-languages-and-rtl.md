---
day: 26
slug: one-ios-app-fourteen-languages-arabic-rtl
title: One iOS app, 14+ languages, including Arabic right-to-left: what I learned
summary: Localization is much more than translating strings. Lessons from shipping a marketplace in English, Arabic and 12+ more languages, plus Hindi and Spanish apps.
tags: iOS, Localization, UX
hashtags: #Localization #iOSDevelopment #RTL #Accessibility #UX
poster: {"type":"list","kicker":"Localization","title":"Translation is the *easy* part","sub":"What really goes into a 14-language app.","accent":["#fbbf24","#f472b6"],"items":["Leading and trailing, never left and right|So Arabic mirrors itself","Plurals by rules, not if-statements|Arabic has six plural forms","Text that grows|German and Hindi run longer","Format dates, numbers and money per locale|Never build them by hand","Test in every language|Screenshots per locale"]}
---
I've shipped iOS apps in English, Arabic, Spanish and Hindi, and led a marketplace app available in more than 14 languages.

The translations were the easy part. Here's what actually took the work.

## 1. Right-to-left is a layout, not a translation

In Arabic the whole interface mirrors: navigation goes the other way, back arrows point right, and lists align to the right.

→ Use leading and trailing constraints, never left and right. Auto Layout and SwiftUI then mirror automatically.
→ Mirror directional icons like arrows, but not everything: a play button, a clock or a logo stays as it is.
→ Test numbers and English brand names inside Arabic sentences, where directions mix.

## 2. Plurals need rules

"1 item, 2 items" works in English. Arabic has six plural forms. Use string catalogs with plural rules instead of if-statements in code.

## 3. Text grows

German and Hindi strings are often much longer than English. Buttons need room, labels need to wrap, and fixed widths break. Dynamic Type makes this even more important.

## 4. Never format by hand

Dates, times, numbers, currencies and names all differ by locale. Use the system formatters. "12/01" means a different day in different countries.

## 5. Content from the server

Product names, categories and notifications also need languages. Agree with the backend early: does the API return the user's language, or all languages?

## 6. Test like a user

→ Run the app in pseudo-languages and real languages, especially the longest and the right-to-left ones.
→ Capture screenshots in every locale. Automate it, or nobody will.
→ Ask a native speaker. Machine translation gets words right and tone wrong.

## Why it's worth it

A properly localized app doesn't feel translated. It feels like it was made for you. In markets where English isn't the first language, that's the difference between an app people try and one they keep.

Have you built an app in a right-to-left language? What surprised you most?
