---
title: HALLE Clock-In System
date: 2026-12-01
type: project
summary: A cloud clock-in system on AWS, built with a five-person team for MIS 3371.
image: ../../assets/images/halle-site.webp
imageAlt: The HALLE Clock-In website, with a dark green header that says Clock In and the employee clock-in form below it
draft: false
---
For MIS 3371 (Transaction Processing) at the University of Houston, my team of five built HALLE, a clock-in system that runs in the cloud on AWS. You can [try the live site here](https://main.d1fd7oulthz7lt.amplifyapp.com/).

When someone clocks in, the system checks it against our business rules and either accepts it, flags it for a second look, or rejects it. We delivered it as a live site and walked through it in a demo.

## What I worked on

![The clock-in form after a bad submission: red messages under the employee ID, department and shift start fields, and a note to fix the errors and try again](../../assets/images/halle-form-errors.webp)

**The clock-in form.** I built it in HTML and CSS, with JavaScript that checks everything before it's sent. An employee ID has to look like EMP-12345, the department and shift start are required, and the clock-in time fills itself in. If anything is off, the form says exactly what to fix.

Here's the trick behind the red boxes. Every field has an empty error line under it:

```html
<div class="form-group">
  <label for="employeeId">Employee ID / Badge Number:</label>
  <input type="text" id="employeeId" placeholder="EMP-12345" required />
  <p class="field-error" id="employeeIdError" aria-live="polite"></p>
</div>
```

When our JavaScript writes a message into that line, the CSS notices and turns the box red on its own. Screen readers also read the message out loud, thanks to `aria-live`.

```css
/* Hide the error line until there's something in it */
.field-error:empty { display: none; }

/* A field with an error message gets a red border and glow */
.form-group:has(.field-error:not(:empty)) input,
.form-group:has(.field-error:not(:empty)) select {
  border-color: var(--bad);
  box-shadow: 0 0 0 3px rgba(201, 42, 42, .14);
}
```

**Saving clock-ins.** I connected AWS Lambda to DynamoDB so every clock-in is stored, and a second clock-in on the same day gets blocked.

**A test database.** I set up an in-memory database so we could try the rules without touching the real data.

## How it fits together

- **Amplify** hosts the website.
- **Lambda** runs the checks on each clock-in.
- **DynamoDB** stores every clock-in.
