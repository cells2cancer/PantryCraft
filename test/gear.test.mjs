import test from 'node:test'; import assert from 'node:assert/strict'; import { gearIn } from '../ui/core/gear.js';
test('finds pans and tools in the steps', () => {
  assert.deepEqual(gearIn('Pour into a well-greased 9” pie pan and bake.'), ['9 inch pie pan']);
  assert.deepEqual(gearIn('Grease a 9x13-inch baking dish. Cover with foil.'), ['9x13 inch baking dish', 'Aluminum foil']);
  assert.deepEqual(gearIn('In a large pot, boil potatoes. Drain in a colander and use a potato masher.'), ['Stockpot', 'Colander', 'Potato masher']);
  assert.deepEqual(gearIn('Use an immersion blender. Line a baking sheet with parchment paper.'), ['Baking sheet', 'Immersion blender', 'Parchment paper']);
  assert.deepEqual(gearIn('Heat a 12-inch cast iron skillet.'), ['12 inch skillet']);
});
test('makes nothing up', () => { for (const s of ['Bake at 350 for 20 minutes in the pan.', 'Divide into 2 pans of dough.', 'Spread frosting.', 'Whisk the eggs.', '']) assert.deepEqual(gearIn(s), []); });
