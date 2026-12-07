---
day: 54
slug: deploying-mobile-backends-on-aws-with-docker
title: Deploying a mobile backend on AWS with Docker, without overengineering it
summary: EC2, S3, Route 53, load balancers and Docker: a simple, reliable setup for app backends, and what I add only when it's actually needed.
tags: Cloud, AWS, DevOps
hashtags: #AWS #Docker #DevOps #CloudComputing #BackendEngineering
poster: {"type":"flow","kicker":"Cloud & DevOps","title":"A backend that's *boring* in the best way","sub":"AWS + Docker for mobile app backends.","accent":["#fbbf24","#60a5fa"],"items":["Route 53|Your domain points to the load balancer","Load balancer (ELB)|HTTPS, health checks, more than one server","EC2 + Docker|The same container from laptop to production","Managed database|Backups you don't have to remember","S3|Photos and files, uploaded directly by the app"]}
---
The best backend infrastructure is boring. It runs, it recovers, and nobody thinks about it.

For app backends I've used AWS services, including EC2, S3, Route 53 and Elastic Load Balancing, with Docker. Here's the setup I start with, and what I add only when it's needed.

## The starting setup

1. Docker for the app. The same container runs on a laptop, in CI and in production, so "it works on my machine" disappears.
2. EC2 instances running the containers, at least two, so one can fail or be updated without downtime.
3. A load balancer in front: it terminates HTTPS, checks each server's health and stops sending traffic to a broken one.
4. Route 53 for DNS, pointing the API's domain at the load balancer.
5. A managed database with automatic backups. Running your own database is a job; most teams don't need that job.
6. S3 for photos and files. The app uploads directly using short-lived signed URLs, and the API stores only the reference. Your servers never carry large uploads.

## Habits that keep it boring

→ Secrets in a secrets manager or environment configuration, never in the image or the repository.
→ Health check endpoints that test what matters, like the database connection.
→ Logs and metrics in one place, with request IDs to trace a bug report from the app.
→ Deployments from CI, not from someone's laptop.
→ Tested restores. A backup you've never restored is a hope, not a backup.

## What I add only when needed

→ Auto-scaling, when traffic actually varies a lot.
→ A CDN, when users are far from the servers or content is heavy.
→ Queues and workers, when tasks like notifications, image processing or AI jobs shouldn't slow down requests.
→ Containers on a managed orchestration service, when there are many services to run.

## The principle

Start simple, measure, and add complexity only when a real problem asks for it. Overengineered infrastructure fails in more interesting ways, at 3 AM.

What's the simplest setup you've run in production that just worked?
