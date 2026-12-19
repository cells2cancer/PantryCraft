// The same screens run in two places: inside the app, and in a phone's browser that is connected to the server.
const inApp = !!window.pc;
let tell = () => {}, rev = 0; const seen = new Map();
const post = async (p, o, raw) => { const r = await fetch(p, { method: 'POST', headers: { 'x-pantry': 'web', ...(raw ? {} : { 'Content-Type': 'application/json' }) }, body: raw ? o : JSON.stringify(o || {}) }); let j = {}; try { j = await r.json(); } catch {} if (!r.ok) throw Object.assign(new Error(j.error || 'The server didn’t answer.'), { status: r.status }); return j; };
let queue = [], going = false, online = true;
const web = {
  async start() { const list = []; rev = 0; for (;;) { const r = await post('/pc/sync', { since: rev }); for (const x of r.list) { seen.set(x.body.id, x.body); if (!x.body.d) list.push(x.body); } rev = r.rev; web.name = r.name; if (!r.more) break; } watch(); return { list: list.filter(r => !seen.get(r.id).d), view: { app: false, server: { name: web.name, on: true } }, old: false }; },
  async save(l) { for (const r of l) { const q = queue.find(x => x.id === r.id); if (q) q.mine = r; else queue.push({ id: r.id, base: seen.get(r.id) || null, mine: r }); } await flush(); },
  photo: async b => (await post('/pc/newphoto', b, true)).photo, login: code => post('/pc/pair', { code }), logout: () => post('/pc/logout'),
  recipe: u => tool('recipe', u), barcode: c => tool('barcode', c), open: u => { window.open(u, '_blank', 'noopener'); }, print: () => window.print(),
  awake: async on => { try { if (on) web.lock = await navigator.wakeLock.request('screen'); else if (web.lock) { web.lock.release(); web.lock = null; } } catch {} },
};
const tool = async (name, arg) => { const r = await post('/pc/tool', { name, arg }); if (r.error) throw new Error(r.error); return r.ok; };
const status = on => { if (on !== online) { online = on; tell('view', { app: false, server: { name: web.name, on } }); } };
function take(r) { const l = r.list.map(x => x.body); for (const b of l) seen.set(b.id, b); rev = Math.max(rev, r.rev); const fresh = l.filter(b => !queue.some(q => q.id === b.id)); if (fresh.length) tell('changed', fresh); }
async function flush() { if (going) return; going = true; try { while (queue.length) { const now = queue; queue = []; try { take(await post('/pc/sync', { since: rev, changes: now })); status(true); } catch (e) { for (const n of now) { const later = queue.find(x => x.id === n.id); if (later) later.base = n.base; else queue.push(n); } status(false); if (e.status === 401) return tell('login'); break; } } } finally { going = false; } }
async function watch() { if (web.on) return; web.on = true; for (;;) { try { const r = await fetch('/pc/wait?since=' + rev); if (r.status === 401) { web.on = false; return tell('login'); } const j = await r.json(); status(true); if (queue.length) await flush(); if (j.rev > rev) take(await post('/pc/sync', { since: rev })); } catch { status(false); await new Promise(r => setTimeout(r, 3000)); } } }

export const api = inApp ? new Proxy({}, { get: (_t, n) => (...a) => window.pc.call(n, ...a) }) : web;
export const onEvent = f => { tell = f; if (inApp) window.pc.on(f); };
export const isApp = inApp, isPhone = inApp && !!window.pc.phone, isPc = isApp && !isPhone;   // isApp: keeps its own copy of the kitchen. isPhone: the Android app.
export const pic = (h, small) => (h ? (inApp ? `${window.pc.photos || 'pc://photo/'}${h}` : `/pc/photo/${h}`) + (small ? '?s' : '') : '');
