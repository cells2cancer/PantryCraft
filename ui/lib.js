import { h, html, render, useState, useEffect, useRef, useMemo, useLayoutEffect } from './vendor.js';
import { track, Kitchen, today, addDays, daysTo } from './core/kitchen.js';
import { api, pic, isApp, isPhone, isPc } from './api.js';
export { h, html, render, useState, useEffect, useRef, useMemo, useLayoutEffect, api, pic, isApp, isPhone, isPc, today, addDays, daysTo };

// ---- one shared state ----
export const S = { K: new Kitchen(), view: {}, page: { name: 'home' }, past: [], sheet: null, toasts: [], v: 0, ready: false, old: false, login: false };
const subs = new Set(); let due = false, turn = 0;
export const set = p => { Object.assign(S, typeof p === 'function' ? p(S) : p); turn++; if (!due) { due = true; queueMicrotask(() => { due = false; subs.forEach(f => f()); }); } };
export const useS = () => { const [, n] = useState(0), at = turn; useLayoutEffect(() => { const f = () => n(x => x + 1); subs.add(f); if (turn !== at) f(); return () => subs.delete(f); }, []); return S; };   // listens before the first paint, so nothing that happens meanwhile is missed
export const go = (name, p = {}) => { const y = document.querySelector('main'); set(s => ({ past: [...s.past.slice(-30), { ...s.page, y: y ? y.scrollTop : 0 }], page: { name, ...p }, sheet: null })); requestAnimationFrame(() => { const m = document.querySelector('main'); if (m) m.scrollTop = 0; }); };
export const back = () => { const l = S.past, p = l[l.length - 1] || { name: 'home' }; set({ past: l.slice(0, -1), page: p, sheet: null }); requestAnimationFrame(() => requestAnimationFrame(() => { const m = document.querySelector('main'); if (m) m.scrollTop = p.y || 0; })); };
// True on a phone, or in a window about that narrow. A few screens put fewer things on it.
const thin = matchMedia('(max-width: 760px)'); export const useSmall = () => { const [v, setV] = useState(thin.matches); useEffect(() => { const f = () => setV(thin.matches); thin.addEventListener('change', f); return () => thin.removeEventListener('change', f); }, []); return v; };
export const keep = p => set(s => ({ page: { ...s.page, ...p } }));       // remembers a filter on the page you're on

// ---- changing things ----
export const uid = t => `${t}-${crypto.getRandomValues(new Uint32Array(3)).reduce((s, n) => s + n.toString(36), '')}`;
// Saves records, shows them straight away, and gives back a way to undo it.
// What was typed in a price box: nothing at all, a price, or 0 for something free.
export const paid = v => { const s = String(v ?? '').trim(); return s === '' || !(+s >= 0) ? null : +s > 0 ? { price: +s, free: false } : { price: 0, free: true }; };
export const priceBox = i => (i.free ? '0' : i.price || '');
// Getting more of something for free doesn't change what it usually costs.
export const paidMore = (i, v) => { const q = paid(v); return !q || (q.free && i.price > 0 && i.lots.some(l => l.n > 0)) ? {} : q; };
export function save(list, say, o = {}) {
  list = [].concat(list).filter(Boolean); if (!list.length) return () => {}; const was = list.map(r => S.K.get(r.id) || { id: r.id, d: true }); if (!o.asIs) list = list.map((r, i) => (was[i].t === 'item' && !r.d ? track(was[i], r.free && r.price > 0 ? { ...r, free: false } : r, today(), o.store) : r));
  S.K.apply(list); set({ v: S.v + 1 }); api.save(list).catch(e => toast(e.message, 'bad')); const undo = () => save(was, null, { asIs: true }); if (say) toast(say, 'ok', undo); return undo;
}
export const remove = (ids, say) => save([].concat(ids).map(id => ({ id, d: true })), say);
export function toast(text, kind = 'ok', undo) { const id = Math.random(), ms = undo ? 4000 : kind === 'ok' ? 2500 : 6000; set({ toasts: [{ id, text, kind, undo, end: Date.now() + ms }] }); setTimeout(() => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })), ms); }
document.addEventListener('visibilitychange', () => { if (S.toasts.some(t => Date.now() > t.end)) set(s => ({ toasts: s.toasts.filter(t => Date.now() <= t.end) })); });   // a phone stops its clocks when the app is put away
export const sheet = x => set({ sheet: x }), shut = () => set({ sheet: null });
export async function attempt(f) { try { return await f(); } catch (e) { toast(e.message, 'bad'); return undefined; } }

