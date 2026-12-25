import test from 'node:test'; import assert from 'node:assert/strict'; import { stepLines, whole } from '../ui/core/steps.js';
test('one block of directions becomes steps, word for word', () => {
  const t = 'Heat oven to 350 degrees. Measure everything into a mixing bowl and mix until just combined. Pour into a greased 9” pan and bake for 50-55 minutes or until set. Let cool before slicing. Best kept in the refrigerator. Serve with whipped cream or ice cream. Enjoy!', l = stepLines(t);
  assert.equal(l.length, 6); assert.equal(l[3], 'Let cool before slicing.'); assert.match(l[5], /Enjoy!$/); assert.equal(l.join(' '), t);
});
test('numbers and short forms don’t split a sentence', () => { const l = stepLines('Melt 2 Tbsp. Butter in a pan over medium heat and add 1.5 cups of milk slowly. 2. Stir it for approx. 10 minutes until it gets thick (it will. Trust me) and smooth. Take it off the heat and let it stand a while. Pour it over the rice.'); assert.ok(l[0].startsWith('Melt 2 Tbsp. Butter')); assert.ok(l.some(x => x.includes('approx. 10 minutes'))); });
test('steps that are already steps stay as they are', () => { const t = ['Heat the oven. Grease a pan.', 'Mix the flour and sugar. Add eggs, one at a time. Beat well.', 'Pour in the pan. Bake 30 minutes.', 'Cool. Slice.']; assert.deepEqual(stepLines(t.join('\n')), t); });
test('an intro cut off mid-sentence loses the broken end', () => { const a = 'It’s a very good pie that everybody likes. '.repeat(6); assert.equal(whole(a + 'Serve it chilled'), a.trim()); assert.equal(whole('Short one'), 'Short one'); });
