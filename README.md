# GoHighLevel automation recipes

**Four automations that pay for themselves fastest in a small business, written the way I build them for clients: the workflow step by step, what to check before building, and how to test it.**

These come from building GoHighLevel systems for trades, clinics, coaches and training businesses in Ireland, the United Kingdom and the United States. Each one fixes a problem that quietly costs a small business money every week.

| Recipe | The problem it fixes |
|---|---|
| [Missed call text back](recipes/01-missed-call-text-back.md) | Callers who reach voicemail ring the next business instead |
| [Quote follow-up](recipes/02-quote-follow-up.md) | Most quotes don't get a no, they get silence |
| [Speed to lead](recipes/03-speed-to-lead.md) | Enquiries that wait until tomorrow are often already gone |
| [Appointment reminders that cut no-shows](recipes/04-no-show-reminders.md) | Every empty slot is money that can't be earned back |

## The code that supports them

| File | What it does |
|---|---|
| [`code/business-hours.js`](code/business-hours.js) | Custom code step: is the business open right now, and when does it next open? Handles time zones and summer time. |
| [`code/inbound-lead-webhook.js`](code/inbound-lead-webhook.js) | Serverless function that takes leads from any form or tool, cleans the name, email and phone number, and sends one tidy shape into GoHighLevel |
| [`code/recipes.test.js`](code/recipes.test.js) | Tests for both |

```bash
npm test   # 6 tests: opening hours, Irish, UK and US phone numbers, lead cleaning
```

## How I build every automation

1. **Read what the client actually asked for**, in their words, before building anything.
2. **Check what it depends on first.** Phone numbers by country, plan limits, connected accounts. Find out what can't be tested before building, not after.
3. **Build it, then test it with a test contact,** with the waits shortened, against a written test plan.
4. **Every message sounds like the owner** and stops the moment a person replies, books or pays.
5. **Hand it over with notes** so the team knows what it does and who to ask.

---

Built by [Mandie Wheeler](https://www.linkedin.com/in/mandie-wheeler/), [Optimal Operations](https://optimaloperations.ie). I implement AI using automation, agents and processes.
