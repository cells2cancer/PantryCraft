import { html, money, day, save, Icon } from './lib.js';

// What a food has cost over time. The list holds every price; the line shows them at a glance.
export const past = i => { const l = [...(i.was || [])]; if (i.price && l.length && l[l.length - 1].p !== i.price) l.push({ d: l[l.length - 1].d, p: i.price }); return l; };
export const moved = i => { const l = past(i); for (let n = l.length - 1; n > 0; n--) if (l[n].p !== l[n - 1].p) return { last: l[n], prev: l[n - 1] }; return null; };
export const Trend = ({ from, to }) => (from === to ? '' : html`<span class="trend ${to > from ? 'up' : 'down'}"><i></i>${to > from ? 'up' : 'down'} ${money(Math.abs(to - from))}</span>`);
const full = d => day(d, { month: 'short', day: 'numeric', year: 'numeric' });
function Line({ l }) {
  const t = l.map(h => +new Date(h.d + 'T12:00')), apart = new Set(l.map(h => h.d)).size === l.length, W = 440, X = i => 8 + (W - 62) * (apart ? (t[i] - t[0]) / (t[t.length - 1] - t[0]) : i / (l.length - 1)), lo = Math.min(...l.map(h => h.p)), hi = Math.max(...l.map(h => h.p)), Y = p => 12 + (1 - (p - lo) / (hi - lo || 1)) * 52;
  return html`<svg class="line" viewBox="0 0 ${W} 92" role="img" aria-label=${`Price from ${money(l[0].p)} to ${money(l[l.length - 1].p)}`}><line x1="0" x2=${W - 46} y1=${Y(hi)} y2=${Y(hi)} /><line x1="0" x2=${W - 46} y1=${Y(lo)} y2=${Y(lo)} /><text x=${W - 40} y=${Y(hi) + 4}>${money(hi)}</text>${hi !== lo && html`<text x=${W - 40} y=${Y(lo) + 4}>${money(lo)}</text>`}
    <path d=${l.map((h, i) => (i ? `H${X(i).toFixed(1)}V${Y(h.p).toFixed(1)}` : `M${X(0).toFixed(1)} ${Y(h.p).toFixed(1)}`)).join('')} />${l.map((h, i) => html`<g key=${i}><circle class="hit" cx=${X(i)} cy=${Y(h.p)} r="13" /><circle cx=${X(i)} cy=${Y(h.p)} r="4.5" /><title>${money(h.p)}, ${full(h.d)}${h.s ? `, ${h.s}` : ''}</title></g>`)}
    <text x="0" y="88">${full(l[0].d)}</text>${l[0].d !== l[l.length - 1].d && html`<text x=${X(l.length - 1) + 4} y="88" text-anchor="end">${full(l[l.length - 1].d)}</text>`}</svg>`;
}
export function Tracker({ i }) {
  const l = past(i), m = moved(i), ps = l.map(h => h.p);
  if (l.length < 2) return html`<p class="note">${i.price ? `${money(i.price)} is the only price so far${l[0] && l[0].s ? ` (${l[0].s}, ${full(l[0].d)})` : ''}. Change it any time, and every price is kept here with its date.` : 'Type a price above. Each time it changes, the old one is kept here with its date.'}</p>`;
  return html`<div class="tracker"><div class="sum1"><b>${money(i.price || ps[ps.length - 1])}</b>${m && html`<${Trend} from=${m.prev.p} to=${m.last.p} />`}<small>Lowest <b>${money(Math.min(...ps))}</b></small><small>Highest <b>${money(Math.max(...ps))}</b></small></div><${Line} l=${l} />
    <ul>${l.map((h, n) => ({ h, n })).reverse().map(({ h, n }) => html`<li key=${n}><span>${full(h.d)}${h.s ? `, ${h.s}` : ''}</span>${n > 0 && html`<${Trend} from=${l[n - 1].p} to=${h.p} />`}<b>${money(h.p)}</b>${n < l.length - 1 ? html`<button type="button" class="iconbtn" aria-label=${`Remove ${money(h.p)} from ${full(h.d)}`} title="Remove this one" onClick=${() => save({ ...i, was: i.was.filter((_x, j) => j !== n) }, 'Removed from the price tracker')}><${Icon} n="x" s=${12} /></button>` : html`<span style="width:28px;flex:none"></span>`}</li>`)}</ul></div>`;
}
