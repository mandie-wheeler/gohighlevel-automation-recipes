# Appointment reminders that cut no-shows

**The problem.** Every empty appointment slot is money that can't be earned back. Most no-shows are people who simply forgot.

**The fix.** Three reminders timed to how people actually behave, an easy way to rebook instead of ghosting, and a kind follow-up when someone misses anyway.

## The workflow

| # | Step | Settings |
|---|---|---|
| 1 | Trigger: Appointment booked | Any calendar, or one per service |
| 2 | Email straight away | Confirmation with the address, parking, what to bring, and add-to-calendar links |
| 3 | Wait until 2 days before | Skip if the booking was made less than 2 days ahead |
| 4 | Email | "See you on {{appointment.start_time}}. Need to move it? Use this link." |
| 5 | Wait until 2 hours before | |
| 6 | SMS | Short: time, address, reschedule link |
| Second workflow | Trigger: Appointment status "No show" | Next morning, a friendly text with the booking link. No guilt. |

## The details that matter

* **The reschedule link is the most important part.** People who can move an appointment easily do that instead of not turning up.
* **SMS two hours before, not 24.** A day ahead is forgotten by the time it matters.
* **Mark no-shows the same day.** The follow-up only works if someone sets the status. Make it part of closing up.

## Test plan

| Test | Expected |
|---|---|
| Book a test appointment 3 days out (waits shortened) | Confirmation, 2 day email, 2 hour SMS |
| Book one for later today | Confirmation and the 2 hour SMS only |
| Mark a test appointment "No show" | Next morning text with the booking link |
