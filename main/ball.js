'use strict';
// Ball's canning and preserving recipes. None of them are part of PantryCraft: this reads them from Ball's own website into this kitchen, the first time the Canning page is opened.
const SITE = (process.env.PC_TEST && process.env.PC_BALL) || 'https://www.ballmasonjars.com';
const listing = f => `${SITE}/recipes?fdid=${f}&start=0&sz=500`;
const KINDS = [['jams-and-jellies', 'Jams & jellies'], ['pickling-and-relishes', 'Pickles & relishes'], ['salsas-and-chutneys', 'Salsas & chutneys'], ['sauces', 'Sauces'], ['tomatoes', 'Tomatoes'], ['fruits-and-vegetables', 'Fruits & vegetables'], ['soups-and-stews', 'Soups, stews & stock'], ['fermentation', 'Fermented'], ['Drinks', 'Drinks & syrups'], ['miscellaneous-recipes', 'Everything else']];
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', frac12: '½', frac14: '¼', frac34: '¾', deg: '°', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', eacute: 'é', egrave: 'è', ecirc: 'ê', ntilde: 'ñ', ccedil: 'ç', hellip: '…', reg: '', trade: '', copy: '', times: '×', frasl: '⁄' };
const ent = s => s.replace(/&#x([0-9a-f]+);/gi, (_m, x) => String.fromCodePoint(parseInt(x, 16) || 32)).replace(/&#(\d+);/g, (_m, x) => String.fromCodePoint(+x || 32)).replace(/&(\w+);/g, (m, x) => (x in ENT ? ENT[x] : m));
// Some amounts arrive as "21⁄2 lb" or "2-1/2 lb". Both mean 2 1/2, and reading them any other way would ruin the recipe.
const amounts = s => s.replace(/⁄/g, '/').replace(/(^|[^\d/.,])(\d{1,2})([1-7])\/([2348])(?!\d)/g, (m, a, n, x, y) => (+x < +y ? `${a}${n} ${x}/${y}` : m)).replace(/(\d)-(\d\/\d)(?!\d)/g, '$1 $2');
const plain = s => amounts(ent(String(s || '').replace(/<(script|style)[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi, '').replace(/[\r\n\t]+/g, ' ').replace(/<br\s*\/?>|<\/(p|li|div|h\d|tr)>/gi, '\n').replace(/<[^>]+>/g, '')).replace(/[®™\u200b]/g, '').replace(/[ \u00a0]+/g, ' ').replace(/ *\n\s*/g, '\n').trim());
const lines = s => plain(s).split('\n').map(x => x.trim()).filter(Boolean), flat = s => plain(s).replace(/\n/g, ' ');
const one = (h, re) => { const m = re.exec(h); return m ? flat(m[1]) : ''; };

function index(h) {
  const out = new Map(); for (const m of h.matchAll(/<a\b[^>]*href="[^"]*\/blog\?cid=([^"&#]+)"[^>]*blog-tile-link[^>]*>([\s\S]*?)<\/a>/g)) if (!out.has(m[1])) out.set(m[1], one(m[2], /<h\d[^>]*>([\s\S]*?)<\/h\d>/));
  const n = /Showing\s+\d+\s+of\s+(\d+)/.exec(plain(h)); return { list: [...out].map(([cid, name]) => ({ cid, name })), total: n ? +n[1] : 0 };
}
const image = h => { const m = /<img[^>]*\bsrc="([^"]+)"/.exec(h); if (!m) return ''; const u = new URL(ent(m[1]), SITE); return u.href; };
// The newer pages: a box of facts at the top, and the steps as a list with little pictures of numbers.
function fresh(h) {
  const top = h.search(/class="[^"]*rdp-top-section/); if (top < 0) return null; const ends = [/<footer\b/, /Select the item you are contacting/].map(r => h.search(r)).filter(i => i > top), all = h.slice(top, ends.length ? Math.min(...ends) : undefined);
  const at = all.search(/<h\d[^>]*>\s*(?:<[^>]+>\s*)*DIRECTIONS?\b/i), head = at > 0 ? all.slice(0, at) : all, rest = at > 0 ? all.slice(at).replace(/^<h\d[\s\S]*?<\/h\d>/, '') : '', o = { name: one(head, /<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/), about: [], makes: '', prep: '', proc: '', method: '', steps: [], img: image(head.slice(Math.max(0, head.search(/class="image-wrapper/)))), credit: one(head, /class="image-credit[^>]*>([\s\S]*?)<\/div>/).replace(/^image credit:\s*/i, '') };
  o.about.push(...lines((/class="rdp-body[^>]*>([\s\S]*?)<\/div>/.exec(head) || [])[1]));
  for (const m of head.matchAll(/icon-subject[^>]*>([\s\S]*?)<\/p>\s*<p[^>]*icon-copy[^>]*>([\s\S]*?)<\/p>/g)) { const k = flat(m[1]).replace(/\s*:$/, ''), v = flat(m[2]); if (/^(makes|serves)/i.test(k)) o.makes = v; else if (/^prep/i.test(k)) o.prep = v; else if (/^process/i.test(k)) o.proc = v; else if (/minutes/i.test(k) && !v) o.proc = o.proc || k; else if (k && v) o.about.push(`${k}: ${v}`); }
  const i = head.search(/INGREDIENTS?\s*:?\s*(?:<\/[^>]+>\s*)*<\/h\d>/i), j = head.search(/<[^<]*class="[^"]*filters-section/); o.ing = i < 0 ? [] : lines(head.slice(i, j > i ? j : undefined).replace(/^[\s\S]*?<\/h\d>/, ''));
  let tip = false; for (const m of rest.matchAll(/<(h[2-6])\b[^>]*>([\s\S]*?)<\/\1>|<div class="iconTextList-desc[^>]*>([\s\S]*?)<\/div>|<(p|li)\b[^>]*>([\s\S]*?)<\/\4>/g)) {
    if (m[1]) { const t = flat(m[2]); if (/^happy canning/i.test(t)) break; tip = /^did you know/i.test(t); if (t && !tip) o.steps.push(t[0].toUpperCase() + t.slice(1).toLowerCase().replace(/[!:.\s]+$/, '') + ':'); } else { const l = lines(m[3] ?? m[5]); if (tip) o.about.push(...l.map((x, n) => (n ? x : 'Did you know? ' + x))); else o.steps.push(...l); }
  }
  return o;
}
// The older pages: one long piece of writing with "You will need" and "Directions" in it.
function older(h) {
  const s = h.search(/class="blog-recipe-details/); if (s < 0) return null; const e = h.search(/<footer\b/), a = h.slice(s, e > s ? e : undefined), f = a.search(/<[^<]*class="[^"]*filters-section/), b = f > 0 ? a.slice(0, f) : a, title = w => new RegExp(`<(h\\d|p)\\b[^>]*>\\s*(?:<[^>]+>\\s*)*(?:${w})\\b`, 'i');
  const n = b.search(title('you will need|you’ll need|ingredients')), d = b.search(title('directions|instructions')), names = [...b.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m => flat(m[1])).filter(Boolean), o = { name: (names[1] || names[0] || '').replace(/\s*\|.*$/, ''), about: [], makes: '', prep: '', proc: '', method: '', ing: [], steps: [], img: image(b), credit: '' };
  if (n < 0) return o; const say = l => { let m; if ((m = /^preserving method:\s*(.*)$/i.exec(l))) o.method = m[1]; else if (!o.makes && (m = /^makes\b(?:\s*about:)?\s*(.*)$/i.exec(l))) o.makes = m[1]; else o.about.push(l); };
  lines(b.slice(0, n).replace(/^[\s\S]*<\/h1>/, '')).forEach(say); const need = lines(b.slice(n, d > n ? d : undefined)).slice(1), k = d > n ? -1 : need.findIndex(x => /^1\.?\s+[A-Z].{25,}/.test(x));
  o.ing = (k < 0 ? need : need.slice(0, k)).filter(l => { if (/^makes about/i.test(l)) { say(l); return false; } return true; }); o.steps = (d > n ? lines(b.slice(d)).slice(1) : k < 0 ? [] : need.slice(k)).map(x => x.replace(/^\d{1,2}[.)]?\s+(?=[A-Z])/, '')).filter(x => !/^\d*[.)]?$/.test(x)); return o;
}
// One page has its whole list of ingredients on a single line.
const V = '½¼¾⅓⅔⅛⅜⅝⅞', apart = l => (l.length === 1 && l[0].length > 100 ? l[0].split(new RegExp(`(?<!about|or|to|plus|and|\\d)\\s+(?=(?:\\d+(?:\\s*[${V}]|\\s+\\d/\\d)?|\\d/\\d|[${V}])\\s+(?:cups?|teaspoons?|tablespoons?|tsp|tbsp|pounds?|lbs?|ounces?|oz|quarts?|pints?|cloves?|large|medium|small)\\b)`, 'i')) : l);
// Labels from the bottom of the website's page, not something to do or to buy.
const LABEL = /^(?:in this recipe|beginner|intermediate|advanced|easy|image credit:.*|tools & products used|(?:jams?|jell(?:y|ies)|salsas?|pickles?|pickling|sauces?|soups?|tomatoes|fruits?|vegetables?|drinks|marmalades?|chutneys?|relish(?:es)?|stews|and|&|,|\s)+)$/i;
const JARS = /\b(glass|plastic|preserving|freezer|jelly|canning)\b[^,;]*\bjars?\b|\bjars? with lids|\b(pints?|quarts?|oz\)?)[^,;]*\bjars?$|\bcanner\b|cheesecloth|lids and bands|fermentation (kit|lids?|springs?)/i, INJAR = /\b(per|each|fill|fills|jar of|from the)\b|\b(tsp|tbsp|cups?|lbs?)\b/i;
// Which way it's kept. An empty answer means it's a dish to cook, such as a salad, and not something put up in jars.
function method(o, cats) {
  const m = o.method.toLowerCase(), t = o.steps.join(' '), what = `${o.name} ${cats.join(' ')}`; if (/pressure/.test(m)) return 'pressure'; if (/water/.test(m)) return 'water'; if (/freez/.test(m)) return 'freezer'; if (/ferment/.test(m)) return 'ferment'; if (/dehydrat|dry/.test(m)) return 'dry'; if (/refrig|non-/.test(m)) return 'fridge';
  if (/pressure[- ]cann/i.test(t) && !/water[- ]?bath|boiling[- ]water/i.test(t)) return 'pressure'; if (o.proc || /\bcanner\b|water[- ]bath|process (?:the )?(?:filled |hot )?(?:jars|pints|half|quarts)/i.test(t)) return 'water';
  if (/ferment|sauerkraut|kimchi/i.test(what)) return 'ferment'; if (/freezer (?:jam|jell)|curd/i.test(what) || /freezer[- ](?:safe )?jar/i.test(`${t} ${o.ing.join(' ')}`)) return 'freezer'; if (/pickl|giardiniera|shrub|syrup|kimchi|candied|relish/i.test(o.name)) return 'fridge'; return '';
}
// Recipes from other places that belong with these.
const EXTRA = [{ id: 'recipe-can-quick-pickled-vegetables', url: 'https://www.liveeatlearn.com/quick-pickled-vegetables/', can: 'fridge', kinds: ['Pickles & relishes'] }];
// One page, ready to be kept. link: true means the page has no recipe on it any more, only general directions.
function page(h, cats = []) {
  const o = fresh(h) || older(h); if (!o || !o.ing.length || !o.steps.length) return { link: true, name: o ? o.name : '' };
  const by = [...o.ing, ...o.steps].map(l => /^image credit:\s*(.+)/i.exec(l)).find(Boolean); if (by && !o.credit) o.credit = by[1];
  o.ing = apart(o.ing.filter(l => !/^(?:in this recipe|image credit:.*|tools & products used)$/i.test(l))); o.steps = o.steps.filter(l => !LABEL.test(l)); const way = method(o, cats), gear = [], notes = [], half = []; let at = null; const ing = [];
  for (const l of o.ing) { if (/^half recipe\b/i.test(l)) { at = half; continue; } if (/^full recipe\b/i.test(l)) { at = null; continue; } if (/^\*/.test(l)) notes.push(l.replace(/^\*+\s*/, '')); else if (JARS.test(l) && !INJAR.test(l)) gear.push(l); else (at || ing).push(l); }
  const said = /[^.]*\bprocess\b[^.]*\bminutes\b[^.]*\.?/i.exec(o.steps.filter(s => !/food processor|blender/i.test(s)).join('\n').replace(/\boz\./g, 'oz').replace(/(\d-(?:pt|qt))\./g, '$1')), proc = ['water', 'pressure'].includes(way) ? o.proc || (said ? said[0].trim() : '') : '';
  return { name: o.name, way, ing: ing.join('\n'), steps: o.steps.join('\n'), about: [...o.about, ...notes, half.length ? 'For half the recipe:\n' + half.join('\n') : ''].filter(Boolean).join('\n\n'), makes: o.makes, prep: o.prep, proc, gear: gear.join('\n'), img: o.img, credit: o.credit };
}
// open(address, most, accept) gives { b, type }, photo(bytes) keeps a picture, has(id) is true for one that's here or was thrown away.
async function gather({ open, photo, has, save, serves, progress, recipe, pause = 200 }) {
  const read = async u => (await open(u, 12e6, 'text/html')).b.toString('utf8'), all = index(await read(listing('recipes'))); if (!all.list.length) throw new Error('Ball’s website didn’t give its list of recipes. Try again later.');
  const cats = new Map(all.list.map(x => [x.cid, []])); let seen = 1; progress(.01); for (const [f, name] of KINDS) { progress(++seen / 200); try { for (const x of index(await read(listing(f))).list) { if (!cats.has(x.cid)) { cats.set(x.cid, []); all.list.push(x); } cats.get(x.cid).push(name); } } catch {} }
  const id = c => 'recipe-ball-' + c.replace(/[^\w-]/g, '').slice(0, 120), todo = all.list.filter(x => !has(id(x.cid))), sum = { added: 0, lost: 0, bare: 0, dishes: 0, photos: 0 }, total = todo.length; let n = 0, row = 0;
  const get = async () => {
    for (let x; (x = todo.shift());) {
      const url = `${SITE}/blog?cid=${x.cid}`, kinds = cats.get(x.cid); try {
        const r = page(await read(url), kinds); row = 0; if (r.link && !/cann|preserv|pickl|jam|jell/i.test(`${x.name} ${x.cid} ${kinds.join(' ')}`)) sum.dishes++; else if (!r.link && !r.way) sum.dishes++;
        else {
          let ph = ''; if (r.img) try { const i = await open(r.img, 20e6, 'image/jpeg,image/png,image/webp'); if (/^image\//.test(i.type)) { ph = await photo(i.b); sum.photos++; } } catch {} if (r.img && !ph) sum.bare++;
          const { link, name, way, img, ...rest } = r; save([{ t: 'recipe', id: id(x.cid), can: link ? 'link' : way, guide: true, name: name && !link ? name : x.name || name, ing: '', steps: '', about: '', makes: '', prep: '', proc: '', gear: '', ...rest, serves: serves(rest.makes), mins: 0, src: 'Ball', url, tags: ['Canning', ...(kinds.length ? kinds : ['Everything else'])], photo: ph, notes: '', stars: 0, added: Date.now() }]); sum.added++;
        }
      } catch { sum.lost++; if (++row >= 6) { todo.length = 0; throw new Error(sum.added ? `Ball’s website stopped answering. ${sum.added} recipes are in. Try again later for the rest.` : 'Ball’s website didn’t answer. Check the internet and try again.'); } }
      progress(.06 + .94 * ++n / total); if (pause) await new Promise(r => setTimeout(r, pause));
    }
  };
  await Promise.all([get(), get(), get()]);
  for (const x of recipe ? EXTRA : []) { if (has(x.id)) continue; try { const { words, ...r } = await recipe(x.url); save([{ t: 'recipe', notes: '', stars: 0, ...r, id: x.id, can: x.can, guide: true, proc: '', gear: '', serves: 0, mins: 0, tags: ['Canning', ...x.kinds], photo: r.photo || '', added: Date.now() }]); sum.added++; if (r.photo) sum.photos++; } catch { sum.lost++; } }
  return sum;
}
module.exports = { SITE, KINDS, index, page, gather, amounts, apart };
