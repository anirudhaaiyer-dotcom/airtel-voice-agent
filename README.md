# Asha: Airtel-style internet support voice agent

Class project, mock data, not affiliated with Airtel.

**What:** a Bolna voice agent (English + Hindi) that verifies a caller, checks data, outage and line, guides a self-fix, and raises a callback ticket only after a clear yes.

**Live link:** _to add after the Vercel demo page is deployed._

## Setup (5 steps)
1. Create a Bolna agent: Gemma 4, Syl transcriber, Sarvam bulbul v4 flash, languages English (default) and Hindi.
2. Paste `agent/prompt_en.md` (English tab) and mark the lines in `agent/lines_en.md` for translation using `agent/lines_hi.md`.
3. Add the four tools from `agent/tools/*.json`. Replace the `api_token` placeholder with the class key in Bolna's tool settings only.
4. Copy `.env.example` to `.env` and fill your own keys. Never commit `.env`.
5. Run the scenarios in `tests/log.csv` (chat first, then web call).

## Results so far
Chat tests: 1-8, 11, 13, 14, 18 pass. Not yet run: 9, 10, 12, 15-17 and all voice calls. Latency and cost: pending web calls.

## Test accounts (mock)
9100000201/4821 outage; 9100000202/1137 data used up; 9100000204/3388 line fault; 9100000999 unknown.
