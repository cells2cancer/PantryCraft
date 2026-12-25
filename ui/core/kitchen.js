// The thinking part: what you have, what a recipe is missing, and what it all costs. No screens in here.
import { FOODS, AISLES } from './foods.js';
import { parseLine, lines, words, need, which, formOf, settle, ownKey, dollars } from './parse.js';
import { grams, amount, isWeight, isVolume } from './units.js';

const GENERIC = new Set(['cheese', 'pasta']), PART = new Set(['egg white', 'egg yolk', 'lemon zest', 'lime zest', 'orange zest']);
const rel = new Map();
// Everything that could answer a request for a food: 2 = it will do, 1 = a swap.
export function related(id) {
  let m = rel.get(id); if (m) return m; m = new Map([[id, 2]]); rel.set(id, m); const f = FOODS.get(id); if (!f) return m;
  const put = (x, l) => { if ((m.get(x) || 0) < l) m.set(x, l); };
  for (const k of f.kids) { const c = FOODS.get(k); put(k, c.link === '~' || c.link === '<' || GENERIC.has(id) ? 2 : 1); if (c.link === '~') for (const g of c.kids) put(g, 1); }
  if (f.parent) { const p = FOODS.get(f.parent), l = f.link === '~' || PART.has(id) ? 2 : 1; put(p.id, l); if (f.link !== '<') for (const s of p.kids) if (s !== id) { const c = FOODS.get(s); put(s, f.link === '~' && c.link === '~' ? 2 : c.link === '<' ? 0 : 1); } }
  for (const s of f.swaps) { put(s, 1); for (const k of FOODS.get(s).kids) if (FOODS.get(k).link !== '^') put(k, 1); }
  for (const s of (f.parent && f.link === '~' && FOODS.get(f.parent).swaps) || []) put(s, 1);
  for (const [k, v] of m) if (!v) m.delete(k); return m;
}
// Fresh, frozen, canned or dried: does the one in the pantry suit the one in the recipe?
export function suits(f, want, got) {
  if (!f || f.aisle === 'C' && !f.bean || f.aisle === 'H' && !f.herb || f.aisle === 'K' || f.aisle === 'B' || /dried|powder/.test(f.id)) return 2;
  if (got === 'dried') return f.bean ? (want === 'canned' ? 1 : 2) : f.herb ? (want === 'fresh' ? 1 : 2) : want === 'dried' || ['G', 'S'].includes(f.aisle) ? 2 : 1;
  if (got === 'canned') return want === 'canned' ? 2 : want === 'dried' && f.bean ? 1 : want ? (f.canOk && want !== 'dried' ? 2 : 1) : f.canOk || !['P', 'M'].includes(f.aisle) ? 2 : 1;
  if (want === 'canned') return f.canOk || !['P', 'M'].includes(f.aisle) ? 2 : 1;
  if (want === 'dried') return f.bean || f.herb || ['G', 'M'].includes(f.aisle) ? 2 : 1;
  return 2;
}
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return today(d); };
export const daysTo = s => Math.round((new Date(s + 'T12:00') - new Date(today() + 'T12:00')) / 864e5);
const median = a => { a.sort((x, y) => x - y); return a[a.length >> 1]; };

export class Kitchen {
  constructor(list = []) { this.all = new Map(); this.load(list); }
  load(list) { for (const r of list) this.all.set(r.id, r); this.stale(); this._learn = null; }
  // Takes changed records (a deleted one has d: true) and forgets only what they affect.
  apply(list) { let food = false, rec = false; for (const r of list) { const o = this.all.get(r.id); if (r.d) this.all.delete(r.id); else this.all.set(r.id, r); const t = r.t || (o && o.t); if (['item', 'place', 'rule', 'price', 'settings'].includes(t)) food = true; if (t === 'recipe') rec = true; } if (food) this.stale(); else { this._t = {}; if (rec) this._st = new Map([...(this._st || [])].filter(([k]) => !list.some(r => r.id === k))); } }
  stale() { this._t = {}; this._items = null; this._own = null; this._line = new Map(); this._st = new Map(); this._c = new Map(); }
  of(t) { return this._t[t] || (this._t[t] = [...this.all.values()].filter(r => r.t === t)); }
  get(id) { return this.all.get(id); }
  get settings() { return this.all.get('settings') || { id: 'settings', t: 'settings', always: ['water', 'salt', 'black pepper', 'cooking oil'] }; }
  places() { return this.of('place').sort((a, b) => a.order - b.order); }

