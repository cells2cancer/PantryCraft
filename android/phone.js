'use strict';
// What main/main.js, main/store.js and main/remote.js do on a PC, done for the phone. The screens can't tell the difference.
// Records are kept in memory and written to the phone's own database on every change, so everything works with no server in reach.
const { merge, same } = require('./merge'), look = require('./lookup');
const N = window.Native, info = JSON.parse(N.info()), okHash = h => /^[0-9a-f]{20}$/.test(h), PORT = 8480, UPDATES = 'https://raw.githubusercontent.com/cells2cancer/PantryCraft/main/updates/latest.json';
let tellUi = () => {}; const emit = (ch, d) => tellUi(ch, d);

// ---- asking the phone for things that take a while ----
let last = 0; const calls = new Map();
window.__native = (id, status, text) => { const c = calls.get(id); if (!c) return; if (status === 100) return c.step && c.step(text); calls.delete(id); c.done({ id, status, text }); };
const ask = (f, step, most = 0) => new Promise(done => { const id = ++last, c = { done, step }; calls.set(id, c); if (most) { const t = setTimeout(() => { if (calls.delete(id)) done({ id, status: 0, text: 'timeout' }); }, most); c.done = r => { clearTimeout(t); done(r); }; } f(id); });   // nothing may wait for ever
const bytes = async id => new Uint8Array(await (await fetch('/native/r/' + id)).arrayBuffer()), utf = b => new TextDecoder().decode(b);
class Raw { constructor(b) { this.b = b; this.length = b.length; } toString() { return utf(this.b); } }
async function http(url, { method = 'GET', headers = {}, body = null, timeout = 30000, home = false, signal } = {}) {
  let id = 0; const r = await ask(i => { id = i; if (signal) signal.addEventListener('abort', () => { N.cancel(i); const c = calls.get(i); if (c) { calls.delete(i); c.done({ id: i, status: -1 }); } }, { once: true }); N.http(i, method, url, JSON.stringify(headers), body, timeout, home); }, null, timeout * 2 + 20000);
  if (r.status === -1) throw Object.assign(new Error('stopped'), { name: 'AbortError' }); if (!r.status) throw Object.assign(new Error(r.text === 'timeout' ? 'The server stopped answering.' : /home network|can’t be opened|too big/.test(r.text) ? r.text : 'fetch failed'), { code: r.text === 'timeout' ? 'ETIMEDOUT' : 'ECONN' });
  const h = JSON.parse(r.text || '{}'), b = await bytes(id); return { status: r.status, ok: r.status >= 200 && r.status < 300, b, headers: { get: n => h[n.toLowerCase()] || null }, body: [new Raw(b)], json: async () => JSON.parse(utf(b)) };
}
async function json(url, o) { const r = await http(url, { ...o, home: true }); let j = {}; try { j = await r.json(); } catch {} if (r.status >= 400) throw Object.assign(new Error(j.error || 'The server said no.'), { status: r.status }); return j; }
const b64 = b => { let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(s); };
const keepPhoto = async b => { const h = N.savePhoto(b64(b instanceof Raw ? b.b : new Uint8Array(b))); if (!h) throw new Error('That photo couldn’t be kept.'); have.full.add(h); return h; };
look.init((u, o) => http(u, { headers: o.headers, timeout: 25000 }), keepPhoto);
const have = { full: new Set(), small: new Set() };

// ---- the kitchen on this phone. A row is [id, { b: record, r: server's number, d: changed here, o: how it was }] ----
const rows = new Map(), subs = new Set();
const store = {
  async open() { const l = await (await fetch('/native/all')).json(); for (const x of l) rows.set(x.b.id, x); const p = JSON.parse(N.photos()); p.full.forEach(h => have.full.add(h)); p.small.forEach(h => have.small.add(h)); },
  keep(list) { if (!list.length) return; const e = N.put(JSON.stringify(list.map(([id, x]) => [id, x ? JSON.stringify(x) : null]))); if (e) throw new Error(e); for (const [id, x] of list) if (x) rows.set(id, x); else rows.delete(id); },
  tell(list, from) { if (list.length) for (const f of subs) f(list, from); },
  all: () => [...rows.values()].filter(x => !x.b.d).map(x => x.b),
  save(list, from) { const out = []; for (const r of list) { if (!r || typeof r.id !== 'string' || (!r.d && typeof r.t !== 'string')) throw new Error('That could not be saved.'); const o = rows.get(r.id); if (o && same(o.b, r)) continue; out.push([r.id, { b: r, r: o ? o.r : 0, d: 1, o: o ? (o.d ? o.o : o.r ? o.b : null) : null }]); } this.keep(out); this.tell(list, from || 'here'); },
  waiting(max = 400) { const l = []; for (const x of rows.values()) if (x.d) { l.push({ id: x.b.id, base: x.o || null, mine: x.b }); if (l.length >= max) break; } return l; },
  sent(list) { const out = []; for (const c of list) { const o = rows.get(c.id); if (o) out.push([c.id, same(o.b, c.mine) ? { b: o.b, r: Math.max(o.r, 1), d: 0, o: null } : { b: o.b, r: Math.max(o.r, 1), d: 1, o: c.mine }]); } this.keep(out); },
  receive(list) { const out = [], put = new Map(); for (const { rev, body } of list) { const o = put.get(body.id) || rows.get(body.id); if (o && o.d) { const m = merge(o.o || null, o.b, body); put.set(body.id, { b: m, r: rev, d: same(m, body) ? 0 : 1, o: body }); if (!same(m, o.b)) out.push(m); } else { if (!o || !same(o.b, body)) out.push(body); put.set(body.id, { b: body, r: rev, d: 0, o: null }); } } this.keep([...put]); this.tell(out, 'server'); },
  fresh() { this.keep([...rows].map(([id, x]) => [id, x.b.d ? null : { b: x.b, r: 0, d: 1, o: null }])); },
  wipe() { N.wipe(); rows.clear(); },
  wanted() { const l = new Set(); for (const { b } of rows.values()) if (!b.d) for (const h of [b.photo, ...(b.more || [])]) if (h && okHash(h)) l.add(h); return l; },
};

