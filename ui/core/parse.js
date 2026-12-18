// Reads an ingredient line, or the name on a package, and works out which food it is.
import { FOODS, ALIAS, PAIRS } from './foods.js';
import { UNIT, HOLDERS, unitOf, grams, nice, isWeight, isVolume } from './units.js';

const KEEP = new Set(['molasses', 'hummus', 'asparagus', 'couscous', 'swiss', 'brussels', 'krispies', 'bus', 'gas', 'less', 'is', 'as', 'this', 'plus', 'cactus', 'citrus', 'greens', 'grits', 'always', 'bisquick', 'lactose']);
const ODD = { leaves: 'leaf', loaves: 'loaf', halves: 'half', cookies: 'cookie', brownies: 'brownie', pierogies: 'pierogi', chilies: 'chili', chiles: 'chile', chilis: 'chili', chillies: 'chili', smoothies: 'smoothie', veggies: 'veggie', weenies: 'weenie', knives: 'knife', mangoes: 'mango', avocadoes: 'avocado', fries: 'fry', berries: 'berry', cherries: 'cherry', radishes: 'radish', pizzas: 'pizza', mozarella: 'mozzarella', parmesean: 'parmesan', parmasan: 'parmesan', cheesse: 'cheese', zuchinni: 'zucchini', zuchini: 'zucchini', brocolli: 'broccoli', tomatos: 'tomato', potatos: 'potato', worchestershire: 'worcestershire', worcester: 'worcestershire', cinammon: 'cinnamon', mayonaise: 'mayonnaise', tumeric: 'turmeric', siracha: 'sriracha', purée: 'puree', cornflour: 'cornstarch', sweetner: 'sweetener' };
function one(w) {
  if (ODD[w]) return ODD[w];
  if (w.length < 4 || KEEP.has(w) || /(ss|us|is)$/.test(w)) return w;
  if (/ies$/.test(w)) return w.slice(0, -3) + 'y';
  if (/(oes|ches|shes|sses|xes|zes)$/.test(w)) return w.slice(0, -2);
  return /s$/.test(w) ? w.slice(0, -1) : w;
}
// Words that say how it is cut, how big it is or how good it is, never what it is.
const DROP = new Set(('a an the of and/or your my our some few each more extra very about approximately approx roughly plus additional such heaping heaped scant level generous rounded packed lightly firmly loosely tightly large medium small med lg sm big little tiny jumbo mini bite size sized family value pack fun regular standard premium select choice quality grade original classic traditional homemade store bought prepared favorite favourite preferred good best organic natural all-natural grass fed pasture raised free range cage farm local ripe ripened firm raw uncooked cooked precooked leftover warm warmed hot cold cool cooled chilled lukewarm softened melted room temperature temp unmelted chopped diced dices dice minced sliced slice cubed cube cubes shredded grated crumbled julienned halved quartered peeled unpeeled deveined seeded deseeded pitted unpitted cored stemmed trimmed rinsed drained undrained washed cleaned patted dry-packed squeezed freshly fresh finely finely-chopped coarsely thinly thickly thin thick thin-sliced cut torn crushed-up beaten whisked sifted divided optional separated reserved toasted untoasted blanched skinless boneless skin-on bone-in boned skin bone bones lean unsalted lightly-salted unsweetened sweetened plain simple pure real genuine authentic whole full part nonfat lowfat reduced low lower sodium fat free light lite heart healthy gluten-free gluten vegan vegetarian keto unbaked friendly certified kosher imported domestic us usa any kind brand variety type style desired like equivalent total weight net wt quick-cooking frozen-thawed thawed defrosted canned can jarred bottled packaged pkg package stalk stalks rib sprig piece pieces chunk chunks strip strips half halve quarter third wedge wedges cube kernels bunch head heads crown ear inch inches long wide tall x new country').split(/\s+/));
for (const w of ['of', 'and/or']) DROP.add(w);
// Some of those words matter inside certain names; names are stored the same way, so both sides lose them together.
const STOP = new Set(['with', 'in', 'for', 'from', 'into', 'to', 'if', 'but', 'plus', 'until', 'on', 'as', 'at', 'per', 'see', 'without', 'including', 'such', 'then', 'that', 'which', 'depending', 'according', 'made', 'using', 'sub', 'substitute', 'or']);
const TAIL = new Set(['floret', 'leaf', 'crumble', 'filet', 'fillet', 'tip', 'spear', 'stick', 'mix', 'blend', 'juice', 'topping', 'garnish', 'base', 'bar', 'slab', 'link', 'stem', 'flavor', 'flavored', 'packet', 'note', 'cracked', 'ground', 'crushed', 'juiced', 'zested', 'sauteed', 'mashed', 'pressed', 'dry', 'end', 'salted', 'tablespoon', 'tbsp', 'tblsp', 'cup', 'lb', 'ounce', 'oz', 'frozen', 'and', '&', 'cap', 'ring', 'ball', 'flesh', 'unbaked', 'moon', 'carb', 'seed', 'membrane', 'removed', 'cooking', 'reserve', 'replace', 'imp', 'box', 'pouch', 'refill']);

