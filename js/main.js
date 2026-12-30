import * as E from './engine.js';
import { Room, rid, showMs } from './net.js';
import { cityArt, cup, ava } from './art.js';
import { card, back, esc, CC } from './card.js';
import { qrSvg } from './qr.js';
import { RULES } from './rules.js';
const { CARDS, CITIES, ACTIONS, TIERS, EVENTS, money } = E;

const $ = s => document.querySelector(s), app = $('#app'), sheetEl = $('#sheet'), stage = $('#stage'), toastEl = $('#toast');
const slot = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? new URLSearchParams(location.search).get('p') || '' : '';
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('gwt' + slot + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('gwt' + slot + k, JSON.stringify(v)); } catch {} } };

const me = { id: store.get('id') || rid(12), name: store.get('name', ''), ava: store.get('ava', Math.floor(Math.random() * 8)) };
store.set('id', me.id);
const tvId = store.get('tvid') || 'tv' + rid(10); store.set('tvid', tvId);
let tv = false, watching = false;
let room = null, solo = false, R = null, sheet = null, seenLog = null, stageQ = [], stageOn = false, sound = store.get('sound', true), up = true, note = '', wasIn = false, joinTried = 0, autoKey = '';

// ===== صوت =====
let ac; const beep = (fs, d = .09, type = 'triangle', v = .12) => { if (!sound) return; try { ac ??= new AudioContext(); ac.resume(); fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * d; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d * 1.6); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d * 1.7); }); } catch {} };
const sfx = { card: () => beep([330, 440], .06), pay: () => beep([880, 1175], .07), trap: () => beep([220, 185, 147], .1, 'sawtooth', .07), turn: () => beep([523, 659, 784], .09), fire: () => beep([165, 220, 165, 110], .1, 'square', .06), win: () => beep([523, 659, 784, 1047, 784, 1047], .14) };

function toast(t) { toastEl.textContent = t; toastEl.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.className = '', 4500); }

// ===== مدينة على الطاولة =====
const alf = n => n + (n >= 3 && n <= 10 ? ' آلاف' : ' ألف');
const pts = n => n === 1 ? 'نقطة' : n === 2 ? 'نقطتين' : n + ' نقاط';
function cityTile(P, k, a = '') {
  const n = E.inCity(P, k).length, C = CITIES[k], full = n >= C.size, tag = a ? 'button' : 'div';
  return `<${tag} class="city ${full ? 'full' : ''}" style="--c:${CC[k]}" ${a}><div class="cn">${C.n}</div><div class="pic">${cityArt(k)}${P.up[k] || E.guarded(P, k) ? `<em>${[P.up[k] && 'مضيف', E.guarded(P, k) && 'محمية'].filter(Boolean).join('، ')}</em>` : ''}</div><div class="pips">${Array.from({ length: Math.max(C.size, n) }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div><div class="fee">إيجار ${alf(E.feeOf(P, k))}</div><div class="pts">${full ? `+${pts(C.hay + (P.up[k] ? 1 : 0))}` : `باقي ${C.size - n === 1 ? 'أرض' : C.size - n === 2 ? 'أرضين' : C.size - n + ' أراضي'} وتاخذ ${pts(C.hay)}`}</div></${tag}>`;
}
const dots = P => Object.keys(CITIES).map(k => { const n = E.inCity(P, k).length; return n ? `<i class="${E.isFull(P, k) ? 'full' : ''}" style="--c:${CC[k]}">${n}/${CITIES[k].size}</i>` : ''; }).join('');

