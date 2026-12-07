---
day: 30
slug: building-telehealth-physiotherapy-patient-and-therapist-apps
title: Building a telehealth physiotherapy platform: two apps, one admin, one goal
summary: Lessons from leading a telehealth physiotherapy project that became Project of the Quarter: a patient app, a therapist app, an admin matching workflow and real-time chat.
tags: iOS, Healthcare, Architecture
hashtags: #HealthTech #Telehealth #iOSDevelopment #Physiotherapy #ProductDevelopment
poster: {"type":"flow","kicker":"Healthcare","title":"Two apps, one admin, *better recovery*","sub":"A telehealth physiotherapy platform. Project of the Quarter.","accent":["#3ddc9a","#60a5fa"],"items":["Patient signs up|Answers a compatibility questionnaire","Admin assigns a therapist|Matched on needs and availability","Therapist plans care|Assigns an exercise schedule","Daily check-ins|Real-time chat and progress","Better outcomes|Patients stay on their plan"]}
---
Physiotherapy only works if patients do their exercises between sessions. Most don't.

One of the projects I'm proudest of is a telehealth physiotherapy platform that tackles exactly that. I led the iOS architecture and delivery, and it was named Project of the Quarter at Matellio in Q2 2022-23.

## The shape of the product

→ A patient app: patients answer a compatibility questionnaire, see their exercise schedule and chat with their therapist.
→ A therapist app: therapists manage their patients, assign exercise schedules and respond in real time.
→ An admin workflow: an admin reviews questionnaires and assigns each patient to a suitable therapist.

## Why two apps instead of one

We considered one app with two modes. We chose separate patient and therapist apps because:

1. The audiences are completely different. Patients need simplicity and encouragement; therapists need efficiency across many patients.
2. Releases are independent. We could improve the therapist tools without touching the app patients rely on daily.
3. Permissions are cleaner. Each app only contains the features its users are allowed to see.

Shared business rules and API clients lived in common code, so the two apps never disagreed about the data.

## What made it work

→ Real-time chat over WebSockets, so a patient's question about pain during an exercise got answered while it mattered.
→ The questionnaire as the first step. Good matching made everything after it easier.
→ Exercise schedules patients could actually follow: clear, short and on a timetable.

## Healthcare-specific lessons

→ Privacy first: health data needs strict access control, minimal data on the device and careful push notifications that don't reveal medical details on the lock screen.
→ Clinicians are busy. Every extra tap in the therapist app costs care time.
→ Clear language beats medical jargon in the patient app.

The award was for the team. What I remember most is the feedback that patients were sticking to their plans.

Have you worked on a healthcare app? What was different from other projects?
