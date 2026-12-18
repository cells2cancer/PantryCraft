'use strict';
const fs = require('fs');
const path = require('path');
const isWin = process.platform === 'win32';
const sleep = ms => new Promise(r => setTimeout(r, ms));
function readJson(f, or) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return or; } }
function writeJson(f, o) { fs.mkdirSync(path.dirname(f), { recursive: true }); const t = f + '.tmp'; fs.writeFileSync(t, JSON.stringify(o, null, 1)); fs.renameSync(t, f); }
module.exports = { isWin, sleep, readJson, writeJson };