const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function words(s) {
  return strip(String(s || '').toLowerCase().replace(/½|¼|¾|⅓|⅔|⅛|⅜|⅝|⅞/g, ' ')).replace(/[’']s\b/g, '').replace(/[’'`"“”®™*]/g, '').replace(/&/g, ' & ').replace(/(\d)%/g, '$1pct').replace(/[^a-z0-9&]+/g, ' ').trim().split(' ').filter(Boolean).map(one);
}
const key = s => words(s).filter(w => !DROP.has(w)).join(' ');
// Two ways in: the exact words ("half and half"), or the words left once cutting and size are ignored ("chopped walnuts").
let MAX = 1; const SHORT = new Map(), claim = [];
for (const f of FOODS.values()) for (const n of f.names) {
  const w = words(n), full = w.join(' '), k = key(n); MAX = Math.max(MAX, w.length);
  if (!ALIAS.has(full) || n === f.id) ALIAS.set(full, f.id);
  if (k === full) { if (!SHORT.has(k) || n === f.id) SHORT.set(k, f.id); } else if (k.includes(' ')) claim.push([k, f.id]);
}
for (const [k, id] of claim) if (!SHORT.has(k)) SHORT.set(k, id);
const PAIR = new Map(Object.entries(PAIRS).map(([k, v]) => [key(k), v]));
// A lone "flour" or "sauce" after a word we don't know is some other flour or sauce.
const TOUCHY = new Set(['flour', 'sugar', 'milk', 'bread', 'oil', 'cheese', 'butter', 'rice', 'pepper', 'cream', 'vinegar', 'soup', 'cracker', 'candy', 'bean', 'roll', 'pasta', 'noodle', 'sausage', 'wing', 'cereal', 'cocoa', 'frosting', 'pudding', 'coffee', 'tea', 'ice', 'extract', 'nut', 'chocolate', 'salsa', 'american', 'pea', 'mustard', 'broth', 'stock', 'mayo', 'mayonnaise', 'shell', 'bun', 'biscuit', 'dressing', 'ranch', 'caramel', 'jam', 'jelly', 'chili']);
const SOFT = new Set(['&', 'and', 'or', 'nor', 'baking', 'dark', 'sweet', 'mild', 'spicy', 'hot', 'smoked', 'sharp', 'creamy', 'dairy', 'high', 'quality', 'cup', 'tbsp', 'tsp', 'lb', 'oz', 'g', 'ounce', 'can', 'recipe', 'batch', 'yellow', 'green', 'red', 'white', 'black', 'brown', 'golden', 'salted', 'x', 'for', 'assorted', 'mixed', 'crusty', 'thawed', 'refrigerated', 'frozen', 'day', 'old', 'baked', 'grilled', 'roasted', 'fried', 'breaded', 'seasoned', 'marinated', 'steamed', 'other', 'more', 'cranks', 'crank', 'several', 'pinch', 'dash', 'handful', 'drop']);

// Which food a phrase is about. The name has to reach the last word that matters, so "strawberry cake" is never a strawberry.
const memo = new Map();
export function which(phrase, strict) {
  if (strict) { const id = which(phrase); if (!id) return null; const w = words(phrase); for (let e = w.length; e > 0; e--) for (let a = 0; a < e; a++) if (ALIAS.get(w.slice(a, e).join(' ')) === id || SHORT.get(w.slice(a, e).filter(x => !DROP.has(x)).join(' ')) === id) { for (let i = 0; i < a; i++) if (!DROP.has(w[i]) && !SOFT.has(w[i]) && ALIAS.has(w[i]) && ALIAS.get(w[i]) !== id && !related2(ALIAS.get(w[i]), id)) return null; return id; } return id; }
  const p = String(phrase || ''); let r = memo.get(p); if (r === undefined) { r = look(p); memo.set(p, r); } return r;
}
const related2 = (a, b) => { const x = FOODS.get(a), y = FOODS.get(b); return x.parent === b || y.parent === a || (x.parent && x.parent === y.parent) || x.aisle === 'H'; };
const quiet = w => DROP.has(w) || TAIL.has(w) || /^\d/.test(w);
function look(p) {
  const all = words(p); if (!all.length) return null;
  const stops = all.map(w => STOP.has(w)); let best = null;
  const offer = (id, a, b, size) => {              // words a..b-1 name the food; what follows up to the next "with", "in"… may only be cutting and size
    let e = b; while (e < all.length && !stops[e]) { if (!quiet(all[e])) return; e++; }
    const first = stops.slice(0, a).every(x => !x); if (!first && all.slice(0, a).some((w, i) => !stops[i] && !quiet(w))) return;
    if (b - a === 1 && TOUCHY.has(all[a])) { let i = a - 1; while (i >= 0 && DROP.has(all[i])) i--; if (i >= 0 && !stops[i] && !SOFT.has(all[i]) && !/^\d/.test(all[i])) { const bef = ['pasta', 'noodle', 'cheese'].includes(all[a]) ? look(all.slice(0, a).join(' ')) : null; const f = bef && FOODS.get(bef); if (!f || !['G', 'D'].includes(f.aisle)) return; id = bef; } }
    if (!best || size > best[1]) best = [id, size];
  };
  for (let a = 0; a < all.length; a++) for (let b = a + 1; b <= Math.min(all.length, a + MAX); b++) { const id = ALIAS.get(all.slice(a, b).join(' ')); if (id) offer(id, a, b, b - a); }
  const at = all.map((w, i) => i).filter(i => !DROP.has(all[i]) && !/^\d/.test(all[i]));
  for (let x = 0; x < at.length; x++) for (let y = x; y < Math.min(at.length, x + MAX); y++) { const id = SHORT.get(at.slice(x, y + 1).map(i => all[i]).join(' ')); if (id) offer(id, at[x], at[y] + 1, y - x + 0.9); }
  return best && best[0];
}
// What to call a food we don't know: its own words, so the same thing is recognised next time.
export const ownKey = p => { const t = words(p).filter(w => !DROP.has(w) && !/^\d/.test(w)), i = t.findIndex(w => STOP.has(w)); return (i > 0 ? t.slice(0, i) : t).slice(0, 5).join(' '); };

export function formOf(s) {
  const t = ' ' + strip(String(s || '').toLowerCase()) + ' ';
  if (/freeze[- ]?dried|dehydrated/.test(t)) return 'dried';
  if (/\bfrozen\b/.test(t)) return 'frozen';
  if (/\b(canned|cans?|tins?|jarred)\b/.test(t)) return 'canned';
  if (/\b(dried|dry)\b(?! white| red|-| dog)/.test(t)) return 'dried';
  if (/\bfresh\b/.test(t)) return 'fresh';
  return '';
}
const CANNED = { tomato: 'canned tomato', 'chicken breast': 'canned chicken', chicken: 'canned chicken', 'cooked chicken': 'canned chicken', salmon: 'canned salmon' };
const DRIED = { onion: 'dried onion', 'yellow onion': 'dried onion', apple: 'dried apple', potato: 'dried potato', cranberry: 'dried cranberry', egg: 'egg powder', ginger: 'ground ginger', cherry: 'dried cherry', blueberry: 'dried cherry', banana: 'banana chip' };
export function settle(id, form) { if (form === 'canned' && CANNED[id]) return [CANNED[id], '']; if (form === 'dried' && DRIED[id]) return [DRIED[id], '']; return [id, form]; }

const VULGAR = { '½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': .125, '⅜': .375, '⅝': .625, '⅞': .875, '⅕': .2, '⅖': .4, '⅗': .6, '⅘': .8, '⅙': 1 / 6, '⅚': 5 / 6 };
const V = Object.keys(VULGAR).join(''), N = `(?:\\d+\\s+\\d+\\s*[/⁄]\\s*\\d+|\\d+\\s*(?:and|&)\\s*\\d+\\s*[/⁄]\\s*\\d+|\\d+\\s*[${V}]|\\d+\\s*[/⁄]\\s*\\d+|[${V}]|\\d*\\.\\d+|\\d+)`;
export const value = s => { s = String(s).replace(/⁄/g, '/').replace(/and|&/, ' ').trim(); let n = 0; const v = s.match(new RegExp(`[${V}]`)); if (v) { n += VULGAR[v[0]]; s = s.replace(v[0], '').trim(); } for (const p of s.split(/\s+(?=\d+\s*\/)|\s+/).filter(Boolean)) { const [a, b] = p.replace(/\s/g, '').split('/'); if (a) n += b ? a / b : +a; } return n || 0; };
const LEAD = new RegExp(`^(${N})(?:\\s*(?:-|–|—|to|or)\\s*(${N}))?(?=[\\s\\-a-zA-Z(.,]|$)`);
const U = '(fl\\.?\\s*oz|fluid ounces?|[a-zA-Z]+)\\.?';
const SIZED = new RegExp(`(${N})\\s*-?\\s*${U}`);

export const dollars = l => { const m = /\$\s*(\d+(?:\.\d+)?|\.\d+)/.exec(l); return m ? +m[1] : null; };
// The line as it should be shown: without prices and footnote stars that other sites leave behind.
export function tidy(l) {
  return l.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^[\s\-–•▢☐*·]+/, '').replace(/,?\s*\$\s*\d*\.?\d+\s*\**/g, '').replace(/\*+/g, '').replace(/\(\s*[,;]?\s*/g, '(').replace(/\s*,?\s*\)/g, ')').replace(/\(\)/g, '').replace(/\(([^()]*)$/, (m, x) => (x.trim() ? '(' + x.trim() + ')' : '')).replace(/\s+([,.)])/g, '$1').replace(/\s{2,}/g, ' ').replace(/[,\s]+$/, '').trim();
}

const HEADISH = /^(?:for (?:the|an?)\b|to (?:serve|garnish)\b|(?:optional )?(?:toppings?|garnish(?:es)?|filling|glaze|sauce|dressing|marinade|dough|crust|crumble|streusel|frosting|icing|batter|seasonings?|spices|serving|base|assembly|ingredients?|other|bowls?|layers?)\b)/i;
const cache = new Map();
export function parseLine(raw) { let r = cache.get(raw); if (!r) { r = read(raw); cache.set(raw, r); } return r; }
function read(raw) {
  const text = tidy(raw).replace(/^to taste,?\s+/i, ''); if (!text) return null;
  const out = { raw, text, q: 0, q2: 0, unit: '', size: null, alt: null, opts: [], lead: '', rest: text, cost: dollars(raw) };
  out.optional = /\boptional\b|for (?:garnish|serving|topping|dusting|sprinkling)\b|to (?:garnish|serve)\b|if desired|\bas desired\b|of (?:your )?choice\b(?!.*\d)/i.test(text);
  let notes = []; let s = text, m = LEAD.exec(s);
  if (m) { out.q = value(m[1]); out.q2 = m[2] ? value(m[2]) : 0; out.lead = m[0]; out.rest = s.slice(m[0].length); s = out.rest.trim(); }
  else { const j = new RegExp(`^(?:the )?(?:juice|zest)(?: and (?:zest|juice))? (?:of|from) (?:about )?(${N})`, 'i').exec(s); if (j) { out.q = value(j[1]); s = s.replace(j[1], ' '); } else if (/^(?:an?|one)\s/i.test(s)) { out.q = 1; s = s.replace(/^\w+\s+/, ''); } }
  for (let was = ''; was !== s;) { was = s; s = s.replace(/\(([^()]*)\)/g, (_x, n) => { notes.push(n); return ' '; }); }
  s = s.replace(/\(([^()]*)$/, (_x, n) => { notes.push(n); return ' '; }).replace(/\)/g, ' ');
  const sized = n => { const x = SIZED.exec(n); if (!x) return null; const u = unitOf(x[2]); return u && (isWeight(u) || isVolume(u)) ? { q: value(x[1]), u } : null; };
  if (out.q) {
    s = s.replace(/^\s*[-–]\s*/, '').trim();
    let x = new RegExp(`^(?:x\\s*)?(${N})\\s*-?\\s*${U}\\s*-?\\s*`, 'i').exec(s);              // 2 15-oz. cans
    if (x && unitOf(x[2]) && (isWeight(unitOf(x[2])) || isVolume(unitOf(x[2])))) { out.size = { q: value(x[1]), u: unitOf(x[2]) }; s = s.slice(x[0].length); }
    const t = /^(T|t)\b\.?/.exec(s), y = new RegExp(`^${U}(?![a-zA-Z])`).exec(s), u = t ? (t[1] === 'T' ? 'tbsp' : 'tsp') : y && unitOf(y[1]);
    if (u && !(u === 'head' && /^heads?\s*$/i.test(s)) && !(u === 'l' && /^l\s*\w+$/.test(s) && 0)) {
      const next = s.slice((t || y)[0].length).replace(/^[\s\-]*(?:of\s+)?/, ''), h = /^([a-zA-Z]+)\b/.exec(next), hu = h && unitOf(h[1]);
      // "15 oz. can tomatoes" is one can; "4 oz block cheese" is one block.
      if (!out.size && isWeight(u) && hu && HOLDERS.has(hu)) { out.size = { q: out.q, u }; out.q = 1; out.unit = hu; out.one = true; s = next.slice(h[0].length); }
      else { out.unit = u; s = next; }
    } else { const w = /^(?:large|medium|small|whole|heaping|level|scant|generous)\s+([a-zA-Z]+)/i.exec(s), wu = w && unitOf(w[1]); if (wu && !HOLDERS.has(wu)) { out.unit = wu; s = s.slice(w[0].length); } }
    if (!out.size && HOLDERS.has(out.unit)) { const n = notes.map(sized).find(Boolean); if (n) out.size = n; }
    if (!out.size) out.alt = notes.map(sized).find(Boolean) || null;
  }
  const u2 = /^(?:plus|and|\+)\s+/i.exec(s); if (u2) s = s.replace(new RegExp(`^(?:plus|and|\\+)\\s+${N}\\s*${U}\\s*`, 'i'), '');
  let name = s.replace(/[,;:–]\s.*$|[,;:]$|\s-\s.*$/, '').replace(/\bto taste\b.*$/i, '').trim();
  // "boneless, skinless chicken breasts, cubed": the first comma can come before the food.
  if (s.includes(',') && !which(name)) { const parts = s.split(','); for (let i = 2; i <= parts.length; i++) { const j = parts.slice(0, i).join(' '); if (which(j)) { name = j.trim(); break; } } }
  out.name = name.replace(/\s+/g, ' ');
  const pk = PAIR.get(key(name)) || (/\bsalt\s*(?:and|&|\+)\s*(?:freshly |cracked |ground |black |white )*pepper/i.test(name) && name.length < 60 ? ['salt', 'black pepper'] : null); if (pk) { out.all = pk; }
  let form = formOf(out.unit === 'can' ? 'can ' + text : text); if (out.unit === 'jar' && !form) form = '';
  if (/\bfreshly\b/.test(text) && form === 'fresh') form = '';
  const add = (id, label) => { if (id === 'red bell pepper' && ['pinch', 'tsp', 'dash'].includes(out.unit)) id = 'crushed red pepper'; const [i, f] = settle(id, form); if (!out.opts.some(o => o.id === i)) out.opts.push({ id: i, form: f, label }); };
  if (pk) pk.forEach(id => out.opts.push({ id, form: '', label: id }));
  else {
    const alts = name.split(/\s+(?:and\/)?or\s+|\s*\/\s*(?=[a-z])/i);
    if (alts.length > 1) { const tail = words(alts[alts.length - 1]).slice(-1)[0] || ''; for (const a of alts) { const id = (tail && (ALIAS.get(words(a + ' ' + tail).join(' ')) || SHORT.get(key(a + ' ' + tail)))) || which(a); if (id) add(id, a); } }
    if (!out.opts.length) { const id = which(name) || (alts.length < 2 && notes[0] && !name && which(notes[0])); if (id) add(id, name); }
  }
  out.key = out.opts.length ? out.opts[0].id : '?' + ownKey(name);
  if (out.key === '?') out.key = '?' + words(text).join(' ');
  // A line with no amount that isn't a food is a heading such as "For the sauce".
  const bare = !out.q && !dollars(raw);
  if (/:\s*$/.test(text) && text.length < 70) out.heading = text.replace(/:\s*$/, '');
  else if (bare && (HEADISH.test(text) || (!out.opts.length && text.length < 60 && !/to taste|pinch|as needed/i.test(text)) || (/^[A-Z][A-Z\s&'-]{3,}$/.test(text)))) out.heading = text;
  if (!out.q && /to taste|as needed/i.test(text) && !out.opts.length) out.optional = true;
  if (/^(?:toppings?|seasonings?|garnish(?:es)?)\b/i.test(name) && !out.opts.length) out.optional = true;
  return out;
}
export const need = (p, id) => {          // grams of food `id` that the line asks for
  const f = FOODS.get(id); if (!f) return null;
  if (p.size) { const g = grams(p.size.q, p.size.u, f); if (g) return g * (p.one ? 1 : p.q || 1); }
  if (p.alt && !(isWeight(p.unit) || isVolume(p.unit))) { const g = grams(p.alt.q, p.alt.u, f); if (g) return g; }
  return grams(p.q, p.unit, f);
};
export const scaled = (p, k) => (k === 1 || !p.q || !p.lead ? p.text : (p.one ? (Math.abs(k - Math.round(k)) < .01 ? `${Math.round(k)} × ` : `${nice(k)} × `) + p.text : nice(p.q * k) + (p.q2 ? '–' + nice(p.q2 * k) : '') + p.rest.replace(/^(?=\w)/, ' ')));
export function lines(ingredients) { return String(ingredients || '').split(/\r?\n/).map(parseLine).filter(Boolean); }

export function serves(s) { s = String(s || ''); if (/tray|batch|alternative|kit/i.test(s)) return 0; const m = new RegExp(N).exec(s); const n = m ? value(m[0]) : 0; return n > 0 && n <= 120 ? n : 0; }
export function minutes(s) {
  s = String(s || '').toLowerCase(); if (!/\d/.test(s)) return 0; let t = 0, m; const r = new RegExp(`(${N})\\s*(?:-|to|–)?\\s*(?:${N})?\\s*(h|m|d)[a-z]*`, 'g');
  while ((m = r.exec(s))) t += value(m[1]) * (m[2] === 'h' ? 60 : m[2] === 'd' ? 1440 : 1); return Math.round(t);
}
export { FOODS, UNIT };