  // ---- what is in the pantry ----
  facts(i) {                                  // which food a product is, and what one package weighs
    if (i.meal) return { food: null, key: 'meal', form: '', g: 0 };
    let id = i.food || which(i.name, true) || (i.brand ? which(i.name.replace(new RegExp('^' + i.brand.replace(/[^\w\s]/g, '.') + '\\s+', 'i'), ''), true) : null), form = i.form || formOf(i.name) || (i.unit === 'can' ? 'canned' : '');
    if (id) [id, form] = settle(id, form); const f = FOODS.get(id) || null;
    let g = 0; if (i.size) g = i.sizeUnit === 'ct' ? (f && f.each ? i.size * f.each : 0) : grams(i.size, i.sizeUnit, f) || (isVolume(i.sizeUnit) ? grams(i.size, i.sizeUnit, { cup: 240 }) : 0) || 0; else if (f && f.each >= 80 && !i.unit && f.aisle === 'P') g = f.each;   // three onions are three onions; one "carrots" is a bag of who knows how many
    return { food: id, key: id || '?' + ownKey(i.name), form, g };
  }
  // In a freezer, or marked as frozen by hand: its date is on hold.
  frozen(l) { if (l.fz != null) return l.fz; const p = this.all.get(l.place); return !!p && p.kind === 'freezer'; }
  first(lots) { const k = l => (this.frozen(l) ? 'z' : '') + (l.exp || '9'); return [...lots].sort((a, b) => k(a).localeCompare(k(b))); }   // what to use first
  items() {
    if (this._items) return this._items; const skip = new Set(this.of('place').filter(p => p.skip).map(p => p.id));
    this._items = this.of('item').map(i => { const n = i.lots.reduce((s, l) => s + l.n, 0), open = i.skip ? [] : i.lots.filter(l => !skip.has(l.place)), exp = i.lots.filter(l => l.exp && l.n > 0 && !this.frozen(l)).map(l => l.exp).sort()[0] || ''; return { i, n, usable: open.reduce((s, l) => s + l.n, 0), exp, ...this.facts(i) }; });
    this._by = new Map(); for (const x of this._items) (this._by.get(x.key) || this._by.set(x.key, []).get(x.key)).push(x); return this._items;
  }
  aisle(x) { const f = x.food && FOODS.get(x.food); if (x.i.meal) return 'Cooked meals'; if (x.i.aisle) return x.i.aisle; if (f) return x.form === 'frozen' && ['P', 'M', 'F', 'W'].includes(f.aisle) ? 'Frozen' : x.form === 'canned' && ['P', 'M', 'F'].includes(f.aisle) ? AISLES.C : x.form === 'dried' && f.bean ? AISLES.G : x.form === 'dried' && ['P', 'M'].includes(f.aisle) ? 'Dried & freeze-dried' : AISLES[f.aisle]; const c = x.i.cat || ''; return /dehydrated|freeze/i.test(c) ? 'Dried & freeze-dried' : /meat/i.test(c) ? AISLES.M : /drink/i.test(c) ? AISLES.J : /soup|meals - canned|sauce/i.test(c) ? AISLES.C : /dessert|treat|chips/i.test(c) ? AISLES.K : /bread/i.test(c) ? AISLES.W : /season/i.test(c) ? AISLES.H : AISLES.O; }
  soon(days = 30) { const l = []; for (const x of this.items()) for (const lot of x.i.lots) if (lot.n > 0 && lot.exp && !this.frozen(lot) && daysTo(lot.exp) <= days) l.push({ x, lot, days: daysTo(lot.exp) }); return l.sort((a, b) => a.days - b.days); }
  worth() { return this.items().reduce((s, x) => s + x.n * (x.i.price || 0), 0); }

