'use strict';
// PantryCraft Server: runs on the computer that's always on, and keeps every computer and phone in the house the same.
const { app, BrowserWindow, ipcMain, dialog, shell, net, Tray, Menu, nativeImage, clipboard, session, Notification } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
if (process.env.PC_DATA) app.setPath('userData', process.env.PC_DATA);
if (!app.requestSingleInstanceLock()) app.quit(); else boot();

function boot() {
  app.setAppUserModelId('app.pantrycraft.server');
  const { isWin, isLinux, readJson, writeJson, relaunch, autostart, shortcuts, guide } = require('./util'), { Store } = require('./store'), { Server, makeCode } = require('./server'), lan = require('./net'), look = require('./lookup'), imp = require('./importers'), { Updates, PAGE } = require('./updates');
  const data = app.getPath('userData'), cfgFile = path.join(data, 'server.json'), icon = path.join(__dirname, '..', 'assets', isWin ? 'server.ico' : 'server.png');
  let w = null, tray = null, store, srv, cfg, upd = null, quitting = false, problem = null, busy = null; const save = () => writeJson(cfgFile, cfg);
  const emit = (ch, d) => { if (w && !w.isDestroyed()) w.webContents.send('pc', ch, d); };
  const view = () => ({ name: cfg.name, code: cfg.code, problem, busy, addresses: srv && srv.port ? lan.addresses().map(ip => `http://${ip}:${srv.port}`) : [], host: os.hostname(), recipes: store.count('recipe'), food: store.count('item'), devices: cfg.devices.map(({ id, name, web, phone, at, seen }) => ({ id, name, web, phone, at, seen })), auto: cfg.auto, self: !!cfg.self, linux: isLinux, version: app.getVersion(), update: upd ? upd.view() : null });
  let t; const push = () => { if (!t) t = setTimeout(() => { t = null; if (store) emit('view', view()); }, 200); };
  const show = () => { if (!w) return; if (w.isMinimized()) w.restore(); w.show(); w.focus(); }, quit = () => { quitting = true; if (srv) srv.stop(); app.quit(); };
  const admin = c => new Promise((ok, no) => { const { execFile } = require('child_process'), sys = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32'), q = s => "'" + s.replace(/'/g, "''") + "'"; execFile(path.join(sys, 'WindowsPowerShell', 'v1.0', 'powershell.exe'), ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(`$p = Start-Process -FilePath ${q(path.join(sys, 'cmd.exe'))} -ArgumentList ${q(c)} -Verb RunAs -WindowStyle Hidden -Wait -PassThru; exit $p.ExitCode`, 'utf16le').toString('base64')], { windowsHide: true }, e => (e ? no(new Error('Windows asked for permission and it was not given.')) : ok())); });
  // Updating by itself: fetch what's new and start again, back by the clock if that's where it was. Anything that goes wrong waits for the next look.
  let going = false; const alone = async () => {
    if (!cfg.self || going || busy || !upd) return; going = true;
    try { if (upd.view().at === 'found') await upd.fetch(); if (upd.view().at === 'ready' && !busy) { relaunch(app, w && !w.isVisible() ? ['--hidden'] : []); quit(); } } catch {} finally { going = false; }
  };
  const api = {
    start: async () => view(), rename: n => { n = String(n).trim().slice(0, 40); if (n) { cfg.name = n; save(); push(); } }, newCode: () => { cfg.code = makeCode(); save(); push(); }, remove: id => { cfg.devices = cfg.devices.filter(d => d.id !== id); save(); push(); },
    auto: on => { cfg.auto = !!on; save(); autostart(app, cfg.auto); push(); }, copy: s => clipboard.writeText(String(s)), openWeb: () => shell.openExternal(`http://${lan.addresses()[0] || '127.0.0.1'}:${srv.port}/`),
    firewall: async () => { if (!isWin) throw new Error('Only needed on Windows.'); const n = 'PantryCraft Server'; await admin(`/d /s /c "netsh advfirewall firewall delete rule name="${n}" & netsh advfirewall firewall add rule name="${n}" dir=in action=allow program="${process.execPath}" enable=yes profile=any remoteip=localsubnet"`); },
    backup: async () => { const r = await dialog.showSaveDialog(w, { title: 'Save a backup', defaultPath: path.join(app.getPath('documents'), `PantryCraft ${new Date().toISOString().slice(0, 10)}.pantrycraft`), filters: [{ name: 'PantryCraft backup', extensions: ['pantrycraft'] }] }); if (r.canceled) return null; busy = 'Saving a backup'; push(); try { await imp.backup(store, r.filePath, () => {}); return path.basename(r.filePath); } finally { busy = null; push(); } },
    self: on => { cfg.self = !!on; save(); push(); if (cfg.self) alone(); },
    guide: () => { guide(app, shell); },
    updateCheck: () => upd.check(), updateGet: () => upd.fetch(), updatePage: () => shell.openExternal(PAGE), updateApply: () => { relaunch(app); quit(); }, exit: quit,
  };
  ipcMain.handle('pc', async (e, name, ...a) => { if (!w || e.sender !== w.webContents || !Object.hasOwn(api, name)) return { error: 'Not allowed' }; try { return { ok: await api[name](...a) }; } catch (err) { return { error: err.message || String(err) }; } });
  function makeWindow() {
    w = new BrowserWindow({ width: 760, height: 640, minWidth: 560, minHeight: 460, show: false, backgroundColor: '#fbfaf8', icon, title: 'PantryCraft Server', titleBarStyle: 'hidden', titleBarOverlay: { color: '#fbfaf8', symbolColor: '#5a403a', height: 34 }, webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: false } });
    w.removeMenu(); w.loadFile(path.join(__dirname, '..', 'ui', 'server.html')); w.once('ready-to-show', () => { if (!process.argv.includes('--hidden')) w.show(); }); w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', e => e.preventDefault());
    w.on('close', e => { if (!quitting && tray) { e.preventDefault(); w.hide(); if (!cfg.told) { cfg.told = true; save(); if (Notification.isSupported()) new Notification({ title: 'PantryCraft Server is still running', body: isLinux ? 'Open it again from your apps to see it or stop it.' : 'It’s by the clock. Right-click it there to stop it.' }).show(); } } }); w.on('closed', () => { w = null; });
  }
  app.on('second-instance', show); app.on('before-quit', () => { quitting = true; }); app.on('window-all-closed', () => { if (!tray) app.quit(); }); app.on('will-quit', () => { if (store) store.close(); });
  app.whenReady().then(async () => {
    session.defaultSession.setPermissionRequestHandler((_w, _p, cb) => cb(false)); const first = !fs.existsSync(cfgFile); cfg = { name: os.hostname(), code: makeCode(), devices: [], auto: true, ...readJson(cfgFile, {}) }; save();
    store = new Store(data, b => { const i = nativeImage.createFromBuffer(b); if (i.isEmpty()) return null; return (i.getSize().width > 520 ? i.resize({ width: 520, quality: 'better' }) : i).toJPEG(80); });
    look.init(require('./get'), b => store.photo(b)); srv = new Server(store, cfg, save, push, { barcode: look.barcode, recipe: look.recipe });
    try { await srv.start(); } catch (e) { problem = `The server could not start (${e.code || e.message}).`; }
    if (first || (isLinux && cfg.auto)) autostart(app, true); shortcuts(app, 'PantryCraft Server'); makeWindow();
    try { tray = new Tray(isWin ? icon : nativeImage.createFromPath(icon).resize({ width: 16 })); tray.setToolTip('PantryCraft Server'); tray.on('click', show); tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Open', click: show }, { label: 'Check for updates', click: () => { show(); upd.check().catch(() => {}); } }, { type: 'separator' }, { label: 'Stop the server', click: quit }])); } catch {}
    upd = new Updates({ data, version: app.getVersion(), base: (global.__pantry || {}).base || app.getVersion(), get: (u, o) => net.fetch(u, { cache: 'no-store', ...o }), home: app.isPackaged ? null : process.env.PC_UPDATES, onChange: push });
    const see = () => upd.check().then(alone).catch(() => setTimeout(see, 10 * 60e3)); setTimeout(see, process.env.PC_UPDATES ? 500 : 9000); setInterval(() => upd.check().then(alone).catch(() => {}), 3600e3); setTimeout(() => store.daily().catch(() => {}), 20000); setInterval(() => store.daily().catch(() => {}), 6 * 3600e3); setInterval(push, 60000);
    if (process.env.PC_TEST) global.__pc = { store, srv, cfg, api };
  });
}
