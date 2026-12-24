// Finds the pots, pans and tools a recipe's own steps mention, to suggest them. It only reports what is written there.
const SIZED = /\b(\d{1,2}(?:\.\d+|[ -]1\/2|½)?(?:\s*(?:["”″]|-?\s*inch(?:es)?|in\.)?\s*(?:x|×|by)\s*\d{1,2}(?:\.\d+)?){0,2})\s*-?\s*(inch(?:es)?|in\.|["”″]|quart|qt\.?)?[\s-]*((?:(?!(?:and|or|with|into|the|a)\b)[a-z-]+\s+){0,3}?)(pie pan|pie plate|pie dish|springform pan|cake pan|bundt pan|tube pan|loaf pan|baking dish|baking pan|casserole dish|casserole|roasting pan|cake tin|loaf tin|skillet|frying pan|saucepan|sauce pan|stockpot|pot|dutch oven|dish|pan|ramekins?)s?\b/gi;
const PLAIN = [
  ['Pie pan', /\bpie (?:pan|plate|dish|tin)s?\b/i], ['Springform pan', /\bspringform\b/i], ['Bundt pan', /\bbundt\b/i], ['Loaf pan', /\bloaf (?:pan|tin)s?\b/i], ['Muffin tin', /\b(?:muffin|cupcake) (?:pan|tin|cup)s?\b/i], ['Cake pan', /\bcake (?:pan|tin)s?\b/i], ['Baking dish', /\b(?:baking|casserole) dish(?:es)?\b/i], ['Baking pan', /\bbaking pans?\b/i], ['Baking sheet', /\b(?:baking|cookie|sheet) (?:sheet|tray|pan)s?\b(?<!baking pans?)/i], ['Roasting pan', /\broast(?:ing|er) pans?\b/i], ['Wire rack', /\b(?:wire|cooling|roasting) racks?\b/i],
  ['Dutch oven', /\bdutch oven\b/i], ['Stockpot', /\b(?:stock ?pot|large pot|big pot|soup pot)\b/i], ['Saucepan', /\bsauce ?pans?\b/i], ['Skillet', /\b(?:skillet|fr(?:y|ying) ?pan|saut[eé] pan)s?\b/i], ['Griddle', /\bgriddle\b/i], ['Wok', /\bwok\b/i], ['Double boiler', /\bdouble boiler\b/i], ['Steamer basket', /\bsteamer\b/i],
  ['Slow cooker', /\b(?:slow cooker|crock-?pot)\b/i], ['Instant Pot', /\b(?:instant pot|pressure cooker)\b/i], ['Air fryer', /\bair fryer\b/i], ['Food processor', /\bfood processor\b/i], ['Food chopper', /\bfood chopper\b/i], ['Immersion blender', /\b(?:immersion|stick|hand) blender\b/i], ['Blender', /(?<!immersion |stick |hand |pastry )\bblender\b/i], ['Stand mixer', /\bstand mixer\b/i], ['Hand mixer', /\b(?:hand|electric|handheld) mixer\b/i], ['Waffle iron', /\bwaffle (?:iron|maker)\b/i],
  ['Mixing bowl', /\b(?:mixing|large|medium|small) bowls?\b/i], ['Colander', /\bcolander\b/i], ['Strainer', /\b(?:strainer|sieve)s?\b/i], ['Cheesecloth', /\bcheesecloth\b/i], ['Whisk', /\b(?:wire whisk|a whisk)\b/i], ['Rolling pin', /\brolling pin\b/i], ['Pastry blender', /\bpastry (?:blender|cutter)\b/i], ['Potato masher', /\b(?:potato )?masher\b/i], ['Potato ricer', /\bricer\b/i], ['Box grater', /\b(?:box|cheese) grater\b/i], ['Zester', /\b(?:zester|microplane)\b/i], ['Mandoline', /\bmandolin(?:e)?\b/i], ['Vegetable peeler', /\bpeeler\b/i], ['Slotted spoon', /\bslotted spoon\b/i], ['Wooden spoon', /\bwooden spoon\b/i], ['Spatula', /\bspatula\b/i], ['Tongs', /\btongs\b/i], ['Ladle', /\bladle\b/i], ['Pastry brush', /\b(?:pastry|basting) brush\b/i], ['Turkey baster', /\bbaster\b/i], ['Kitchen twine', /\b(?:kitchen|butcher.?s?) (?:twine|string)\b/i], ['Piping bag', /\b(?:piping|pastry) bag\b/i], ['Cookie cutters', /\b(?:cookie|biscuit) cutters?\b/i], ['Skewers', /\bskewers?\b/i], ['Toothpicks', /\btoothpicks?\b/i], ['Meat thermometer', /\b(?:meat|instant-read|food) thermometer\b/i], ['Candy thermometer', /\bcandy thermometer\b/i],
  ['Parchment paper', /\bparchment\b/i], ['Aluminum foil', /\bfoil\b/i], ['Plastic wrap', /\b(?:plastic|cling) (?:wrap|film)\b/i], ['Paper towels', /\bpaper towels?\b/i],
];
const KIND = { 'pie plate': 'pie pan', 'pie dish': 'pie pan', casserole: 'casserole dish', 'cake tin': 'cake pan', 'loaf tin': 'loaf pan', 'sauce pan': 'saucepan', 'frying pan': 'skillet' };
const SAME = { 'Pie pan': /pie pan/, 'Springform pan': /springform/, 'Bundt pan': /bundt/, 'Loaf pan': /loaf pan/, 'Cake pan': /cake pan/, 'Baking dish': /baking dish|casserole dish/, 'Baking pan': /baking pan/, 'Roasting pan': /roasting pan/, 'Dutch oven': /dutch oven/, Stockpot: /stockpot| pot$/, Saucepan: /saucepan/, Skillet: /skillet/ };
export function gearIn(text) {
  const t = String(text || '').replace(/\s+/g, ' '), out = [], add = n => { if (!out.some(x => x.toLowerCase() === n.toLowerCase())) out.push(n); };
  for (const m of t.matchAll(SIZED)) {
    const dims = m[1].match(/\d{1,2}(?:\.\d+|[ -]1\/2|½)?/g), quart = /^q/i.test(m[2] || ''), kind = m[4].toLowerCase(); if (!m[2] && dims.length < 2) continue;
    if (kind === 'pan' && /sheet|roasting|muffin/i.test(m[3])) { add(`${dims.join('x')} inch ${m[3].trim().toLowerCase().split(' ').pop()} pan`); continue; }
    add(`${dims.join('x')} ${quart ? 'quart' : 'inch'} ${/springform/i.test(m[3]) ? 'springform pan' : KIND[kind] || kind}`);
  }
  const big = out.map(x => x.toLowerCase()); for (const [n, re] of PLAIN) if (re.test(t) && !(SAME[n] && big.some(x => SAME[n].test(x)))) add(n);
  return out;
}
// Things most kitchens have one of, so two recipes can't use them at once.
export const single = n => /processor|chopper|blender|mixer|cooker|instant pot|air fryer|dutch oven|stockpot|skillet|griddle|wok|boiler|steamer|waffle|ricer|masher|pan$|dish$|tin$/i.test(n) && !/pastry/i.test(n);
// The oven temperature a recipe gives, or null.
export function ovenAt(text) {
  for (const s of String(text || '').split(/(?<=[.!?])\s+|\n/)) { if (!/\b(?:oven|bak(?:e|ing)|pre-?heat|roast)\b/i.test(s) || /\b(?:air fryer|grill|griddle|slow cooker|internal|thermometer)\b/i.test(s)) continue; const m = /\b([2-5]\d[05])\s*(?:°|º|degrees?\b|deg\b|F\b)(?!\s*C\b)/i.exec(s) || /\boven\s+(?:to|at)\s+([2-5]\d[05])\b(?!\s*[°º]?\s*C\b)/i.exec(s); if (m) return +m[1]; }
  return null;
}
