'use strict';
// Brings a kitchen in from somewhere else: the earlier Pantry Craft, its backup file, or recipes from Paprika.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const zlib = require('zlib');
const os = require('os');
const yauzl = require('yauzl');
const yazl = require('yazl');
const old = require('./oldpantry');
const { okHash } = require('./store');
const core = n => import(require('url').pathToFileURL(path.join(__dirname, '..', 'ui', 'core', n)).href);

const oldFolder = () => process.env.PC_OLD || path.join(process.env.APPDATA || path.join(os.homedir(), ...(process.platform === 'win32' ? ['AppData', 'Roaming'] : ['.config'])), 'pantry-and-plate-desktop');
async function hasOld() { const l = await fsp.readdir(path.join(oldFolder(), 'IndexedDB')).catch(() => []); return l.some(n => /pantry.*\.leveldb$/.test(n)); }
const isPhoto = v => typeof v === 'string' && v.startsWith('data:image/');
async function keep(store, v) { if (!isPhoto(v)) return v && okHash(v) ? v : ''; const i = v.indexOf(','); if (i < 0) return ''; const b = Buffer.from(v.slice(i + 1), 'base64'); return b.length > 200 ? store.photo(b) : ''; }

async function fromOld(store, source, progress) {
  const all = []; const each = async r => {
    if (r.type === 'recipe' || r.type === 'pantry') { r.photo = await keep(store, r.photo); r.photos = (await Promise.all((r.photos || []).slice(0, 8).map(async p => ({ data: await keep(store, p && p.data) })))).filter(p => p.data); if (!r.photo && r.photos[0]) r.photo = r.photos[0].data; delete r.photoData; if (r.type === 'pantry' && r.photos.length) r.photo = r.photos[0].data; }
    all.push(r);
  };
  const res = source ? await old.readBackup(source, each, progress) : await old.read(oldFolder(), each, progress);
  const { convert } = await core('fromold.js'), { parseLine } = await core('parse.js'), { records, rules } = convert(all), by = new Map();
  for (const [line, item] of rules) { const p = line && parseLine(line); if (!p) continue; const id = 'rule-' + p.key, r = by.get(id) || { id, t: 'rule', key: p.key, items: [] }; if (!r.items.includes(item)) r.items.push(item); by.set(id, r); }
  const list = [...records, ...by.values()]; for (let i = 0; i < list.length; i += 500) { store.save(list.slice(i, i + 500), 'import'); await new Promise(r => setImmediate(r)); }
  return { recipes: records.filter(r => r.t === 'recipe').length, items: records.filter(r => r.t === 'item').length, places: records.filter(r => r.t === 'place').length, lost: res.lost };
}
const entries = (src, each) => new Promise((ok, no) => { const go = (e, z) => { if (e) return no(new Error('That file can’t be opened.')); z.on('error', no); z.on('end', ok); z.on('entry', x => { if (/\/$/.test(x.fileName) || x.uncompressedSize > 80e6) return z.readEntry(); z.openReadStream(x, async (er, s) => { if (er) return no(er); try { const l = []; for await (const b of s) l.push(b); await each(x.fileName, Buffer.concat(l)); z.readEntry(); } catch (err) { no(err); } }); }); z.readEntry(); }; Buffer.isBuffer(src) ? yauzl.fromBuffer(src, { lazyEntries: true }, go) : yauzl.open(src, { lazyEntries: true }, go); });

