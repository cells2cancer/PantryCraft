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
async function recipe(url) {
  url = String(url).trim(); if (!/^https?:\/\//i.test(url)) url = 'https://' + url; let p; try { p = await open(url, 12e6, 'text/html,application/xhtml+xml'); } catch (e) { if (/fetch failed|ERR_|ENOTFOUND/.test(e.message)) throw new Error('That page didn’t open. Check the address, and that the internet is working.'); throw e; }
  const h = p.b.toString('utf8'); let r = null;
  for (const m of h.matchAll(/<script[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) { let j; try { j = JSON.parse(m[1].trim()); } catch { try { j = JSON.parse(m[1].replace(/[\u0000-\u001f]+/g, ' ').trim()); } catch { continue; } } r = find(j); if (r) break; }
  if (!r) throw new Error('There’s no recipe on that page that PantryCraft can read. You can copy the recipe and paste it instead.');
  const n = r.nutrition || {}, nut = [['Serving', n.servingSize], ['Calories', n.calories], ['Carbohydrates', n.carbohydrateContent], ['Protein', n.proteinContent], ['Fat', n.fatContent], ['Sodium', n.sodiumContent], ['Fiber', n.fiberContent], ['Sugar', n.sugarContent]].filter(x => x[1]).map(x => `${x[0]}: ${text(x[1])}`).join('\n');
  const out = { name: text(r.name), ing: list(r.recipeIngredient).map(text).filter(Boolean).join('\n'), steps: steps(r.recipeInstructions), about: text(r.description).slice(0, 1200), makes: text(list(r.recipeYield).sort((a, b) => String(b).length - String(a).length)[0] || ''), prep: dur(r.prepTime), cook: dur(r.cookTime), total: dur(r.totalTime), nutr: nut, url: p.url, src: text((list(r.publisher)[0] || {}).name || (list(r.author)[0] || {}).name || new URL(p.url).hostname.replace(/^www\./, '')), words: [...list(r.recipeCategory), ...list(r.recipeCuisine)].map(text).filter(Boolean).slice(0, 8) };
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
module.exports = { init, recipe, barcode, open };
