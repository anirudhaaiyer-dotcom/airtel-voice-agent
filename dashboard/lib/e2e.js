import { sql } from './db.js';
import data from '../api/data.js';
const call = (tab) => new Promise(r => data({ headers: { 'x-dash-password': process.env.DASHBOARD_PASSWORD }, query: { tab } }, { json: r, status: () => ({ json: r }) }));
await sql`insert into calls(execution_id,duration_s,cost_cents,max_latency_ms,transcript,log,flags) values('test-1',60,4,2500,'x','{}','[{"reason":"A reply took over 2 seconds"}]') on conflict do nothing`;
await sql`insert into tickets(ticket_id,execution_id,created_at,issue,priority,sla) values('AT-T1','test-1',now(),'fiber','P3','24h'),('AT-T2','test-1',now(),'outage','P1','4h') on conflict do nothing`;
const t = await call('tickets'), f = await call('flagged'), s = await call('spend');
console.log(t.map(x => x.priority).join(','), f.length, s.calls);
await sql`delete from tickets where execution_id='test-1'`; await sql`delete from calls where execution_id='test-1'`;
