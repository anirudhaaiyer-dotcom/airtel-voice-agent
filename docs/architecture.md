# Architecture

```mermaid
flowchart LR
  C[Caller] -->|phone or web widget| B[Bolna voice platform]
  B --> STT[Speech-to-text: Syl, English + Hindi]
  STT --> LLM[LLM: Gemma 4, temp 0.2]
  LLM -->|tool calls| T{Four tools}
  T --> V[verify_account]
  T --> O[check_outage]
  T --> L[run_line_test]
  T --> K[raise_ticket]
  V & O & L & K --> API[(Mock telecom API, Railway)]
  LLM --> TTS[Voice: Sarvam bulbul v4 flash]
  TTS --> C
  B --> R[(Bolna call records)]
  R -->|GET executions + logs| D[Dashboard on Vercel + Neon]
  K --> D
```

No call transfer: a human request gives a two-line summary, then a callback ticket after a clear yes.
Dashboard (planned): Tickets sorted P1, P2, P3 then by time; Flagged calls; Spend; Fixes (RAG, human approves).
