// Returns [{reason, step}] for one call. Soft errors arrive as HTTP 200, so read the body.
const walk = (o, f) => { if (o && typeof o === 'object') { f(o); Object.values(o).forEach(v => walk(v, f)); } };
export function flagCall(call) {
  const flags = [], tools = [];
  walk(call.log, o => { if (o.tool_name || o.function_name || o.name) tools.push(o); });
  const text = JSON.stringify(call.log || '');
  if (/"error"\s*:|"detail"\s*:|"message"\s*:\s*"[^"]*(fail|error|unauthor)/i.test(text)) flags.push({ reason: 'A tool returned an error body', step: 'tool' });
  const raises = (text.match(/raise_ticket/g) || []).length;
  if (/"created"\s*:\s*true/.test(text) && (text.match(/"created"\s*:\s*true/g) || []).length > 1) flags.push({ reason: 'raise_ticket ran twice', step: 'ticket' });
  if (call.max_latency_ms > 2000) flags.push({ reason: 'A reply took over 2 seconds', step: 'latency' });
  if (/colleague|human|person/i.test(call.transcript || '') && !/ticket/i.test(call.transcript || '')) flags.push({ reason: 'Went to a human with no ticket', step: 'handoff' });
  if ((call.transcript.match(/don't match/gi) || []).length >= 2) flags.push({ reason: 'Verification failed twice', step: 'verify' });
  return flags;
}
