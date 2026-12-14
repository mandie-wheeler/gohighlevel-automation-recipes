# Quote follow-up

**The problem.** Most quotes don't get a no. They get silence. The owner means to follow up, gets busy, and the job goes to whoever rang back first.

**The fix.** When a quote goes out, three short, personal follow-ups go out on their own, and stop the moment the customer replies, books or pays.

## The workflow

| # | Step | Settings |
|---|---|---|
| 1 | Trigger: Opportunity stage changed | Pipeline "Jobs", stage "Quote sent" |
| 2 | Wait 2 days | Working days only |
| 3 | Email | "Hi {{contact.first_name}}, just checking the quote came through OK and made sense. Happy to talk through any of it." Sent from the owner's name, plain text, no images |
| 4 | Wait 3 days | |
| 5 | SMS | "Hi {{contact.first_name}}, it's {{user.first_name}}. Any questions on the quote? I can hold the {{custom_values.next_free_week}} slot for you until Friday." |
| 6 | Wait 5 days | |
| 7 | Email | A short, honest last note: "I'll close this off for now so I'm not filling your inbox. If the timing changes, just reply to this and I'll pick it straight back up." |
| 8 | Move opportunity | Stage "Gone quiet" |
| Goal | Replied, booked, or stage moved to Won or Lost | Ends the workflow wherever it is |

## Why it works

* Each message is short and sounds like the owner, because it is written by the owner. No "just circling back", no countdown timers.
* The goal step means nobody gets chased after they have already said yes.
* "Gone quiet" is its own stage, so the owner can see how many quotes die in silence and work on the price or the quote itself.

## Test plan

| Test | Expected |
|---|---|
| Move a test opportunity to "Quote sent" with waits set to 1 minute | All three messages arrive in order, then the stage moves to "Gone quiet" |
| Reply to the first email | Nothing else is sent |
| Move the stage to Won after message 1 | Nothing else is sent |
