'use strict';
// Two people changed the same thing: keep both changes wherever that is possible.
// base = how it was, mine = my change, now = what it has become meanwhile.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const byId = l => new Map((l || []).map(x => [x.id, x]));
function lots(base, mine, now) {                 // amounts add up: two people each taking one can means two fewer cans
  const b = byId(base), m = byId(mine), out = [];
  for (const x of now || []) { const was = b.get(x.id), my = m.get(x.id); m.delete(x.id); if (!my) { if (!was) out.push(x); else if (!same(was, x) && x.n - was.n > 0) out.push({ ...x, n: +(x.n - was.n).toFixed(3) }); continue; } out.push(merge(was || {}, my, x)); const l = out[out.length - 1]; l.n = Math.max(0, +((x.n || 0) + (my.n || 0) - (was ? was.n || 0 : x.n || 0)).toFixed(3)); }
  for (const x of m.values()) if (!b.has(x.id)) out.push(x); else if (!same(b.get(x.id), x)) out.push(x);
  return out.filter(l => l.n > 0);
}
function set(base, mine, now) { const b = new Set(base || []), m = new Set(mine || []), o = (now || []).filter(x => m.has(x) || !b.has(x)); for (const x of m) if (!b.has(x) && !o.includes(x)) o.push(x); return o; }
const key = h => `${h.d}|${h.p}|${h.at || ''}`;
function past(base, mine, now) { const b = new Set((base || []).map(key)), m = new Set((mine || []).map(key)), o = (now || []).filter(h => m.has(key(h)) || !b.has(key(h))), n = new Set(o.map(key)); for (const h of mine || []) if (!b.has(key(h)) && !n.has(key(h))) o.push(h); return o.sort((x, y) => x.d.localeCompare(y.d) || (x.at || 0) - (y.at || 0)); }
function merge(base, mine, now) {
  if (!now || now.d) return mine && mine.d ? now || mine : mine; if (!base) base = {};
  if (mine.d) return same(base, now) ? mine : now;   // someone kept working on what I threw away: keep theirs
  const out = { ...now };
  for (const k of new Set([...Object.keys(base), ...Object.keys(mine)])) {
    if (same(base[k], mine[k])) continue;
    if (k === 'lots') out.lots = lots(base.lots, mine.lots, now.lots);
    else if (k === 'was') out.was = past(base.was, mine.was, now.was);
    else if (['tags', 'always', 'not', 'items', 'made'].includes(k)) out[k] = set(base[k], mine[k], now[k]);
    else if (mine[k] === undefined) delete out[k]; else out[k] = mine[k];
  }
  return out;
}
module.exports = { merge, same };
