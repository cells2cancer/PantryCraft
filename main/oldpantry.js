'use strict';
// Reads the saved data of the earlier Pantry Craft straight from its folder, without changing anything there.
// It kept everything in Chromium's IndexedDB: a LevelDB folder, with big records in separate blob files.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const v8 = require('v8');

function vi(b, p) { let r = 0, m = 1; for (;;) { const c = b[p++]; r += (c & 127) * m; if (c < 128) return [r, p]; m *= 128; } }
function unsnap(b) {
  let [n, p] = vi(b, 0); const o = Buffer.allocUnsafe(n); let q = 0;
  while (p < b.length) {
    const t = b[p++], k = t & 3; let len, off;
    if (k === 0) { len = t >> 2; if (len >= 60) { const x = len - 59; len = b.readUIntLE(p, x); p += x; } len++; b.copy(o, q, p, p + len); p += len; q += len; continue; }
    if (k === 1) { len = ((t >> 2) & 7) + 4; off = ((t >> 5) << 8) | b[p++]; } else if (k === 2) { len = (t >> 2) + 1; off = b.readUInt16LE(p); p += 2; } else { len = (t >> 2) + 1; off = b.readUInt32LE(p); p += 4; }
    if (off >= len) { o.copy(o, q, q - off, q - off + len); q += len; } else while (len--) { o[q] = o[q - off]; q++; }
  }
  return o;
}
function block(d, off, size) {
  let raw = d.subarray(off, off + size); if (d[off + size] === 1) raw = unsnap(raw); else if (d[off + size] !== 0) throw new Error('unknown compression');
  const n = raw.readUInt32LE(raw.length - 4), end = raw.length - 4 - 4 * n, out = []; let p = 0, k = Buffer.alloc(0), a, b, c;
  while (p < end) { [a, p] = vi(raw, p); [b, p] = vi(raw, p); [c, p] = vi(raw, p); k = Buffer.concat([k.subarray(0, a), raw.subarray(p, p + b)]); p += b; out.push([k, raw.subarray(p, p + c)]); p += c; }
  return out;
}
function table(d, put) {
  const f = d.subarray(d.length - 48); let p = 0, o, s; [, p] = vi(f, p); [, p] = vi(f, p); [o, p] = vi(f, p); [s, p] = vi(f, p);
  for (const [, h] of block(d, o, s)) { const [a, q] = vi(h, 0), [b] = vi(h, q); for (const [k, v] of block(d, a, b)) { const t = k.readBigUInt64LE(k.length - 8); put(k.subarray(0, k.length - 8), Number(t >> 8n), Number(t & 255n), v); } }
}
function log(d, put) {
  let p = 0, part = []; const recs = [];
  while (p + 7 <= d.length) {
    const left = 32768 - (p % 32768); if (left < 7) { p += left; continue; }
    const n = d.readUInt16LE(p + 4), t = d[p + 6]; if (!t && !n) { p += left; continue; }
    const c = d.subarray(p + 7, p + 7 + n); p += 7 + n;
    if (t === 1) recs.push(c); else if (t === 2) part = [c]; else { part.push(c); if (t === 4) { recs.push(Buffer.concat(part)); part = []; } }
  }
  for (const r of recs) { if (r.length < 12) continue; const seq = Number(r.readBigUInt64LE(0)), n = r.readUInt32LE(8); let q = 12; for (let i = 0; i < n && q < r.length; i++) { const t = r[q++]; let l, k, v = null; [l, q] = vi(r, q); k = r.subarray(q, q + l); q += l; if (t === 1) { [l, q] = vi(r, q); v = r.subarray(q, q + l); q += l; } put(k, seq + i, t, v); } }
}
function decode(v) {
  let q = v[0] === 0xff && v[2] === 0xfe ? 15 : v.indexOf(Buffer.from([0xff, 0x0f])); if (q < 0) q = 0;
  const b = Buffer.from(v.subarray(q)); if (b[0] === 0xff && b[1] > 15) b[1] = 15;   // newer Chromium only raised the number for things this app never stored
  return v8.deserialize(b);
}

