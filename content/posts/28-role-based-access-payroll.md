---
day: 28
slug: role-based-access-in-a-payroll-and-workforce-app
title: Directors, HR, managers and employees: designing role-based access in a payroll app
summary: Lessons from leading a payroll and workforce app: weekly timesheets, clock-in with location, expenses and leave, and an access model where every role sees exactly what it should.
tags: iOS, Security, Architecture
hashtags: #RBAC #AppSecurity #iOSDevelopment #HRTech #SoftwareArchitecture
poster: {"type":"grid","kicker":"App security","title":"Every role sees *exactly* what it should","sub":"Role-based access in a payroll and workforce app.","accent":["#8b8cff","#fbbf24"],"items":["Director|Company-wide reports and approvals","HR|People, leave quotas and payroll","Project manager|Their projects' timesheets","Employee|Own clock-in, hours and expenses","Server enforces|Never trust the app's menu","Audit trail|Who changed what, and when"]}
---
In most apps, a bug shows someone the wrong screen. In a payroll app, a bug shows someone a colleague's salary.

I was the senior iOS developer on a payroll and workforce management app for directors, HR, project managers and employees. Weekly timesheets by project, task and location; clock-in; expenses; leave quotas; overtime; and charts for each role. Access control was the design decision everything else depended on.

## The roles

→ Directors see company-wide reports and give final approvals.
→ HR manages people, leave quotas and payroll data.
→ Project managers see and approve timesheets for their own projects only.
→ Employees see their own clock-ins, hours, expenses and leave.

## Rules I'd use again

1. The server enforces access. The app hides menus a role can't use, but every API checks permissions again. Hiding a button is a UX feature, not security.
2. Permissions, not role names, in code. The app asks "can this user approve timesheets for project X?", not "is this user a manager?". Roles change; permission checks don't.
3. Scope by data, not just by screen. A manager may open the timesheet screen, but only for their projects. The API filters the data, not the app.
4. Least privilege by default. A new role starts with nothing and gets permissions added.
5. Everything sensitive is audited: who approved, edited or exported what, and when.

## Dashboards per role

Each role gets the charts it needs: employees see their week, managers see project hours and overtime, directors see trends. Same data, different views, so nobody wades through information that isn't theirs.

## Location, carefully

Clock-in with location answers "was this person on site?". But location is personal data: ask only when clocking in, explain why, and never track in the background without a clear reason. I'll go deeper on that tomorrow.

## The lesson

Access control can't be added at the end. Design it with the data model, test it like a feature, with tests for each role, and review it whenever a new screen is added.

How do you test role-based access in your apps?
