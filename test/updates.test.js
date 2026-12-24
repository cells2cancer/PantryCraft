'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { Updates } = require('../main/updates.js');
test('an update that has been replaced since the last look still installs', async () => {
  const files = {}, put = v => { const b = Buffer.from('app ' + v); for (const k of Object.keys(files)) delete files[k]; files[`pantrycraft-${v}.asar`] = b; files['latest.json'] = Buffer.from(JSON.stringify({ version: v, file: `pantrycraft-${v}.asar`, size: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex'), needs: '1.0.0', notes: [] })); };
  const get = async u => { const n = u.split('/').pop().split('?')[0]; return files[n] ? new Response(files[n]) : new Response('', { status: 404 }); }, data = fs.mkdtempSync(path.join(os.tmpdir(), 'upd-')), u = new Updates({ data, version: '1.0.0', base: '1.0.0', get, onChange() {}, home: 'http://x.test/' });
  put('1.9.0'); await u.check(); assert.equal(u.view().version, '1.9.0'); put('1.10.0'); await u.fetch(); assert.equal(u.view().at, 'ready'); assert.equal(u.view().version, '1.10.0'); assert.ok(fs.existsSync(path.join(data, 'updates', '1.10.0.asar')));
});
