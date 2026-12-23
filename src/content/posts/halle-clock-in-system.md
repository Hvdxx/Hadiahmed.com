---
title: HALLE Clock-In System
date: 2026-12-01
type: project
summary: A cloud clock-in system on AWS, built with a five-person team for MIS 3371.
draft: true
---
For MIS 3371 (Transaction Processing) at the University of Houston, my team of five built HALLE, a clock-in system that runs in the cloud on AWS.

When someone clocks in, the system checks it against our business rules and either accepts it, flags it for a second look, or rejects it. We delivered it as a live site and walked through it in a demo.

## What I worked on

- **The clock-in form.** I built it in HTML and CSS, with JavaScript that checks what's entered and shows a clear error message when something is wrong.
- **Saving clock-ins.** I connected AWS Lambda to DynamoDB so every clock-in is stored, and a second clock-in on the same day gets blocked.
- **A test database.** I set up an in-memory database so we could try the rules without touching the real data.

## How it fits together

- **Amplify** hosts the website.
- **Lambda** runs the checks on each clock-in.
- **DynamoDB** stores every clock-in.
