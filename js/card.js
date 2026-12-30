import { CARDS, CITIES, ACTIONS, TIERS, money } from './engine.js';
import { art, cup } from './art.js';
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const CC = { bgd: '#b3352b', bsr: '#137f86', msl: '#66782a', arb: '#cf5a22', dhq: '#85552a', bbl: '#1c5fa8', njf: '#68498a', sul: '#34804f', krk: '#2f3578', anb: '#96700a', mys: '#56707a', krb: '#b83f73', duh: '#1f86a8', smw: '#7d6b43' };
export const TC = { light: '#24705f', heavy: '#a85a10', fire: '#c22a1c', trap: '#1c1718' };
// ===== بطاقة =====
export function card(id, { a = '', cls = '', w } = {}) {
  const c = CARDS[id], st = w ? `--w:${w}px;` : '', tag = a ? 'button' : 'div';
  let head, foot, col, name = c.n;
  if (c.t === 'prop') {
    col = c.wild === 2 ? '#3a2c22' : CC[c.cities[0]];
    const bg = c.wild === 2 ? `linear-gradient(90deg,${c.cities.map((k, i) => `${CC[k]} ${i * 100 / 14}% ${(i + 1) * 100 / 14}%`).join(',')})` : c.wild ? `linear-gradient(100deg,${CC[c.cities[0]]} 50%,${CC[c.cities[1]]} 50%)` : col;
    head = `<div class="band" style="background:${bg}">${c.wild === 2 ? 'أي مدينة' : c.cities.map(k => CITIES[k].n).join('<i></i>')}</div>`;
    foot = c.wild ? `<p>${c.wild === 2 ? 'حطها بأي مدينة، وانقلها وقت ما تريد' : 'حطها بوحدة منهن، وانقلها وقت ما تريد'}</p>` : `<div class="fees">${CITIES[c.cities[0]].fee.map((f, i) => `<span><b>${i + 1}</b>${f}</span>`).join('')}</div>`;
  } else if (c.t === 'money') { col = '#5b6b4d'; head = `<div class="band" style="background:${col}">فلوس</div>`; name = money(c.v); foot = '<p>تنزاد لفلوسك</p>'; }
  else { const A = ACTIONS[c.k]; col = TC[A.tier]; head = `<div class="band tier">${TIERS[A.tier].n}<span class="cost">${c.t === 'trap' ? '' : cup(1).repeat(TIERS[A.tier].cost)}</span></div>`; foot = `<p>${A.d}</p>`; }
  return `<${tag} class="card ${c.t} ${c.k ? ACTIONS[c.k].tier : ''} ${cls}" style="${st}--c:${col}" ${a} ${tag === 'button' ? `aria-label="${esc(name)}"` : ''}>${head}<div class="pic">${art(c)}</div><div class="nm">${name}</div><div class="ft">${foot}</div>${c.t === 'money' ? '' : `<div class="v" title="سعر البيع">${c.v}</div>`}</${tag}>`;
}
export const back = (n = '') => `<div class="back">${n}</div>`;