// ===== الشاشات =====
function render() {
  const keep = {}; document.querySelectorAll('[data-keep]').forEach(e => keep[e.dataset.keep] = [e.scrollLeft, e.scrollTop]);
  app.className = tv && R ? 'tv' : R?.phase === 'game' && (mySeat() >= 0 || watching) ? 'table' : 'plain';
  app.innerHTML = !room ? home() : !R ? connecting() : tv ? tvView() : R.phase === 'lobby' ? lobby() : mySeat() < 0 && !watching ? reclaim() : game();
  document.querySelectorAll('[data-keep]').forEach(e => { const k = keep[e.dataset.keep]; if (k) { e.scrollLeft = k[0]; e.scrollTop = k[1]; } });
  renderSheet(); clock();
}
const rug = '<div class="rug" aria-hidden="true"></div>';
function home() {
  const code = location.hash.slice(1).toUpperCase();
  const last = store.get('last');
  return `<section class="home">${rug}
  <h1 class="logo">گوترة</h1><div class="fan">${[E.CARDS.find(c => c.k === 'flip'), E.CARDS.find(c => c.cities?.[0] === 'bbl'), E.CARDS.find(c => c.k === 'coup')].map(c => card(c.id, { w: Math.min(104, (Math.min(innerWidth, 560) - 56) / 3) })).join('')}</div>
  <p class="lead">اجمع مدن العراق، احمي نفسك بورقة مخفية، واسبق ربعك للفوز.</p>
  <div class="panel"><label for="nm">اسمك باللعبة</label><input id="nm" maxlength="14" autocomplete="nickname" value="${esc(me.name)}" placeholder="مثلاً: أبو علي">
  <div class="avas" role="radiogroup" aria-label="صورتك">${Array.from({ length: 8 }, (_, i) => `<button data-a="ava" data-i="${i}" role="radio" aria-checked="${i === me.ava}" aria-label="صورة ${i + 1}">${ava(i)}</button>`).join('')}</div>
  ${/^[A-Z0-9]{5}$/.test(code) ? `<button class="btn main" data-a="join" data-code="${code}">ادخل غرفة ${code}</button><button class="btn" data-a="create">سوي غرفة جديدة</button>` : `<button class="btn main" data-a="create">سوي غرفة والعب وية ربعك</button>${last && Date.now() - last.at < 6 * 36e5 ? `<button class="btn" data-a="join" data-code="${esc(last.code)}">ارجع لغرفة ${esc(last.code)}</button>` : ''}
  <div class="row"><input id="code" maxlength="5" autocapitalize="characters" autocomplete="off" aria-label="كود الغرفة" placeholder="كود الغرفة" dir="ltr"><button class="btn" data-a="join">ادخل</button></div>`}
  <div class="two"><button class="btn ghost" data-a="tv" data-code="${/^[A-Z0-9]{5}$/.test(code) ? code : ''}">شاشة مشتركة</button><button class="btn ghost" data-a="solo">العب ضد الآليين</button></div></div>
  <nav><button class="link" data-a="rules">شلون تنلعب؟</button><a class="link" href="guide.html">كل البطاقات</a></nav></section>`;
}
const connecting = () => `<section class="home">${rug}<div class="wait"><div class="steep">${cup(1)}</div><h2>${note || `دخول غرفة ${room.code}`}</h2><button class="btn" data-a="quit">ارجع</button></div></section>`;
const amBoss = () => R.leader === me.id || (R.host === me.id && R.off.includes(R.leader));
function lobby() {
  const boss = amBoss(), o = R.opts, n = R.list.length, tm = o.teams && n >= 4 && n % 2 === 0;
  const tgt = E.defaultTarget(Math.max(n, 2), tm);
  const seg = (k, arr) => `<div class="seg">${arr.map(([v, t]) => `<button data-a="opt" data-k="${k}" data-v="${v}" aria-pressed="${o[k] === v}" ${boss ? '' : 'disabled'}>${t}</button>`).join('')}</div>`;
  return `<section class="lobby">${rug}<header><h2>${solo ? 'لعبة تجربة' : 'الغرفة'}</h2>${solo ? '' : `<div class="code" dir="ltr">${room.code}</div>`}<button class="link" data-a="quit">اطلع</button></header>
  ${solo ? '' : `<button class="btn main" data-a="share">دز الرابط لربعك</button><p class="hint">للعب على التلفزيون أو اللابتوب: افتح نفس الرابط هناك واختار «شاشة مشتركة».</p>`}
  <ul class="seats">${R.list.map((p, i) => `<li class="${o.teams ? 't' + i % 2 : ''}">${ava(p.ava)}<b>${esc(p.name)}</b><span>${p.ai ? 'آلي' : p.id === me.id ? 'أنت' : R.off.includes(p.id) ? 'طالع' : p.id === R.leader ? 'صاحب الغرفة' : ''}</span>${boss ? `<button class="mini" data-a="mv" data-id="${p.id}" aria-label="بدّل مكان ${esc(p.name)}">بدّل</button>${p.id === me.id ? '' : `<button class="mini" data-a="kick" data-id="${p.id}" aria-label="شيل ${esc(p.name)}">شيل</button>`}` : ''}</li>`).join('')}
  ${n < 6 ? `<li class="empty">${boss ? '<button data-a="addbot">ضيف لاعب آلي</button>' : 'مكان فارغ'}</li>` : ''}</ul>
  <div class="opts"><div><span>طريقة اللعب</span>${seg('teams', [[false, 'فردي'], [true, 'تيمات']])}</div><div><span>وقت الدور</span>${seg('timer', [[60, '60 ثانية'], [90, '90'], [0, 'مفتوح']])}</div><div><span>أخبار تغير القوانين</span>${seg('events', [[true, 'شغالة'], [false, 'مطفية']])}</div></div>
  <p class="hint">${o.teams ? (tm ? `كل واحد وية اللي بنفس لونه. يفوز الفريق اللي يجمع ${tgt} نقطة.` : 'التيمات تحتاج 4 أو 6 لاعبين.') : `الفوز بـ${tgt} نقاط.`}</p>
  ${boss ? `<button class="btn main big" data-a="start" ${n < 2 || (o.teams && !tm) ? 'disabled' : ''}>ابدأ اللعب</button>` : '<p class="hint">ننتظر صاحب الغرفة يبدي.</p>'}<button class="link" data-a="rules">شلون تنلعب؟</button></section>`;
}
const mySeat = () => R?.S ? R.S.players.findIndex(p => p.id === me.id) : -1;
function game() {
  const S = R.S, s = mySeat(), v = Math.max(s, 0), P = S.players[v], act = E.actors(S), mine = act.includes(s), myTurn = S.turn === s && S.phase === 'play';
  const order = S.players.map((_, i) => (v + 1 + i) % S.players.length).filter(i => i !== s);
  const need = S.target, h = E.sideHayba(S, v), debts = Object.entries(P.debt), last = S.log[S.log.length - 1];
  const status = S.phase === 'over' ? 'خلصت اللعبة' : myTurn ? 'دورك' : mine ? 'لازم تقرر' : ['play', 'draft'].includes(S.phase) ? `دور ${esc(S.players[S.turn].name)}` : `ننتظر ${act.map(i => esc(S.players[i].name)).join(' و')}`;
  const claimed = S.claim != null, ours = claimed && E.side(S, S.claim) === E.side(S, v);
  return `<header class="top"><button data-a="menu">القائمة</button><b class="${mine ? 'me' : ''}">${status}</b><button data-a="market">السوق</button><div class="time"><i></i></div></header>
  <div class="board" data-keep="board">
  <div class="foes">${order.map(i => { const X = S.players[i], hx = E.sideHayba(S, i); return `<button class="foe ${act.includes(i) ? 'act' : ''} ${S.teams ? 't' + X.team : ''} ${R.off.includes(X.id) ? 'off' : ''}" data-a="foe" data-i="${i}" aria-label="${esc(X.name)}، ${hx} نقطة من ${need}، ${X.stash.length} أوراق مخفية">
    <span class="ring" style="--p:${Math.min(100, hx / need * 100)}">${ava(X.ava)}${X.stash.length ? `<span class="ab">${back().repeat(X.stash.length)}</span>` : ''}</span><b>${esc(X.name)}</b><small>${R.off.includes(X.id) ? 'النت طافي' : `${hx} من ${need}`}</small></button>`; }).join('')}</div>
  <button class="news ${claimed ? 'claim' : ''}" data-a="log">${claimed ? (ours ? `كملتوا النقاط! اصمدوا لحد دور ${esc(S.players[S.claim].name)}` : `${esc(S.players[S.claim].name)} راح يفوز! وقفوه قبل ما يرجعله الدور`) : esc(last?.t || '')}</button>
  ${S.event ? `<p class="event"><b>${EVENTS[S.event].n}:</b> ${EVENTS[S.event].d}</p>` : ''}
  <div class="cities">${E.cityList(P).map(k => cityTile(P, k, `data-a="mycity" data-k="${k}"`)).join('') || '<p class="void">أراضيك تنزل هنا</p>'}</div>
  <div class="stats"><div><span>نقاطك</span><b>${h}<small>/${need}</small></b></div><div><span>فلوسك</span><b>${P.cash}<small> ألف</small></b></div>
  ${s < 0 ? '' : `<div class="abaya"><span>أوراقك المخفية</span><div>${[0, 1].map(i => P.stash[i] != null ? `<button data-a="st" data-id="${P.stash[i]}">${CARDS[P.stash[i]].n}</button>` : '<i></i>').join('')}</div></div>`}</div>
  ${debts.length ? `<p class="debt">${debts.map(([k, d]) => `عليك دين ${d} ألف إلى ${esc(S.players[k].name)}`).join('، ')}</p>` : ''}</div>
  ${s < 0 ? '<p class="hint">أنت تتفرج. تدخل بالجولة الجاية.</p>' : `<footer><div class="ctl"><div class="cups" aria-label="باقي ${S.turn === s ? S.energy : 0} حركات">${[0, 1, 2].map(i => cup(S.turn === s && i < S.energy)).join('')}</div>${S.phase === 'over' ? '<button class="btn main" data-a="res">النتيجة</button>' : `<button class="btn ${myTurn && !S.energy ? 'main' : ''}" data-a="end" ${myTurn ? '' : 'disabled'}>خلصت دوري</button>`}</div>
  <div class="hand">${P.hand.map(id => card(id, { a: `data-a="hand" data-id="${id}"`, w: handW(P.hand.length), cls: myTurn && !playable(S, s, id) ? 'dim' : '' })).join('') || '<p class="void">إيدك فارغة. تسحب 4 بدورك الجاي.</p>'}</div></footer>`}`;
}
const handW = n => { const k = n <= 8 ? 4 : 5; return Math.min(110, Math.floor((Math.min(innerWidth, 560) - 16 - (k - 1) * 6) / k)); };
const playable = (S, s, id) => { const c = CARDS[id]; return S.energy >= (c.t === 'act' ? E.costOf(id) : 1) && (c.t === 'trap' ? S.players[s].stash.length < 2 : !E.blockedWhy(S, s, id)); };