async function paprika(store, file, progress) {
  const { serves, minutes } = await core('parse.js'), list = []; let bad = 0;
  const one = async b => { let r; try { r = JSON.parse(zlib.gunzipSync(b).toString()); } catch { bad++; return; } const ph = r.photo_data ? await store.photo(Buffer.from(r.photo_data, 'base64')) : ''; const id = 'recipe-paprika-' + String(r.uid || r.name).replace(/[^\w-]/g, '').slice(0, 60), was = store.get(id);
    list.push({ ...(was || {}), id, t: 'recipe', name: r.name || 'Untitled', ing: r.ingredients || '', steps: r.directions || '', notes: r.notes || '', about: r.description || '', nutr: r.nutritional_info || '', makes: r.servings || '', serves: serves(r.servings), prep: r.prep_time || '', cook: r.cook_time || '', total: r.total_time || '', mins: minutes(r.total_time) || minutes(r.prep_time) + minutes(r.cook_time), src: r.source || '', url: r.source_url || '', tags: r.categories || [], photo: ph || (was && was.photo) || '', stars: r.rating || 0, added: Date.parse(r.created) || Date.now() }); progress(Math.min(0.95, list.length / 400)); };
  if (/\.paprikarecipe$/i.test(file)) await one(await fsp.readFile(file)); else await entries(file, async (_n, b) => one(b)); if (!list.length) throw new Error('There are no recipes in that file.'); store.save(list, 'import'); return { recipes: list.length, items: 0, lost: bad };
}
// ---- one file with everything in it, photos included ----
async function backup(store, file, progress) {
  const z = new yazl.ZipFile(), t = file + '.part', out = fs.createWriteStream(t), done = new Promise((ok, no) => { out.on('close', ok); out.on('error', no); z.on('error', no); }); z.outputStream.pipe(out);
  z.addBuffer(Buffer.from(JSON.stringify({ format: 'pantrycraft', version: 1, at: new Date().toISOString(), records: store.all() })), 'kitchen.json'); const l = [...store.wanted()].filter(h => store.has(h)); for (const h of l) z.addFile(store.file(h), `photos/${h}.jpg`, { compress: false });
  const all = (await Promise.all(l.map(h => fsp.stat(store.file(h)).then(s => s.size)))).reduce((a, b) => a + b, 1), tick = setInterval(() => progress(Math.min(0.99, out.bytesWritten / all)), 300); z.end(); try { await done; await fsp.rename(t, file); } catch (e) { await fsp.rm(t, { force: true }).catch(() => {}); throw e; } finally { clearInterval(tick); } return { photos: l.length };
}
async function restore(store, file, progress) {
  let recs = null, n = 0; await entries(file, async (name, b) => { if (name === 'kitchen.json') { const j = JSON.parse(b.toString()); if (j.format !== 'pantrycraft') throw new Error('That isn’t a Pantry Craft backup.'); recs = j.records; } else if (/^photos\/[0-9a-f]{20}\.jpg$/.test(name)) { await store.photo(b); if (++n % 50 === 0) progress(Math.min(0.98, n / 3000)); } }); if (!recs) throw new Error('That isn’t a Pantry Craft backup.');
  for (let i = 0; i < recs.length; i += 500) store.save(recs.slice(i, i + 500), 'import'); return { recipes: recs.filter(r => r.t === 'recipe').length, items: recs.filter(r => r.t === 'item').length, lost: 0 };
}
// A list of looked-up prices. It only fills in food that has no price yet, and the price tracker says where each one came from.
async function prices(store, j) {
  const { track, today } = await core('kitchen.js'), { words } = await core('parse.js'), key = i => words(`${i.name} ${i.brand || ''}`).join(' '), out = [];
  for (const r of store.all()) {
    if (r.t !== 'item' || r.d || +r.price > 0 || r.meal) continue; const p = j.list.find(x => x.id === r.id) || j.list.find(x => key(x) === key(r) && (!x.size || !r.size || x.size === r.size)); if (!p || !(p.price > 0)) continue;
    out.push(track(r, { ...r, price: +(+p.price).toFixed(2), ...(p.size && (!r.size || p.fix) ? { size: p.size, sizeUnit: p.sizeUnit || 'oz' } : {}) }, j.date || today(), String(p.from || '').slice(0, 60)));
  }
  const n = out.length, ice = new Set(store.all().filter(p => p.t === 'place' && p.kind === 'freezer').map(p => p.id));
  for (const id of j.frozen || []) { const r = out.find(x => x.id === id) || store.get(id); if (!r || r.d || !r.lots) continue; const lots = r.lots.map(l => (l.fz == null && !ice.has(l.place) ? { ...l, fz: true } : l)); if (lots.some((l, i) => l !== r.lots[i])) { const x = { ...r, lots }, at = out.indexOf(r); if (at >= 0) out[at] = x; else out.push(x); } }
  if (out.length) store.save(out, 'import'); return { prices: n };
}
async function any(store, file, progress) { if (/\.json$/i.test(file) && (await fsp.stat(file)).size < 2e6) { let j; try { j = JSON.parse(await fsp.readFile(file, 'utf8')); } catch {} if (j && j.pantrycraft === 'prices' && Array.isArray(j.list)) return prices(store, j); } if (/\.paprikarecipes?$/i.test(file)) return paprika(store, file, progress); if (/\.json$/i.test(file)) return fromOld(store, file, progress); if (/\.pantrycraft$|\.zip$/i.test(file)) return restore(store, file, progress); throw new Error('Pantry Craft can’t read that kind of file.'); }
module.exports = { hasOld, fromOld, any, backup, prices };