// Hands every saved record to `each`, one at a time, so a gigabyte of photos never sits in memory.
async function read(folder, each, progress = () => {}) {
  const base = path.join(folder, 'IndexedDB'), dbs = (await fsp.readdir(base).catch(() => [])).filter(n => /pantry.*\.leveldb$/.test(n));
  if (!dbs.length) throw new Error('No saved kitchen was found in that folder.');
  const dir = path.join(base, dbs[0]), blobs = dir.replace(/\.leveldb$/, '.blob'), best = new Map();
  const put = (k, seq, t, v) => { const s = k.toString('latin1'), o = best.get(s); if (!o || seq > o[0]) best.set(s, [seq, t, v && Buffer.from(v)]); };
  for (const f of (await fsp.readdir(dir)).sort()) { if (/\.ldb$/.test(f)) table(await fsp.readFile(path.join(dir, f)), put); else if (/\.log$/.test(f)) log(await fsp.readFile(path.join(dir, f)), put); }
  const rows = [], outside = new Map();
  for (const [s, [, t, v]] of best) {
    if (t !== 1) continue; const k = Buffer.from(s, 'latin1'), a = (k[0] >> 5) + 1, b = ((k[0] >> 2) & 7) + 1, c = (k[0] & 3) + 1; if (k.length < 1 + a + b + c) continue;
    const db = k.readUIntLE(1, a), store = k.readUIntLE(1 + a, b), index = k.readUIntLE(1 + a + b, c), rest = s.slice(1 + a + b + c); if (!db || !store) continue;
    if (index === 1) rows.push([db, store, rest, v]); else if (index === 3) outside.set(`${db}/${store}/${rest}`, v);
  }
  let n = 0, lost = 0;
  for (const [db, store, rest, raw] of rows) {
    n++; if (n % 40 === 0) { progress(n / rows.length); await new Promise(r => setImmediate(r)); }
    let v = raw.subarray(vi(raw, 0)[1]);
    try {
      if (v[0] === 0xff && v[1] === 0x11 && v[2] === 1) { const o = outside.get(`${db}/${store}/${rest}`); if (!o) { lost++; continue; } const [num] = vi(o, 1); v = await fsp.readFile(path.join(blobs, db.toString(16), ((num >> 8) & 255).toString(16).padStart(2, '0'), num.toString(16))); }
      if (v[0] === 0xff && v[1] === 0x11 && v[2] === 2) v = unsnap(v.subarray(3));
      const o = decode(v); if (o && o.type && o.id && !o.deleted) await each(o);
    } catch { lost++; }
  }
  progress(1); return { read: n, lost };
}

// The backup file it could export: one huge line of JSON, often too big to read in one go.
async function readBackup(file, each, progress = () => {}) {
  const size = (await fsp.stat(file)).size; let depth = 0, inStr = false, esc = false, parts = [], start = -1, seen = 0, began = false, n = 0;
  for await (const b of fs.createReadStream(file, { highWaterMark: 1 << 20 })) {
    let i = 0;
    if (!began) { const at = b.indexOf('"records":['); if (at < 0) throw new Error('That isn’t a Pantry Craft backup.'); began = true; i = at + 11; }
    start = depth ? 0 : -1;
    for (; i < b.length; i++) {
      if (inStr) {   // jump straight to the next quote: nearly all of the file is photos
        if (esc) { esc = false; continue; } let q = b.indexOf(34, i); if (q < 0) q = b.length; const s = b.indexOf(92, i); if (s >= 0 && s < q) { i = s; esc = true; continue; } i = q; if (q < b.length) inStr = false; continue;
      }
      const c = b[i]; if (c === 34) inStr = true; else if (c === 123 || c === 91) { if (!depth++) start = i; } else if (c === 125 || c === 93) { if (!depth) { i = b.length; began = 2; break; } if (!--depth) { parts.push(b.subarray(start, i + 1)); const o = JSON.parse(Buffer.concat(parts).toString()); parts = []; start = -1; if (o && o.type && o.id && !o.deleted) { await each(o); n++; } } }
    }
    if (depth) parts.push(Buffer.from(b.subarray(Math.max(0, start)))); seen += b.length; progress(seen / size); if (began === 2) break;
  }
  if (!n) throw new Error('That backup is empty.'); return { read: n, lost: 0 };
}
module.exports = { read, readBackup };
