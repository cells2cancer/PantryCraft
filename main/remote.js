'use strict';
// This computer's side of the conversation with Pantry Craft Server. Everything also works without it.
const http = require('http');
const os = require('os');
const fs = require('fs');
const { find, PORT } = require('./net');
const { okHash } = require('./store');

const agent = new http.Agent({ keepAlive: true, maxSockets: 6 });
function request(url, { method = 'GET', headers = {}, body, timeout = 30000, signal } = {}) {
  return new Promise((ok, no) => {
    const raw = Buffer.isBuffer(body), q = http.request(url, { method, agent, signal, headers: { ...headers, ...(body ? { 'Content-Type': raw ? 'application/octet-stream' : 'application/json', 'Content-Length': Buffer.byteLength(body) } : {}) } }, ok);
    q.setTimeout(timeout, () => q.destroy(Object.assign(new Error('The server stopped answering.'), { code: 'ETIMEDOUT' }))); q.on('error', no); q.end(body);
  });
}
async function bytes(r, max = 400e6) { const l = []; let n = 0; for await (const b of r) { n += b.length; if (n > max) { r.destroy(); throw new Error('Too much at once.'); } l.push(b); } return Buffer.concat(l); }
async function json(r) { let j = {}; try { j = JSON.parse((await bytes(r)).toString()); } catch {} if (r.statusCode >= 400) throw Object.assign(new Error(j.error || 'The server said no.'), { status: r.statusCode }); return j; }
function tidy(a) {
  let s = String(a || '').trim().replace(/^https?:\/\//i, '').replace(/^\\\\/, '').split(/[\\/]/)[0]; if (!/^[\w.-]+(:\d{1,5})?$/.test(s)) throw new Error('That address doesn’t look right. Try the name of the computer, or numbers like 192.168.1.20.');
  if (!/:\d+$/.test(s)) s += ':' + PORT; return 'http://' + s;
}
async function hello(address, timeout = 3500) { const url = tidy(address), j = await json(await request(url + '/pc/hello', { timeout })); if (j.app !== 'PantryCraft') throw new Error('Something else is running at that address.'); return { id: j.id, name: j.name, recipes: j.recipes, food: j.food, url }; }
const discover = async hints => { const [cast, ...named] = await Promise.all([find(), ...(hints || []).map(h => hello(h).catch(() => null))]), by = new Map(); for (const s of [...cast, ...named]) if (s && !by.has(s.id)) by.set(s.id, s); return [...by.values()]; };
async function pair(address, code, pc) { const url = tidy(address), j = await json(await request(url + '/pc/pair', { method: 'POST', body: JSON.stringify({ code, name: os.hostname(), pc }), timeout: 10000 })); return { id: j.id, name: j.name, kitchen: j.kitchen, recipes: j.recipes, food: j.food, token: j.token, url }; }

// Keeps this computer and the server the same. Changes made while apart are sent as soon as they meet again.
class Sync {
  // cfg: { url, token, name, kitchen, since }
  constructor(store, cfg, save, onState) { Object.assign(this, { store, cfg, save, onState }); this.state = { on: false, photos: 0 }; this.off = store.on((_l, from) => { if (from !== 'server') this.kick(); }); this.stop_ = false; this.loop(); }
  put(s) { const n = { ...this.state, ...s }; if (JSON.stringify(n) !== JSON.stringify(this.state)) { this.state = n; this.onState(n); } }
  head() { return { Authorization: 'Bearer ' + this.cfg.token }; }
  kick() { clearTimeout(this._k); this._k = setTimeout(() => { if (this.wait) this.wait.abort(); else if (this.nap) this.nap(); }, 250); }
  post(p, o, signal, timeout = 60000) { return request(this.cfg.url + p, { method: 'POST', headers: this.head(), body: Buffer.isBuffer(o) ? o : JSON.stringify(o), signal, timeout }).then(json); }
  async round() {
    for (let i = 0; i < 500; i++) {
      const out = this.store.waiting(), r = await this.post('/pc/sync', { since: this.cfg.since || 0, changes: out }, null, 120000);
      if (r.kitchen !== this.cfg.kitchen) { this.store.fresh(); this.cfg.kitchen = r.kitchen; this.cfg.since = 0; this.save(); continue; }   // the server was set up again from nothing
      if (out.length) this.store.sent(out); this.store.receive(r.list); this.cfg.since = r.rev; this.save(); if (!r.more && !this.store.waiting(1).length) return;
    }
  }
  async photos() {
    if (this._p) { this._again = true; return; } this._p = true;
    try {
      const want = [...this.store.wanted()], mine = want.filter(h => this.store.has(h)), need = want.filter(h => !this.store.has(h)); let left = need.length, late = 0;
      for (let i = 0; i < mine.length && !this.stop_; i += 2000) { const { need: lack } = await this.post('/pc/lacks', { photos: mine.slice(i, i + 2000) }); for (const h of lack) { if (this.stop_ || !okHash(h)) break; await this.post('/pc/photo/' + h, await fs.promises.readFile(this.store.file(h)), null, 120000); } }
      const get = async () => { while (need.length && !this.stop_) { const h = need.pop(); const r = await request(`${this.cfg.url}/pc/photo/${h}`, { headers: this.head(), timeout: 60000 }); if (r.statusCode === 200) await this.store.photo(await bytes(r, 30e6)); else { r.resume(); late++; } left--; if (left % 10 === 0) this.put({ photos: left }); } };
      await Promise.all([get(), get(), get()]); this.put({ photos: 0 });
      clearTimeout(this._l); if (late && !this.stop_) { this._n = Math.min(60000, (this._n || 750) * 2); this._l = setTimeout(() => this.photos(), this._n); } else this._n = 0;   // the other computer may still be sending them
    } catch {} finally { this._p = false; if (this._again && !this.stop_) { this._again = false; this.photos(); } }
  }
  // A photo somebody is looking at right now jumps the queue.
  async one(h) { const r = await request(`${this.cfg.url}/pc/photo/${h}`, { headers: this.head(), timeout: 15000 }); if (r.statusCode !== 200) { r.resume(); return false; } await this.store.photo(await bytes(r, 30e6)); return true; }
  async loop() {
    let wait = 2000;
    while (!this.stop_) {
      try {
        await this.round(); this.put({ on: true, error: null, gone: false }); this.photos(); wait = 2000; if (this.stop_) break;
        this.wait = new AbortController(); try { await request(`${this.cfg.url}/pc/wait?since=${this.cfg.since || 0}`, { headers: this.head(), signal: this.wait.signal, timeout: 45000 }).then(json); } catch (e) { if (e.name !== 'AbortError' && e.code !== 'ABORT_ERR') throw e; } finally { this.wait = null; }
      } catch (e) {
        if (this.stop_) break; this.put({ on: false, gone: e.status === 401, error: e.status === 401 ? 'The server no longer knows this computer. Connect again with the code.' : 'The server isn’t answering. Everything still works here, and changes are sent when it’s back.' });
        await new Promise(r => { this.nap = r; setTimeout(r, e.status === 401 ? 60000 : wait); }); this.nap = null; wait = Math.min(30000, wait * 1.6);
      }
    }
  }
  stop() { this.stop_ = true; this.off(); clearTimeout(this._k); clearTimeout(this._l); if (this.wait) this.wait.abort(); if (this.nap) this.nap(); }
}
module.exports = { Sync, discover, pair, hello, tidy };
