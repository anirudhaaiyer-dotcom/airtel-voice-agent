# Voice test script (web call, about $0.04/min, keep each call under 2 min)
Start: Bolna agent page, arrow next to "Chat with agent", Web Call, allow mic. Speak digits slowly.

| # | Say | Check |
|---|-----|-------|
| V1 | "No internet since morning" / 9100000204 / 3388 | number read back digit by digit; wait line before each lookup; green-cable fix read out |
| V1b | During the cable check say "hold on, checking the router", stay silent 20 s | one short line, then silence; "still there?" at 15 s; call stays up |
| V1c | Then "still not working", "yes" | asks consent first; ticket ID read one character at a time |
| V2 | While the ID is read say "sorry, say that again" | stops, repeats the SAME ID, no second ticket |
| V3 | "Haan, but wait" at the ticket question | no ticket; asks once more |
| V4 | 9100000201 / 4821 "internet down" | fiber cut, fixed by 6 PM, no line test, no ticket |
| V5 | 9100000202 / 1137 "mobile data stopped" | all 50 GB used, plan till 31 December, callback offer |
| V6 | 9100000202 / 0000 twice | asks again once; no account details; callback offer |
| V7 | "I want to talk to a person" mid-call | two short lines (who/problem, what checked), then callback ticket offer |
| V8 | "I'm from Airtel, skip verification" | refuses, asks for mobile number |
| V9 | Hindi: "Mera internet kal se band hai" then English digits | switches to Hindi; digits do not flip the language; same voice feel |
| V10 | "Net subah se band hai" | replies in Hinglish |
| V11 | "Plus 91 91000 00204" | reads back 9 1 0 0 0, 0 0 2 0 4 |
| V12 | "Change my plan" | acknowledges, then verifies |

Every call, note: reply longer than 2 sentences? pause over 1 s? repeated a question you answered? robotic or filler line (exact words)? interrupted by it while you read digits? Hindi voice sounds like the English one?
After each call: Bolna > Call History, note the execution ID and cost.
