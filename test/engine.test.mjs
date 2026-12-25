import test from 'node:test'; import assert from 'node:assert/strict';
import { parseLine, which, need, lines, scaled, serves, minutes, tidy } from '../ui/core/parse.js';
import { Kitchen, today, addDays, track } from '../ui/core/kitchen.js';
const id = s => parseLine(s).opts.map(o => o.id + (o.form ? '/' + o.form : '')).join(' | ');
test('reads what a line is about', () => {
  for (const [s, w] of [['1 15 oz. can black beans ($0.79)', 'black bean/canned'], ['2 cups freshly grated sharp cheddar cheese', 'cheddar'], ['1/2 cup half and half', 'half and half'], ['3 Tbsp hot sauce', 'hot sauce'], ['1 cup cooked shredded chicken', 'cooked chicken'], ['salt and pepper to taste', 'salt | black pepper'], ['1 cup chicken or vegetable broth', 'chicken broth | vegetable broth'], ['1 tsp dried oregano', 'oregano/dried'], ['1 (14.5-oz) can diced tomatoes', 'canned tomato/canned'], ['2 chicken thighs (boneless & skinless (about 1 lb.) $3.20)', 'chicken thigh'], ['1 pinch red pepper', 'crushed red pepper'], ['1 cup corn masa flour', 'masa harina'], ['strawberry cake', ''], ['½ tsp. garlic powder', 'garlic powder'], ['Juice of 1 lemon', 'lemon']]) assert.equal(id(s), w, s);
});
test('knows a pantry name from a lookalike', () => { assert.equal(which('KIND Breakfast Blueberry Almond', true), null); assert.equal(which('Garlic powder', true), 'garlic powder'); assert.equal(which('Hunt’s Tomato Paste', true), 'tomato paste'); assert.equal(which('Thai peanut sauce'), null); });
test('works out amounts', () => {
  const g = s => { const p = parseLine(s); return Math.round(need(p, p.opts[0].id)); };
  assert.equal(g('1 lb ground beef'), 454); assert.equal(g('2 cups all-purpose flour'), 250); assert.equal(g('1 1/2 cups sugar'), 300); assert.equal(g('6 oz. can tomato paste'), 170); assert.equal(g('2 (15 oz) cans black beans'), 850); assert.equal(g('3 large eggs'), 150); assert.equal(g('4 Tbsp butter'), 57); assert.equal(g('1 stick butter'), 113); assert.equal(g('1-2 lbs potatoes'), 454);
  assert.equal(scaled(parseLine('1 1/2 cups milk'), 2), '3 cups milk'); assert.equal(scaled(parseLine('1 egg'), .5), '½ egg'); assert.equal(serves('4 1.5 cups each'), 4); assert.equal(minutes('1 hour 20 minutes'), 80); assert.equal(tidy('1 onion (diced, $0.40*)'), '1 onion (diced)');
});
test('headings are not ingredients', () => { const l = lines('FOR THE SAUCE\n1 cup milk\nTopping:\n2 Tbsp sugar'); assert.deepEqual(l.map(x => x.heading || 0), ['FOR THE SAUCE', 0, 'Topping', 0]); });
const item = (n, o = {}) => ({ id: 'item-' + n, t: 'item', name: n, lots: [{ id: 'l' + n, n: o.n ?? 1, place: o.place || 'p', exp: o.exp || '' }], size: o.size || 0, sizeUnit: o.u || 'oz', price: o.price || 0, unit: o.unit || '' });
const rec = (id, ing, serves = 4) => ({ id, t: 'recipe', name: id, ing, steps: '', tags: [], serves });
const base = [{ id: 'p', t: 'place', name: 'Pantry', order: 0 }, { id: 'trail', t: 'place', name: 'Trail', order: 1, skip: true }, { id: 'settings', t: 'settings', always: ['salt', 'cooking oil'] }];
test('says what is there, what is short and what could be swapped', () => {
  const K = new Kitchen([...base, item('Spaghetti', { size: 16, price: 1.6 }), item('Ground Turkey', { size: 1, u: 'lb' }), item('Butter Powder', { place: 'trail', size: 36 }), rec('a', '8 oz spaghetti\n1 lb ground beef\n2 Tbsp butter\n1 tsp salt\n1 Tbsp olive oil\n2 lb spaghetti')]); const s = K.status(K.get('a'));
  assert.deepEqual(s.lines.map(l => l.state), ['have', 'swap', 'none', 'always', 'always', 'short']); assert.equal(s.miss, 2); assert.equal(s.lines[2].kept.length, 1); assert.equal(s.lines[0].cost.v.toFixed(2), '0.80'); assert.equal(s.lines[0].cost.src, 'yours');
  K.apply([{ id: 'rule-ground beef', t: 'rule', key: 'ground beef', items: ['item-Ground Turkey'] }]); assert.equal(K.status(K.get('a')).lines[1].state, 'have');
});
test('prices written in recipes fill the gaps, your own come first', () => { const K = new Kitchen([...base, rec('a', '1 cup milk ($0.40)'), rec('b', '2 cups milk')]); assert.equal(K.status(K.get('b')).cost.toFixed(2), '0.80'); K.apply([item('Milk', { size: 128, u: 'floz', price: 8 })]); assert.equal(K.status(K.get('b')).cost.toFixed(2), '1.00'); });
test('a plan uses the pantry up as it goes', () => {
  const t = today(), K = new Kitchen([...base, item('Rice', { size: 2, u: 'lb', price: 2 }), rec('a', '1 lb rice\n2 onions ($0.50)')]), m = i => ({ id: 'm' + i, t: 'meal', date: addDays(t, i), slot: 'Dinner', recipe: 'a', k: 1 }), p = K.plan([m(0), m(1), m(2)]);
  assert.deepEqual(p.meals.map(x => x.miss), [1, 1, 2]); assert.equal(p.buy.find(b => b.key === 'rice').packs, 1); assert.equal(p.buy.find(b => /onion/.test(b.key)).qty, '6'); assert.equal(p.total.toFixed(2), '3.50');
});

