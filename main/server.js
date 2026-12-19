'use strict';
// The part of Pantry Craft Server that other computers and phones in the house talk to.
const http = require('http');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const { atHome, bare, answer, PORT } = require('./net');
const { okHash, sniff } = require('./store');

const UI = path.join(__dirname, '..', 'ui');
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', woff2: 'font/woff2', png: 'image/png', svg: 'image/svg+xml', json: 'application/manifest+json' };
const SAFE = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'" };
const sha = s => crypto.createHash('sha256').update(s).digest('hex'), makeCode = () => String(crypto.randomInt(0, 1e6)).padStart(6, '0');
const COOKIE = 'pantrycraft', cookie = (t, days) => `${COOKIE}=${t}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${days * 86400}`;
const fromCookie = q => { const m = new RegExp(`(?:^|;\\s*)${COOKIE}=([\\w-]{20,100})(?:;|$)`).exec(q.headers.cookie || ''); return m ? m[1] : null; };
function browserName(ua = '') { const b = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser', o = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iPhone or iPad' : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : ''; return o ? `${b} on ${o}` : b; }

class Server {
  // cfg: { name, port, code, devices }, tools: { barcode, recipe } for browsers, which can't look things up themselves
  constructor(store, cfg, save, onChange, tools) { Object.assign(this, { store, cfg, save, onChange, tools }); this.tries = []; this.waiting = new Set(); store.on((l, from) => { if (from === 'here') store.number(); this.wake(); }); }
  hello() { return { app: 'PantryCraft', api: 1, id: this.store.meta('id'), name: this.cfg.name, port: this.port, recipes: this.store.count('recipe'), food: this.store.count('item') }; }
  async start() {
    this.store.number(); this.http = http.createServer((q, r) => this.handle(q, r).catch(e => { if (process.env.PC_TEST) console.error(e); if (!r.headersSent) this.json(r, 500, { error: e.told ? e.message : 'Something went wrong on the server.' }); else r.destroy(); }));
    this.http.requestTimeout = 180000; this.http.headersTimeout = 20000; this.http.keepAliveTimeout = 20000;
    for (let p = this.cfg.port || PORT, i = 0; ; i++) { try { await new Promise((ok, no) => { this.http.once('error', no); this.http.listen(p, '0.0.0.0', () => { this.http.off('error', no); ok(); }); }); this.port = p; break; } catch (e) { if (i >= 10 || e.code !== 'EADDRINUSE') throw e; p++; } }
    this.udp = answer(() => this.hello());
  }
  stop() { try { for (const w of this.waiting) w.go(); this.http.close(); this.http.closeAllConnections(); this.udp.close(); } catch {} }
  wake() { clearTimeout(this._w); this._w = setTimeout(() => { for (const w of [...this.waiting]) if (w.since < this.store.rev) w.go(); this.onChange(); }, 120); }
  json(r, code, o) { const b = Buffer.from(JSON.stringify(o)); r.writeHead(code, { 'Content-Type': 'application/json', 'Content-Length': b.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); r.end(b); }
  async body(q, max) { let n = 0; const l = []; for await (const b of q) { n += b.length; if (n > max) throw Object.assign(new Error('That’s too big.'), { told: true }); l.push(b); } return Buffer.concat(l); }
  device(q) { const b = /^Bearer ([\w-]{20,100})$/.exec(q.headers.authorization || ''), t = b ? b[1] : fromCookie(q); if (!t) return null; const h = sha(t); return this.cfg.devices.find(d => d.hash === h) || null; }
  seen(d) { if (Date.now() - d.seen > 30000) { d.seen = Date.now(); this.save(); this.onChange(); } }
  async pair(q, r, web, ip) {
    const now = Date.now(); this.tries = this.tries.filter(t => now - t < 10 * 60000); if (this.tries.length >= 10) return this.json(r, 429, { error: 'Too many wrong codes. Wait ten minutes and try again.' });
    const b = JSON.parse((await this.body(q, 4096)).toString() || '{}'), given = Buffer.from(String(b.code || '').replace(/\D/g, '').padEnd(6).slice(0, 6)), want = Buffer.from(this.cfg.code);
    if (!crypto.timingSafeEqual(given, want)) { this.tries.push(now); return this.json(r, 403, { error: 'That code doesn’t match. It’s shown in the Pantry Craft Server window.' }); }
    const token = crypto.randomBytes(32).toString('base64url'), name = (web ? browserName(q.headers['user-agent']) : String(b.name || 'Computer').replace(/[^\w .'-]/g, '').slice(0, 40)) || 'Computer', pc = web ? `web ${ip} ${name}` : String(b.pc || '').slice(0, 64);
    this.cfg.devices = [...this.cfg.devices.filter(d => !(pc && d.pc === pc)), { id: crypto.randomUUID(), pc, name, web: !!web, ...(b.phone ? { phone: true } : {}), hash: sha(token), at: now, seen: now }]; this.save(); this.onChange();
    if (web) { r.setHeader('Set-Cookie', cookie(token, 365)); return this.json(r, 200, { ok: true }); } return this.json(r, 200, { token, kitchen: this.store.meta('id'), ...this.hello() });
  }
  async handle(q, r) {
    const ip = bare(q.socket.remoteAddress); if (!atHome(ip)) return q.socket.destroy(); const u = new URL(q.url, 'http://x'), p = u.pathname;
    if (q.method === 'GET' && !p.startsWith('/pc/')) {
      const f = p === '/' ? 'index.html' : p.slice(1); if (!/^[\w-]+(?:\/[\w-]+)*\.(html|js|css|woff2|png|svg|json)$/.test(f) || /^(server|package|logo-green)/.test(f)) return this.json(r, 404, { error: 'Not found' });
      const b = await fsp.readFile(path.join(UI, f)).catch(() => null); if (!b) return this.json(r, 404, { error: 'Not found' }); r.writeHead(200, { ...SAFE, 'Content-Type': TYPE[f.split('.').pop()], 'Content-Length': b.length, 'Cache-Control': /woff2$/.test(f) ? 'max-age=604800' : 'no-cache' }); return r.end(b);
    }
    if (p === '/pc/hello') return this.json(r, 200, this.hello());
    const web = !q.headers.authorization && q.headers['x-pantry'] === 'web'; let own = true; if (q.headers.origin) { try { own = new URL(q.headers.origin).host === q.headers.host; } catch { own = false; } }
    if (q.method === 'POST' && (!own || (!q.headers.authorization && p !== '/pc/pair' && !web))) return this.json(r, 403, { error: 'Not allowed' });   // only this page itself, never another website in the same browser
    if (p === '/pc/pair' && q.method === 'POST') return this.pair(q, r, web, ip);
    const d = this.device(q); if (!d) return this.json(r, 401, { error: 'Enter the connect code.' }); this.seen(d);
    const ph = /^\/pc\/photo\/([0-9a-f]{20})$/.exec(p);
    if (ph) {
      if (q.method === 'POST') { const h = await this.store.photo(await this.body(q, 30e6)); return this.json(r, h === ph[1] ? 200 : 400, h === ph[1] ? {} : { error: 'That photo didn’t arrive in one piece.' }); }
      const f = u.searchParams.has('s') ? await this.store.small(ph[1]) : this.store.file(ph[1]), b = f && (await fsp.readFile(f).catch(() => null)); if (!b) return this.json(r, 404, { error: 'Not found' });
      r.writeHead(200, { 'Content-Type': sniff(b), 'Content-Length': b.length, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private, max-age=31536000, immutable' }); return r.end(b);
    }
    if (p === '/pc/wait') {
      const since = Number(u.searchParams.get('since')) || 0; if (since < this.store.rev) return this.json(r, 200, { rev: this.store.rev });
      return new Promise(done => { const w = { since, go: () => { clearTimeout(t); this.waiting.delete(w); if (!r.destroyed) this.json(r, 200, { rev: this.store.rev }); done(); } }, t = setTimeout(w.go, 25000); this.waiting.add(w); r.on('close', () => { clearTimeout(t); this.waiting.delete(w); done(); }); });
    }
    if (q.method !== 'POST') return this.json(r, 404, { error: 'Not found' });
    if (p === '/pc/newphoto') return this.json(r, 200, { photo: await this.store.photo(await this.body(q, 30e6)) });
    const b = JSON.parse((await this.body(q, 60e6)).toString() || '{}');
    if (p === '/pc/sync') { if (!Array.isArray(b.changes)) b.changes = []; this.store.accept(b.changes, d.id); return this.json(r, 200, { kitchen: this.store.meta('id'), name: this.cfg.name, ...this.store.since(Number(b.since) || 0) }); }
    if (p === '/pc/lacks') return this.json(r, 200, { need: (b.photos || []).filter(h => okHash(h) && !this.store.has(h)) });
    if (p === '/pc/logout') { this.cfg.devices = this.cfg.devices.filter(x => x !== d); this.save(); this.onChange(); r.setHeader('Set-Cookie', cookie('', 0)); return this.json(r, 200, {}); }
    if (p === '/pc/tool' && Object.hasOwn(this.tools || {}, b.name)) { try { return this.json(r, 200, { ok: await this.tools[b.name](String(b.arg || '')) }); } catch (e) { return this.json(r, 200, { error: e.message }); } }
    return this.json(r, 404, { error: 'Not found' });
  }
}
module.exports = { Server, makeCode };
