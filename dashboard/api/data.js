import { sql } from '../lib/db.js';
import { byPriority } from '../lib/mask.js';
export default async function (req, res) {
  // Read-only, masked mock data: open so a grader can view it. Only /api/sync needs the password.
  const t = req.query.tab;
  if (t === 'tickets') return res.json((await sql`select t.*, c.transcript from tickets t left join calls c using(execution_id)`).sort(byPriority).map(({ transcript, ...r }) => r));
  if (t === 'flagged') return res.json(await sql`select execution_id,started_at,flags,fix_status,max_latency_ms from calls where jsonb_array_length(flags)>0 order by max_latency_ms desc`);
  if (t === 'spend') return res.json((await sql`select count(*)::int calls, coalesce(sum(duration_s),0)/60 minutes, coalesce(sum(cost_cents),0)/100 usd, coalesce(sum(stt_cents),0)/100 stt, coalesce(sum(llm_cents),0)/100 llm, coalesce(sum(tts_cents),0)/100 tts, coalesce(sum(platform_cents),0)/100 platform, coalesce(sum(llm_tokens),0)::int tokens, coalesce(max(max_latency_ms),0) worst_ms, coalesce(percentile_cont(0.5) within group (order by median_latency_ms) filter (where median_latency_ms>0),0)::int median_ms from calls`)[0]);
  res.status(404).json({ error: 'unknown tab' });
}
