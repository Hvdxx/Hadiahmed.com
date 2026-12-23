---
title: HALLE Clock-In System
date: 2026-12-01
type: project
summary: A cloud clock-in system on AWS, built with a five-person team for MIS 3371.
image: ../../assets/images/halle-site.webp
imageAlt: The HALLE Clock-In website, with a dark green header that says Clock In and the employee clock-in form below it
draft: true
---
For MIS 3371 (Transaction Processing) at the University of Houston, my team of five built HALLE, a clock-in system that runs in the cloud on AWS. You can [try the live site here](https://main.d1fd7oulthz7lt.amplifyapp.com/).

When someone clocks in, the system checks it against our business rules and either accepts it, flags it for a second look, or rejects it. We delivered it as a live site and walked through it in a demo.

## What I worked on

**The clock-in form.** I built it in HTML and CSS, with JavaScript that checks everything before it's sent. An employee ID has to look like EMP-12345, the department and shift start are required, and the clock-in time fills itself in. If anything is off, the form says exactly what to fix.

![The clock-in form after a bad submission: red messages under the employee ID, department and shift start fields, and a note to fix the errors and try again](../../assets/images/halle-form-errors.webp)

**Saving clock-ins.** I connected AWS Lambda to DynamoDB so every clock-in is stored, and a second clock-in on the same day gets blocked.

**A test database.** I set up an in-memory database so we could try the rules without touching the real data.

## How it fits together

- **Amplify** hosts the website.
- **Lambda** runs the checks on each clock-in.
- **DynamoDB** stores every clock-in.
