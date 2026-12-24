'use strict';
const fs = require('fs');
const path = require('path');
const isWin = process.platform === 'win32', isLinux = process.platform === 'linux';
// On Linux the one-file kind (AppImage) runs from a temporary place, so the file itself is what has to be started again.
const relaunch = (app, more = []) => { const args = [...process.argv.slice(1).filter(a => !more.includes(a)), ...more]; app.relaunch(process.env.APPIMAGE ? { execPath: process.env.APPIMAGE, args } : { args }); };
function autostart(app, on) {
  if (!app.isPackaged) return; if (isWin) return app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'] }); if (!isLinux) return;
  const f = path.join(app.getPath('appData'), 'autostart', 'pantrycraft-server.desktop'), at = (process.env.APPIMAGE || process.execPath).replace(/(["`$\\])/g, '\\\\$1').replace(/%/g, '%%');
  fs.rmSync(path.join(path.dirname(f), 'pantry-craft-server.desktop'), { force: true }); if (!on) return fs.rmSync(f, { force: true }); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `[Desktop Entry]\nType=Application\nName=PantryCraft Server\nExec="${at}" --hidden\nTerminal=false\n`);
}
// Shortcuts made by an earlier setup still have the old name, with a space in it.
function shortcuts(app, name) {
  if (!isWin || !app.isPackaged) return; for (const d of [app.getPath('desktop'), path.join(app.getPath('appData'), 'Microsoft', 'Windows', 'Start Menu', 'Programs')]) try { const was = path.join(d, name.replace('PantryCraft', 'Pantry Craft') + '.lnk'), now = path.join(d, name + '.lnk'); if (fs.existsSync(was) && !fs.existsSync(now)) fs.renameSync(was, now); } catch {}
}
// The guide travels with the app's own files, so it is always the one for this version. A browser can't look inside those, so it gets a copy.
function guide(app, shell) {
  const data = path.join(app.getPath('userData'), 'guide.html'); fs.writeFileSync(data, fs.readFileSync(path.join(__dirname, '..', 'docs', 'PantryCraft guide.html'))); return shell.openPath(data);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function readJson(f, or) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return or; } }
function writeJson(f, o) { fs.mkdirSync(path.dirname(f), { recursive: true }); const t = f + '.tmp'; fs.writeFileSync(t, JSON.stringify(o, null, 1)); fs.renameSync(t, f); }
module.exports = { isLinux, relaunch, autostart, shortcuts, guide, isWin, sleep, readJson, writeJson };
