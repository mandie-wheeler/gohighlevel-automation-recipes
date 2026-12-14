# Missed call text back

**The problem.** A tradesperson is up a ladder, the phone rings, and the caller rings the next name on Google instead. Most callers who reach voicemail never leave a message.

**The fix.** Within a minute of a missed call, the caller gets a text from the business number, and the owner gets a task to ring back.

## The workflow

| # | Step | Settings |
|---|---|---|
| 1 | Trigger: Call Status | Direction inbound, status "no-answer" or "voicemail" |
| 2 | If/else: business hours? | Uses the custom code in [`../code/business-hours.js`](../code/business-hours.js) |
| 3a | Inside hours: send SMS | "Hi {{contact.first_name}}, sorry we missed you, we're on a job. What can we help with? We'll ring you back within the hour." |
| 3b | Outside hours: send SMS | "Thanks for calling {{custom_values.business_name}}. We're closed now and will ring you first thing tomorrow. Reply here with what you need and we'll have an answer ready." |
| 4 | Create task | Assigned to the owner, due in 1 hour (or 9:00 next working day), title "Ring back {{contact.phone}}" |
| 5 | Add tag | `missed-call` so the Friday report can count them |
| 6 | Goal: Inbound reply or outbound call | Ends the workflow as soon as anyone talks to them |

If the caller texts back, it lands in the Conversations inbox like any other message.

## Before you build it

* **Check the phone number can do it.** The trigger only fires on a number the platform carries. In some countries the built-in phone service won't give you a number at all, so check this before building anything. You can't test a missed call trigger on a number that can't receive calls.
* **Turn on the text message consent wording** the platform needs for your country.
* **Don't text a number twice in an hour.** Add a filter on the trigger, or a short wait plus a check, so someone who rings three times gets one text.

## Test plan

| Test | Expected |
|---|---|
| Ring from a test phone inside hours, hang up | Text 3a within a minute, task due in 1 hour |
| Ring outside hours | Text 3b, task due 9:00 next working day |
| Ring three times in five minutes | One text only |
| Reply to the text | Workflow ends, reply in Conversations |