// ===== الشاشة المشتركة: تعرض اللي على الطاولة بس، بلا أوراق الإيدين =====
const joinUrl = () => location.origin + location.pathname + '#' + room.code;
function tvView() {
  const S = R.S;
  if (!S) { const o = R.opts; return `${rug}<section class="tvlobby"><div class="tvjoin"><h1 class="logo">گوترة</h1><div class="qr">${qrSvg(joinUrl())}</div><p>صوّر الكود بموبايلك، أو افتح الرابط واكتب:</p><div class="code" dir="ltr">${room.code}</div></div>
    <div class="tvseats"><h2>${R.list.length ? 'اللاعبين' : 'ننتظر أول لاعب'}</h2><ul class="seats">${R.list.map((p, i) => `<li class="${o.teams ? 't' + i % 2 : ''}">${ava(p.ava)}<b>${esc(p.name)}</b><span>${p.ai ? 'آلي' : R.off.includes(p.id) ? 'النت طافي عنده' : p.id === R.leader ? 'صاحب الغرفة' : ''}</span></li>`).join('')}</ul><p>${R.list.length ? 'صاحب الغرفة يبدي اللعب من موبايله.' : 'أول واحد يدخل يصير صاحب الغرفة. الموبايلات تكدر تكون على أي شبكة.'}</p><button class="link" data-a="quit">سد الشاشة</button></div></section>`; }
  const act = E.actors(S), T = S.players[S.turn];
  const st = S.phase === 'over' ? 'خلصت اللعبة' : ['play', 'draft'].includes(S.phase) ? `دور ${esc(T.name)}` : `ننتظر ${act.map(i => esc(S.players[i].name)).join(' و')}`;
  const W = S.players.filter((_, i) => E.side(S, i) === S.winner);
  return `<header class="top"><button data-a="quit">سد الشاشة</button><b>${st}</b><span>دورة ${S.round}، الغرفة <bdi>${room.code}</bdi></span><div class="time"><i></i></div></header>
  ${S.phase === 'over' ? `<div class="claimbar">الفوز لـ${W.map(p => esc(p.name)).join(' و')}! صاحب الغرفة يبدي جولة ثانية من موبايله.</div>` : S.claim != null ? `<div class="claimbar">${esc(S.players[S.claim].name)} راح يفوز! وقفوه قبل ما يرجعله الدور</div>` : ''}
  <div class="tvmain"><div class="tvplayers p${S.players.length}">${S.players.map((X, i) => { const hx = E.sideHayba(S, i); return `<article class="tvp ${act.includes(i) ? 'act' : ''} ${S.teams ? 't' + X.team : ''} ${S.claim != null && E.side(S, S.claim) === E.side(S, i) ? 'claim' : ''}">
    <div class="tvh">${ava(X.ava)}<div><b>${esc(X.name)}</b><small>${R.off.includes(X.id) ? 'النت طافي عنده' : X.bot && !R.list.find(p => p.id === X.id)?.ai ? 'طالع، آلي يلعب بمكانه' : X.blocked ? 'عليه سيطرة' : S.teams ? (X.team ? 'الفريق الأحمر' : 'الفريق الذهبي') : ''}</small></div>${S.turn === i && S.phase !== 'over' ? `<div class="cups">${[0, 1, 2].map(j => cup(j < S.energy)).join('')}</div>` : ''}</div>
    <div class="bar"><i style="width:${Math.min(100, hx / S.target * 100)}%"></i><span>${hx} من ${S.target} نقطة</span></div>
    <div class="fs"><span>فلوس <b>${X.cash} ألف</b></span><span>إيد <b>${X.hand.length}</b></span>${X.stash.length ? `<span class="ab">مخفي ${back().repeat(X.stash.length)}</span>` : ''}</div>
    ${E.debtOf(X) ? `<div class="tvd">${Object.entries(X.debt).map(([k, d]) => `دين ${d} ألف إلى ${esc(S.players[k].name)}`).join('، ')}</div>` : ''}
    <div class="cities">${E.cityList(X).map(k => cityTile(X, k)).join('')}</div></article>`; }).join('')}</div>
  <aside><h3>السوق</h3><div class="market">${S.market.map(id => `<div>${card(id, { cls: 'mini' })}<span>${E.priceOf(S, id)} ألف</span></div>`).join('')}</div>${S.event ? `<div class="tve"><strong>${EVENTS[S.event].n}</strong><p>${EVENTS[S.event].d}</p></div>` : ''}<h3>شصار</h3><ol class="lg">${S.log.slice(-4).reverse().map(l => `<li>${esc(l.t)}</li>`).join('')}</ol></aside></div>`;
}
// اللي يفتح الرابط واللعبة بادية: يكدر يرجع لمكانه حتى من جهاز ثاني
function reclaim() {
  const free = R.list.filter(p => !p.ai && (p.bot || R.off.includes(p.id)));
  return `<section class="home">${rug}<h2 class="mt">اللعبة بادية</h2>${free.length ? `<p class="lead">إذا انقطعت ورجعت من جهاز أو متصفح ثاني، اختار اسمك وتكمل من مكانك بنفس أوراقك.</p><div class="panel">${free.map(p => `<button class="pick" data-a="claim" data-id="${p.id}">${ava(p.ava)}<div><b>${esc(p.name)}</b><small>كمّل مكانه</small></div></button>`).join('')}</div>` : '<p class="lead">كل اللاعبين موجودين. إذا أنت واحد منهم وتوك انقطعت، انتظر نص دقيقة ويطلع اسمك هنا.</p>'}<button class="btn" data-a="watch">اتفرج لحد ما تخلص</button><button class="link" data-a="quit">ارجع</button></section>`;
}