// ---- words and numbers ----
export const money = n => (n == null ? '' : n >= 1000 ? '$' + Math.round(n).toLocaleString('en-US') : '$' + n.toFixed(2));
export const plural = (n, w, ws) => `${n} ${n === 1 ? w : ws || w + 's'}`;
export const qty = n => { const r = Math.round(n * 100) / 100; return Number.isInteger(r) ? String(r) : String(r).replace(/^0\./, '.').replace(/^\.5$/, '½').replace(/^\.25$/, '¼').replace(/^\.75$/, '¾').replace(/\.5$/, '½').replace(/\.25$/, '¼').replace(/\.75$/, '¾'); };
export const day = (s, o = { month: 'short', day: 'numeric' }) => (s ? new Date(s + 'T12:00').toLocaleDateString('en-US', o) : '');
export function until(s) { if (!s) return ''; const n = daysTo(s); if (n === 0) return 'Use today'; if (n === 1) return 'Use by tomorrow'; if (n < 0) return n > -31 ? `${plural(-n, 'day')} past its date` : n > -365 ? `${plural(Math.round(-n / 30), 'month')} past its date` : `Over a year past its date`; if (n <= 45) return `Use within ${plural(n, 'day')}`; return 'Best by ' + day(s, { month: 'short', year: 'numeric' }); }
export const dateTone = s => { if (!s) return ''; const n = daysTo(s); return n < 0 ? 'late' : n <= 30 ? 'soon' : ''; };
// "Use within 5 days", or a blue "Frozen" when the date is on hold.
export function When({ lot, more }) {
  if (!lot) return ''; const K = S.K; if (!K.frozen(lot)) return lot.exp ? html`<span class=${'when1 ' + dateTone(lot.exp)}>${until(lot.exp)}${more && html`<small>${more}</small>`}</span>` : '';
  const n = lot.exp ? daysTo(lot.exp) : 0; return html`<span class="when1 ice"><${Icon} n="freezer" s=${13} />Frozen${lot.exp && html` <small>(${n < 0 ? until(lot.exp).toLowerCase() : 'date says ' + day(lot.exp, { month: 'short', day: 'numeric', year: 'numeric' })})</small>`}</span>`;
}
export const SU = { oz: 'oz', lb: 'lb', g: 'g', kg: 'kg', floz: 'fl oz', ml: 'ml', l: 'L', ct: 'count' };
export const sizeOf = i => (i.size ? `${i.size} ${SU[i.sizeUnit] || i.sizeUnit}` : '');
export const time = m => (!m ? '' : m < 60 ? `${m} min` : m < 1440 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}` : plural(Math.round(m / 1440), 'day'));

// ---- icons, one stroke weight ----
const P = {
  jar: 'M6 3h8v2.500H6zM6.500 5.500C5.200 6.300 4.500 7.300 4.500 8.800V15a2 2 0 002 2h7a2 2 0 002-2V8.800c0-1.500-.7-2.500-2-3.300M7.500 10.500h5v3.500h-5z',
  up: 'M5 12.500l5-5 5 5', menu: 'M5 3.500h10v13H5zM7.500 7h5M7.500 10h5M7.500 13h3', bulb: 'M7.500 13.500C5.800 12.400 5 10.900 5 9a5 5 0 0110 0c0 1.900-.8 3.400-2.500 4.500zM8 16.500h4', more: 'M3.600 10a.9.9 0 101.800 0 .9.9 0 10-1.800 0M9.100 10a.9.9 0 101.800 0 .9.9 0 10-1.800 0M14.600 10a.9.9 0 101.800 0 .9.9 0 10-1.800 0', star: 'M10 2.800l2.250 4.650 5.050.7-3.680 3.540.9 5.060L10 14.330 5.480 16.750l.9-5.060L2.700 8.150l5.050-.7z', home: 'M3 9.500L10 4l7 5.500V17H12v-4.500H8V17H3z', shelf: 'M3 3.500h14M3 10h14M3 16.500h14M5.500 6.500h3v3.500M11 5.500h3.500V10M6 13h2.500v3.500M11.500 12.500H15v4', book: 'M4 4.500C6.500 3.800 8.500 4 10 5.200c1.500-1.200 3.500-1.400 6-.7V15.500c-2.500-.7-4.500-.5-6 .7-1.500-1.200-3.500-1.400-6-.7zM10 5.200v11', cal: 'M3.500 5h13v11.500h-13zM3.500 8.500h13M7 3v3.500M13 3v3.500', cart: 'M2.500 4h2l2 8.500h8.500L17 6.500H5.200M8 16.200h.1M14 16.200h.1', gear: 'M10 7.200a2.800 2.800 0 110 5.600 2.800 2.800 0 010-5.600zM10 2.500v2M10 15.500v2M2.500 10h2M15.500 10h2M4.700 4.700l1.400 1.400M13.900 13.900l1.400 1.400M15.300 4.700l-1.400 1.400M6.100 13.900l-1.400 1.400',
  heat: 'M12 11.300V5a2 2 0 0 0-4 0v6.300a3.500 3.500 0 1 0 4 0zM10 8v5.500', scale: 'M10 3.500v13M6 16.500h8M4 6h12M4 6l-2 5.500h4zM16 6l-2 5.500h4z', calc: 'M5 3h10v14H5zM7.500 6.200h5M7.600 10h.1M10 10h.1M12.400 10h.1M7.600 13.500h.1M10 13.500h.1M12.400 13.500h.1', plus: 'M10 4.500v11M4.500 10h11', minus: 'M4.500 10h11', search: 'M8.800 3.800a5 5 0 110 10 5 5 0 010-10zM12.500 12.500L16.500 16.500', x: 'M5 5l10 10M15 5L5 15', check: 'M4 10.500l4 4 8-9', back: 'M12 4.500L6.500 10l5.500 5.500', next: 'M8 4.500l5.500 5.500L8 15.500', down: 'M5 7.500l5 5 5-5', heart: 'M10 16.500C5 13 3 10.500 3 7.800 3 5.700 4.600 4.300 6.500 4.300c1.500 0 2.800.9 3.500 2.200.7-1.300 2-2.200 3.500-2.200 1.900 0 3.500 1.400 3.500 3.500 0 2.700-2 5.200-7 8.700z', swap: 'M4 7.500h11M12 4.500l3 3-3 3M16 12.500H5M8 9.500l-3 3 3 3', clock: 'M10 3.500a6.500 6.500 0 110 13 6.500 6.500 0 010-13zM10 6.500V10l2.500 1.500', pot: 'M4 8h12v6a2.500 2.500 0 01-2.500 2.500h-7A2.500 2.500 0 014 14zM2.500 8h15M7.500 5.500h5M2 10.500h2M16 10.500h2', edit: 'M4 16l.8-3.200L13 4.500l2.500 2.500-8.300 8.200zM11.500 6l2.500 2.500', trash: 'M4.500 6h11M8 6V4h4v2M6 6l.7 10.500h6.600L14 6M8.700 9v5M11.300 9v5', dots: 'M5 10h.1M10 10h.1M15 10h.1', freezer: 'M10 2.800v14.400M3.800 6.400l12.400 7.200M16.200 6.400L3.800 13.600M8 4l2 1.500L12 4M8 16l2-1.500 2 1.500', fridge: 'M5.500 3h9v14h-9zM5.500 8.500h9M7.500 5v1.800M7.500 10.500v3', box: 'M3 6.500L10 3l7 3.500v7L10 17l-7-3.500zM3 6.500L10 10l7-3.500M10 10v7', photo: 'M3 5h14v10.500H3zM3 13l4-4 3.500 3.500L13 10l4 4M13.200 7.500h.1', link: 'M8.500 11.500l3-3M7 9L5.200 10.800a2.700 2.700 0 003.800 3.800L10.800 13M13 11l1.800-1.800a2.700 2.700 0 00-3.800-3.800L9.200 7.200', phone: 'M6 2.800h8v14.400H6zM9 14.800h2', pc: 'M3 4h14v9.500H3zM7 16.500h6M10 13.500v3', print: 'M6 7V3.500h8V7M4 7h12v6.500h-2M6 11h8v5.500H6zM6 13.500H4', bar: 'M3.500 5v10M6 5v10M8.500 5v10M10.500 5v10M13.500 5v10M16.500 5v10', star: 'M10 3l2.100 4.500 4.900.6-3.600 3.400.9 4.900L10 14l-4.300 2.400.9-4.900L3 8.100l4.900-.6z', copy: 'M7 7h9.500v9.500H7zM4 13H3.500V3.500H13V4', dollar: 'M10 3v14M13.500 6.200C12.800 5 11.500 4.500 10 4.500c-2 0-3.500 1-3.500 2.700 0 3.800 7 1.800 7 5.600 0 1.700-1.500 2.700-3.500 2.700-1.700 0-3-.6-3.700-1.900', file: 'M5 3h7l3 3v11H5zM12 3v3h3',
};
export const Icon = ({ n, s = 18, fill }) => html`<svg width=${s} height=${s} viewBox="0 0 20 20" fill=${fill ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n] || P.box} /></svg>`;
export const KIND = { freezer: 'freezer', fridge: 'fridge', box: 'box', shelf: 'shelf' };

// ---- building blocks ----
export const Btn = ({ icon, kind = '', children, ...p }) => html`<button type="button" class="btn ${kind}" ...${p}>${icon && html`<${Icon} n=${icon} s=${16} />`}${children}</button>`;
export function Photo({ h: ph, small = true, cls = '', icon = 'pot', alt = '' }) { const [bad, setBad] = useState(''); return ph && bad !== ph ? html`<img class="photo ${cls}" src=${pic(ph, small)} alt=${alt} loading="lazy" decoding="async" onError=${() => setBad(ph)} />` : html`<span class="photo none ${cls}"><${Icon} n=${icon} s=${20} /></span>`; }
export function Step({ n, on, min = 0, by = 1, label = 'amount' }) { return html`<span class="step"><button type="button" aria-label=${'Less ' + label} disabled=${n <= min} onClick=${e => { e.stopPropagation(); on(Math.max(min, +(n - by).toFixed(2))); }}><${Icon} n="minus" s=${14} /></button><b>${qty(n)}</b><button type="button" aria-label=${'More ' + label} onClick=${e => { e.stopPropagation(); on(+(n + by).toFixed(2)); }}><${Icon} n="plus" s=${14} /></button></span>`; }
export const Field = ({ label, hint, children, cls = '' }) => html`<label class="field ${cls}"><span>${label}</span>${children}${hint && html`<small>${hint}</small>`}</label>`;
export const Pick = ({ value, options, on, ...p }) => html`<span class="pick"><select value=${value} onChange=${e => on(e.target.value)} ...${p}>${options.map(([v, t]) => html`<option value=${v} selected=${v === value}>${t}</option>`)}</select><${Icon} n="down" s=${13} /></span>`;
export const Empty = ({ icon = 'box', title, children }) => html`<div class="empty"><${Icon} n=${icon} s=${30} /><h3>${title}</h3><div>${children}</div></div>`;
export function Search({ value, on, hint, auto }) { const r = useRef(); useEffect(() => { if (auto && r.current) r.current.focus(); }, []); return html`<label class="search"><${Icon} n="search" s=${16} /><input ref=${r} type="search" placeholder=${hint} value=${value || ''} onInput=${e => on(e.target.value)} />${value ? html`<button type="button" aria-label="Clear" onClick=${() => { on(''); r.current.focus(); }}><${Icon} n="x" s=${14} /></button>` : ''}</label>`; }
// A panel from the side. Closes with Escape or a click next to it.
export function Sheet({ title, children, foot, wide, onClose = shut }) {
  const r = useRef(); useEffect(() => { const was = document.activeElement, k = e => { if (e.key === 'Escape') onClose(); }; document.addEventListener('keydown', k); const f = r.current && (r.current.querySelector('[data-first]') || r.current.querySelector('.x')); if (f) f.focus({ preventScroll: true }); return () => { document.removeEventListener('keydown', k); if (was && was.focus) was.focus({ preventScroll: true }); }; }, []);
  return html`<div class="veil" onMouseDown=${e => e.target === e.currentTarget && onClose()}><section class="sheet ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label=${title} ref=${r}><header><h2>${title}</h2><button type="button" class="x" aria-label="Close" onClick=${onClose}><${Icon} n="x" /></button></header><div class="in">${children}</div>${foot && html`<footer>${foot}</footer>`}</section></div>`;
}
export const places = none => [...S.K.places().map(p => [p.id, p.name]), ...(none ? [['', 'No place yet']] : [])];
export const placeName = id => { const p = id && S.K.get(id); return p ? p.name : 'No place yet'; };

