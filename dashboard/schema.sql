create table if not exists calls(
  execution_id text primary key, agent text, started_at timestamptz, language text,
  duration_s numeric, cost_cents numeric, stt_cents numeric, llm_cents numeric, tts_cents numeric, platform_cents numeric,
  llm_tokens int, max_latency_ms int, median_latency_ms int, status text, transcript text, log jsonb, flags jsonb default '[]', fix_status text default 'new');
create table if not exists tickets(
  ticket_id text primary key, execution_id text references calls(execution_id), created_at timestamptz,
  issue text, priority text, sla text, language text);