// ===== النوافذ =====
const wrap = (body, { title = '', lock = false, cls = '' } = {}) => `<div class="veil" ${lock ? '' : 'data-a="close"'}></div><div class="sh ${cls}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><h2>${title}</h2>${lock ? '<div class="time"><i></i></div>' : '<button data-a="close">سد</button>'}</header><div class="bd" data-keep="sheet">${body}</div></div>`;
const foeBtn = (S, i, a) => { const X = S.players[i]; return `<button class="pick" ${a}>${ava(X.ava)}<div><b>${esc(X.name)}</b><small>${E.hayba(X)} نقاط، ${X.cash} ألف، ${X.hand.length} أوراق، ${X.props.length} أراضي</small></div></button>`; };
function openSheet(x) { sheet = x; renderSheet(); }
function renderSheet() {
  const S = R?.S, s = mySeat(); let h = '';
  // قرارات إجبارية تطلع قبل أي شي
  if (S && !tv && s >= 0 && S.phase !== 'over' && E.actors(S).includes(s) && S.phase !== 'play' && !(S.phase === 'draft' && stageOn)) h = forced(S, s);
  else if (sheet) h = (sheets[sheet.t] || (() => ''))(S, s) || '';
  if (!h) sheet = sheet && S && !h ? null : sheet;
  sheetEl.hidden = !h; if (sheetEl._h !== h) { const old = sheetEl.querySelector('.bd')?.scrollTop, was = sheetEl._h; sheetEl.innerHTML = h; sheetEl._h = h; sheetEl.classList.toggle('again', !!was); const b = sheetEl.querySelector('.bd'); if (b && old && was) b.scrollTop = old; }
}
let kafeel = null, picks = [];
function forced(S, s) {
  if (S.phase === 'react') {
    const { a, mode, r } = S.react, P = S.players[s], by = esc(S.players[a.by].name), T = a.target === s ? 'عليك' : 'على ' + esc(S.players[a.target].name);
    const what = mode === 'counter' ? `${esc(S.players[r.by].name)} دافع بـ«${E.ACTIONS[r.k].n}». تكدر تلغيها بـ«إلغاء الضربة».`
      : E.isMoneyAtk(a.k) ? `${by} يريد ${money(a.amt)} ${T}.` : a.k === 'steal' || a.k === 'seize' ? `${by} يريد ياخذ ${CARDS[a.take].n} (${CITIES[S.players[a.target].props.find(x => x.c === a.take)?.city]?.n || ''}) ${T}.` : a.k === 'swap' ? `${by} يريد ${CARDS[a.take].n} وينطي ${CARDS[a.give].n}، ${T}.` : a.k === 'coup' ? `${by} يريد ${CITIES[a.city2].n} كلها وينطي ${CITIES[a.city].n}، ${T}.` : a.k === 'kick' ? `${by} يريد يرجّع ${CARDS[a.take].n} لإيد صاحبها، ${T}.` : a.k === 'force' ? `${by} يريد يشتري ${CARDS[a.take].n} بـ25 ألف، ${T}.` : `${by} لعب «${ACTIONS[a.k].n}» ${T}.`;
    const others = S.players.map((_, i) => i).filter(i => i !== a.by && i !== a.target && E.side(S, i) !== E.side(S, s));
    if (kafeel != null && P.stash.includes(kafeel)) return wrap(others.map(i => foeBtn(S, i, `data-a="kto" data-i="${i}"`)).join(''), { title: 'منو يدفع بمكانك؟', lock: true });
    return wrap(`<div class="atk">${card(mode === 'counter' ? CARDS.find(c => c.k === r.k).id : a.card, { w: 128 })}<p>${what}</p></div><div class="opts2">${P.stash.map(id => { const c = CARDS[id], ok = c.t === 'trap' && (mode !== 'counter' || c.k === 'no'); return `<button class="trapb" data-a="react" data-id="${id}" ${ok ? '' : 'disabled'}><b>${c.n}</b><small>${ok ? ACTIONS[c.k].d : c.t === 'trap' ? 'ما تنفع هنا' : 'مو دفاع، بس خدعة'}</small></button>`; }).join('')}<button class="btn" data-a="pass">خليها تمر</button></div>`, { title: mode === 'counter' ? 'الخصم دافع' : 'ضربة!', lock: true, cls: 'hot' });
  }
  if (S.phase === 'draft') { const D = S.draft; picks = picks.filter(x => D.cards.includes(x)); return wrap(`<p>${D.n === 2 ? 'خذ ورقتين' : `خذ ${D.n} أوراق`}، والباقي ينزل آخر الشدّة.</p><div class="grid dr">${D.cards.map(id => card(id, { a: `data-a="dr" data-id="${id}" aria-pressed="${picks.includes(id)}"`, w: 104, cls: picks.includes(id) ? 'sel' : '' })).join('')}</div><button class="btn main" data-a="drok" ${picks.length === D.n ? '' : 'disabled'}>${picks.length === D.n ? 'خذهن' : `اخترت ${picks.length} من ${D.n}`}</button>`, { title: 'اختار أوراقك', lock: true }); }
  if (S.phase === 'seize') { const X = S.players[S.seize[0].from]; return wrap(`<p>دينه وصل ${money(X.debt[s])}. اختار أرض من أراضيه وينمسح الدين.</p><div class="grid">${X.props.map(x => propCard(x, 'seize')).join('')}</div>`, { title: `خذ أرض من ${esc(X.name)}`, lock: true }); }
  if (S.phase === 'pick') { const X = S.players[S.pick.from]; return wrap(`<p>اختار ورقة وحدة إلك.</p><div class="grid">${X.hand.map(id => card(id, { a: `data-a="pickc" data-id="${id}"`, w: 104 })).join('')}</div>`, { title: `إيد ${esc(X.name)}`, lock: true }); }
  if (S.phase === 'discard') { const P = S.players[s]; return wrap(`<p>أعلى شي ${E.HAND_MAX} أوراق. ارمي ${P.hand.length - E.HAND_MAX}.</p><div class="grid">${P.hand.map(id => card(id, { a: `data-a="disc" data-id="${id}"`, w: 104 })).join('')}</div>`, { title: 'إيدك متروسة', lock: true }); }
  return '';
}
const propCard = (x, a) => `<div class="pc"><small>${CITIES[x.city].n}</small>${card(x.c, { a: a ? `data-a="${a}" data-id="${x.c}"` : '', w: 104 })}</div>`;
const sheets = {
  hand(S, s) {
    const P = S?.players[s], id = sheet.id; if (!P?.hand.includes(id)) return '';
    const c = CARDS[id], my = S.turn === s && S.phase === 'play', cost = c.t === 'act' ? E.costOf(id) : 1;
    const why = !my ? 'انتظر دورك' : S.energy < cost ? (S.energy ? `تحتاج ${cost} حركات` : 'خلصت حركاتك') : c.t === 'trap' ? (P.stash.length > 1 ? 'مكان الأوراق المخفية متروس' : '') : E.blockedWhy(S, s, id) || '', dis = why ? 'disabled' : '', can1 = my && S.energy > 0;
    let main = '';
    if (c.t === 'prop' && c.wild) main = `<p>على أي مدينة تنزله؟</p><div class="chips">${c.cities.map(k => `<button style="--c:${CC[k]}" data-a="putw" data-id="${id}" data-k="${k}" ${dis}>${CITIES[k].n} <small>${E.inCity(P, k).length}/${CITIES[k].size}</small></button>`).join('')}</div>`;
    else if (c.t === 'prop') main = `<button class="btn main" data-a="play" data-id="${id}" ${dis}>نزّله بـ${CITIES[c.cities[0]].n}</button>`;
    else if (c.t === 'money') main = `<button class="btn main" data-a="sell" data-id="${id}" ${dis}>ضيفها لفلوسك</button>`;
    else if (c.t === 'trap') main = `<button class="btn main" data-a="stash" data-id="${id}" ${dis}>اخفيها</button>`;
    else main = `<button class="btn main" data-a="play" data-id="${id}" ${dis}>العبها <span class="cost">${cup(1).repeat(cost)}</span></button>`;
    return wrap(`<div class="big1">${card(id, { w: 190 })}<div class="do">${why ? `<p class="why">${why}</p>` : ''}${main}
      ${c.t !== 'money' ? `<button class="btn" data-a="sell" data-id="${id}" ${can1 ? '' : 'disabled'}>بيعها بـ${money(c.v)}</button>` : ''}
      ${c.t !== 'trap' ? `<button class="btn" data-a="stash" data-id="${id}" ${can1 && P.stash.length < 2 ? '' : 'disabled'}>اخفيها كخدعة</button>` : ''}
      ${S.teams && E.mates(S, s).length ? E.mates(S, s).map(i => `<button class="btn" data-a="gift" data-id="${id}" data-i="${i}" ${can1 && !S.gifted ? '' : 'disabled'}>انطيها لـ${esc(S.players[i].name)}</button>`).join('') : ''}</div></div>`, { title: c.n === 'فلوس' ? money(c.v) : c.n });
  },
  market(S, s) {
    if (!S) return ''; const P = S.players[s], my = S.turn === s && S.phase === 'play';
    return wrap(`<p>${P ? `فلوسك ${money(P.cash)}. ` : ''}الشراء ياخذ حركة وحدة، والورقة تروح لإيدك.</p><div class="shop">${S.market.map(id => { const pr = E.priceOf(S, id), ok = P && my && S.energy && P.cash >= pr; return `<div>${card(id, { a: `data-a="mk" data-id="${id}"`, w: Math.min(150, Math.floor((Math.min(innerWidth, 560) - 52) / 3)), cls: 'mini' })}<button class="btn ${ok ? 'main' : ''}" data-a="buy" data-id="${id}" ${ok ? '' : 'disabled'}>${money(pr)}</button></div>`; }).join('')}</div>`, { title: 'السوق' });
  },
  mk(S, s) {
    if (!S?.market.includes(sheet.id)) return ''; const pr = E.priceOf(S, sheet.id), P = S.players[s], my = S.turn === s && S.phase === 'play';
    const why = !P ? 'أنت تتفرج' : !my ? 'انتظر دورك' : !S.energy ? 'خلصت حركاتك' : P.cash < pr ? `ينقصك ${money(pr - P.cash)}` : '';
    return wrap(`<div class="big1">${card(sheet.id, { w: 190 })}<div class="do">${why ? `<p class="why">${why}</p>` : ''}<button class="btn main" data-a="buy" data-id="${sheet.id}" ${why ? 'disabled' : ''}>اشتريها بـ${money(pr)}</button><p>تروح لإيدك، وتاخذ حركة وحدة.</p></div></div>`, { title: 'من السوق' });
  },
  st(S, s) { const P = S?.players[s]; if (!P?.stash.includes(sheet.id)) return ''; const my = S.turn === s && S.phase === 'play'; return wrap(`<div class="big1">${card(sheet.id, { w: 190 })}<div class="do"><p>محد يشوفها غيرك. ${CARDS[sheet.id].t === 'trap' ? 'تطلعلك وحدها لما أحد يضربك.' : 'خدعة: الخصم يحسبها دفاع.'}</p><button class="btn" data-a="unst" data-id="${sheet.id}" ${my ? '' : 'disabled'}>رجّعها لإيدك</button></div></div>`, { title: 'ورقة مخفية' }); },
  foe(S, s) { const X = S?.players[sheet.i]; if (!X) return ''; return wrap(`<p>${E.hayba(X)} نقاط، ${X.cash} ألف، ${X.hand.length} أوراق بالإيد، ${X.stash.length} مخفية.${E.debtOf(X) ? ' ' + Object.entries(X.debt).map(([k, d]) => `عليه ${d} إلى ${esc(S.players[k].name)}`).join('، ') + '.' : ''}</p>${E.cityList(X).map(k => cityBlock(X, k)).join('') || '<p>بعد ما عنده أراضي.</p>'}`, { title: esc(X.name) }); },
  mycity(S, s) {
    const P = S?.players[Math.max(s, 0)]; if (!P || !E.inCity(P, sheet.k).length) return ''; const my = S.turn === s && S.phase === 'play';
    return wrap(cityBlock(P, sheet.k) + E.inCity(P, sheet.k).filter(x => CARDS[x.c].wild).map(x => `<p>انقل ${CARDS[x.c].n} (مجاني بدورك):</p><div class="chips">${CARDS[x.c].cities.filter(k => k !== sheet.k).map(k => `<button style="--c:${CC[k]}" data-a="movew" data-id="${x.c}" data-k="${k}" ${my ? '' : 'disabled'}>${CITIES[k].n}</button>`).join('')}</div>`).join(''), { title: CITIES[sheet.k].n });
  },
  wiz(S, s) {
    const w = sheet, P = S?.players[s]; if (!P?.hand.includes(w.id) || S.turn !== s || S.phase !== 'play') return '';
    const k = CARDS[w.id].k, st = ACTIONS[k].need[w.step], T = S.players[w.m.target], title = ACTIONS[k].n;
    const cities = (X, ks, a) => `<div class="grid c">${ks.map(c => cityTile(X, c, `data-a="wz" data-k="${a}" data-v="${c}"`)).join('')}</div>`;
    const props = (X, l, a) => `<div class="grid">${l.map(x => propCard(x, '').replace('<div class="card', `<button data-a="wz" data-k="${a}" data-v="${x.c}" class="card`).replace(/<\/div><\/div>$/, '</button></div>')).join('')}</div>`;
    if (st === 'foe' || st === 'debtor') return wrap(E.validTargets(S, s, k).map(i => foeBtn(S, i, `data-a="wz" data-k="target" data-v="${i}"`)).join(''), { title: title + ' على منو؟' });
    if (st === 'mycity') return wrap(cities(P, E.cityList(P), 'city'), { title: k === 'coup' ? 'أي مدينة تنطي؟' : 'تجمع إيجار أي مدينة؟' });
    if (st === 'fullcity') return wrap(cities(P, E.cityList(P).filter(c => E.isFull(P, c) && !P.up[c]), 'city'), { title: 'وين تبني المضيف؟' });
    if (st === 'guardcity') return wrap(cities(P, E.cityList(P), 'city'), { title: 'أي مدينة تحمي؟' });
    if (st === 'market' || st === 'junk') return wrap(`<div class="grid">${(st === 'market' ? S.market : E.junk(S)).map(x => card(x, { a: `data-a="wz" data-k="pick" data-v="${x}"`, w: 104 })).join('')}</div>`, { title: 'أي ورقة تاخذ؟' });
    if (st === 'foecity') return wrap(cities(T, E.cityList(T).filter(c => !E.guarded(T, c)), 'city2'), { title: `أي مدينة تاخذ من ${esc(T.name)}؟` });
    if (st === 'take') return wrap(props(T, E.loose(T), 'take'), { title: 'أي أرض تاخذ؟' });
    if (st === 'takeany') return wrap(props(T, E.open(T), 'take'), { title: 'أي أرض؟' });
    if (st === 'give') return wrap(props(P, E.loose(P), 'give'), { title: 'شنو تنطي؟' });
    return '';
  },
  log(S) { return S && wrap(`<ol class="lg">${[...S.log].reverse().map(l => `<li>${esc(l.t)}</li>`).join('')}</ol>`, { title: 'شصار باللعبة' }); },
  menu() { return wrap(`<div class="do"><button class="btn" data-a="rules">شلون تنلعب؟</button>${solo ? '' : '<button class="btn" data-a="share">دز رابط الغرفة</button>'}<button class="btn" data-a="snd">الصوت: ${sound ? 'شغال' : 'مطفي'}</button><button class="btn danger" data-a="quit">اطلع من اللعبة</button></div>${solo ? '' : `<p>كود الغرفة: <b dir="ltr">${room.code}</b></p>`}`, { title: 'القائمة' }); },
  res(S, s) {
    if (S?.phase !== 'over') return ''; const won = s >= 0 && E.side(S, s) === S.winner, W = S.players.filter((_, i) => E.side(S, i) === S.winner);
    return wrap(`<div class="win"><div class="wa">${W.map(p => ava(p.ava)).join('')}</div><h1>${won ? 'فزت!' : 'الفوز لـ' + W.map(p => esc(p.name)).join(' و')}</h1><ol class="rank">${S.players.map((p, i) => ({ p, h: E.hayba(p), w: E.side(S, i) === S.winner })).sort((a, b) => b.w - a.w || b.h - a.h).map(x => `<li>${ava(x.p.ava)}<b>${esc(x.p.name)}</b><span>${x.h} نقاط</span></li>`).join('')}</ol>${amBoss() ? '<button class="btn main" data-a="again">جولة ثانية</button>' : '<p>ننتظر صاحب الغرفة يبدي جولة ثانية.</p>'}</div>`, { title: 'النتيجة' });
  },
  rules() {
    const list = t => `<div class="cat">${Object.entries(ACTIONS).filter(([, a]) => a.tier === t).map(([k]) => card(CARDS.find(c => c.k === k).id, { w: 140 })).join('')}</div>`;
    return wrap(`<div class="rules">${RULES}<h3>كل المدن</h3><div class="ct">${Object.entries(CITIES).map(([k, c]) => `<span style="--c:${CC[k]}"><b>${c.n}</b>تحتاج ${c.size === 2 ? 'أرضين' : c.size + ' أراضي'}، تنطيك ${pts(c.hay)}</span>`).join('')}</div>
    <h3>أوراق خفيفة (حركة وحدة)</h3>${list('light')}<h3>أوراق قوية (حركتين)</h3>${list('heavy')}<h3>أوراق خارقة (3 حركات)</h3>${list('fire')}<h3>أوراق الدفاع (اخفيها قبل)</h3>${list('trap')}</div>`, { title: 'شلون تنلعب؟', cls: 'tall' });
  },
};
const cityBlock = (X, k) => `<div class="cb" style="--c:${CC[k]}"><h3>${CITIES[k].n} <small>${E.inCity(X, k).length}/${CITIES[k].size}، إيجار ${E.feeOf(X, k)} ألف${X.up[k] ? '، بيها مضيف' : ''}${E.guarded(X, k) ? '، محمية' : ''}</small></h3><div class="grid">${E.inCity(X, k).map(x => card(x.c, { w: 104 })).join('')}</div></div>`;