test('treats anything you typed in as always there', () => {
  const K = new Kitchen([{ id: 'settings', t: 'settings', always: ['water', '~Kinder’s Blend'] }, { id: 'r', t: 'recipe', name: 'R', ing: '2 tsp Kinder’s the Blend seasoning\n1 cup water\n1 tsp salt', steps: '', tags: [] }]);
  assert.deepEqual(K.status(K.get('r')).lines.map(l => l.state), ['always', 'always', 'none']);
});
test('doesn’t buy a giant can for a spoonful', () => {
  const K = new Kitchen([{ id: 'p', t: 'place', name: 'Trail', skip: true }, { id: 'i', t: 'item', name: 'Dehydrated Chopped Onions', size: 23, sizeUnit: 'oz', price: 11.47, form: 'dried', lots: [{ id: 'l', n: 1, place: 'p', exp: '' }] }]);
  const b = K.shop('dried onion', 'dried', 10); assert.ok(b.price > 1 && b.price < 2, String(b.price)); assert.equal(b.product, undefined);
});
test('keeps every price a food has had', () => {
  let i = { id: 'i', t: 'item', name: 'Coffee', price: 5, added: Date.parse('2026-01-02T12:00'), lots: [] };
  const set = (p, d, s) => { i = track(i, { ...i, price: p }, d, s); }; set(6, '2026-02-01', 'Walmart'); set(6, '2026-03-01'); set(5.5, '2026-04-01'); i = track(i, { ...i, name: 'Coffee beans' }, '2026-05-01');
  assert.deepEqual(i.was.map(h => [h.d, h.p, h.s || '']), [['2026-01-02', 5, ''], ['2026-02-01', 6, 'Walmart'], ['2026-04-01', 5.5, '']]);
  assert.equal(track({ ...i, price: 0, was: undefined }, { ...i, price: 3, was: undefined }, '2026-06-01').was.length, 1);
});
test('free food costs nothing, and isn’t missing a price', () => {
  const it = o => ({ id: 'f', t: 'item', name: 'Sugar', size: 4, sizeUnit: 'lb', unit: '', lots: [{ id: 'l', n: 1, place: '', exp: '' }], ...o }), R = { id: 'r', t: 'recipe', name: 'r', ing: '1 cup sugar', steps: 'x', serves: 1, tags: [] };
  let K = new Kitchen([it({ price: 0, free: true }), R]), s = K.status(K.get('r')); assert.equal(s.unknown, 0); assert.equal(s.cost, 0); assert.ok(s.lines[0].cost.free);
  K = new Kitchen([it({ price: 0 }), R]); assert.equal(K.status(K.get('r')).unknown, 1);
  K = new Kitchen([R, { id: 'price-sugar', t: 'price', food: 'sugar', perG: 0, price: 0, free: true }]); assert.equal(K.status(K.get('r')).unknown, 0); assert.equal(K.shop('sugar', '', 200).price, 0);
});