  // ---- matching ----
  candidates(id, form, key) {                 // pantry products for a food: [{ x, level }]
    const k = `${key || id}/${form}`; let l = this._c.get(k); if (l) return l; this.items(); l = [];
    const r = this.all.get('rule-' + (key || id)) || {}, no = new Set(r.not || []);
    if (id) for (const [p, lv] of related(id)) for (const x of this._by.get(p) || []) { if (x.i.meal || no.has(x.i.id)) continue; l.push({ x, level: Math.min(lv, suits(FOODS.get(p), form, x.form), p === id ? 2 : suits(FOODS.get(id), form, x.form)), same: p === id }); } else for (const x of this._by.get(key) || []) if (!no.has(x.i.id)) l.push({ x, level: 2, same: true });
    for (const q of r.items || []) { const x = this._items.find(y => y.i.id === q); if (x) { l = l.filter(c => c.x !== x); l.push({ x, level: 2, same: true, picked: true }); } }
    l.sort((a, b) => b.level - a.level || !!b.picked - !!a.picked || b.same - a.same || (a.x.exp || '9') .localeCompare(b.x.exp || '9')); this._c.set(k, l); return l;
  }
  // Things you typed in yourself are kept as "~Sazon Goya" and match any line that has all of those words.
  typed(p) { const t = this._own || (this._own = (this.settings.always || []).filter(a => a[0] === '~').map(a => words(a.slice(1))).filter(a => a.length)); if (!t.length) return false; const w = new Set(words(p.text)); return t.some(a => a.every(x => w.has(x))); }
  always(id) { return id === 'water' || id === 'ice' || (this.settings.always || []).some(a => a === id || (related(a).get(id) === 2 && FOODS.get(id).aisle !== 'P')); }
  one(p, o, k = 1) {                          // one food on one line
    const id = o.id, key = p.opts.length ? id : p.key, g0 = id ? need(p, id) : null, g = g0 ? g0 * k : null, l = this.candidates(id, o.form, key);
    if ((id && this.always(id)) || this.typed(p)) return { state: 'always', id, g, l };
    const ok = l.filter(c => c.level === 2 && c.x.usable > 0);
    if (ok.length) { const sure = ok.every(c => c.x.g > 0), have = sure ? ok.reduce((s, c) => s + c.x.usable * c.x.g, 0) : null, dry = ok.some(c => c.x.form === 'dried' && FOODS.get(id) && FOODS.get(id).bean); if (g && have != null && !dry && have < g * 0.93) return { state: 'short', id, g, have, l: ok, all: l }; return { state: 'have', id, g, have, l: ok, all: l }; }
    const sw = l.filter(c => c.level === 1 && c.x.usable > 0); if (sw.length) return { state: 'swap', id, g, l: sw, all: l };
    const kept = l.filter(c => c.x.n > 0); return { state: 'none', id, g, l: [], kept, all: l };
  }
  line(p, k = 1) {
    const ck = k === 1 ? p.raw : `${k}~${p.raw}`; let r = this._line.get(ck); if (r) return r;
    if (p.heading) r = { p, state: 'heading' };
    else {
      const rank = { always: 5, have: 4, short: 3, swap: 2, none: 1 }, opts = p.opts.length ? p.opts : [{ id: null, form: '' }], done = opts.map(o => ({ o, ...this.one(p, o, k) }));
      const pick = done.reduce((a, b) => (p.all ? (rank[b.state] < rank[a.state] ? b : a) : rank[b.state] > rank[a.state] ? b : a));
      r = { p, ...pick, optional: p.optional }; r.key = pick.id || p.key; const c = p.all ? done.map(d => this.cost(p, d.id, d.o.form, d.g && d.g / 2)) : [this.cost(p, pick.id, pick.o.form, pick.g)];
      r.cost = c.some(x => !x) ? (p.cost != null ? { v: p.cost * k, src: 'guide' } : pick.state === 'always' ? { v: 0, src: 'none' } : null) : { v: c.reduce((s, x) => s + x.v, 0), src: c.some(x => x.src === 'guide') ? 'guide' : 'yours', ...(c.every(x => x.free) ? { free: true } : {}) };
      if (pick.id === 'water' || pick.id === 'ice' || (!r.cost && pick.id && !p.q)) r.cost = { v: 0, src: 'none' };
    }
    this._line.set(ck, r); return r;
  }
  // ---- money ----
  learn() {                                   // prices written next to ingredients in your own recipes
    if (this._learn) return this._learn; const raw = new Map(), tiny = new Set(), put = (k, v) => (raw.get(k) || raw.set(k, []).get(k)).push(v);
    for (const r of this.of('recipe')) if (r.ing.includes('$')) for (const p of lines(r.ing)) { if (p.cost == null || p.heading || p.opts.length !== 1) continue; const o = p.opts[0], g = need(p, o.id); if (g > 0 && p.cost > 0) { if (g < 20) { tiny.add(o.id); tiny.add(o.id + '/' + o.form); } put(o.id, p.cost / g); if (o.form) put(o.id + '/' + o.form, p.cost / g); } }
    const odd = (k, v) => { const f = FOODS.get(k.split('/')[0]); return v.length < 3 && f.aisle !== 'H' && (median(v) > 0.055 || v.length === 1 && tiny.has(k)) && !/extract|saffron/.test(f.id); };   // one spoonful someone priced at $60 a pound is a slip, not a price
    this._learn = new Map([...raw].filter(([k, v]) => !odd(k, v)).map(([k, v]) => [k, median(v)])); return this._learn;
  }
  // Food you got for nothing is "free": it costs $0, which is not the same as having no price. paidOnly is for shopping, where free doesn't help.
  unit(id, form, paidOnly) {                            // what a gram of a food costs, and where that number comes from
    this.items(); const f = FOODS.get(id), mine = x => (x.i.price > 0 && x.g > 0) || (!paidOnly && !!x.i.free && x.n > 0), rate = x => (x.i.free ? 0 : x.i.price / x.g);
    const set = this.all.get('price-' + id); if (set && set.perG > 0) return { v: set.perG, src: 'yours' }; if (set && set.free && !paidOnly) return { v: 0, src: 'yours', free: true };
    const same = (this._by.get(id) || []).filter(mine).filter(x => suits(f, form, x.form) === 2); if (same.length) { const v = median(same.map(rate)); return { v, src: 'yours', x: same[0], ...(v === 0 ? { free: true } : {}) }; }
    const L = this.learn(), g = L.get(id + '/' + form) || L.get(id); if (g) return { v: g, src: 'guide' };
    for (const [p, lv] of related(id)) if (lv === 2 && p !== id) { const q = (this._by.get(p) || []).filter(mine); if (q.length && !f.kids.length) { const v = median(q.map(rate)); return { v, src: 'yours', x: q[0], ...(v === 0 ? { free: true } : {}) }; } if (L.get(p)) return { v: L.get(p), src: 'guide' }; }
    if (f && f.parent && L.get(f.parent)) return { v: L.get(f.parent), src: 'guide' };
    return null;
  }
  cost(p, id, form, g) { if (!id || !g) return null; const u = this.unit(id, form); return u ? { v: u.v * g, src: u.src, x: u.x, ...(u.free ? { free: true } : {}) } : null; }

