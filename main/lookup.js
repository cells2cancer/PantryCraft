'use strict';
// The two things that need the internet: reading a recipe from a web page, and looking up a barcode.
const dns = require('dns').promises;
const { atHome } = require('./net');
let get = null, photo = null;                  // get(url, options) like fetch; photo(buffer) keeps a picture and gives its name
const init = (g, p) => { get = g; photo = p; };
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', frac12: '½', frac14: '¼', frac34: '¾', deg: '°', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', eacute: 'é', ntilde: 'ñ', hellip: '…' };
const text = s => { s = String(s == null ? '' : s); for (let i = 0; i < 2; i++) s = s.replace(/&#x([0-9a-f]+);/gi, (_m, x) => String.fromCodePoint(parseInt(x, 16) || 32)).replace(/&#(\d+);/g, (_m, x) => String.fromCodePoint(+x || 32)).replace(/&(\w+);/g, (m, x) => ENT[x.toLowerCase()] || m); return s.replace(/<br\s*\/?>|<\/(p|li|div)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/[ \t\u00a0]+/g, ' ').replace(/ *\n\s*/g, '\n').trim(); };
const list = x => (x == null ? [] : Array.isArray(x) ? x : [x]);
async function outside(url) {                   // never let a web address point back into the house
  const u = new URL(url); if (!/^https?:$/.test(u.protocol)) throw new Error('That isn’t a web address.'); const h = u.hostname.replace(/^\[|\]$/g, '');
  const l = /^[\d.]+$|:/.test(h) ? [{ address: h }] : await dns.lookup(h, { all: true }).catch(() => []); if (l.some(a => atHome(a.address) || a.address === '0.0.0.0') || /(^|\.)localhost$/i.test(h)) throw new Error('That address can’t be opened.'); return u.href;
}
async function body(r, max) { const l = []; let n = 0; for await (const b of r.body) { n += b.length; if (n > max) throw new Error('That page is too big.'); l.push(b); } return Buffer.concat(l); }
async function open(url, max, accept) {
  for (let i = 0; i < 6; i++) {
    const r = await get(process.env.PC_TEST ? url : await outside(url), { redirect: 'manual', headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', Accept: accept, 'Accept-Language': 'en-US,en;q=0.9' }, signal: AbortSignal.timeout(25000) });
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { url = new URL(r.headers.get('location'), url).href; continue; }
    if (!r.ok) throw new Error(r.status === 403 || r.status === 429 ? 'That website wouldn’t let PantryCraft read the page. You can copy the recipe and paste it instead.' : `That page didn’t open (${r.status}).`); return { b: await body(r, max), url, type: r.headers.get('content-type') || '' };
  }
  throw new Error('That page keeps sending us somewhere else.');
}
const dur = s => { const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:([\d.]+)M)?/i.exec(String(s || '')); if (!m) return text(s); const n = (+m[1] || 0) * 1440 + (+m[2] || 0) * 60 + Math.round(+m[3] || 0); return n ? (n >= 60 ? `${Math.floor(n / 60)} hr${n % 60 ? ` ${n % 60} min` : ''}` : `${n} min`) : ''; };
function steps(x) { const out = []; const go = (y, d) => { if (d > 5) return; for (const s of list(y)) if (typeof s === 'string') out.push(...text(s).split(/\n+/)); else if (s && typeof s === 'object') { if (s.itemListElement) { if (s.name) out.push('', text(s.name) + ':'); go(s.itemListElement, d + 1); } else { const t = text(s.text || s.name || ''); if (t) out.push(t.replace(/\n+/g, ' ')); } } }; go(x, 0); return out.map(s => s.trim()).filter((s, i) => s || i).join('\n').replace(/\n{3,}/g, '\n\n').trim(); }
function find(o, d = 0) { if (!o || typeof o !== 'object' || d > 6) return null; if (Array.isArray(o)) { for (const x of o) { const r = find(x, d + 1); if (r) return r; } return null; } if (list(o['@type']).some(t => /(^|\/)recipe$/i.test(t)) && o.recipeIngredient) return o; for (const k of ['@graph', 'mainEntity', 'mainEntityOfPage', 'itemListElement', 'item']) { const r = find(o[k], d + 1); if (r) return r; } return null; }
// Many home cooks' pages have no hidden recipe data, only words. This reads the words: a line that says "Ingredients", the lines under it, then the steps.
const ING = /^(?:the\s+)?(?:ingredients?(?:\s+(?:list|needed|you.?ll need|for\b.{1,50}))?|what you.?(?:ll)? need|you.?ll need|you will need)\s*:?$/i, DO = /^(?:the\s+)?(?:(?:cooking|baking|recipe|step.by.step)\s+)?(?:directions?|instructions?|method|steps|preparation|procedure|how to (?:make|cook|bake|prepare)\b.{0,60}|to make|what to do)(?:\s+for\b.{1,50})?\s*:?$/i;
const OVER = /^(?:notes?|recipe notes|tips?|nutrition\b.*|equipment|video|used in this recipe|products? used|shop\b.*|comments?|leave a (?:comment|reply).*|share\b.{0,40}|print\b.{0,30}|pin (?:it|this|for).*|save this.*|related\b.*|more recipes.*|you (?:may|might) also.*|did you (?:make|try).*|tags?|filed under.*|posted (?:in|by|on).*|categories|back to .{0,20}|previous.{0,10}|next post|subscribe\b.*|newsletter.*|about the author)\s*:?$/i;
const AMT = /^(?:(?:about|approx\.?|a|an|one|two|three|four|six|half)\s|[\d½¼¾⅓⅔⅛⅜⅝⅞⅙⅚⅕])/i, UNITS = /^[\d\s½¼¾⅓⅔⅛⅜⅝⅞⅙⅚⅕\/⁄.,–-]+(?:\([^)]*\)\s*)?(?:c|cups?|t|tb|tbs|tbl|tbsps?|tablespoons?|tsps?|teaspoons?|oz|ounces?|lbs?|pounds?|g|grams?|kg|ml|l|liters?|quarts?|qts?|pints?|pts?|cans?|cloves?|sticks?|pkgs?|packages?|pinch|dash|eggs?|large|medium|small)\b/i, bullet = s => s.replace(/^[-–•▢☐□◦·*✓]\s*/, '');
function worded(h) {
  const meta = k => { const m = new RegExp(`<meta\\b(?=[^>]*(?:property|name)=["']?${k}["'\\s>])[^>]*?\\scontent=(?:"([^"]*)"|'([^']*)')`, 'i').exec(h); return m ? text(m[1] || m[2]) : ''; }, h1 = text(((/<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(h) || [])[1] || '').replace(/\s+/g, ' '));
  const l = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript|svg|nav|select|button|iframe|template|textarea|head)\b[\s\S]*?<\/\1\s*>/gi, ' ').replace(/\s+/g, ' ')
    .replace(/<h([1-6])\b[^>]*>/gi, '\n\u0001$1').replace(/<a\b[^>]*>/gi, '\u0002').replace(/<\/a>/gi, '\u0003').replace(/<\/?(?:br|p|div|li|ul|ol|h[1-6]|tr|table|section|article|header|footer|main|aside|form|figure|figcaption|blockquote|dl|dt|dd|hr|pre|label)\b[^>]*>/gi, '\n').replace(/<\/t[dh]>/gi, ' ').replace(/<[^>]+>/g, '').split('\n').flatMap(raw => {
      const head = /^\s*\u0001(\d)/.exec(raw), t = text(raw.replace(/\u0001\d/, '').replace(/[\u0002\u0003]/g, '')).replace(/\s+/g, ' ').trim(); if (!t) return []; const o = { t, head: head ? +head[1] : 0, link: /^\s*(?:\u0001\d)?\s*\u0002[^\u0003]*\u0003\s*$/.test(raw) };
      const m = /^(ingredients|instructions|directions|method)\s*:\s*(\S.*)$/i.exec(t); return m ? [{ ...o, t: m[1] }, { t: m[2], head: 0, link: false }] : [o];
    });
  const under = (i, bare) => {                    // the recipe that starts on line i, or null
    const ing = [], st = [], notes = []; let at = 'ing', lev = 0;
    for (let j = i; j < l.length && ing.length < 90 && st.length < 80; j++) {
      const { t, head, link } = l[j];
      if (DO.test(t) && !link) { if (at === 'ing' && !ing.length) return null; if (at === 'steps' && st.length && !head) { st.push('', t.replace(/:?$/, ':')); continue; } at = 'steps'; lev = head; continue; }
      if (ING.test(t)) { if (at === 'steps' && st.length) break; continue; }
      if (/^(?:recipe )?notes?\s*:?$/i.test(t) && at === 'steps' && st.length) { at = 'notes'; lev = head; continue; }
      if (OVER.test(t)) { if (at === 'ing' && !ing.length) continue; if (at === 'ing') { if (head) return null; continue; } break; }
      if (link) { if (at === 'ing') { if (AMT.test(t)) ing.push(t); continue; } if (st.length) break; continue; }
      if (at === 'ing') {
        const b = bullet(t), amt = AMT.test(b) && !/^\d+[.)]\s+[A-Z]/.test(b);
        if (!amt && ing.length > 1 && (t.length > 110 || /^\d+[.)]\s+[A-Z]/.test(b) || /^(?:pre-?heat|combine|mix|in an? (?:large|medium|small|mixing)|whisk|stir|heat|bring|grease)\b.{25,}/i.test(b))) { at = 'steps'; st.push(b); continue; }
        if (t.length > 200) return null; if (bare && !amt) return null; ing.push(head || (!amt && /^for (?:the )?\w/i.test(b)) ? b.replace(/:?$/, ':') : b);
      } else { if (head && (!lev || head <= lev)) break; if (at === 'notes') { if (notes.length > 7) break; notes.push(bullet(t)); } else st.push(head ? t.replace(/:?$/, ':') : bullet(t)); }
    }
    const n = ing.filter(x => AMT.test(x)).length; return n > 1 && n * 2 >= ing.length && st.length ? { i, n, ing, st, notes } : null;
  };
  let best = null; l.forEach((x, i) => { if (ING.test(x.t) && !x.link) { const r = under(i + 1); if (r && (!best || r.n > best.n)) best = r; } });
  if (!best) for (let i = 0; i < l.length && !best; i++) if (l[i + 2] && [0, 1, 2].every(k => !l[i + k].link && l[i + k].t.length < 110 && AMT.test(bullet(l[i + k].t))) && [0, 1, 2].filter(k => UNITS.test(bullet(l[i + k].t))).length > 1) best = under(i, true);
  if (!best) return null;
  const site = meta('og:site_name'), tidy = s => { for (const sep of [' – ', ' - ', ' | ', ' — ']) if (site && s.toLowerCase().endsWith((sep + site).toLowerCase())) return s.slice(0, -(sep + site).length); return s; }, title = h1 || tidy(meta('og:title')) || tidy(text((/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(h) || [])[1]).replace(/\s+/g, ' ')), w = s => s.toLowerCase().match(/[a-z0-9à-ÿ]+/g) || [], full = new Set(w(title)), near = l.slice(Math.max(0, best.i - 5), best.i).reverse().find(x => { const y = w(x.t); return y.length > 1 && x.t.length < 80 && !ING.test(x.t) && !/[.!?]$/.test(x.t) && y.every(z => full.has(z)); });   // the short name right above the ingredients, when the page's title is a longer version of it
  const say = re => { for (const x of l.slice(Math.max(0, best.i - 25), best.i + best.ing.length + best.st.length + 12)) { const m = x.t.length < 60 && re.exec(x.t); if (m) return m[1].trim(); } return ''; }, isFact = s => /^(?:(?:serves|servings|makes|yields?)\b|(?:prep|cook|bake|total)(?:\s*time\b|\s*:))/i.test(s) && s.length < 40 && /\d/.test(s);
  const intro = meta('og:description') || meta('description'), start = intro.replace(/\s+/g, ' ').slice(0, 60), para = start.length > 40 && l.find(x => x.t.startsWith(start));   // the page's own paragraph, when the short version is cut off
  return { name: near ? near.t : title, recipeIngredient: best.ing.filter(x => !isFact(x)), recipeInstructions: best.st.filter(x => !isFact(x)).join('\n'), notes: best.notes.join('\n'), description: para && para.t.length > intro.length ? para.t : intro, recipeYield: say(/^(?:serves|servings|makes|yields?)\s*:?\s*(.*\d.*)$/i), prepTime: say(/^prep(?:\s*time)?\s*:\s*(.*\d.*)$/i), cookTime: say(/^(?:cook|bake|baking)(?:\s*time)?\s*:\s*(.*\d.*)$/i), totalTime: say(/^total(?:\s*time)?\s*:\s*(.*\d.*)$/i), publisher: site ? { name: site } : undefined, image: meta('og:image:secure_url') || meta('og:image') };
}
async function recipe(url) {
  url = String(url).trim(); if (!/^https?:\/\//i.test(url)) url = 'https://' + url; let p; try { p = await open(url, 12e6, 'text/html,application/xhtml+xml'); } catch (e) { if (/fetch failed|ERR_|ENOTFOUND/.test(e.message)) throw new Error('That page didn’t open. Check the address, and that the internet is working.'); throw e; }
  const h = p.b.toString('utf8'); let r = null;
  for (const m of h.matchAll(/<script[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) { let j; try { j = JSON.parse(m[1].trim()); } catch { try { j = JSON.parse(m[1].replace(/[\u0000-\u001f]+/g, ' ').trim()); } catch { continue; } } r = find(j); if (r) break; }
  if (!r || !list(r.recipeIngredient).some(x => text(x)) || !steps(r.recipeInstructions)) { const w = worded(h); r = !r ? w : w ? { ...r, recipeIngredient: list(r.recipeIngredient).some(x => text(x)) ? r.recipeIngredient : w.recipeIngredient, recipeInstructions: steps(r.recipeInstructions) ? r.recipeInstructions : w.recipeInstructions } : r; }
  if (!r) throw new Error('There’s no recipe on that page that PantryCraft can read. You can copy the recipe and paste it instead.');
  const n = r.nutrition || {}, nut = [['Serving', n.servingSize], ['Calories', n.calories], ['Carbohydrates', n.carbohydrateContent], ['Protein', n.proteinContent], ['Fat', n.fatContent], ['Sodium', n.sodiumContent], ['Fiber', n.fiberContent], ['Sugar', n.sugarContent]].filter(x => x[1]).map(x => `${x[0]}: ${text(x[1])}`).join('\n');
  const out = { name: text(r.name), ing: list(r.recipeIngredient).map(text).filter(Boolean).join('\n'), steps: steps(r.recipeInstructions), about: text(r.description).slice(0, 1200), makes: text(list(r.recipeYield).sort((a, b) => String(b).length - String(a).length)[0] || ''), prep: dur(r.prepTime), cook: dur(r.cookTime), total: dur(r.totalTime), nutr: nut, url: p.url, src: text((list(r.publisher)[0] || {}).name || (list(r.author)[0] || {}).name || new URL(p.url).hostname.replace(/^www\./, '')), words: [...list(r.recipeCategory), ...list(r.recipeCuisine)].map(text).filter(Boolean).slice(0, 8) };
  if (r.notes) out.notes = r.notes;
  const im = list(r.image)[0], src = typeof im === 'string' ? im : im && (im.url || im.contentUrl); if (src) try { const i = await open(new URL(src, p.url).href, 20e6, 'image/jpeg,image/png,image/webp'); if (/^image\//.test(i.type)) out.photo = await photo(i.b); } catch {}
  return out;
}
const SIZE = /(\d+\s+\d+\/\d+|[\d.,]+)\s*(fl\.?\s*oz|oz|ounces?|lbs?|pounds?|kg|g|grams?|ml|l|liters?|ct|count)\b/i;
async function barcode(code) {
  code = String(code).replace(/\D/g, ''); if (!/^\d{8}$|^\d{12,14}$/.test(code)) throw new Error('That isn’t a product barcode.');
  const base = process.env.PC_OFF || 'https://world.openfoodfacts.org'; let j; try { const r = await get(`${base}/api/v2/product/${code}.json?fields=product_name,product_name_en,brands,quantity,image_front_url,image_url,nutriments,serving_size,ingredients_text_en,ingredients_text,categories_tags`, { headers: { 'User-Agent': 'PantryCraft/1.0 (home kitchen app)' }, signal: AbortSignal.timeout(15000) }); if (r.status === 404) return null; if (!r.ok) throw new Error(); j = await r.json(); } catch { throw new Error('The product list didn’t answer. Check the internet, or type the name in yourself.'); }
  const p = j && j.status !== 0 && j.product; if (!p || !(p.product_name_en || p.product_name)) return null; const z = SIZE.exec(String(p.quantity || '').replace(/(\d),(\d)/, '$1.$2')), u = z && z[2].toLowerCase(), n = p.nutriments || {}, per = k => (n[k + '_serving'] != null ? +(+n[k + '_serving']).toFixed(2) : undefined);
  const o = { upc: code, name: text(p.product_name_en || p.product_name).slice(0, 120), brand: text(String(p.brands || '').split(',')[0]).slice(0, 60), can: (p.categories_tags || []).some(t => /^en:canned/.test(t)), frozen: (p.categories_tags || []).some(t => /^en:frozen/.test(t)), facts: { serving: text(p.serving_size), ingredients: text(p.ingredients_text_en || p.ingredients_text).slice(0, 1500), cal: per('energy-kcal'), fat: per('fat'), sat: per('saturated-fat'), carbs: per('carbohydrates'), fiber: per('fiber'), sugar: per('sugars'), protein: per('proteins'), sodium: n.sodium_serving != null ? Math.round(n.sodium_serving * 1000) : undefined } };
  if (z) { const [a, b] = z[1].replace(',', '.').split(/\s+/), [n1, n2] = (b || '0/1').split('/'); o.size = +(+a + n1 / n2).toFixed(2); o.sizeUnit = /^fl/.test(u) ? 'floz' : /^o/.test(u) ? 'oz' : /^(lb|pound)/.test(u) ? 'lb' : u === 'kg' ? 'kg' : /^g/.test(u) ? 'g' : u === 'ml' ? 'ml' : /^l/.test(u) ? 'l' : 'ct'; }
  const im = p.image_front_url || p.image_url; if (im) try { const i = await open(im, 10e6, 'image/jpeg,image/png'); if (/^image\//.test(i.type)) o.photo = await photo(i.b); } catch {} return o;
}
module.exports = { init, recipe, worded, barcode, open };
