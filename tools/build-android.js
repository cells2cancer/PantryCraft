// Builds the Android app without Gradle: aapt2 for the resources, javac and dx for the code, apksigner for the signature.
//   KEY=/path/pantrycraft.p12 KEYPASS=/path/password.txt node tools/build-android.js
// The key is never kept in this repository. Every version has to be signed with the same one, or Android refuses to update.
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), A = path.join(root, 'android'), v = require('../package.json').version, n = v.split('.').map(Number), code = n[0] * 10000 + n[1] * 100 + n[2], JAR = process.env.ANDROID_JAR || '/usr/lib/android-sdk/platforms/android-23/android.jar', J8 = process.env.JAVA8 || '/usr/lib/jvm/java-8-openjdk-amd64/bin';
const t = fs.mkdtempSync(path.join(os.tmpdir(), 'apk-')), run = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'pipe'] }), walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
function pages(to) {                             // the same screens as on the PC, with the phone's half put in front of them
  fs.cpSync(path.join(root, 'ui'), to, { recursive: true }); for (const f of ['server.html', 'server.css', 'server-app.js', 'package.json', 'manifest.json', 'logo-server.svg', 'icon-512.png']) fs.rmSync(path.join(to, f), { force: true });
  const mods = { './merge': 'main/merge.js', './lookup': 'main/lookup.js', './phone': 'android/phone.js' }, shim = `const B = { concat: l => l[0] }, outer = { dns: { promises: { lookup: async () => [] } }, './net': { atHome: () => false } };`;   // the phone itself refuses web addresses that point into the house
  fs.writeFileSync(path.join(to, 'phone.js'), `'use strict';\n(() => {\n${shim}\nconst made = {}, parts = {\n${Object.entries(mods).map(([k, f]) => `${JSON.stringify(k)}: function (module, exports, require, process, Buffer) {\n${fs.readFileSync(path.join(root, f), 'utf8')}\n}`).join(',\n')}\n};\nconst need = k => { if (outer[k]) return outer[k]; if (!made[k]) { const m = made[k] = { exports: {} }; parts[k](m, m.exports, need, { env: {} }, B); } return made[k].exports; };\nneed('./phone');\n})();\n`);
  const h = path.join(to, 'index.html'); fs.writeFileSync(h, fs.readFileSync(h, 'utf8').replace('<script type="module"', '<script src="phone.js"></script><script type="module"').replace('<link rel="manifest" href="manifest.json">', ''));
}
module.exports = { pages };
if (require.main === module) {
  const svg = fs.readFileSync(path.join(root, 'ui/logo.svg'), 'utf8'), pot = svg.replace(/<rect width="64"[^>]*\/>/, '').replace('viewBox="0 0 64 64"', 'viewBox="-25 -25 114 114"'), res = path.join(t, 'res'); fs.cpSync(path.join(A, 'res'), res, { recursive: true }); fs.mkdirSync(path.join(res, 'mipmap-xxxhdpi'), { recursive: true });
  for (const [name, s, size] of [['pot', pot, 432], ['icon', svg, 192]]) { const f = path.join(t, name + '.svg'); fs.writeFileSync(f, s); run('rsvg-convert', ['-w', size, '-h', size, f, '-o', path.join(res, 'mipmap-xxxhdpi', name + '.png')]); }
  const assets = path.join(t, 'assets'); pages(path.join(assets, 'ui'));
  run('aapt2', ['compile', '--dir', res, '-o', path.join(t, 'res.zip')]);
  run('aapt2', ['link', '-o', path.join(t, 'a.apk'), '-I', JAR, '--manifest', path.join(A, 'AndroidManifest.xml'), '-A', assets, '--java', path.join(t, 'gen'), '--min-sdk-version', '26', '--target-sdk-version', '34', '--version-code', String(code), '--version-name', v, '-0', 'woff2', '-0', 'png', path.join(t, 'res.zip')]);
  fs.mkdirSync(path.join(t, 'cls')); run(path.join(J8, 'javac'), ['-nowarn', '-encoding', 'UTF-8', '-source', '1.7', '-target', '1.7', '-bootclasspath', JAR, '-d', path.join(t, 'cls'), ...walk(path.join(A, 'src')), ...walk(path.join(t, 'gen'))]);
  run('dalvik-exchange', ['--dex', '--output=' + path.join(t, 'classes.dex'), path.join(t, 'cls')]); execFileSync('zip', ['-q', '-j', path.join(t, 'a.apk'), path.join(t, 'classes.dex')]);
  const out = path.join(root, 'downloads', 'Pantry-Craft.apk'); run('zipalign', ['-f', '-p', '4', path.join(t, 'a.apk'), path.join(t, 'b.apk')]);
  run('apksigner', ['sign', '--ks', process.env.KEY, '--ks-pass', 'file:' + process.env.KEYPASS, '--ks-key-alias', 'pantrycraft', '--min-sdk-version', '26', '--out', out, path.join(t, 'b.apk')]); fs.rmSync(out + '.idsig', { force: true });
  const b = fs.readFileSync(out); fs.writeFileSync(path.join(root, 'updates', 'android.json'), JSON.stringify({ version: v, url: 'https://raw.githubusercontent.com/cells2cancer/PantryCraft/main/downloads/Pantry-Craft.apk', size: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') }) + '\n'); fs.rmSync(t, { recursive: true }); console.log('Pantry-Craft.apk', v, (b.length / 1e6).toFixed(2) + ' MB');
}