  // ---- a whole recipe ----
  status(r, k = 1) {
    const ck = r.id; if (k === 1) { const c = this._st.get(ck); if (c && c.r === r) return c; }
    const L = lines(r.ing).map(p => this.line(p, k)), real = L.filter(x => x.state !== 'heading'), must = real.filter(x => !x.optional), bad = must.filter(x => ['none', 'short', 'swap'].includes(x.state)), uniq = l => l.filter((x, i) => l.findIndex(y => y.key === x.key) === i);
    let cost = 0, unknown = 0; for (const x of real) { if (x.cost) cost += x.cost.v; else if (!x.optional) unknown++; }
    const s = { r, k, lines: L, need: must.length, have: must.length - bad.length, missing: uniq(bad.filter(x => x.state !== 'swap')), swapped: uniq(bad.filter(x => x.state === 'swap')), cost, unknown, per: r.serves ? cost / (r.serves * k) : null, priced: real.length ? 1 - unknown / real.length : 0 };
    s.miss = s.missing.length; s.swaps = s.swapped.length; s.soon = must.some(x => x.state === 'have' && x.l.some(c => c.x.exp && daysTo(c.x.exp) <= 30)); if (k === 1) this._st.set(ck, s); return s;
  }
  // ---- planning: go through the meals in order, using up the pantry on the way ----
  plan(meals) {
    const left = new Map(), out = [], buy = new Map(); for (const x of this.items()) left.set(x.i.id, x.usable * x.g);
    for (const m of [...meals].sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot))) {
      const r = this.get(m.recipe); if (!r) { out.push({ m, miss: 0, cost: 0 }); continue; } const s = this.status(r, m.k || 1); let miss = 0;
      for (const x of s.lines) {
        if (x.state === 'heading' || x.state === 'always' || x.optional) continue; let lack = null;
        const each = x.p.all ? x.p.opts.map(o => ({ o, ...this.one(x.p, o, m.k || 1) })) : [x];
        for (const y of each) {
          if (y.state === 'always') continue; const id = y.id, g = y.g, ok = y.state === 'have' || y.state === 'short' ? y.l : [];
          if (!ok.length) lack = g || 0; else if (!g || ok.some(c => !c.x.g)) lack = null; else { let want = g; for (const c of ok) { const h = left.get(c.x.i.id) || 0, t = Math.min(h, want); left.set(c.x.i.id, h - t); want -= t; if (want <= g * 0.07) break; } lack = want > g * 0.07 ? want : null; }
          if (lack == null) continue; miss++; const f = FOODS.get(id), root = f && f.link === '~' ? f.parent : id, key = root || id || y.key || x.key, b = buy.get(key) || { key, id: id || null, form: (y.o && y.o.form) || '', name: id ? label(id, y.o && y.o.form) : x.p.name, g: 0, from: new Set(), text: x.p.text };
          b.g += lack; b.from.add(r.id); buy.set(key, b); lack = null;
        }
      }
      out.push({ m, r, s, miss, cost: s.cost });
    }
    const list = [...buy.values()].map(b => ({ ...b, from: [...b.from], ...this.shop(b.id, b.form, b.g, b) })); return { meals: out, buy: list, total: list.reduce((s, b) => s + (b.price || 0), 0), unknown: list.filter(b => !b.price).length, value: out.reduce((s, x) => s + (x.cost || 0), 0) };
  }
  // Every ingredient in a set of meals, added up across recipes: what it totals, which recipe needs how much, and whether you have it.
  needs(meals) {
    const P = this.plan(meals), lack = new Map(P.buy.map(b => [b.key, b])), all = new Map();
    for (const { m, r, s } of P.meals) for (const x of (s ? s.lines : [])) {
      if (x.state === 'heading') continue;
      for (const y of (x.p.all ? x.p.opts.map(o => ({ o, ...this.one(x.p, o, m.k || 1) })) : [x])) {
        const id = y.id, f = id && FOODS.get(id); if (id === 'water' || id === 'ice') continue; const key = (f && f.link === '~' ? f.parent : id) || x.key, form = (y.o && y.o.form) || '';
        const a = all.get(key) || { key, id: id || null, name: id ? label(id, form) : x.p.name[0].toUpperCase() + x.p.name.slice(1), g: 0, optional: true, always: true, aisle: form === 'frozen' ? AISLES.F : f ? AISLES[f.aisle] : AISLES.O, parts: new Map() };
        a.g += y.g || 0; if (!x.optional) a.optional = false; if (y.state !== 'always') a.always = false; const p = a.parts.get(r.id) || { r, g: 0, text: '' }; p.g += y.g || 0; if (!y.g && !p.text) p.text = x.p.text; a.parts.set(r.id, p); all.set(key, a);
      }
    }
    return [...all.values()].map(a => { const f = a.id && FOODS.get(a.id), b = lack.get(a.key); return { ...a, qty: measure(a.g, f), parts: [...a.parts.values()].map(p => ({ name: p.r.name, qty: measure(p.g, f), text: p.text })), buy: b ? { qty: measure(b.g, f), price: b.price } : null }; });
  }
  // What buying it looks like: how much is needed, and about what the package costs.
  shop(id, form, g) {
    const f = FOODS.get(id); if (!f) return { qty: '', price: 0, aisle: AISLES.O }; this.items();
    // The package you'd buy again: not one you keep set aside, and not a giant can when a spoonful is needed.
    const usual = f.pack || 0, known = (this._by.get(id) || []).find(x => x.i.price > 0 && suits(f, form, x.form) === 2 && (x.usable > 0 || !x.n) && !(usual && g && x.g > usual * 3 && g < x.g / 3)), aisle = form === 'frozen' ? 'Frozen' : form === 'canned' && ['P', 'M'].includes(f.aisle) ? AISLES.C : AISLES[f.aisle];
    const loose = f.aisle === 'P' || f.aisle === 'M', pack = f.pack || 0, count = f.aisle === 'P' && f.each >= 25; if (known) { let packs = known.g && g ? Math.max(1, Math.ceil(g / known.g - 0.05)) : 1; if (packs > (known.g < 60 ? 2 : 6)) packs = 1; return { qty: amount(g, f), packs, price: packs * known.i.price, product: known.i.id, src: 'yours', aisle }; }
    const u = this.unit(id, form, true), buyG = !g ? pack : count ? Math.ceil(g / f.each - 0.05) * f.each : f.aisle === 'M' && pack > 500 ? Math.max(4, Math.ceil(g / 113.4 - 0.05)) * 113.4 : pack ? Math.ceil(g / pack - 0.05) * pack : g, about = u && buyG ? (f.aisle === 'H' && u.src === 'guide' ? Math.min(u.v * buyG, 5 * Math.max(1, Math.round(buyG / (pack || buyG)))) : u.v * buyG) : 0;
    return { qty: amount(g, f), packs: pack && !loose ? Math.max(1, Math.ceil((g || 1) / pack - 0.05)) : 1, price: about, src: u ? u.src : null, aisle, ...(buyG ? count ? { size: Math.max(1, Math.round(buyG / f.each)), sizeUnit: 'ct' } : loose ? (buyG > 440 ? { size: Math.ceil(buyG / 453.6 * 4 - .1) / 4, sizeUnit: 'lb' } : { size: Math.ceil(buyG / 28.35), sizeUnit: 'oz' }) : f.id === 'egg' ? { size: 12, sizeUnit: 'ct' } : { size: pack > 560 ? Math.round(pack / 28.35) : Math.round(pack / 28.35 * 10) / 10, sizeUnit: 'oz' } : {}) };
  }
}
// Every price a food has had: { d: day, p: price, s: store, at: when it was typed }.
export function track(old, r, d, store) {
  const a = +((old && old.price) || 0), b = +(r.price || 0); if (!old || r.t !== 'item' || a === b || !b || r.was !== old.was) return r;
  return { ...r, was: [...(old.was || (a ? [{ d: today(new Date(old.added || Date.now())), p: a }] : [])), { d, p: b, at: Date.now(), ...(store ? { s: store } : {}) }].slice(-200) };
}
// An amount the way a cook measures it: flour and sugar in cups, not ounces.
function measure(g, f) { if (!(g > 0)) return ''; if (f && f.cup && ['B', 'K'].includes(f.aisle) && g >= f.cup / 48 * 0.2) return amount(g, { ...f, aisle: 'H', each: 0 }); return amount(g, f); }
const PL = { tomato: 'Tomatoes', potato: 'Potatoes', leaf: 'Leaves', loaf: 'Loaves' };
export function label(id, form) {              // "black bean" the way you'd write it on a list
  const f = FOODS.get(id); if (!f) return id; let n = f.id;
  const many = (f.aisle === 'P' && f.each && !/^(garlic|ginger|celery|lettuce|broccoli|cauliflower|corn|rhubarb|watermelon|cabbage|red cabbage|napa cabbage|bok choy|okra|fennel bulb|eggplant|zucchini|yellow squash|pineapple|mango|kale|asparagus|pomegranate|tofu)$/.test(n) && !/squash$/.test(n)) || f.bean || /(berry|pea|bean|nut|chip|noodle|shell|tortilla|bun|roll|crumb|seed|flake|egg|olive|caper|thigh|wing|meatball|hot dog|pickle|cracker|mushroom|sprout|almond|walnut|pecan|cashew|lentil|oat|raisin|chive|vegetable|tot|fry|brown|clove|cookie|wafer|marshmallow|sprinkle)$/.test(n) && !/(powder|butter|milk|ginger|hash brown$)/.test(n) ;
  if (many && !/s$/.test(n)) { const w = n.split(' ').pop(); n = PL[w] ? n.replace(new RegExp(w + '$'), PL[w].toLowerCase()) : /(berry|fry|cherry)$/.test(n) ? n.slice(0, -1) + 'ies' : /(radish|peach)$/.test(n) ? n + 'es' : n + 's'; } if (n === 'hash brown') n = 'hash browns';
  n = n.replace('jalapeno', 'jalapeño').replace(/ chile(s?)$/, ' chiles').replace('bbq', 'BBQ').replace('italian', 'Italian').replace('greek', 'Greek').replace('worcestershire', 'Worcestershire').replace('dijon', 'Dijon').replace('parmesan', 'Parmesan').replace('monterey', 'Monterey').replace('brussels', 'Brussels').replace('cajun', 'Cajun').replace('old bay', 'Old Bay');
  if (form === 'frozen' && f.aisle !== 'F') n = 'frozen ' + n; else if (form === 'canned' && !/^(canned|crushed|tomato (with|sauce|paste))/.test(n) && f.aisle !== 'C') n = 'canned ' + n; else if (form === 'canned' && f.bean) n = 'canned ' + n; else if (form === 'dried' && (f.bean || f.herb)) n = 'dried ' + n;
  return n[0].toUpperCase() + n.slice(1);
}
export { FOODS, AISLES, amount, dollars, parseLine, lines };
