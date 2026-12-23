import assert from 'node:assert';
import { mask, byPriority } from './mask.js';
import { flagCall } from './flags.js';
assert.equal(mask('call 9100000204 now'), 'call XXXXXX0204 now');
assert.deepEqual([{priority:'P3',created_at:'2026-12-23'},{priority:'P1',created_at:'2026-12-22'},{priority:'P1',created_at:'2026-12-23'}].sort(byPriority).map(x=>x.priority+x.created_at.slice(-2)), ['P123','P122','P323']);
assert.equal(flagCall({log:{r:{error:'x'}},transcript:'',max_latency_ms:100}).length, 1);
assert.equal(flagCall({log:{},transcript:'ok',max_latency_ms:2500}).length, 1);
console.log('ok');
