'use strict';
// Opens a web page through the app's own network, one hop at a time, so every redirect can be checked first.
const { net } = require('electron');
module.exports = (url, { headers = {}, signal } = {}) => new Promise((ok, no) => {
  const q = net.request({ url, redirect: 'manual', useSessionCookies: false }); for (const [k, v] of Object.entries(headers)) q.setHeader(k, v); let done = false;
  const head = h => ({ get: n => { const v = h && (h[n] || h[n.toLowerCase()]); return Array.isArray(v) ? v[0] : v || null; } }), end = (f, x) => { if (!done) { done = true; f(x); } };
  if (signal) signal.addEventListener('abort', () => { q.abort(); end(no, new Error('fetch failed')); }, { once: true });
  q.on('redirect', (status, _m, to) => { end(ok, { status, ok: false, headers: head({ location: to }) }); q.abort(); });
  q.on('response', r => end(ok, { status: r.statusCode, ok: r.statusCode >= 200 && r.statusCode < 300, headers: head(r.headers), body: r, json: async () => { const l = []; for await (const b of r) l.push(b); return JSON.parse(Buffer.concat(l).toString()); } }));
  q.on('error', e => end(no, new Error('fetch failed: ' + e.message))); q.end();
});
