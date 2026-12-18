'use strict';
// Everything in the kitchen, kept in one database file on this computer, with the photos next to it.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const { merge, same } = require('./merge');

const okHash = h => /^[0-9a-f]{20}$/.test(h);
class Store {
  // thumb(buffer) makes a small copy of a photo.
  constructor(dir, thumb) {
    this.dir = dir; this.thumb = thumb; this.subs = new Set(); fs.mkdirSync(path.join(dir, 'photos'), { recursive: true }); fs.mkdirSync(path.join(dir, 'small'), { recursive: true });
    const db = this.db = new DatabaseSync(path.join(dir, 'kitchen.db'));
    db.exec('PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; CREATE TABLE IF NOT EXISTS rec(id TEXT PRIMARY KEY, body TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0, dead INTEGER NOT NULL DEFAULT 0, dirty INTEGER NOT NULL DEFAULT 0, base TEXT); CREATE INDEX IF NOT EXISTS rec_rev ON rec(rev); CREATE INDEX IF NOT EXISTS rec_dirty ON rec(dirty) WHERE dirty=1; CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT)');
    this.q = { get: db.prepare('SELECT * FROM rec WHERE id=?'), put: db.prepare('INSERT INTO rec(id,body,rev,dead,dirty,base) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body,rev=excluded.rev,dead=excluded.dead,dirty=excluded.dirty,base=excluded.base'), all: db.prepare('SELECT body FROM rec WHERE dead=0'), since: db.prepare('SELECT id,rev,body FROM rec WHERE rev>? ORDER BY rev LIMIT ?'), dirty: db.prepare('SELECT id,body,base FROM rec WHERE dirty=1 LIMIT ?'), top: db.prepare('SELECT max(rev) r FROM rec'), count: db.prepare("SELECT count(*) n FROM rec WHERE dead=0 AND body LIKE ?") };
    this.rev = this.q.top.get().r || 0; if (!this.meta('id')) this.setMeta('id', crypto.randomUUID());
  }
  meta(k) { const r = this.db.prepare('SELECT v FROM meta WHERE k=?').get(k); return r ? JSON.parse(r.v) : undefined; }
  setMeta(k, v) { this.db.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run(k, JSON.stringify(v)); }
  on(f) { this.subs.add(f); return () => this.subs.delete(f); }
  tell(list, from) { if (list.length) for (const f of this.subs) f(list, from); }
  tx(f) { this.db.exec('BEGIN'); try { const r = f(); this.db.exec('COMMIT'); return r; } catch (e) { this.db.exec('ROLLBACK'); throw e; } }
  all() { return this.q.all.all().map(r => JSON.parse(r.body)); }
  get(id) { const r = this.q.get.get(id); return r && !r.dead ? JSON.parse(r.body) : null; }
  count(t) { return this.q.count.get(`%"t":"${t}"%`).n; }
  static check(r) { if (!r || typeof r !== 'object' || typeof r.id !== 'string' || !/^[\w.:?& ,'()%-]{1,200}$/u.test(r.id.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) || (!r.d && typeof r.t !== 'string')) throw new Error('That could not be saved.'); return r; }

  // A change made on this computer. It is marked so it can be sent to the server later.
  save(list, from) {
    list.forEach(Store.check);
    this.tx(() => { for (const r of list) { const o = this.q.get.get(r.id), b = JSON.stringify(r); if (o && o.body === b) continue; this.q.put.run(r.id, b, o ? o.rev : 0, r.d ? 1 : 0, 1, o ? (o.dirty ? o.base : o.rev ? o.body : null) : null); } });
    this.tell(list, from || 'here');
  }
  // ---- when this is the server ----
  accept(changes, from) {                       // [{ id, base, mine }] from another computer
    const out = [];
    this.tx(() => { for (const c of changes) { Store.check(c.mine); if (c.mine.id !== c.id) throw new Error('That could not be saved.'); const o = this.q.get.get(c.id), now = o ? JSON.parse(o.body) : null, r = !now || same(now, c.base) ? c.mine : same(now, c.mine) ? now : merge(c.base, c.mine, now); if (o && same(r, now)) continue; const v = ++this.rev; this.q.put.run(c.id, JSON.stringify(r), v, r.d ? 1 : 0, 0, null); out.push(r); } });
    this.tell(out, from); return out;
  }
  number() { const l = this.q.dirty.all(1e9); if (l.length) this.tx(() => { for (const r of l) { const d = JSON.parse(r.body); this.q.put.run(r.id, r.body, ++this.rev, d.d ? 1 : 0, 0, null); } }); }   // changes made in the server's own copy
  since(rev, max = 1500) { const l = this.q.since.all(rev, max); return { list: l.map(r => ({ rev: r.rev, body: JSON.parse(r.body) })), more: l.length === max, rev: l.length ? l[l.length - 1].rev : this.rev }; }
  // ---- when this is connected to a server ----
  waiting(max = 400) { return this.q.dirty.all(max).map(r => ({ id: r.id, base: r.base ? JSON.parse(r.base) : null, mine: JSON.parse(r.body) })); }
  sent(list) { this.tx(() => { for (const c of list) { const o = this.q.get.get(c.id); if (!o) continue; const b = JSON.stringify(c.mine); if (o.body === b) this.q.put.run(c.id, b, Math.max(o.rev, 1), o.dead, 0, null); else this.q.put.run(c.id, o.body, Math.max(o.rev, 1), o.dead, 1, b); } }); }
  receive(list) {
    const out = [];
    this.tx(() => { for (const { rev, body } of list) { const o = this.q.get.get(body.id), b = JSON.stringify(body); if (o && o.dirty) { const mine = JSON.parse(o.body), m = merge(o.base ? JSON.parse(o.base) : null, mine, body), s = JSON.stringify(m); this.q.put.run(body.id, s, rev, m.d ? 1 : 0, s === b ? 0 : 1, b); if (s !== o.body) out.push(m); } else { if (!o || o.body !== b) out.push(body); this.q.put.run(body.id, b, rev, body.d ? 1 : 0, 0, null); } } });
    this.tell(out, 'server');
  }
  fresh() { this.db.exec('UPDATE rec SET dirty=1, base=NULL, rev=0 WHERE dead=0; DELETE FROM rec WHERE dead=1'); }   // about to meet a new server: everything here is news to it
  wipe() { this.db.exec('DELETE FROM rec'); }

  // ---- photos: named after what is in them, so the same photo is only kept once ----
  file(h, small) { if (!okHash(h)) return null; return path.join(this.dir, small ? 'small' : 'photos', h.slice(0, 2), h + '.jpg'); }
  has(h) { const f = this.file(h); return !!f && fs.existsSync(f); }
  async photo(buf) {
    if (buf.length > 30e6) throw new Error('That photo is too big.'); const h = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 20), f = this.file(h);
    if (!fs.existsSync(f)) { await fsp.mkdir(path.dirname(f), { recursive: true }); const t = f + '.' + crypto.randomBytes(4).toString('hex'); await fsp.writeFile(t, buf); await fsp.rename(t, f); } return h;
  }
  async small(h) { const f = this.file(h, true); if (!f) return null; if (fs.existsSync(f)) return f; const b = await fsp.readFile(this.file(h)).catch(() => null); if (!b) return null; const s = this.thumb && this.thumb(b); if (!s) return this.file(h); await fsp.mkdir(path.dirname(f), { recursive: true }); await fsp.writeFile(f, s); return f; }
  wanted() { const l = new Set(); for (const { body } of this.q.all.iterate()) { if (!body.includes('"photo":"') && !body.includes('"more":')) continue; const r = JSON.parse(body); for (const h of [r.photo, ...(r.more || [])]) if (h && okHash(h)) l.add(h); } return l; }
  // ---- a copy for safe keeping, once a day, the last seven are kept ----
  async daily() {
    const d = path.join(this.dir, 'copies'), n = path.join(d, `kitchen-${new Date().toISOString().slice(0, 10)}.db`); await fsp.mkdir(d, { recursive: true }); if (fs.existsSync(n) || !this.q.all.get()) return;
    this.db.prepare('VACUUM INTO ?').run(n); const l = (await fsp.readdir(d)).filter(f => /^kitchen-.*\.db$/.test(f)).sort(); for (const f of l.slice(0, -7)) await fsp.rm(path.join(d, f), { force: true });
  }
  close() { try { this.db.close(); } catch {} }
}
const sniff = b => (b[0] === 0x89 ? 'image/png' : b[0] === 0x47 ? 'image/gif' : b[0] === 0x52 ? 'image/webp' : 'image/jpeg');
module.exports = { Store, okHash, sniff };
