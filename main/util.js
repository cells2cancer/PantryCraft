'use strict';
const fs = require('fs');
const path = require('path');
const isWin = process.platform === 'win32', isLinux = process.platform === 'linux';
// On Linux the one-file kind (AppImage) runs from a temporary place, so the file itself is what has to be started again.
const relaunch = app => app.relaunch(process.env.APPIMAGE ? { execPath: process.env.APPIMAGE, args: process.argv.slice(1) } : undefined);
function autostart(app, on) {
  if (!app.isPackaged) return; if (isWin) return app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'] }); if (!isLinux) return;
  const fs = require('fs'), path = require('path'), f = path.join(app.getPath('appData'), 'autostart', 'pantry-craft-server.desktop'), at = (process.env.APPIMAGE || process.execPath).replace(/(["`$\\])/g, '\\\\$1').replace(/%/g, '%%');
  if (!on) return fs.rmSync(f, { force: true }); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `[Desktop Entry]\nType=Application\nName=Pantry Craft Server\nExec="${at}" --hidden\nTerminal=false\n`);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function readJson(f, or) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return or; } }
function writeJson(f, o) { fs.mkdirSync(path.dirname(f), { recursive: true }); const t = f + '.tmp'; fs.writeFileSync(t, JSON.stringify(o, null, 1)); fs.renameSync(t, f); }
module.exports = { isLinux, relaunch, autostart, isWin, sleep, readJson, writeJson };
