// Starts the app for real and hands back its window. Used by the checks.
const { _electron } = require('playwright-core'), path = require('path'), fs = require('fs');
exports.launch = async (data, { server, env = {} } = {}) => {
  const app = await _electron.launch({ executablePath: path.join(__dirname, '../node_modules/electron/dist/electron'), args: ['--no-sandbox', '--disable-gpu', server ? path.join(__dirname, 'server-app') : path.join(__dirname, '..')], env: { ...process.env, PC_DATA: data, PC_TEST: '1', ...env } });
  app.process().stderr.on('data', d => { const s = String(d); if (!/dbus|gpu|GPU|vaapi|DevTools|Warning|trace-warn|libva|ALSA|ERROR:/.test(s)) process.stderr.write('[app] ' + s); });
  const w = await app.firstWindow(); w.errors = []; w.on('pageerror', e => { w.errors.push(e.message); console.log('PAGE ERROR', e.stack.slice(0, 600)); }); w.on('console', m => { if (m.type() === 'error') { w.errors.push(m.text()); console.log('CONSOLE', m.text().slice(0, 300)); } });
  return { app, w };
};
