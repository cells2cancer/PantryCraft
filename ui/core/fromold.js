// Turns what the earlier Pantry Craft saved into the new, much simpler shape.
import { which, formOf, serves, minutes, words } from './parse.js';

const cap = s => { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length > 3 && s === s.toUpperCase()) s = s.toLowerCase().replace(/(^|[\s\-(/])([a-z])/g, (_m, a, b) => a + b.toUpperCase()); return s && s[0].toUpperCase() + s.slice(1); };
const firstBrand = b => cap(String(b || '').split(',')[0]);
const UNITS = { lbs: 'lb', ounces: 'oz', grams: 'g', 'fl oz': 'floz' };
// The long numbered category list becomes a short set of plain tags.
const TAG = { 'Main Dishes': 'Main dishes', 'Side Dishes': 'Sides', 'Vegetable Sides': 'Sides', 'Appetizers & Snacks': 'Snacks & starters', 'Snacks & Appetizers': 'Snacks & starters', 'Soups, Stews & Chili': 'Soups & stews', 'Soups & Stews': 'Soups & stews', 'Pasta & Noodles': 'Pasta', 'Pasta, Rice & Grains': 'Pasta', 'Sandwiches & Wraps': 'Sandwiches & wraps', 'Breads & Wraps': 'Breads', 'Pizza & Quesadillas': 'Pizza & quesadillas', 'Breads & Muffins': 'Breads', 'Cakes, Brownies, Pies & Pastries': 'Cakes & pies', 'Puddings & Parfaits': 'Puddings & sweets', 'Candy & Frozen Treats': 'Puddings & sweets', 'Sauces & Gravies': 'Sauces', 'Sauces & Dips': 'Sauces', 'Sauces & Seasonings': 'Sauces', 'Sauces & Basics': 'Sauces', 'Seasonings & Mixes': 'Seasoning mixes', 'Frostings & Icings': 'Frostings', 'Meal Prep Bases': 'Basics', Basics: 'Basics', 'Pork, Bacon & Sausage': 'Pork', 'Fish & Seafood': 'Fish & seafood', 'Beans & Lentils': 'Beans & lentils', 'Meatless Options': 'Meatless', 'One Pot & Skillet': 'One pot or skillet', 'Slow Cooker': 'Slow cooker', 'Pressure Cooker': 'Pressure cooker', 'Sheet Pan': 'Sheet pan', 'Bread Machine': 'Bread machine', 'No Cook': 'No cook', 'Oven Baked & Roasted': 'Oven', 'Air Fryer': 'Air fryer', 'Boiled & Steamed': 'Stovetop', 'Rice Cooker': 'Rice cooker', 'Make Ahead & Freezer': 'Good for the freezer', Budget: 'Budget', 'Keto & Low Carb': 'Keto', 'Needs Review': 'To check', 'Review Ingredients': 'To check', 'Marinate Ahead': 'Marinate ahead', "New Year's": "New Year's", "Valentine's Day": "Valentine's Day", "St. Patrick's Day": "St. Patrick's Day", 'Game Day & Parties': 'Game day & parties', 'Cookouts & Potlucks': 'Cookouts & potlucks', 'Boxed Foods': 'Basics', Chaffles: 'Breakfast', 'Beef & Lamb Dinners': 'Beef', 'Beef & Turkey Dinners': 'Beef', 'Chicken Dinners': 'Chicken', 'Chicken & Turkey Dinners': 'Chicken', 'Pork & Sausage Dinners': 'Pork', 'Fish & Seafood Dinners': 'Fish & seafood', 'Meatless Dinners': 'Meatless', Dinners: 'Main dishes', Breakfasts: 'Breakfast', 'Desserts & Sides': 'Puddings & sweets', Desserts: 'Puddings & sweets', Dessert: 'Puddings & sweets', dinner: 'Main dishes', Main: 'Main dishes' };
const SKIP = new Set(['Planning & Review', 'Cooking Methods', 'Meals & Dishes', 'Main Ingredients', 'Baking & Sweets', 'Holidays & Occasions']);
export function tags(list) {
  const out = new Set();
  for (const c of list || []) {
    let s = String(c).replace(/^\d+\.\d+\s+/, '').trim(), m = /^(Keto|Solar|Healing with Whole Foods)\s+-\s+(.*)$/.exec(s); if (SKIP.has(s)) continue;
    if (m) { out.add(m[1] === 'Solar' ? 'Solar oven' : m[1]); s = m[2]; } if (s === 'Solar Oven') s = 'Solar oven';
    out.add(TAG[s] || s);
  }
  return [...out];
}
const CAT = [[/freeze dried|dehydrated|powder|shelf stable|dry mix/i, 'dried'], [/- dry$/i, 'dried'], [/frozen/i, 'frozen'], [/canned/i, 'canned']];
const iso = d => (/^\d{4}-\d\d-\d\d/.test(d || '') ? d.slice(0, 10) : '');

