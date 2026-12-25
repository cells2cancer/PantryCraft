import { html, render, S, useS, useSmall, useState, useEffect, set, go, back, shut, sheet, toast, attempt, api, isApp, isPhone, isPc, Icon, Btn, Sheet, plural } from './lib.js';
import { onEvent } from './api.js';
import { Kitchen } from './core/kitchen.js';
import { Home, Basics } from './home.js';
import { Pantry, Food, Add, FoodMenu } from './pantry.js';
import { Recipes, Recipe, Ing, NewRecipe, EditRecipe, Cook, Made, RecipeMenu } from './recipes.js';
import { Canning, High } from './canning.js';
import { Plan, Meal, PlanIt, UseMenu, SaveMenu, ClearPlan } from './plan.js';
import { Menus, OneMenu, NewMenu, EditMenu, MenuPick, MenuSecs, ToMenu } from './menus.js';
import { Shop, Buy, PickBuy, Receipt, PutAway } from './shop.js';
import { Settings, Connect, Old, theme } from './settings.js';

// Swaps & tools is a big library, so it's read in the first time it's opened.
let more = null; const later = n => function Later(p) { const [, go1] = useState(0); useEffect(() => { if (!more) import('./help.js').then(m => { more = m; go1(1); }, () => toast('That page didn’t load. Try again.', 'bad')); }, []); const C = more && more[n]; return C ? html`<${C} ...${p} />` : ''; };
const NAV = [['home', 'Home', 'home'], ['pantry', 'Pantry', 'shelf'], ['recipes', 'Recipes', 'book'], ['canning', 'Canning', 'jar'], ['menus', 'Menus', 'menu'], ['plan', 'Meal plan', 'cal'], ['shop', 'Shopping', 'cart'], ['help', 'Swaps & tools', 'swap']];
// On a phone the three pages used most are at the bottom, and the rest are one tap away under More.
const REST = [['menus', 'Menus', 'menu', 'Thanksgiving, birthdays, any meal you plan ahead'], ['shop', 'Shopping', 'cart', 'Your list, and what you’ve spent'], ['plan', 'Meal plan', 'cal', 'What you’re eating, day by day'], ['canning', 'Canning', 'jar', 'Canning recipes and safety'], ['help', 'Swaps & tools', 'swap', 'Out of something? Substitutes, conversions, cooking times'], ['settings', 'Settings', 'gear', 'Places, server and updates']];
function Rest() {
  const { K, view } = useS(), sv = view.server, buy = K.of('shop').filter(x => !x.done).length;
  return html`<div class="page rest"><header class="top"><h1>More</h1></header><nav class="big">${REST.map(([n, t, i, say]) => html`<button type="button" key=${n} onClick=${() => go(n)}><${Icon} n=${i} s=${26} /><span><b>${t}</b><small>${n === 'shop' && buy ? `${plural(buy, 'thing')} to buy` : say}</small></span><${Icon} n="next" s=${18} /></button>`)}</nav>${sv && html`<p class="note">${sv.on ? `Connected to ${sv.name}.` : 'The server isn’t in reach. Your changes are kept and sent later.'}</p>`}</div>`;
}
const PAGES = { more: Rest, home: Home, pantry: Pantry, recipes: Recipes, recipe: Recipe, canning: Canning, menus: Menus, menu: OneMenu, plan: Plan, shop: Shop, settings: Settings, help: later('Help') };
const SHEETS = { food: Food, add: Add, ing: Ing, newrecipe: NewRecipe, editrecipe: EditRecipe, cook: Cook, made: Made, high: High, meal: Meal, newmenu: NewMenu, editmenu: EditMenu, menupick: MenuPick, menusecs: MenuSecs, tomenu: ToMenu, planit: PlanIt, usemenu: UseMenu, savemenu: SaveMenu, buy: Buy, pickbuy: PickBuy, clearplan: ClearPlan, receipt: Receipt, putaway: PutAway, connect: Connect, old: Old, swap: later('Swap'), calc: later('Calc'), way: later('Way'), tool: later('Tool'), lookup: later('Lookup'), basics: p => html`<${Basics} Sheet=${Sheet} shut=${shut} ...${p} />` };
function App() {
  const s = useS(), { page, view, ready } = s, P = PAGES[page.name] || Home, Sh = s.sheet && SHEETS[s.sheet.name], shop = s.K.of('shop').filter(x => !x.done).length, up = view.update || { at: 'none' }, sv = view.server, at = page.name === 'recipe' ? ((s.K.get(page.id) || {}).can ? 'canning' : 'recipes') : page.name === 'menu' ? 'menus' : page.name, small = useSmall(), nav = small ? [NAV[0], NAV[2], NAV[1], ['more', 'More', 'more']] : NAV, lit = small && REST.some(x => x[0] === at) ? 'more' : at;
  if (s.login) return html`<${Login} />`; if (!ready) return html`<div class="wait"><img src="logo.svg" alt="" width="56" height="56" /></div>`;
  const update = async () => { if (up.at === 'ready') api.updateApply(); else if (up.at === 'setup') api.updatePage(); else if (up.at === 'found') { if (await attempt(() => api.updateGet()) && !isPhone) toast('The update is ready. Press Restart when it suits you.'); } };
  return html`<div class="shell"><nav class="rail" aria-label="Pages"><div class="logo"><img src="logo.svg" alt="" width="28" height="28" /><b>PantryCraft</b></div>${nav.map(([n, t, i]) => html`<button type="button" key=${n} class=${lit === n ? 'on' : ''} aria-current=${lit === n ? 'page' : null} onClick=${() => go(n)}><${Icon} n=${i} s=${small ? 24 : 19} /><span>${t}</span>${n === 'shop' && shop > 0 && html`<em>${shop}</em>`}</button>`)}<span class="grow"></span>${sv && html`<button type="button" class="srv ${sv.on ? 'on' : ''}" title=${sv.on ? `Connected to ${sv.name}` : sv.error || ''} onClick=${() => go('settings')}><i></i><span>${sv.on ? sv.name : 'Server is off'}</span></button>`}${!small && html`<button type="button" class="set ${at === 'settings' ? 'on' : ''}" onClick=${() => go('settings')}><${Icon} n="gear" s=${19} /><span>Settings</span></button>`}</nav>
    <div class="right">${(isPc || ['found', 'loading', 'ready'].includes(up.at)) && html`<div class=${isPhone ? 'upbar' : 'titlebar'}>${['found', 'loading', 'ready', 'setup'].includes(up.at) && html`<button type="button" class="update" onClick=${update} disabled=${up.at === 'loading'}>${up.at === 'ready' ? (isPhone ? 'Install the update' : 'Restart to update') : up.at === 'loading' ? `Updating ${Math.round((up.p || 0) * 100)}%` : 'Update'}</button>`}</div>`}<main tabindex="-1">${html`<${P} key=${page.name + (page.id || '')} />`}</main></div>
    ${Sh && html`<${Sh} key=${s.sheet.name + (s.sheet.id || s.sheet.raw || '')} ...${s.sheet} />`}
    ${s.menu && html`<${s.menu.kind === 'food' ? FoodMenu : RecipeMenu} key=${s.menu.id + s.menu.x + s.menu.y} ...${s.menu} />`}
    <div class="toasts" aria-live="polite">${s.toasts.map(t => html`<div class="toast ${t.kind}" key=${t.id} onClick=${() => set({ toasts: s.toasts.filter(x => x !== t) })}><span>${t.text}</span>${t.undo && html`<button type="button" onClick=${() => { t.undo(); set({ toasts: s.toasts.filter(x => x !== t) }); }}>Undo</button>`}</div>`)}</div></div>`;
}
function Login() {
  const [c, setC] = useState(''), [bad, setBad] = useState(''), join = async e => { e.preventDefault(); setBad(''); try { await api.login(c); set({ login: false }); await start(); } catch (x) { setBad(x.message); } };
  return html`<form class="login" onSubmit=${join}><img src="logo.svg" alt="" width="64" height="64" /><h1>PantryCraft</h1><p>Type the 6 numbers shown in the PantryCraft Server window.</p><input class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" aria-label="Connect code" value=${c} onInput=${e => setC(e.target.value)} /><${Btn} kind="main" type="submit" disabled=${c.replace(/\D/g, '').length < 6}>Connect<//>${bad && html`<p class="bad">${bad}</p>`}</form>`;
}
async function start() {
  try { const r = await api.start(); S.K = new Kitchen(r.list); set({ ready: true, view: r.view, old: r.old, v: S.v + 1 }); } catch (e) { if (e.status === 401) set({ login: true }); else { set({ ready: true }); toast(e.message, 'bad'); } }
}
let pile = [], soon = 0; const pour = () => { soon = 0; const l = pile; pile = []; S.K.apply(l); set({ v: S.v + 1, ...(S.old && S.K.of('recipe').length ? { old: false } : {}) }); };
onEvent((ch, d) => { if (ch === 'changed') { pile.push(...d); if (!soon) soon = setTimeout(pour, 60); } else if (ch === 'view') set({ view: { ...S.view, ...d } }); else if (ch === 'login') set({ login: true, ready: false }); });
window.addEventListener('keydown', e => { if (e.ctrlKey && e.key === 'f') { const i = document.querySelector('main .search input'); if (i) { e.preventDefault(); i.focus(); i.select(); } } if (e.altKey && e.key === 'ArrowLeft') back(); });
window.addEventListener('mouseup', e => { if (e.button === 3) back(); });
// The phone's own Back button: close what is open, then go back, then leave.
if (isPhone) window.__back = () => { if (S.menu) set({ menu: null }); else if (S.sheet) shut(); else if (S.past.length) back(); else return false; return true; };
theme(); document.documentElement.dataset.in = isPc ? 'app' : 'web'; render(html`<${App} />`, document.getElementById('app')); start(); if (window.pc) window.__s = S;
