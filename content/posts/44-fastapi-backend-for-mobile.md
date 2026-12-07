---
day: 44
slug: designing-a-fastapi-backend-for-mobile-apps
title: Designing a FastAPI backend for mobile apps, from an iOS developer's point of view
summary: Why I use Python and FastAPI for mobile backends: typed models, automatic OpenAPI contracts, async endpoints, and the API design choices that make apps faster.
tags: Backend, Python, FastAPI
hashtags: #FastAPI #Python #BackendDevelopment #API #FullStack
poster: {"type":"code","kicker":"Full-stack","title":"An API the app can *trust*","sub":"Typed models in, typed models out, documented for free.","accent":["#3ddc9a","#fbbf24"],"file":"orders.py","codeSize":23,"code":"class OrderOut(BaseModel):\n    id: int\n    status: Literal[\"placed\", \"packed\", \"delivered\"]\n    total: Decimal\n    deliver_on: date\n\n@router.get(\"/orders\", response_model=list[OrderOut])\nasync def my_orders(user: User = Depends(current_user),\n                    since: datetime | None = None):\n    return await orders.for_user(user.id, since)"}
---
After years of consuming APIs as an iOS developer, I started building them. I knew exactly what I wanted from a backend, because I'd suffered every API that didn't have it.

For recent full-stack projects, including a community app and a delivery platform, I've used Python with FastAPI.

## Why FastAPI

→ Typed models with Pydantic. Requests are validated automatically, and bad input gets a clear error instead of a crash.
→ An OpenAPI contract for free. The API documents itself, and mobile developers can generate client code or read the exact shape of every response.
→ Async endpoints, which handle many waiting requests efficiently.
→ Dependency injection for things like the current user or a database session, which keeps endpoints short and testable.

## API design choices that make apps faster

1. Design endpoints for screens, not tables. If a screen needs orders with their items and status, return that in one call, not five.
2. Paginate everything that can grow.
3. Support "changes since", like the since parameter on the poster, so apps can sync incrementally and work offline.
4. Use stable, explicit enums for status values, and never change their meaning.
5. Make writes idempotent with a client-generated ID, so a retry on a bad network doesn't create duplicates.
6. Return errors the app can act on: a code for the app and a message a user can understand.

## Things I set up on day one

→ Authentication with short-lived access tokens and refresh tokens.
→ API versioning, because old app versions stay installed for months.
→ Request logging with IDs, so a bug report from a phone can be traced on the server.
→ Automated tests for every endpoint, run in CI.

## The full-stack advantage

Owning both sides means I can make trade-offs well: some logic belongs on the server so every app version gets it; some belongs on the device so it works offline.

Mobile developers: what's the one thing you wish every backend API did?