export function convert(old) {
  const by = {}; for (const r of old) (by[r.type] = by[r.type] || []).push(r);
  const out = [], now = Date.now(), push = r => { out.push(r); return r; };
  // ---- places ----
  const pantry = by.pantry || [], places = new Map(); let order = 0;
  const kind = n => (/freez/i.test(n) ? 'freezer' : /fridge|refriger/i.test(n) ? 'fridge' : /trail|emergency|storage|bulk|basement/i.test(n) ? 'box' : 'shelf');
  for (const l of (by.location || []).sort((a, b) => (pantry.filter(p => p.locationId === b.id).length - pantry.filter(p => p.locationId === a.id).length))) {
    const mine = pantry.filter(p => p.locationId === l.id), k = kind(l.name);
    places.set(l.id, push({ id: 'place-' + l.id, t: 'place', name: cap(l.name), note: l.description || '', kind: k, order: order++, skip: !!l.excludeFromRecipes || (mine.length > 3 && mine.filter(p => p.excludeFromRecipes).length / mine.length > 0.8) }));
  }
  // ---- food: the same product in five rows becomes one row with five dates ----
  const groups = new Map(), moved = new Map();
  for (const p of pantry) { const k = [words(p.name).join(' '), words(firstBrand(p.brand)).join(' '), p.packageSize || '', p.packageUnit || ''].join('|'); (groups.get(k) || groups.set(k, []).get(k)).push(p); }
  for (const g of groups.values()) {
    g.sort((a, b) => (a.updated < b.updated ? 1 : -1)); const a = g[0], first = f => { const x = g.find(p => p[f] != null && p[f] !== '' && !(Array.isArray(p[f]) && !p[f].length)); return x ? x[f] : undefined; };
    const name = cap(a.name), cat = first('category') || '', pl = places.get(a.locationId), d = first('productDetails') || {}, nu = d.nutrition || {}, per = nu.perServing || null;
    let form = formOf(name) || ''; if (form === 'fresh') form = ''; if (!form) for (const [re, f] of CAT) if (re.test(cat)) { form = f; break; } if (!form && g.some(p => p.unit === 'can')) form = 'canned'; if (!form && g.some(p => p.isFrozen)) form = 'frozen';
    const r = push({ id: 'item-' + a.id, t: 'item', name, brand: firstBrand(first('brand')), size: +first('packageSize') || 0, sizeUnit: UNITS[a.packageUnit] || a.packageUnit || 'oz', unit: a.unit === 'each' ? '' : a.unit || '', price: +first('price') || 0, upc: first('upc') || '', photo: first('photo') || '', form, cat, note: [...new Set(g.map(p => String(p.notes || '').trim()).filter(n => n && !/^Quantity defaults to/i.test(n)))].join('\n').slice(0, 2000), added: Date.parse(a.bought || a.updated) || now,
      facts: per || d.servingSize ? { serving: d.servingSize || '', ingredients: String(d.ingredients || '').slice(0, 1500), ...(per ? { cal: per.energyKcal, fat: per.fat, sat: per.saturatedFat, carbs: per.carbohydrates, fiber: per.fiber, sugar: per.sugars, protein: per.protein, sodium: per.sodiumMg } : {}) } : null, lots: [] });
    if (!r.size) delete r.size;
    const was = (by['pantry-history'] || []).filter(h => h.kind === 'price' && h.price > 0 && g.some(p => p.id === h.pantryId)).map(h => ({ d: iso(h.date), p: h.price })).filter(h => h.d).sort((x, y) => x.d.localeCompare(y.d)).filter((h, i, l) => !i || l[i - 1].p !== h.p).slice(-12); if (was.length > 1) r.was = was;
    const whole = places.get(a.locationId); if (g.every(p => p.excludeFromRecipes) && !(whole && whole.skip)) r.skip = true;
    for (const p of g) {
      moved.set(p.id, r.id); let n = +p.quantity || 0; const c = p.containerPercent; if (c != null && c < 100 && n && n === Math.floor(n)) n = +(n - 1 + c / 100).toFixed(2); if (n <= 0) continue;
      const pid = places.get(p.locationId), exp = p.doesNotExpire ? '' : iso(p.expires), fz = !!p.isFrozen && !(pid && pid.kind === 'freezer'), same = r.lots.find(l => l.place === (pid ? pid.id : '') && l.exp === exp && !!l.fz === fz); if (same) same.n += n; else r.lots.push({ id: 'lot-' + p.id, n, place: pid ? pid.id : '', exp, ...(p.dented ? { dent: true } : {}), ...(fz ? { fz: true } : {}) });
    }
    void pl;
  }
  // ---- recipes ----
  const ids = new Map(), byName = new Map();
  for (const r of by.recipe || []) {
    const id = 'recipe-' + r.id; ids.set(r.id, id); byName.set(String(r.name).trim().toLowerCase(), id); const tg = tags(r.categories);
    const n = push({ id, t: 'recipe', name: String(r.name || '').replace(/\s*#keto\b/gi, '').trim() || 'Untitled', ing: r.ingredients || '', steps: r.directions || '', notes: r.notes || '', about: r.description || '', nutr: r.nutrition || '', makes: r.servings || '', serves: serves(r.servings), prep: r.prepTime || '', cook: r.cookTime || '', total: r.totalTime || '', mins: minutes(r.totalTime) || minutes(r.prepTime) + minutes(r.cookTime), src: r.source || '', url: r.sourceUrl || '', tags: tg, photo: r.photo || (r.photos || []).map(x => x && x.data).find(Boolean) || '', added: Date.parse(r.dateAdded || r.created) || now });
    if (r.favorite) n.fav = true; if (r.rating) n.stars = r.rating; if (r.archived || r.disliked) n.hidden = true; if (r.excludeFromMatching) n.guide = true;
    const more = (r.photos || []).map(x => x && x.data).filter(x => x && x !== n.photo); if (more.length) n.more = [...new Set(more)].slice(0, 6);
  }
  // ---- menus and planned meals ----
  for (const m of by.menu || []) {
    const days = {}; for (const x of String(m.notes || '').matchAll(/^Day (\d+):\s*(.*)$/gm)) for (const part of x[2].split(';')) { const y = /^\s*(breakfast|lunch|dinner)\s+(.*?)\s*$/i.exec(part), id = y && byName.get(y[2].toLowerCase()); if (id) (days[id + '|' + cap(y[1])] = days[id + '|' + cap(y[1])] || []).push(+x[1]); }
    const count = {}; push({ id: 'menu-' + m.id, t: 'menu', name: m.name, note: m.notes || '', meals: (m.entries || []).filter(e => ids.has(e.recipeId)).map(e => { const id = ids.get(e.recipeId), slot = e.slot || 'Dinner', d = (days[id + '|' + slot] || []).shift(); count[slot] = (count[slot] || 0) + 1; return { day: d || Math.min(7, count[slot]), slot, recipe: id, k: e.scale || 1 }; }) });
  }
  for (const m of by.meal || []) if (ids.has(m.recipeId)) push({ id: 'meal-' + m.id, t: 'meal', date: iso(m.date), slot: m.slot || 'Dinner', recipe: ids.get(m.recipeId), k: m.scale || 1 });
  // ---- matches she already corrected by hand ----
  const rules = [];
  for (const r of by.recipe || []) for (const [i, o] of Object.entries(r.ingredientOverrides || {})) if (o && o.pantryId && moved.has(o.pantryId)) rules.push([String(r.ingredients || '').split(/\r?\n/)[+i], moved.get(o.pantryId)]);
  const st = (by.settings || [])[0]; push({ id: 'settings', t: 'settings', always: ((st && st.staples) || ['water', 'salt', 'oil']).map(x => which(x)).filter(Boolean) });
  return { records: out, rules };
}
