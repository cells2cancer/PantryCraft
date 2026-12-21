'use strict';
// PantryCraft: the app. Works on its own; a server is optional.
const { app, BrowserWindow, ipcMain, dialog, shell, net, protocol, session, Menu, nativeImage, powerSaveBlocker, clipboard } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;
const crypto = require('crypto');
if (process.env.PC_DATA) app.setPath('userData', process.env.PC_DATA);
protocol.registerSchemesAsPrivileged([{ scheme: 'pc', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit(); else boot();

function boot() {
  app.setAppUserModelId('app.pantrycraft.kitchen');
  const { isWin, readJson, writeJson, relaunch, shortcuts, guide } = require('./util'), { Store, okHash, sniff } = require('./store'), remote = require('./remote'), look = require('./lookup'), ball = require('./ball'), imp = require('./importers'), { Updates, PAGE } = require('./updates');
  const data = app.getPath('userData'), cfgFile = path.join(data, 'settings.json'), icon = path.join(__dirname, '..', 'assets', isWin ? 'icon.ico' : 'icon.png');
  let w = null, store, sync = null, cfg, upd = null, awake = null, busy = null;
  const save = () => writeJson(cfgFile, cfg), emit = (ch, d) => { if (w && !w.isDestroyed()) w.webContents.send('pc', ch, d); };
  const view = () => ({ app: true, version: app.getVersion(), server: cfg.server ? { name: cfg.server.name, url: cfg.server.url, ...(sync ? sync.state : {}) } : null, update: upd ? upd.view() : null, busy });
  const push = () => emit('view', view()), doing = text => p => { busy = text ? { text, p: typeof p === 'number' ? p : 0 } : null; push(); };
  const work = async (text, f) => { if (busy) throw new Error('One moment, it’s still busy with something else.'); const go = doing(text); go(0); try { return await f(go); } finally { busy = null; push(); } };
  function join() { if (sync) sync.stop(); sync = null; if (cfg.server) sync = new remote.Sync(store, cfg.server, save, push); push(); }
  const pick = async o => { const r = await dialog.showOpenDialog(w, o); return r.canceled ? null : r.filePaths[0]; };

  const api = {
    start: async () => ({ list: store.all(), view: view(), old: !store.count('recipe') && !store.count('item') && await imp.hasOld() }),
    save: l => { store.save(l, 'window'); },
    photo: async b => store.photo(Buffer.from(b)),
    pickPhoto: async () => { const f = await pick({ title: 'Choose a photo', filters: [{ name: 'Photos', extensions: ['jpg', 'jpeg', 'png', 'webp', 'gif'] }], properties: ['openFile'] }); return f ? store.photo(await fsp.readFile(f)) : null; },
    pastePhoto: async () => { let i = null; for (const c of await clipboard.read()) { const k = c.types.find(x => /^image\/(png|jpe?g|bmp|webp)/.test(x)); if (k) { i = nativeImage.createFromBuffer(Buffer.from(await (await c.getType(k)).arrayBuffer())); break; } } if (!i || i.isEmpty()) throw new Error('There’s no picture copied right now. Copy one first, then try again.'); return store.photo((i.getSize().width > 1600 ? i.resize({ width: 1600, quality: 'better' }) : i).toJPEG(88)); },
    // ---- server ----
    find: () => remote.discover([cfg.server && cfg.server.url, cfg.last].filter(Boolean)),
    check: a => remote.hello(a),
    connect: async (url, code, how) => {
      if (!cfg.pc) cfg.pc = crypto.randomUUID(); const r = await remote.pair(url, code, cfg.pc); if (sync) { sync.stop(); sync = null; }
      if (how === 'replace') { const gone = store.all().map(x => ({ id: x.id, d: true })); store.wipe(); store.tell(gone, 'server'); } else store.fresh();
      cfg.server = { url: r.url, token: r.token, name: r.name, kitchen: r.kitchen, since: 0 }; cfg.last = r.url; save(); join(); return view();
    },
    disconnect: () => { if (sync) sync.stop(); sync = null; cfg.server = null; save(); push(); },
    // ---- in and out ----
    importOld: () => work('Bringing over your kitchen', go => imp.fromOld(store, null, go)),
    importFile: async () => { const f = await pick({ title: 'Choose a file to bring in', filters: [{ name: 'Recipes and backups', extensions: ['pantrycraft', 'json', 'paprikarecipes', 'paprikarecipe'] }], properties: ['openFile'] }); return f ? work('Reading the file', go => imp.any(store, f, go)) : null; },
    backup: async () => { const r = await dialog.showSaveDialog(w, { title: 'Save a backup', defaultPath: path.join(app.getPath('documents'), `PantryCraft ${new Date().toISOString().slice(0, 10)}.pantrycraft`), filters: [{ name: 'PantryCraft backup', extensions: ['pantrycraft'] }] }); return r.canceled ? null : work('Saving a backup', async go => { await imp.backup(store, r.filePath, go); return path.basename(r.filePath); }); },
    canning: () => work('Bringing in the canning recipes', async go => { const { serves } = await import(require('url').pathToFileURL(path.join(__dirname, '..', 'ui', 'core', 'parse.js')).href); return ball.gather({ open: look.open, recipe: look.recipe, photo: b => store.photo(b), has: id => !!store.q.get.get(id), save: l => store.save(l, 'import'), serves, progress: go, ...(process.env.PC_TEST ? { pause: 0 } : {}) }); }),
    recipe: u => look.recipe(u), barcode: c => look.barcode(c),
    open: u => { if (/^https?:\/\//i.test(u)) return shell.openExternal(u); }, guide: () => { guide(app, shell); },
    awake: on => { if (on && awake === null) awake = powerSaveBlocker.start('prevent-display-sleep'); else if (!on && awake !== null) { powerSaveBlocker.stop(awake); awake = null; } },
    print: () => { w.webContents.print({ printBackground: false }, () => {}); },
    updateCheck: () => upd.check(), updateGet: () => upd.fetch(), updatePage: () => shell.openExternal(PAGE), updateApply: () => { relaunch(app); app.quit(); },
  };
  ipcMain.handle('pc', async (e, name, ...a) => { if (!w || e.sender !== w.webContents || !Object.hasOwn(api, name)) return { error: 'Not allowed' }; try { return { ok: await api[name](...a) }; } catch (err) { if (process.env.PC_TEST) console.error(name, err); return { error: err.message || String(err) }; } });

  function makeWindow() {
    const b = cfg.window || { width: 1280, height: 820 };
    w = new BrowserWindow({ ...b, minWidth: 420, minHeight: 520, show: false, backgroundColor: '#fbfaf8', icon, title: 'PantryCraft', titleBarStyle: 'hidden', titleBarOverlay: { color: '#fbfaf8', symbolColor: '#5a403a', height: 34 }, webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, nodeIntegration: false } });
    w.removeMenu(); if (cfg.max) w.maximize(); w.loadFile(path.join(__dirname, '..', 'ui', 'index.html')); w.once('ready-to-show', () => { if (!process.env.PC_HIDDEN) w.show(); });
    w.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; }); w.webContents.on('will-navigate', e => e.preventDefault());
    w.on('close', () => { cfg.max = w.isMaximized(); cfg.window = w.getNormalBounds(); save(); }); w.on('closed', () => { w = null; });
    w.webContents.on('before-input-event', (e, i) => { if (i.type !== 'keyDown' || !i.control) return; const z = w.webContents.getZoomLevel(); if (i.key === '=' || i.key === '+') { w.webContents.setZoomLevel(Math.min(4, z + .5)); e.preventDefault(); } else if (i.key === '-') { w.webContents.setZoomLevel(Math.max(-3, z - .5)); e.preventDefault(); } else if (i.key === '0') { w.webContents.setZoomLevel(0); e.preventDefault(); } });
    w.webContents.on('context-menu', (_e, p) => { const m = []; for (const s of p.dictionarySuggestions || []) m.push({ label: s, click: () => w.webContents.replaceMisspelling(s) }); if (m.length) m.push({ type: 'separator' }); if (p.isEditable) m.push({ role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }); else if (p.selectionText) m.push({ role: 'copy' }); if (m.length) Menu.buildFromTemplate(m).popup({ window: w }); });
  }
  app.on('second-instance', () => { if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.on('window-all-closed', () => app.quit()); app.on('will-quit', () => { if (sync) sync.stop(); if (store) store.close(); });
  app.whenReady().then(async () => {
    session.defaultSession.setPermissionRequestHandler((_w, _p, cb) => cb(false)); cfg = readJson(cfgFile, {});
    store = new Store(data, b => { const i = nativeImage.createFromBuffer(b); if (i.isEmpty()) return null; const s = i.getSize(); return (s.width > 520 ? i.resize({ width: 520, quality: 'better' }) : i).toJPEG(80); });
    store.on((l, from) => { if (from !== 'window') emit('changed', l); });
    look.init(require('./get'), b => store.photo(b));
    protocol.handle('pc', async q => { const u = new URL(q.url), h = u.pathname.slice(1); if (u.host !== 'photo' || !okHash(h)) return new Response('', { status: 404 }); if (!store.has(h) && sync && sync.state.on) await sync.one(h).catch(() => {}); const f = u.searchParams.has('s') ? await store.small(h) : store.file(h), b = f && (await fsp.readFile(f).catch(() => null)); return b ? new Response(b, { headers: { 'Content-Type': sniff(b), 'Cache-Control': 'max-age=31536000, immutable' } }) : new Response('', { status: 404 }); });
    upd = new Updates({ data, version: app.getVersion(), base: (global.__pantry || {}).base || app.getVersion(), get: (u, o) => net.fetch(u, { cache: 'no-store', ...o }), home: app.isPackaged ? null : process.env.PC_UPDATES, onChange: push });
    makeWindow(); join(); shortcuts(app, 'PantryCraft'); setTimeout(() => store.daily().catch(() => {}), 20000);
    const see = () => upd.check().catch(() => setTimeout(see, 10 * 60e3)); setTimeout(see, process.env.PC_UPDATES ? 500 : 9000); setInterval(() => upd.check().catch(() => {}), 3600e3);
    if (process.env.PC_TEST) global.__pc = { store, api, cfg, look, sync: () => sync };
  });
}
