import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import * as C from '../ui/core/convert.js'; import { SWAPS, GROUPS, FROM } from '../ui/core/swaps.js'; import { WAYS, WAYGROUPS, TOOLS, LOOK, SOURCES, SHELVES, PREP } from '../ui/core/cookery.js';
test('answers a typed question', () => {
  for (const [q, a] of [['how many milliliters is in 2 cups', '2 cups is 473 milliliters'], ['350 f to c', '350°F is 177°C'], ['1 cup flour in grams', '1 cup of all-purpose flour is 120 grams'], ['200 g sugar in cups', '200 grams of white sugar is 1 cup'], ['2 sticks of butter in grams', '2 sticks of butter is 226 grams'], ['how many cups in a gallon', '1 gallon is 16 cups'], ['gas mark 6', 'Gas mark 6 is 400°F'], ['half a cup in tablespoons', '½ cup is 8 tablespoons']]) assert.equal(C.ask(q)?.title, a, q);
  for (const q of ['eggs', '6 eggs', 'cookies too flat', 'buttermilk', '']) assert.equal(C.ask(q), null, q);
});
test('says amounts the way spoons and cups are marked', () => {
  for (const [t, a] of [[1, '1 tsp'], [3, '1 Tbsp'], [12, '¼ cup'], [16, '⅓ cup'], [54, '1 cup + 2 Tbsp'], [100, '2 cups + 1 Tbsp'], [1.6875, '1¾ tsp']]) assert.equal(C.spoons(t), a);
  for (let t = .25; t < 800; t += .25) { const s = C.spoons(t); if (s === 'a pinch') continue; const back = s.split(' + ').reduce((n, p) => { const [, q, u] = /^(\S+) (\w+)$/.exec(p); return n + C.num(q) * { tsp: 1, Tbsp: 3, cup: 48, cups: 48 }[u]; }, 0); assert.ok(Math.abs(back - t) / t < .05, `${t} ${s}`); }
  assert.equal(C.scale('{1 Tbsp} ground flaxseed + {3 Tbsp} water', 2), '2 Tbsp ground flaxseed + 6 Tbsp water'); assert.equal(C.scale('{1 cup + 2 Tbsp} flour', 2), '2¼ cups flour');
});
test('the library is whole', () => {
  assert.ok(SWAPS.length > 370 && WAYS.length > 50 && TOOLS.length > 50 && LOOK.length > 40); const ids = l => assert.equal(new Set(l.map(x => x.id)).size, l.length); [SWAPS, WAYS, TOOLS, LOOK].forEach(ids);
  for (const s of SWAPS) { assert.ok(GROUPS.includes(s.group) && s.opts.length, s.name); for (const o of s.opts) { assert.ok(o.use && o.good && o.from.every(f => FROM[f]), s.name); for (const k of [.5, 1, 3]) assert.doesNotMatch([o.use, o.good, o.how].map(x => C.scale(x || '', k)).join(' '), /[{}]|NaN|undefined/, s.name); } }
  for (const x of [...WAYS.flatMap(w => w.ways), ...TOOLS.flatMap(t => t.opts), ...LOOK, ...Object.values(PREP)]) for (const k of (x.src || '').split('+').filter(Boolean)) assert.ok(SOURCES[k], k); for (const l of LOOK) { assert.equal(SHELVES.filter(s => s[1].includes(l.id)).length, 1, l.id); for (const r of l.rows) assert.equal(r.length, l.head.length, l.id); }
});
test('allergy labels lean careful', () => { const T = [[/margarine/i, 'dairy'], [/mayonnaise|soy sauce/i, 'soy'], [/worcestershire|bouillon|soy sauce|\brolled oats/i, 'gluten'], [/worcestershire|anchov|fish sauce/i, 'fish'], [/\b(peanut|almond|cashew|walnut|pecan)s?\b/i, 'nuts'], [/\begg(s| white| yolk)?\b(?! noodle)/i, 'egg'], [/\b(buttermilk|cream cheese|yogurt|parmesan|cheddar|chocolate)\b/i, 'dairy']]; for (const s of SWAPS) for (const o of s.opts) for (const [r, h] of T) if (r.test(o.use) && !/gluten-free|dairy-free|vegan/i.test(o.use)) assert.ok(o.has.includes(h), `${s.name} <- ${o.use} needs ${h}`); });
test('meat never goes under the safe temperature', () => { for (const w of WAYS) if (/chicken|turkey/i.test(w.name)) assert.match(w.safe, /16[5-9]|1[7-9]\d/, w.name); });
test('cooking another way', () => { for (const a in C.HOW) for (const b in C.HOW) if (a !== b) for (const t of [10, 45, 120, 480]) { const r = C.cookIn(a, b, t, 350); assert.ok(r.time[0] > 0 && r.time[1] >= r.time[0] && r.tips.length, `${a} ${b} ${t}`); } });
test('none of it is used outside its own page', () => { const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(f => (f.isDirectory() ? walk(d + '/' + f.name) : /\.js$/.test(f.name) ? [d + '/' + f.name] : [])); for (const f of walk('ui')) if (!/help\.js$|core\/(swaps|cookery|convert)\.js$/.test(f)) assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /from '[^']*(swaps|cookery|convert|help)\.js'/, f); });

test('beans and rice have every way written out', () => {
  assert.deepEqual(WAYGROUPS, ['Meat, fish and eggs', 'Vegetables', 'Beans, peas and lentils', 'Rice', 'Pasta, oatmeal and the rest']);
  const beans = WAYS.filter(w => w.group === 'Beans, peas and lentils'), rice = WAYS.filter(w => w.group === 'Rice');
  assert.ok(beans.length >= 18 && rice.length >= 13);
  for (const w of [...beans, ...rice]) { assert.ok(w.prep, w.name); for (const x of w.ways) { assert.ok(x.steps.length || /no time found/i.test(x.time), `${w.name}: ${x.way}`); assert.ok(x.src || /no time found/i.test(x.time), `${w.name}: ${x.way} has no source`); for (const t of x.steps) assert.doesNotMatch(t, /undefined|NaN|\{|\}|\bmin\b|\bhr\b/, `${w.name}: ${t}`); } }
  for (const id of ['red kidney beans', 'cannellini beans']) { const w = WAYS.find(x => x.id === id), slow = w.ways.find(x => /slow/i.test(x.way)); assert.match(slow.steps.join(' '), /30 minutes/, id); assert.ok(!w.ways.some(x => /oven/i.test(x.way)), id); }
  for (const n of ['black beans', 'pinto beans', 'chickpeas', 'lentils, red or yellow', 'split peas', 'brown rice', 'basmati rice', 'jasmine rice', 'sticky rice', 'short-grain, sushi or japanese rice', 'instant rice']) assert.ok(WAYS.find(w => w.id === n), n);
});