// ---- the server at home ----
function tidy(a) { let s = String(a || '').trim().replace(/^https?:\/\//i, '').replace(/^\\\\/, '').split(/[\\/]/)[0]; if (!/^[\w.-]+(:\d{1,5})?$/.test(s)) throw new Error('That address doesn’t look right. Type the numbers the server window shows, like 192.168.1.20.'); if (!/:\d+$/.test(s)) s += ':' + PORT; return 'http://' + s; }
async function hello(address, timeout = 4000) { const url = tidy(address), j = await json(url + '/pc/hello', { timeout }); if (j.app !== 'PantryCraft') throw new Error('Something else is running at that address.'); return { id: j.id, name: j.name, recipes: j.recipes, food: j.food, url }; }
const around = async () => { const r = await ask(id => N.find(id), null, 8000); try { return JSON.parse(r.text); } catch { return []; } };
class Sync {
  constructor(cfg) { this.cfg = cfg; this.state = { on: false, photos: 0 }; N.server(cfg.url, cfg.token); this.f = (_l, from) => { if (from !== 'server') this.kick(); }; subs.add(this.f); this.loop(); }
  put(s) { const n = { ...this.state, ...s }; if (!same(n, this.state)) { this.state = n; push(); } }
  kick() { clearTimeout(this._k); this._k = setTimeout(() => { if (this.wait) this.wait.abort(); else if (this.nap) this.nap(); }, 250); }
  post(p, o) { return json(this.cfg.url + p, { method: 'POST', headers: { Authorization: 'Bearer ' + this.cfg.token }, body: JSON.stringify(o), timeout: 120000 }); }
  // Only ever talk to the server this phone was connected to. On somebody else's network that address could be anything.
  async meet() {
    let h = null; try { h = await hello(this.cfg.url); } catch {} if (h && h.id === this.cfg.id) return;
    const s = (await around()).find(x => x.id === this.cfg.id); if (!s) throw new Error('away'); if (s.url !== this.cfg.url) { this.cfg.url = s.url; save(); N.server(s.url, this.cfg.token); }
  }
  async round() {
    for (let i = 0; i < 500 && !this.done; i++) {
      const out = store.waiting(), r = await this.post('/pc/sync', { since: this.cfg.since || 0, changes: out }); if (this.done) return;
      if (r.kitchen !== this.cfg.kitchen) { store.fresh(); this.cfg.kitchen = r.kitchen; this.cfg.since = 0; save(); continue; }
      if (out.length) store.sent(out); store.receive(r.list); this.cfg.since = r.rev; save(); if (!r.more && !store.waiting(1).length) return;
    }
  }
  async photos() {
    if (this._p) { this._again = true; return; } this._p = true;
    try {
      const want = [...store.wanted()], mine = want.filter(h => have.full.has(h)), need = want.filter(h => !have.full.has(h) && !have.small.has(h)); let left = need.length;
      for (let i = 0; i < mine.length && !this.done; i += 2000) { const { need: lack } = await this.post('/pc/lacks', { photos: mine.slice(i, i + 2000) }); for (const h of lack) if (okHash(h) && !this.done) await ask(id => N.sendPhoto(id, h), null, 180000); }
      const get = async () => { while (need.length && !this.done && this.state.on) { const h = need.pop(), r = await ask(id => N.getPhoto(id, h), null, 60000); if (r.status === 200) have.small.add(h); left--; if (left % 10 === 0) this.put({ photos: left }); } };
      await Promise.all([get(), get(), get()]); this.put({ photos: 0 });
    } catch {} finally { this._p = false; if (this._again && !this.done) { this._again = false; this.photos(); } }
  }
  async loop() {
    let wait = 2000;
    while (!this.done) {
      try {
        if (!this.state.on) { await this.meet(); N.server(this.cfg.url, this.cfg.token); } await this.round(); if (this.done) break; this.put({ on: true, error: null, gone: false }); this.photos(); wait = 2000;
        this.wait = new AbortController(); try { await json(`${this.cfg.url}/pc/wait?since=${this.cfg.since || 0}`, { headers: { Authorization: 'Bearer ' + this.cfg.token }, signal: this.wait.signal, timeout: 45000 }); } catch (e) { if (e.name !== 'AbortError') throw e; } finally { this.wait = null; }
      } catch (e) {
        if (this.done) break; this.put({ on: false, photos: 0, gone: e.status === 401, error: e.status === 401 ? 'The server no longer knows this phone. Connect again with the code.' : 'The server isn’t in reach. Everything still works here, and changes are sent when you’re home again.' });
        await new Promise(r => { this.nap = r; setTimeout(r, e.status === 401 ? 60000 : wait); }); this.nap = null; wait = Math.min(60000, wait * 1.7);
      }
    }
  }
  stop() { this.done = true; subs.delete(this.f); clearTimeout(this._k); if (this.wait) this.wait.abort(); if (this.nap) this.nap(); }
}

// ---- what the screens call ----
let cfg = {}, sync = null, up = { at: 'none' }, news = null; try { cfg = JSON.parse(N.meta('cfg') || '{}'); } catch {}
const save = () => N.setMeta('cfg', JSON.stringify(cfg)), view = () => ({ app: true, phone: true, version: info.version, server: cfg.server ? { name: cfg.server.name, url: cfg.server.url, ...(sync ? sync.state : {}) } : null, update: up, busy: null }), push = () => emit('view', view());
function join() { if (sync) sync.stop(); sync = cfg.server ? new Sync(cfg.server) : null; if (!cfg.server) N.server('', ''); push(); }
subs.add((l, from) => { if (from !== 'window') emit('changed', l); });
const nums = v => String(v).split('.').map(n => parseInt(n, 10) || 0), newer = (a, b) => { const x = nums(a), y = nums(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
const api = {
  start: async () => { await store.open(); join(); const see = () => api.updateCheck().catch(() => {}); setTimeout(see, 6000); setInterval(see, 3 * 3600e3); return { list: store.all(), view: view(), old: false }; },
  save: l => store.save(l, 'window'), photo: b => keepPhoto(b),
  find: around, check: a => hello(a),
  connect: async (url, code, how) => {
    if (!cfg.pc) cfg.pc = crypto.randomUUID(); const u = tidy(url), j = await json(u + '/pc/pair', { method: 'POST', body: JSON.stringify({ code, name: info.model, pc: cfg.pc, phone: true }), timeout: 10000 }); if (sync) { sync.stop(); sync = null; }
    if (how === 'replace') { const gone = store.all().map(x => ({ id: x.id, d: true })); store.wipe(); store.tell(gone, 'server'); } else store.fresh();
    cfg.server = { url: u, token: j.token, name: j.name, id: j.id, kitchen: j.kitchen, since: 0 }; save(); join(); return view();
  },
  disconnect: () => { if (sync) sync.stop(); sync = null; cfg.server = null; save(); join(); },
  recipe: u => look.recipe(u), barcode: c => look.barcode(c), open: u => N.open(u), guide: () => N.open('https://github.com/cells2cancer/PantryCraft/blob/main/docs/GUIDE.md'), awake: on => N.awake(!!on), print: () => N.print(), bars: dark => N.bars(!!dark),
  updateCheck: async () => {
    if (up.at === 'loading' || up.at === 'ready') return up; const r = await http(UPDATES + '?t=' + Date.now(), { timeout: 15000 }); if (!r.ok) throw new Error('GitHub didn’t answer. Try again later.'); const j = await r.json(), a = j.android;
    news = a && /^\d+\.\d+\.\d+$/.test(a.version) && /^[0-9a-f]{64}$/.test(a.sha256) && /^https:\/\/(raw\.githubusercontent|github)\.com\/cells2cancer\/PantryCraft\//i.test(a.url) ? a : null; up = news && newer(news.version, info.version) ? { at: 'found', version: news.version } : { at: 'none' }; push(); return up;
  },
  updateGet: async () => { if (up.at !== 'found') return up; await api.updateCheck().catch(() => {}); if (up.at !== 'found') return up; const was = up; up = { ...was, at: 'loading', p: 0 }; push(); const r = await ask(id => N.update(id, news.url, news.sha256, news.size || 0), p => { up = { ...was, at: 'loading', p: +p }; push(); }); if (r.status !== 200) { up = was; push(); throw new Error(/^The update/.test(r.text) ? r.text : 'The update couldn’t be downloaded.'); } up = { ...was, at: 'ready' }; push(); N.install(); return up; },
  updateApply: () => N.install(), updatePage: () => N.open('https://github.com/cells2cancer/PantryCraft'),
};
window.__woke = () => { if (sync) { if (sync.state.on) sync.kick(); else if (sync.nap) sync.nap(); } };
window.pc = { phone: true, photos: '/photo/', call: async (n, ...a) => { if (!Object.hasOwn(api, n)) throw new Error('That isn’t possible on a phone.'); return api[n](...a); }, on: f => { tellUi = f; } };
