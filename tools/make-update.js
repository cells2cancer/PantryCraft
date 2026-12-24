// Packs the app into one small file and writes the note the Update button reads. Both the app and the server use the same file.
//   node tools/make-update.js "First change" "Second change"
const asar = require('@electron/asar'), fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const root = path.join(__dirname, '..'), pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'))), v = process.env.VERSION || pkg.version, out = process.env.OUT || path.join(root, 'updates'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pcu-')), file = `pantrycraft-${v}.asar`;
(async () => {
  for (const d of ['main', 'ui', 'assets']) fs.cpSync(path.join(root, d), path.join(dir, d), { recursive: true });
  const need = new Set(), add = n => { if (need.has(n)) return; need.add(n); const p = path.join(root, 'node_modules', n); for (const d of Object.keys(JSON.parse(fs.readFileSync(path.join(p, 'package.json'))).dependencies || {})) add(d); fs.cpSync(p, path.join(dir, 'node_modules', n), { recursive: true }); }; Object.keys(pkg.dependencies).forEach(add);
  fs.cpSync(path.join(root, 'docs', 'PantryCraft guide.html'), path.join(dir, 'docs', 'PantryCraft guide.html')); fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'pantry-craft', version: v, main: 'main/boot.js' })); fs.mkdirSync(out, { recursive: true }); 
  // The last ten stay up: an app or server that looked an hour ago still asks for the one it saw then.
  const num = f => f.match(/\d+/g).slice(0, 3).reduce((s, n) => s * 1000 + +n, 0); for (const f of fs.readdirSync(out).filter(f => f.endsWith('.asar') && f !== file).sort((a, b) => num(b) - num(a)).slice(10)) fs.rmSync(path.join(out, f));
  await asar.createPackage(dir, path.join(out, file)); fs.rmSync(dir, { recursive: true }); const b = fs.readFileSync(path.join(out, file)), ph = path.join(root, 'updates', 'android.json'), android = fs.existsSync(ph) ? JSON.parse(fs.readFileSync(ph)) : undefined;
  // "needs" is the oldest installed setup this can run on. Raise it when Electron changes.
  fs.writeFileSync(path.join(out, 'latest.json'), JSON.stringify({ version: v, file, size: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex'), needs: pkg.updateNeeds || '1.0.0', notes: process.argv.slice(2), android }, null, 2) + '\n'); console.log(file, (b.length / 1e6).toFixed(2) + ' MB');
})();
