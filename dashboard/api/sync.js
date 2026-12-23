import { sql } from '../lib/db.js';
import { mask } from '../lib/mask.js';
import { flagCall } from '../lib/flags.js';
const B = 'https://api.bolna.ai', H = { Authorization: `Bearer ${process.env.BOLNA_API_KEY}` };
// Mask inside string values only: masking the whole JSON text breaks numbers.
const md = x => typeof x === 'string' ? mask(x) : Array.isArray(x) ? x.map(md) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, md(v)])) : x;
const get = p => fetch(B + p, { headers: H }).then(r => r.json());
const find = (o, k) => { let r; (function w(x) { if (r !== undefined || !x || typeof x !== 'object') return; if (k in x) r = x[k]; else Object.values(x).forEach(w); })(o); return r; };
export default async function (req, res) {
  try { await run(req, res); } catch (e) { res.status(200).json({ error: String(e && e.message || e).slice(0, 300) }); }
}
async function run(req, res) {
  // No password: it only reads Bolna and writes masked rows. shortcut: per-instance 20 s cooldown, move to a DB timestamp if abused.
  if (Date.now() - (globalThis.__lastSync || 0) < 20000) return res.json({ added: 0, wait: true });
  globalThis.__lastSync = Date.now();
  const today = new Date().toISOString().slice(0, 10), out = { added: 0 };
  for (const agent of [process.env.BOLNA_AGENT_ID, process.env.BOLNA_AGENT_ID_TEST10_COPY].filter(Boolean)) {
    for (let p = 1, more = true; more; p++) {
    const list = await get(`/v2/agent/${agent}/executions?from=${today}&to=${new Date(Date.now()+864e5).toISOString().slice(0,10)}&page_number=${p}`);
    more = !!list.has_more && p < 20;
    const arr = list.data || list.executions || (Array.isArray(list) ? list : []);
    for (const e of arr) {
      if (e.status && e.status !== 'completed') continue;
      const [d, log] = await Promise.all([get(`/executions/${e.id}`), get(`/executions/${e.id}/log`)]);
      const transcript = mask(d.transcript || '');
      const c = d.cost_breakdown || {};
      // Reply delay per turn = model first token + voice first token (ms). Excludes the 500 ms end-of-turn wait.
      const lt = d.latency_data || {}, S = lt.synthesizer?.turns || [];
      const resp = (lt.llm?.turns || []).map(t => t.time_to_first_token + (S.find(x => x.turn === t.turn)?.time_to_first_token || 0)).filter(Number.isFinite).sort((a, b) => a - b);
      const med = Math.round(resp[Math.floor(resp.length / 2)] || 0);
      const call = { log, transcript, max_latency_ms: Math.round(resp[resp.length - 1] || 0) };
      // Tool replies sit in the log as JSON strings inside function_call response entries.
      const replies = (log.data || []).filter(x => x.component === 'function_call' && x.type === 'response')
        .map(x => { try { return JSON.parse(x.data); } catch { return null; } }).filter(Boolean);
      const tk = replies.find(x => x.ticket_id && x.created !== false);
      // total_cost is what Bolna charged (promo calls are 0). The breakdown is list price, so scale it to the charged total.
      const total = Number(d.total_cost) || 0;
      const listSum = ['transcriber', 'llm', 'synthesizer', 'platform'].reduce((s, k) => s + (Number(c[k]) || 0), 0);
      const sc = listSum > 0 ? total / listSum : 0;
      const part = k => (Number(c[k]) || 0) * sc;
      const tok = Object.values(d.usage_breakdown?.llmModel || {}).reduce((n, m) => n + (m.input || 0) + (m.output || 0), 0);
      const r = await sql`insert into calls(execution_id,agent,started_at,duration_s,cost_cents,stt_cents,llm_cents,tts_cents,platform_cents,llm_tokens,max_latency_ms,median_latency_ms,status,transcript,log,flags)
        values(${e.id},${agent},${d.created_at || null},${d.conversation_duration ?? d.conversation_time ?? 0},${total},${part('transcriber')},${part('llm')},${part('synthesizer')},${part('platform')},${tok},${call.max_latency_ms},${med},${d.status},${transcript},${JSON.stringify(md(log))},${JSON.stringify(flagCall(call))})
        on conflict(execution_id) do update set duration_s=excluded.duration_s, cost_cents=excluded.cost_cents, stt_cents=excluded.stt_cents, llm_cents=excluded.llm_cents, tts_cents=excluded.tts_cents, platform_cents=excluded.platform_cents, llm_tokens=excluded.llm_tokens, max_latency_ms=excluded.max_latency_ms, median_latency_ms=excluded.median_latency_ms, log=excluded.log, flags=excluded.flags
        returning (xmax = 0) as ins`;
      if (r[0]?.ins) out.added++;
      // Ticket facts come from the raise_ticket response, never from what the agent said.
      if (tk) await sql`insert into tickets(ticket_id,execution_id,created_at,issue,priority,sla)
        values(${tk.ticket_id},${e.id},${d.created_at || null},${String(tk.issue || '')},${tk.priority || 'P3'},${tk.sla || ''}) on conflict do nothing`;
    }
    }
  }
  res.json(out);
}
