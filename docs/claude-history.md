# How this was built with Claude (conversation log)

A cleaned record of the working session with Claude Code on 23 December 2026. Keys, passwords and connection strings are left out on purpose.

## The brief

Build a graded Bolna voice agent for Airtel-style "my internet is not working" support, using the class mock API (verify account, check outage, run line test, raise ticket). Deliver: live agent, 18 tests, public repo, a dashboard, a 10-slide deck, and the submission form.

Rules the user set early and Claude kept to:
- Keys only in `.env` and Vercel environment variables, never in code, prompt, docs, deck or the public repo.
- Free tiers only; keep at least $1.50 of Bolna credit for the grader.
- No transfer call: a human request gets a short summary, a callback promise and a ticket after a clear yes.
- Test locally before any deploy.

## Timeline

1. **Setup.** Claude read the assignment PDF and the master prompt, scaffolded the repo (`agent/`, `tests/`, `docs/`, `dashboard/`) with placeholder keys. The built-in browser could not pass the Bolna login captcha, so work moved to Claude in Chrome.
2. **Agent (Bolna).** English and Hindi, Gemma 4 for the language model, Sarvam voices and transcriber, silence timers (15 s prompt, 45 s hang-up, 420 s cap), hang-up by prompt, four tools with a soft-errors header. The user pasted the class key into each tool by hand; Claude fixed the format (stray brackets and a doubled "Bearer") without reading or typing the key.
3. **Prompt fixes from chat tests.** Number read-back used example digits (fixed); human requests did not get the summary (fixed); a plain callback line added. 13 text-chat scenarios pass; results are in `tests/log.csv`.
4. **Voice feedback from the user.** The user's own voice calls reported misheard numbers, a robotic tone, an early "take your time", a call that did not hang up and an opening line that assumed the problem. Claude changed the welcome to "May I know what the problem is?", tightened the digit and pause rules, rewrote the close and hang-up rules, and switched the transcriber to Sarvam. These are not yet re-proven on a real call.
5. **Dashboard.** Static page plus Vercel functions, Neon Postgres. Tickets ranked P1 to P3, flagged calls, spend split, honest empty states. Restyled twice. Refresh reads Bolna and saves masked rows. Live at https://airtel-dashboard-gamma.vercel.app.
6. **Deck.** Generated in Gamma in the assigned slide order, then edited to add the dashboard, remove placeholders and class-project wording, and link the dashboard.
7. **Security decisions.** Claude would not type any API key into a dashboard, even when asked; it put the env file on the clipboard so the user only pasted and pressed Deploy. Claude declined to put the real Airtel logo on the dashboard. Claude did not submit the Google form.

## Where things stand

- Tested: 13 chat scenarios. Not tested: real voice calls, latency numbers, test 10 (wrong key on a copy), tests 9, 12, 15 to 17.
- Dashboard shows no calls until a voice call is made and Refresh is pressed.
- Not built: the Fixes and insight tab (suggest, approve, re-test) and the savings calculator.
- Demo recording to be made by the user.

## Links

- Repo: https://github.com/anirudhaaiyer-dotcom/airtel-voice-agent
- Dashboard: https://airtel-dashboard-gamma.vercel.app
- Deck: https://gamma.app/docs/tdc9nfg97b36o7r