// One mark for each ingredient: filled green = you have it, yellow = you have something close, hollow red = missing.
export function Pips({ s }) {
  const l = s.lines.filter(x => x.state !== 'heading' && !x.optional), o = { always: 0, have: 0, swap: 1, short: 2, none: 2 }, c = ['ok', 'sw', 'no'];
  let m = l.map(x => o[x.state]).sort(); if (m.length > 24) m = m.slice(m.length - 24); return html`<span class="pips" aria-hidden="true">${m.map(x => html`<i class=${c[x]}></i>`)}</span>`;
}
export const verdict = s => (!s.need ? 'No ingredients listed' : s.miss ? `Missing ${s.miss}` : s.swaps ? `${plural(s.swaps, 'swap')} needed` : 'You have everything');
export const tone = s => (s.miss ? 'no' : s.swaps ? 'sw' : 'ok');
// Right click, or press and hold on a phone, opens a small menu about that thing.
export function useHold(menu, click) {
  const hold = useRef({}), h = hold.current, ask = (x, y) => set({ menu: { ...menu, x, y } }), stop = () => clearTimeout(h.t);
  return {
    onContextMenu: e => { e.preventDefault(); stop(); if (h.did) return; if (e.pointerType === 'touch') h.did = true; const b = e.currentTarget.getBoundingClientRect(); ask(e.clientX || b.left + 20, e.clientY || b.top + 40); },
    onPointerDown: e => { h.did = false; stop(); if (e.pointerType !== 'mouse') { h.x = e.clientX; h.y = e.clientY; h.t = setTimeout(() => { h.did = true; if (navigator.vibrate) navigator.vibrate(15); ask(h.x, h.y); }, 480); } },
    onPointerMove: e => Math.hypot(e.clientX - h.x, e.clientY - h.y) > 10 && stop(), onPointerUp: stop, onPointerCancel: stop, onClick: e => { if (h.did) { h.did = false; e.preventDefault(); return; } click(e); },
  };
}
export function Menu({ title, items, x, y }) {
  const box = useRef(), [at, setAt] = useState(null), opened = useRef(Date.now()), off = () => set({ menu: null });
  useEffect(() => { const b = box.current && box.current.getBoundingClientRect(); if (b) { setAt({ left: Math.max(8, Math.min(x, innerWidth - b.width - 8)), top: Math.max(8, Math.min(y, innerHeight - b.height - 8)) }); box.current.querySelector('button').focus({ preventScroll: true }); } const k = e => { if (e.key === 'Escape') { e.stopPropagation(); off(); } else if (['ArrowDown', 'ArrowUp'].includes(e.key) && box.current) { e.preventDefault(); const l = [...box.current.querySelectorAll('button')]; l[(l.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus(); } }; window.addEventListener('keydown', k, true); window.addEventListener('resize', off); return () => { window.removeEventListener('keydown', k, true); window.removeEventListener('resize', off); }; }, [x, y]);
  return html`<div class="ctxback" onPointerDown=${e => { if (e.target === e.currentTarget && Date.now() - opened.current > 250) off(); }} onContextMenu=${e => { e.preventDefault(); if (Date.now() - opened.current > 600) off(); }}><div class="ctx" role="menu" ref=${box} style=${at ? `left:${at.left}px;top:${at.top}px` : 'visibility:hidden'}><b>${title}</b>${items.map(i => (i.head ? html`<small class="sub">${i.head}</small>` : html`<button type="button" role="menuitem" class=${i.cls || ''} onClick=${() => { off(); i.do(); }}><${Icon} n=${i.icon} s=${16} />${i.text}${i.on && html`<${Icon} n="check" s=${14} />`}</button>`))}</div></div>`;
}
// Five stars. Tap the one you've already picked to take the rating off again.
export function Stars({ n = 0, on, s = 18 }) {
  const [over, setOver] = useState(0), show = over || n; if (!on) return n ? html`<span class="stars small" aria-label=${`${n} stars`}>${[1, 2, 3, 4, 5].map(i => html`<${Icon} n="star" s=${s} fill=${i <= n} />`)}</span>` : '';
  return html`<span class="stars" role="radiogroup" aria-label="Your rating" onMouseLeave=${() => setOver(0)}>${[1, 2, 3, 4, 5].map(i => html`<button type="button" role="radio" aria-checked=${i === n} aria-label=${plural(i, 'star')} title=${i === n ? 'Take the rating off' : plural(i, 'star')} class=${i <= show ? 'lit' : ''} onMouseEnter=${() => setOver(i)} onClick=${() => { setOver(0); on(i === n ? 0 : i); }}><${Icon} n="star" s=${s} fill=${i <= show} /></button>`)}</span>`;
}
export function Card({ r, s, onClick, extra }) {
  s = s || S.K.status(r); const hold = useHold({ kind: 'recipe', id: r.id }, onClick || (() => go('recipe', { id: r.id }))); return html`<button type="button" class="card" ...${hold}><${Photo} h=${r.photo} alt="" />${r.fav && html`<span class="fav"><${Icon} n="heart" s=${14} fill=${true} /></span>`}<span class="t">${r.name}</span>${r.stars ? html`<${Stars} n=${r.stars} s=${13} />` : ''}<${Pips} s=${s} /><span class="m"><b class=${tone(s)}>${verdict(s)}</b><span>${extra || [s.per && s.priced > 0.6 ? `${money(s.per)} a serving` : s.cost && s.priced > 0.6 ? `${money(s.cost)} in all` : '', time(r.mins)].filter(Boolean).join(', ') || '\u00a0'}</span></span></button>`;
}
// Shows more as you scroll, so two thousand recipes open as fast as twenty.
export function More({ list, size = 48, children }) {
  const [n, setN] = useState(size), r = useRef(); useEffect(() => setN(size), [list]);
  useEffect(() => { if (!r.current) return; const o = new IntersectionObserver(e => { if (e[0].isIntersecting) setN(x => x + size); }, { root: document.querySelector('main'), rootMargin: '600px' }); o.observe(r.current); return () => o.disconnect(); }, [list, n]);
  return html`${list.slice(0, n).map(children)}${n < list.length && html`<span ref=${r} class="sentinel"></span>`}`;
}
// Makes a phone photo a sensible size before it is kept.
export async function shrink(file, max = 1600) { const b = await createImageBitmap(file), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, 'image/jpeg', 0.86)); }
export function PhotoPick({ value, on, icon }) {
  const r = useRef(), take = async f => { if (f) await attempt(async () => on(await api.photo(await (await shrink(f)).arrayBuffer()))); };
  // A copied picture can be pasted anywhere on this panel with Ctrl and V.
  const now = useRef(); now.current = take; useEffect(() => { const p = e => { const i = [...(e.clipboardData ? e.clipboardData.items : [])].find(x => x.type.startsWith('image/')); if (i) { e.preventDefault(); now.current(i.getAsFile()); } }; document.addEventListener('paste', p); return () => document.removeEventListener('paste', p); }, []);
  const paste = async () => { const h = await attempt(() => api.pastePhoto()); if (h) on(h); };
  return html`<div class="photopick" onDragOver=${e => e.preventDefault()} onDrop=${e => { e.preventDefault(); take(e.dataTransfer.files[0]); }}><span class="tap" onClick=${() => r.current.click()}><${Photo} h=${value} icon=${value ? icon || 'photo' : 'photo'} /></span><input ref=${r} type="file" accept="image/*" hidden onChange=${e => take(e.target.files[0])} /><span><button type="button" class="link" onClick=${() => r.current.click()}>${value ? 'Change photo' : 'Add a photo'}</button>${isPc && html`<button type="button" class="link" title="Or press Ctrl and V" onClick=${paste}>Paste photo</button>`}${value && html`<button type="button" class="link" onClick=${() => on('')}>Remove</button>`}</span></div>`;
}