// ===== عرض الأحداث =====
function showLogs() {
  const S = R?.S; if (!S || (!tv && mySeat() < 0 && !watching)) { seenLog = null; return; }
  if (seenLog == null || S.seq < seenLog) { seenLog = S.seq; return; }
  for (const l of S.log) if (l.i > seenLog) {
    if (l.card != null || l.claim || l.ev || l.broke) stageQ.push(l);
    if (l.pay) sfx.pay();
  }
  seenLog = S.seq; if (stageQ.length > 4) stageQ = stageQ.slice(-4); pump();
}
function pump() {
  if (stageOn || !stageQ.length) return; const l = stageQ.shift(); stageOn = true;
  const c = l.card != null && CARDS[l.card], fire = c && c.k && ACTIONS[c.k].tier === 'fire';
  (l.claim || fire ? sfx.fire : c?.t === 'trap' ? sfx.trap : sfx.card)();
  stage.innerHTML = `<div class="st ${l.claim || l.broke || l.ev ? 'news1' : ''} ${fire ? 'fire' : ''} ${c?.t === 'trap' ? 'trap' : ''}">${c ? card(l.card, { w: tv ? Math.round(innerHeight * .36) : Math.min(210, Math.round(innerWidth * .52)) }) : ''}<p>${esc(l.t)}</p></div>`;
  setTimeout(() => { stage.innerHTML = ''; stageOn = false; pump(); if (!stageOn) renderSheet(); }, stageQ.length > 2 ? showMs(l) * .6 : showMs(l));
}
function clock() {
  const S = R?.S, due = room?.due, tot = !S ? 1 : S.phase === 'play' ? (R.opts.timer || 90) * 1000 : S.phase === 'react' ? 35000 : 45000, f = due ? Math.max(0, Math.min(1, (due - Date.now()) / tot)) : 0;
  document.querySelectorAll('.time i').forEach(e => { e.style.width = f * 100 + '%'; e.classList.toggle('low', f < .25); });
}
setInterval(clock, 300);

