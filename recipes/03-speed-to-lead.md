# Speed to lead

**The problem.** A web enquiry that waits until tomorrow is often already gone. The business that answers first usually gets the job.

**The fix.** Every new enquiry gets an instant, useful reply, the owner gets an alert with everything they need to ring back, and no lead can sit untouched.

## The workflow

| # | Step | Settings |
|---|---|---|
| 1 | Trigger: Form submitted, or inbound webhook | The website form, a Facebook lead form, or the webhook in [`../code/inbound-lead-webhook.js`](../code/inbound-lead-webhook.js) |
| 2 | Create or update opportunity | Pipeline "Enquiries", stage "New", source from the hidden UTM field |
| 3 | Email the enquirer | A real answer, not "we received your message": what happens next, when, and a booking link |
| 4 | Internal notification | SMS or app push to the owner: name, phone, what they asked, where they came from |
| 5 | Wait 30 minutes | |
| 6 | If stage is still "New" | Second alert, and a task due now |
| 7 | Wait until 17:00 | |
| 8 | If stage is still "New" | Email the owner a list of every enquiry still untouched today |

## Where AI helps

The email in step 3 can be drafted by AI from the enquiry text, so it answers their actual question. The rule is that a person approves the draft template, and the AI only fills in the gaps it is told to. Nothing goes to a customer that no one has checked the shape of.

## Test plan

| Test | Expected |
|---|---|
| Submit the form with a test contact | Reply email within a minute, owner alert with every field filled |
| Leave it untouched for 30 minutes (wait shortened for the test) | Second alert and a task |
| Submit with `?utm_source=linkedin` on the page link | Opportunity source shows LinkedIn |
