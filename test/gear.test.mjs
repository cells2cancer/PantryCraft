import test from 'node:test'; import assert from 'node:assert/strict'; import { gearIn, ovenAt } from '../ui/core/gear.js';
test('finds pans and tools in the steps', () => {
  assert.deepEqual(gearIn('Pour into a well-greased 9” pie pan and bake.'), ['9 inch pie pan']);
  assert.deepEqual(gearIn('Grease a 9x13-inch baking dish. Cover with foil.'), ['9x13 inch baking dish', 'Aluminum foil']);
  assert.deepEqual(gearIn('In a large pot, boil potatoes. Drain in a colander and use a potato masher.'), ['Stockpot', 'Colander', 'Potato masher']);
  assert.deepEqual(gearIn('Use an immersion blender. Line a baking sheet with parchment paper.'), ['Baking sheet', 'Immersion blender', 'Parchment paper']);
  assert.deepEqual(gearIn('Heat a 12-inch cast iron skillet.'), ['12 inch skillet']);
});
test('makes nothing up', () => { for (const s of ['Bake at 350 for 20 minutes in the pan.', 'Divide into 2 pans of dough.', 'Spread frosting.', 'Whisk the eggs.', '']) assert.deepEqual(gearIn(s), []); });

test('reads oven temperatures only', () => { assert.equal(ovenAt('Preheat oven to 350 degrees. Mix.'), 350); assert.equal(ovenAt('Mix it. Bake at 425°F for 15 minutes.'), 425); assert.equal(ovenAt('Heat oven to 375.'), 375); assert.equal(ovenAt('Boil the syrup to 300 degrees.'), null); assert.equal(ovenAt('Bake 200 cookies.'), null); });
test('adds up every ingredient in a menu', async () => {
  const { Kitchen } = await import('../ui/core/kitchen.js'); const rec = (id, ing) => ({ id, t: 'recipe', name: id, ing, steps: 'Mix.', serves: 4, tags: [] }), b = [rec('Pie', '1 cup sugar\n2 eggs\nsalt and pepper'), rec('Cake', '1/2 cup sugar\n3 eggs\n1 cup water'), { id: 'i1', t: 'item', name: 'Eggs', size: 12, sizeUnit: 'ct', unit: '', price: 3, lots: [{ id: 'l', n: 1, place: '', exp: '' }] }];
  const K = new Kitchen(b), l = K.needs([{ recipe: 'Pie', date: '1', slot: 'Dinner', k: 1 }, { recipe: 'Cake', date: '1', slot: 'Dinner', k: 2 }]), at = n => l.find(x => x.name === n);
  assert.equal(at('Sugar').qty, '2 cups'); assert.ok(at('Sugar').buy); assert.equal(at('Eggs').qty, '8'); assert.equal(at('Eggs').buy, null); assert.equal(at('Eggs').parts.length, 2); assert.ok(at('Salt') && at('Black pepper')); assert.ok(!at('Water'));
});