// ===== الغرفة =====
function enter(code, create, local, asTv) {
  tv = !!asTv; watching = false;
  if (!tv) {
  me.name = ($('#nm')?.value || me.name).trim().slice(0, 14); if (!me.name) { toast('اكتب اسمك أول'); $('#nm')?.focus(); return; }
  store.set('name', me.name); store.set('ava', me.ava);
  }
  solo = !!local; R = null; note = ''; seenLog = null; wasIn = false; joinTried = 0; up = true; sheet = null; stageQ = [];
  room = new Room(code, tv ? { id: tvId, name: 'شاشة', tv: true } : { ...me }, {
    state: x => gotState(x), error: toast,
    status: ok => { if (!solo && ok !== up) { up = ok; netBar(); if (ok) toast('رجع النت'); } },
    missing: ok => { note = ok ? 'ماكو غرفة بهذا الكود. تأكد منه، أو خلي صاحب الغرفة يفتح اللعبة.' : 'ما وصلنا للسيرفر. تأكد من النت.'; render(); },
  });
  if (!local) { if (!tv) store.set('last', { code, at: Date.now() }); const q = new URLSearchParams(location.search); q.delete('tv'); if (tv) q.set('tv', '1'); history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '') + '#' + code); }
  room.start(create, local).then(() => { if (local) for (let i = 0; i < 3; i++) room.do({ t: 'bot' }); }).catch(() => { note = 'المتصفح ما يدعم اللعبة. افتحها بمتصفح أحدث.'; render(); });
  netBar(); awake(); render();
}
const netBar = () => { document.querySelector('#net').hidden = up || !room || solo; };
// ما نخلي الشاشة تنطفي وسط اللعب، لأن انطفاءها يقطع النت
let lock = null;
async function awake() { if (!room || document.hidden || lock || !navigator.wakeLock) return; try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => lock = null); if (!room) lock.release(); } catch {} }
document.addEventListener('visibilitychange', awake); document.addEventListener('pointerdown', awake);
let turnKey = '';
function gotState(x) {
  R = x; if (tv) { const S = R.S, k = S && S.phase; if (k === 'over' && turnKey !== 'over') { stageQ = []; sfx.win(); } turnKey = k || ''; showLogs(); render(); return; }
  const inList = R.list.find(p => p.id === me.id);
  if (inList) { wasIn = true; if (inList.bot && !inList.ai && Date.now() - joinTried > 4000) { joinTried = Date.now(); room.do({ t: 'back' }); } }
  else if (wasIn && R.phase === 'lobby') { quit(false); toast('طلعت من الغرفة'); return; }
  else if (R.phase === 'lobby' && Date.now() - joinTried > 4000) { joinTried = Date.now(); room.do({ t: 'join', name: me.name, ava: me.ava }); }
  const S = R.S, s = mySeat(); let over = false;
  if (S) {
    const k = S.turns + S.phase; if (k !== turnKey && ['play', 'draft'].includes(S.phase) && S.turn === s && !turnKey.startsWith(S.turns + '')) { sfx.turn(); navigator.vibrate?.(60); }
    if (S.phase === 'over' && turnKey !== k) { over = true; sfx.win(); setTimeout(() => { if (R?.S?.phase === 'over') openSheet({ t: 'res' }); }, 1200); }
    turnKey = k; if (S.phase !== 'react') kafeel = null;
  } else if (sheet && sheet.t !== 'rules' && sheet.t !== 'menu') sheet = null;
  showLogs(); if (over) stageQ = []; render();
}
function quit(tell = true) {
  const r = room; if (!r) return; if (tell && R && !tv) r.do({ t: 'leave' }); setTimeout(() => r.bye(), 500); setTimeout(() => r.stop(), 1100);
  room = null; R = null; sheet = null; stageQ = []; netBar(); lock?.release().catch(() => {}); { const q = new URLSearchParams(location.search); q.delete('tv'); history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '')); } tv = watching = false; turnKey = ''; render();
}
const G = m => { room.do({ t: 'game', m }); sheet = null; renderSheet(); };
const H = {
  ava: d => { me.name = $('#nm').value; me.ava = +d.i; render(); },
  create: () => enter(rid(5).toUpperCase(), true), solo: () => enter('SOLO' + rid(4), true, true),
  join: d => { const c = (d.code || $('#code')?.value || '').trim().toUpperCase(); /^[A-Z0-9]{5}$/.test(c) ? enter(c, false) : toast('الكود 5 حروف وأرقام'); },
  tv: d => { const c = (d.code || $('#code')?.value || '').trim().toUpperCase(); /^[A-Z0-9]{5}$/.test(c) ? enter(c, false, false, true) : enter(rid(5).toUpperCase(), true, false, true); },
  claim: d => room.do({ t: 'claim', id: d.id }), watch: () => { watching = true; render(); },
  quit: () => { if (!tv && mySeat() >= 0 && R?.phase === 'game' && R.S.phase !== 'over' && sheet?.t !== 'sure') { openSheet({ t: 'sure' }); return; } quit(); },
  share: async () => { const url = location.origin + location.pathname + '#' + room.code, text = `تعال نلعب گوترة! كود الغرفة ${room.code}`; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ title: 'گوترة', text, url }); else { await navigator.clipboard.writeText(url); toast('انسخ الرابط، دزه لربعك'); } } catch (e) { if (e.name !== 'AbortError') toast(url); } },
  opt: d => room.do({ t: 'opts', o: { [d.k]: JSON.parse(d.v) } }), addbot: () => room.do({ t: 'bot' }), kick: d => room.do({ t: 'kick', id: d.id }), mv: d => room.do({ t: 'move', id: d.id }), start: () => room.do({ t: 'start' }), again: () => { sheet = null; room.do({ t: 'again' }); },
  rules: () => openSheet({ t: 'rules' }), menu: () => openSheet({ t: 'menu' }), log: () => openSheet({ t: 'log' }), market: () => openSheet({ t: 'market' }), res: () => openSheet({ t: 'res' }), close: () => { sheet = null; renderSheet(); },
  snd: () => { sound = !sound; store.set('sound', sound); renderSheet(); },
  hand: d => openSheet({ t: 'hand', id: +d.id }), mk: d => openSheet({ t: 'mk', id: +d.id }), st: d => openSheet({ t: 'st', id: +d.id }), foe: d => openSheet({ t: 'foe', i: +d.i }), mycity: d => openSheet({ t: 'mycity', k: d.k }),
  end: () => G({ t: 'end' }), sell: d => G({ t: 'sell', card: +d.id }), stash: d => G({ t: 'stash', card: +d.id }), unst: d => G({ t: 'unstash', card: +d.id }), buy: d => G({ t: 'buy', card: +d.id }), gift: d => G({ t: 'gift', card: +d.id, to: +d.i }),
  putw: d => G({ t: 'play', card: +d.id, city: d.k }), movew: d => G({ t: 'move', card: +d.id, city: d.k }),
  play: d => { const id = +d.id, c = CARDS[id]; if (c.t === 'act' && ACTIONS[c.k].need.length) { sheet = { t: 'wiz', id, step: 0, m: { t: 'play', card: id } }; skip(); } else G({ t: 'play', card: id }); },
  wz: d => { sheet.m[d.k] = /^\d+$/.test(d.v) ? +d.v : d.v; sheet.step++; skip(); },
  react: d => { const c = CARDS[+d.id], { a } = R.S.react, s = mySeat(), oth = R.S.players.some((_, i) => i !== a.by && i !== a.target && E.side(R.S, i) !== E.side(R.S, s)); if (c.k === 'kafeel' && E.isMoneyAtk(a.k) && oth) { kafeel = +d.id; renderSheet(); } else G({ t: 'react', card: +d.id }); },
  kto: d => { const c = kafeel; kafeel = null; G({ t: 'react', card: c, to: +d.i }); }, pass: () => G({ t: 'pass' }),
  dr: d => { const id = +d.id, n = R.S.draft.n; picks = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id].slice(-n); renderSheet(); }, drok: () => { G({ t: 'draft', cards: picks }); },
  seize: d => G({ t: 'seize', card: +d.id }), pickc: d => G({ t: 'pick', card: +d.id }), disc: d => G({ t: 'discard', card: +d.id }),
};
sheets.sure = () => wrap('<p>إذا طلعت، لاعب آلي يكمل بمكانك رأساً. تكدر ترجع بنفس الرابط.</p><div class="do"><button class="btn danger" data-a="quit">اطلع</button><button class="btn" data-a="close">كمّل اللعب</button></div>', { title: 'تطلع من اللعبة؟' });
// إذا ماكو غير خصم واحد، لا نسأل
function skip() {
  const S = R.S, need = ACTIONS[CARDS[sheet.id].k].need;
  if (['foe', 'debtor'].includes(need[sheet.step])) { const v = E.validTargets(S, mySeat(), CARDS[sheet.id].k); if (v.length === 1) { sheet.m.target = v[0]; sheet.step++; } }
  if (sheet.step >= need.length) G(sheet.m); else renderSheet();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = H[b.dataset.a]; if (f) f(b.dataset); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) H.close(); if (e.key === 'Enter' && e.target.id === 'code') H.join({}); });
addEventListener('resize', () => render());
addEventListener('hashchange', () => { if (!room) render(); });
render();
if (new URLSearchParams(location.search).has('tv') && /^#[A-Za-z0-9]{5}$/.test(location.hash)) enter(location.hash.slice(1).toUpperCase(), false, false, true);
