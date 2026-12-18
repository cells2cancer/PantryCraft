const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const { Store } = require('../main/store'), { Server } = require('../main/server'), { Sync, pair } = require('../main/remote'), { merge } = require('../main/merge');
const dir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'pc-')), wait = async (f, ms = 8000) => { for (const t = Date.now(); Date.now() - t < ms;) { if (await f()) return; await new Promise(r => setTimeout(r, 40)); } throw new Error('timed out'); };
process.env.PC_FIND = '28481';
async function house() { const store = new Store(dir()), cfg = { name: 'House', port: 28480, code: '123456', devices: [] }, srv = new Server(store, cfg, () => {}, () => {}, {}); await srv.start(); return { store, srv, cfg, url: `127.0.0.1:${srv.port}` }; }
const join = async (h, store, name) => { const p = await pair(h.url, '123456', name), cfg = { url: p.url, token: p.token, name: p.name, kitchen: p.kitchen, since: 0 }; store.fresh(); return new Sync(store, cfg, () => {}, () => {}); };
test('two changes to one food both count', () => {
  const b = { id: 'i', t: 'item', name: 'Corn', price: 1, lots: [{ id: 'a', n: 5, place: 'p' }] }, m = merge(b, { ...b, price: 2, lots: [{ id: 'a', n: 4, place: 'p' }] }, { ...b, name: 'Sweet corn', lots: [{ id: 'a', n: 3, place: 'p' }, { id: 'c', n: 1, place: 'q' }] });
  assert.equal(m.name, 'Sweet corn'); assert.equal(m.price, 2); assert.deepEqual(m.lots.map(l => l.n), [2, 1]); assert.deepEqual(merge(b, { id: 'i', d: true }, { ...b, name: 'x' }).name, 'x');
  assert.deepEqual(merge(b, { ...b, lots: [] }, { ...b, lots: [{ id: 'a', n: 4, place: 'p' }] }).lots, []);
});
test('server, two computers, photos, and being apart', async () => {
  const h = await house(), a = new Store(dir()), b = new Store(dir()); a.save([{ id: 'recipe-1', t: 'recipe', name: 'Soup', tags: [] }, { id: 'item-1', t: 'item', name: 'Corn', lots: [{ id: 'l', n: 5, place: '' }] }]);
  const ph = await a.photo(Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), Buffer.alloc(5000, 7)])); a.save([{ id: 'recipe-2', t: 'recipe', name: 'Pie', photo: ph, tags: [] }]);
  let sa = await join(h, a, 'A'), sb = await join(h, b, 'B'); await wait(() => b.all().length === 3); await wait(() => b.has(ph)); assert.ok(h.store.has(ph));
  b.save([{ ...b.get('recipe-1'), name: 'Tomato soup' }]); await wait(() => a.get('recipe-1').name === 'Tomato soup', 3000);
  h.srv.stop(); await wait(() => !sa.state.on && !sb.state.on); a.save([{ ...a.get('item-1'), lots: [{ id: 'l', n: 4, place: '' }] }]); b.save([{ ...b.get('item-1'), price: 2, lots: [{ id: 'l', n: 3, place: '' }] }]); a.save([{ id: 'recipe-2', d: true }]); assert.equal(a.get('item-1').lots[0].n, 4);
  h.srv = new Server(h.store, h.cfg, () => {}, () => {}, {}); await h.srv.start(); await wait(() => a.get('item-1').lots[0].n === 2 && b.get('item-1').lots[0].n === 2 && a.get('item-1').price === 2 && !b.get('recipe-2'), 45000);
  sa.stop(); sb.stop(); h.srv.stop(); assert.equal(a.waiting().length + b.waiting().length, 0);
});
test('strangers and other websites stay out', async () => {
  const h = await house(), ask = (p, o = {}) => new Promise(r => { const q = http.request({ host: '127.0.0.1', port: h.srv.port, path: p, method: o.method || 'GET', headers: o.headers || {} }, x => { x.resume(); r(x.statusCode); }); q.end(o.body); });
  assert.equal(await ask('/pc/sync', { method: 'POST', headers: { 'x-pantry': 'web' }, body: '{}' }), 401); assert.equal(await ask('/pc/sync', { method: 'POST', headers: { 'x-pantry': 'web', origin: 'http://evil.example' }, body: '{}' }), 403); assert.equal(await ask('/pc/photo/' + 'a'.repeat(20)), 401); assert.equal(await ask('/../main/server.js'), 404); assert.equal(await ask('/server.html'), 404); assert.equal(await ask('/'), 200); assert.equal(await ask('/core/foods.js'), 200);
  for (let i = 0; i < 10; i++) assert.equal(await ask('/pc/pair', { method: 'POST', body: '{"code":"000000"}' }), 403); assert.equal(await ask('/pc/pair', { method: 'POST', body: '{"code":"123456"}' }), 429); h.srv.stop();
});
test('two people changing a price keep both in the tracker', () => {
  const a = { d: '2026-01-01', p: 1, at: 1 }, x = { d: '2026-02-01', p: 2, at: 2 }, y = { d: '2026-01-15', p: 3, at: 3 }, b = { id: 'i', t: 'item', name: 'Corn', price: 1, was: [a], lots: [] };
  assert.deepEqual(merge(b, { ...b, price: 2, was: [a, x] }, { ...b, price: 3, was: [a, y] }).was, [a, y, x]); assert.deepEqual(merge({ ...b, was: [a, x] }, { ...b, was: [x] }, { ...b, was: [a, x, y] }).was, [y, x]);
});
