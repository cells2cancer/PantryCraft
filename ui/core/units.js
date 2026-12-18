// Measures. Everything turns into grams where that is possible, so a recipe's cups can be compared with a bag's ounces.
const ML = { tsp: 4.929, tbsp: 14.787, floz: 29.574, cup: 236.59, pint: 473.18, quart: 946.35, gal: 3785.4, ml: 1, l: 1000, pinch: 0.31, dash: 0.62, drop: 0.05 };
const GR = { g: 1, kg: 1000, oz: 28.3495, lb: 453.592, mg: 0.001 };
const WORDS = {
  tsp: 'tsp tsps teaspoon teaspoons tspn', tbsp: 'tbsp tbsps tbs tb tbl tablespoon tablespoons tblsp tbspn', cup: 'c cup cups', floz: 'floz', pint: 'pint pints pt pts', quart: 'quart quarts qt qts', gal: 'gallon gallons gal', ml: 'ml milliliter milliliters millilitre millilitres', l: 'l liter liters litre litres',
  g: 'g gram grams gr gm', kg: 'kg kilogram kilograms kilo kilos', oz: 'oz ounce ounces ozs', lb: 'lb lbs pound pounds', mg: 'mg', pinch: 'pinch pinches', dash: 'dash dashes', drop: 'drop drops',
  clove: 'clove cloves', slice: 'slice slices', stick: 'stick sticks', head: 'head heads', bunch: 'bunch bunches', stalk: 'stalk stalks rib ribs', sprig: 'sprig sprigs', leaf: 'leaf leaves', ear: 'ear ears', piece: 'piece pieces strip strips link links fillet fillets filet filets patty patties wedge wedges crown crowns', inch: 'inch inches', handful: 'handful handfuls', sheet: 'sheet sheets',
  can: 'can cans tin tins', jar: 'jar jars', package: 'package packages pkg pkgs pack packs', packet: 'packet packets envelope envelopes sachet sachets', bag: 'bag bags', box: 'box boxes', bottle: 'bottle bottles', carton: 'carton cartons', container: 'container containers tub tubs', block: 'block blocks log logs brick bricks', tube: 'tube tubes', loaf: 'loaf loaves',
};
export const UNIT = new Map();
for (const [u, w] of Object.entries(WORDS)) for (const x of w.split(' ')) UNIT.set(x, u);
export const HOLDERS = new Set(['can', 'jar', 'package', 'packet', 'bag', 'box', 'bottle', 'carton', 'container', 'block', 'tube', 'loaf']);
export const isWeight = u => u in GR, isVolume = u => u in ML;
export const unitOf = s => UNIT.get(String(s || '').toLowerCase().replace(/\.$/, '').replace(/\s+/g, '').replace(/^fl\.?(oz|ounces?)$/, 'floz')) || null;

// Grams for an amount of a food, or null when nobody could say.
export function grams(q, u, food) {
  if (!(q > 0)) return null;
  if (u in GR) return q * GR[u];
  const cup = food && food.cup, each = food && food.each;
  if (u in ML) return cup ? (q * ML[u] / ML.cup) * cup : u === 'pinch' || u === 'dash' ? q * 0.4 : food ? null : null;
  if (u === 'stick') return food && /butter|margarine/.test(food.id) ? q * 113 : each ? q * each : null;
  if (u === 'head' && food && food.id === 'garlic') return q * 50;
  if (u === 'bunch') return food ? q * (food.pack || each || 0) || null : null;
  if (u === 'handful') return cup ? q * cup / 2 : null;
  if (u === 'sprig') return food && food.cup ? q * 1 : null;
  if (u === 'leaf') return food && food.herb ? q * (each || 0.5) : each ? q * each / 20 : null;
  if (HOLDERS.has(u)) return food && food.pack ? q * food.pack : null;
  return each ? q * each : null;           // 2 onions, 3 slices, 4 cloves
}

const FR = [[0, ''], [1 / 8, '⅛'], [1 / 4, '¼'], [1 / 3, '⅓'], [3 / 8, '⅜'], [1 / 2, '½'], [5 / 8, '⅝'], [2 / 3, '⅔'], [3 / 4, '¾'], [7 / 8, '⅞'], [1, '']];
export function nice(n) {
  if (!(n > 0)) return '0';
  if (n >= 20) return String(Math.round(n));
  let w = Math.floor(n), r = n - w, best = FR[0]; for (const f of FR) if (Math.abs(f[0] - r) < Math.abs(best[0] - r)) best = f;
  if (best[0] === 1) { w++; best = FR[0]; }
  if (!w && !best[1]) return n < 0.1 ? '⅛' : String(+n.toFixed(2));
  return (w || '') + best[1];
}
// Grams the way a person would shop for them.
export function amount(g, food) {
  if (!(g > 0)) return '';
  if (food && food.each && (food.aisle === 'P' || ['egg', 'flour tortilla', 'corn tortilla', 'hamburger bun', 'hot dog bun', 'bagel', 'english muffin', 'pita'].includes(food.id)) && food.each >= 25) return nice(Math.max(1, Math.ceil(g / food.each - 0.05)));
  if (food && food.id === 'bay leaf') return `${Math.max(1, Math.round(g / 0.2))}`;
  if (food && food.id === 'garlic') { const c = Math.ceil(g / 5); return c > 9 ? `${Math.ceil(c / 10)} ${c > 10 ? 'heads' : 'head'}` : `${c} ${c === 1 ? 'clove' : 'cloves'}`; }
  if (food && food.cup && (food.aisle === 'H' || g < 60)) { const t = g / food.cup * 48; return t < 3 ? `${nice(t)} tsp` : t < 12 ? `${nice(t / 3)} tbsp` : `${nice(t / 48)} cup${t > 50 ? 's' : ''}`; }
  if (food && ['D', 'S', 'J', 'C'].includes(food.aisle) && food.cup > 200 && food.pack > 400 && !/cheese/.test(food.id)) { const c = g / food.cup; return c >= 16 ? `${nice(c / 16)} gal` : `${nice(c)} ${c > 1.05 ? 'cups' : 'cup'}`; }
  const oz = g / 28.3495; return oz >= 14 ? `${nice(g / 453.592)} lb` : `${oz >= 3 ? Math.round(oz) : nice(oz)} oz`;
}
