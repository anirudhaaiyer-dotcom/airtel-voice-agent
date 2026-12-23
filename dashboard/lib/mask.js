// Keep only the last 4 digits of any 10+ digit run (mobile/account numbers).
export const mask = s => String(s ?? '').replace(/\+?\d[\d\s-]{8,}\d/g, m => 'XXXXXX' + m.replace(/\D/g, '').slice(-4));
// P1 first, then P2, P3; newest first inside a priority.
export const byPriority = (a, b) => (a.priority || 'P9').localeCompare(b.priority || 'P9') || new Date(b.created_at) - new Date(a.created_at);
