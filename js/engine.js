// محرك «گوترة»: قوانين صافية بلا واجهة ولا شبكة. الفلوس كلها بالألف دينار.
export const CITIES = {
  bgd: { n: 'بغداد', size: 4, fee: [3, 7, 13, 24], hay: 5, places: ['شارع المتنبي', 'سوق الشورجة', 'كورنيش أبو نؤاس', 'شناشيل البتاوين', 'شارع الرشيد', 'سوق الصفافير'] },
  bsr: { n: 'البصرة', size: 3, fee: [4, 9, 18], hay: 3, places: ['شط العرب', 'سوق العشار', 'نخيل أبو الخصيب', 'كورنيش البصرة'] },
  msl: { n: 'الموصل', size: 3, fee: [4, 9, 17], hay: 3, places: ['غابات الموصل', 'باب الطوب', 'بيوت الميدان', 'سوق السرجخانة'] },
  arb: { n: 'أربيل', size: 3, fee: [4, 9, 18], hay: 3, places: ['قلعة أربيل', 'سوق القيصرية', 'مصيف شقلاوة', 'شلال گلي علي بيك'] },
  dhq: { n: 'ذي قار', size: 3, fee: [3, 8, 16], hay: 3, places: ['زقورة أور', 'هور الجبايش', 'سوق الشيوخ', 'متحف الناصرية'] },
  bbl: { n: 'بابل', size: 2, fee: [5, 12], hay: 2, places: ['بوابة عشتار', 'شط الحلة', 'أسد بابل'] },
  njf: { n: 'النجف', size: 2, fee: [5, 12], hay: 2, places: ['السوق الكبير', 'بحر النجف', 'محلة المشراق'] },
  sul: { n: 'السليمانية', size: 2, fee: [4, 11], hay: 2, places: ['جبل أزمر', 'بحيرة دوكان', 'متنزه آزادي'] },
  krk: { n: 'كركوك', size: 3, fee: [4, 9, 17], hay: 3, places: ['قلعة كركوك', 'سوق القورية', 'نهر الخاصة', 'نار بابا گرگر'] },
  anb: { n: 'الأنبار', size: 3, fee: [3, 8, 17], hay: 3, places: ['نواعير هيت', 'بحيرة الحبانية', 'سد حديثة', 'كورنيش الرمادي'] },
  mys: { n: 'ميسان', size: 3, fee: [3, 8, 16], hay: 3, places: ['هور الحويزة', 'سوق العمارة', 'شط الكحلاء', 'قلعة صالح'] },
  krb: { n: 'كربلاء', size: 2, fee: [5, 12], hay: 2, places: ['قصر الأخيضر', 'بحيرة الرزازة', 'عين التمر'] },
  duh: { n: 'دهوك', size: 2, fee: [4, 11], hay: 2, places: ['سد دهوك', 'مصيف سرسنگ', 'قلعة العمادية'] },
  smw: { n: 'السماوة', size: 2, fee: [4, 10], hay: 2, places: ['آثار الوركاء', 'بحيرة ساوة', 'بادية السماوة'] },
};
export const TIERS = {
  light: { n: 'خفيفة', cost: 1 }, heavy: { n: 'قوية', cost: 2 }, fire: { n: 'خارقة', cost: 3 }, trap: { n: 'دفاع', cost: 1 },
};
// q = العدد بالشدّة، v = سعر البيع. الاسم يشرح الورقة، والوصف جملة وحدة.
export const ACTIONS = {
  season:  { n: 'اجمع الإيجار', tier: 'light', q: 9, v: 5, need: ['mycity'], d: 'اختار مدينة عندك. كل خصم يدفعلك إيجارها.' },
  tea:     { n: 'اسحب 3 أوراق', tier: 'light', q: 4, v: 5, need: [], d: 'تشوف 5 أوراق، وتختار منها 3.' },
  energy:  { n: 'حركات زيادة', tier: 'light', q: 3, v: 5, need: [], d: 'تاخذ حركتين زيادة بهذا الدور.' },
  eidiya:  { n: 'عيدية من الكل', tier: 'light', q: 3, v: 5, need: [], d: 'كل خصم ينطيك 6 آلاف.' },
  gen:     { n: 'فاتورة المولّدة', tier: 'light', q: 3, v: 5, need: ['foe'], d: 'خصم يدفعلك 4 آلاف عن كل أرض عنده. أعلى شي 24 ألف.' },
  grant:   { n: 'منحة المدن', tier: 'light', q: 2, v: 5, need: [], d: 'تاخذ من البنك 6 آلاف عن كل مدينة عندك بيها أرض.' },
  market:  { n: 'تسوّق ببلاش', tier: 'light', q: 3, v: 6, need: ['market'], d: 'خذ ورقة من السوق بلا فلوس.' },
  recycle: { n: 'رجّع ورقة مرمية', tier: 'light', q: 2, v: 5, need: ['junk'], d: 'اختار ورقة من آخر 6 أوراق انرمت.' },
  swap:    { n: 'بدّل أرض بأرض', tier: 'light', q: 3, v: 6, need: ['foe', 'give', 'take'], d: 'انطي خصم أرض، وخذ منه أرض. المدن الكاملة ما تنحسب.' },
  guard:   { n: 'احمي مدينتك', tier: 'light', q: 3, v: 6, need: ['guardcity'], d: 'محد يكدر ياخذ من هاي المدينة لحد دورك الجاي.' },
  mudheef: { n: 'ابني مضيف', tier: 'light', q: 3, v: 8, need: ['fullcity'], d: 'على مدينة كاملة: نقطة زيادة وإيجارها دبل.' },
  expose:  { n: 'اكشف المخفي', tier: 'light', q: 3, v: 5, need: ['foe'], d: 'كل أوراق الخصم المخفية تنرمي.' },
  drop:    { n: 'ضيّع ورقتين', tier: 'light', q: 2, v: 5, need: ['foe'], d: 'الخصم يخسر ورقتين من إيده بالصدفة.' },
  amnesty: { n: 'امسح ديونك', tier: 'light', q: 2, v: 5, need: [], d: 'تنمسح كل ديونك، وتاخذ 5 آلاف.' },
  khawa:   { n: 'هات 20 ألف', tier: 'heavy', q: 3, v: 8, need: ['foe'], d: 'خصم واحد يدفعلك 20 ألف.' },
  rich:    { n: 'نص فلوس الأغنى', tier: 'heavy', q: 2, v: 8, need: [], d: 'أغنى خصم ينطيك نص فلوسه.' },
  equal:   { n: 'نتقاسم الفلوس', tier: 'heavy', q: 2, v: 7, need: ['foe'], d: 'تجمع فلوسك وية فلوس خصم، وكل واحد ياخذ النص.' },
  steal:   { n: 'اخطف أرض', tier: 'heavy', q: 5, v: 8, need: ['foe', 'take'], d: 'خذ أرض من خصم. المدن الكاملة ما تنخطف.' },
  kick:    { n: 'اكسر مدينة', tier: 'heavy', q: 3, v: 8, need: ['foe', 'takeany'], d: 'رجّع أي أرض لإيد صاحبها، حتى من مدينة كاملة.' },
  spy:     { n: 'خذ ورقة من إيده', tier: 'heavy', q: 2, v: 7, need: ['foe'], d: 'شوف إيد خصم، وخذ منها ورقة.' },
  block:   { n: 'عطّل دوره', tier: 'heavy', q: 2, v: 7, need: ['foe'], d: 'الخصم عنده حركة وحدة بس بدوره الجاي.' },
  seize:   { n: 'خذ أرض بدل الدين', tier: 'heavy', q: 2, v: 8, need: ['debtor', 'takeany'], d: 'على خصم عليه 10 آلاف أو أكثر إلك. خذ أي أرض منه، وينمسح دينه.' },
  coup:    { n: 'بدّل مدينة بمدينة', tier: 'fire', q: 2, v: 12, need: ['foe', 'mycity', 'foecity'], d: 'انطي مدينة من عندك وخذ مدينة خصم كلها، حتى لو كاملة.' },
  force:   { n: 'اشتري غصب', tier: 'fire', q: 2, v: 11, need: ['foe', 'takeany'], d: 'ادفع 25 ألف للخصم وخذ أي أرض منه، حتى من مدينة كاملة.' },
  again:   { n: 'العب دور ثاني', tier: 'fire', q: 1, v: 10, need: [], d: 'بعد ما يخلص دورك، تلعب دور كامل ثاني.' },
  curfew:  { n: 'عطّل الكل', tier: 'fire', q: 1, v: 10, need: [], d: 'كل الخصوم عدهم حركة وحدة بس بدورهم الجاي.' },
  hands:   { n: 'بدّل الإيدين', tier: 'fire', q: 1, v: 10, need: ['foe'], d: 'تاخذ كل إيد خصم وتنطيه إيدك.' },
  rotate:  { n: 'طوفان الأراضي', tier: 'fire', q: 1, v: 10, need: [], d: 'كل لاعب تروح منه أرض للّاعب اللي وراه. المدن الكاملة ما تتأثر.' },
  no:      { n: 'إلغاء الضربة', tier: 'trap', q: 8, v: 6, need: [], d: 'تلغي أي ضربة عليك. وتلغي دفاع الخصم لما أنت تضرب.' },
  flip:    { n: 'ترجع عليك', tier: 'trap', q: 4, v: 7, need: [], d: 'الضربة ترجع على اللي ضربها. إذا ما تنعكس، تنلغي.' },
  absorb:  { n: 'الضربة صارت إلي', tier: 'trap', q: 3, v: 7, need: [], d: 'تلغي الضربة، وتاخذ ورقتها لإيدك.' },
  kafeel:  { n: 'غيري يدفع', tier: 'trap', q: 3, v: 7, need: [], d: 'مطلوب منك فلوس؟ اختار لاعب ثاني يدفعها. باقي الضربات تنلغي.' },
  hole:    { n: 'إلغاء وغرامة', tier: 'trap', q: 3, v: 7, need: [], d: 'تلغي الضربة، والضارب يدفعلك 15 ألف.' },
  comp:    { n: 'تعويض 3 أوراق', tier: 'trap', q: 3, v: 6, need: [], d: 'الضربة تصير، بس تسحب 3 أوراق تعويض.' },
  stop:    { n: 'خلص دورك', tier: 'trap', q: 2, v: 8, need: [], d: 'تلغي الضربة، ودور الضارب ينتهي فوراً.' },
};
export const EVENTS = {
  jam:    { n: 'زحمة بالشارع', d: 'كل واحد عنده حركتين بس هاي الدورة.' },
  power:  { n: 'إجت الوطنية', d: 'كل واحد يسحب ورقة زيادة، وماكو فاتورة مولّدة.' },
  season: { n: 'موسم السفرات', d: 'الإيجار دبل هاي الدورة.' },
  friday: { n: 'سوق الجمعة', d: 'أسعار السوق بالنص هاي الدورة.' },
  dust:   { n: 'عاصفة ترابية', d: 'محد يكدر ياخذ أو يبدل أراضي هاي الدورة.' },
  salary: { n: 'نزل الراتب', d: 'كل واحد استلم 10 آلاف.' },
};
const JOINTS = [['bgd', 'bbl'], ['bsr', 'dhq'], ['msl', 'arb'], ['njf', 'bgd'], ['sul', 'msl'], ['arb', 'krk'], ['anb', 'krb'], ['mys', 'bsr'], ['duh', 'arb'], ['smw', 'dhq']];
const MONEY = [[5, 13], [10, 11], [25, 7], [50, 3]];
export const HAND_MAX = 8, STASH_MAX = 2, SEIZE_AT = 30;

export const CARDS = (() => {
  const out = [];
  for (const [k, c] of Object.entries(CITIES)) for (const name of c.places)
    out.push({ t: 'prop', cities: [k], n: name, v: c.size === 2 ? 8 : c.size === 3 ? 6 : 5 });
  for (const j of JOINTS) out.push({ t: 'prop', cities: j, wild: 1, n: 'أرض لمدينتين', v: 6 });
  for (let i = 0; i < 4; i++) out.push({ t: 'prop', cities: Object.keys(CITIES), wild: 2, n: 'أرض لأي مدينة', v: 10 });
  for (const [v, q] of MONEY) for (let i = 0; i < q; i++) out.push({ t: 'money', n: 'فلوس', v });
  for (const [k, a] of Object.entries(ACTIONS)) for (let i = 0; i < a.q; i++) out.push({ t: a.tier === 'trap' ? 'trap' : 'act', k, n: a.n, v: a.v });
  return out.map((c, id) => ({ id, ...c }));
})();

export const money = n => n === 1 ? 'ألف' : n === 2 ? 'ألفين' : n >= 3 && n <= 10 ? n + ' آلاف' : n + ' ألف';
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rm = (a, x) => { const i = a.indexOf(x); if (i < 0) return false; a.splice(i, 1); return true; };

// ===== أسئلة عن الحالة =====
export const side = (S, p) => S.teams ? S.players[p].team : p;
export const foes = (S, p) => S.players.map((_, i) => i).filter(i => side(S, i) !== side(S, p));
export const mates = (S, p) => S.players.map((_, i) => i).filter(i => i !== p && side(S, i) === side(S, p));
export const inCity = (P, c) => P.props.filter(x => x.city === c);
export const isFull = (P, c) => inCity(P, c).length >= CITIES[c].size;
export const cityList = P => Object.keys(CITIES).filter(c => P.props.some(x => x.city === c));
export const feeOf = (P, c) => { const n = Math.min(inCity(P, c).length, CITIES[c].size); return n ? CITIES[c].fee[n - 1] * (P.up[c] ? 2 : 1) : 0; };
export const hayba = P => cityList(P).reduce((s, c) => s + (isFull(P, c) ? CITIES[c].hay + (P.up[c] ? 1 : 0) : 0), 0);
export const sideHayba = (S, p) => S.players.reduce((s, P, i) => s + (side(S, i) === side(S, p) ? hayba(P) : 0), 0);
export const debtOf = P => Object.values(P.debt).reduce((a, b) => a + b, 0);
const sideDebt = (S, p) => S.players.reduce((s, P, i) => s + (side(S, i) === side(S, p) ? debtOf(P) : 0), 0);
export const guarded = (P, c) => !!(P.guard && P.guard[c]);
export const loose = P => P.props.filter(x => !isFull(P, x.city) && !guarded(P, x.city));
export const open = P => P.props.filter(x => !guarded(P, x.city));
export const junk = S => S.discard.slice(-6).reverse();
const richest = (S, p) => foes(S, p).reduce((a, b) => S.players[b].cash > S.players[a].cash ? b : a);
export const priceOf = (S, id) => { const p = CARDS[id].v + 10; return S.event === 'friday' ? Math.ceil(p / 2) : p; };
export const costOf = id => { const c = CARDS[id]; return c.k ? TIERS[ACTIONS[c.k].tier].cost : 1; };
export const defaultTarget = (n, teams) => teams ? (n >= 6 ? 12 : 11) : n === 2 ? 9 : n <= 4 ? 8 : 7;

function log(S, t, x = {}) { S.log.push({ i: ++S.seq, t, ...x }); if (S.log.length > 40) S.log.shift(); }
const nm = (S, p) => S.players[p].name;

// ===== بداية اللعبة =====
export function newGame(list, opts = {}) {
  const teams = !!opts.teams && list.length >= 4 && list.length % 2 === 0;
  const S = {
    teams, events: opts.events !== false, target: opts.target || defaultTarget(list.length, teams),
    players: list.map((p, i) => ({ id: p.id, name: p.name, ava: p.ava || 0, bot: !!p.bot, team: teams ? i % 2 : i, hand: [], stash: [], cash: 0, props: [], up: {}, guard: {}, debt: {}, blocked: false })),
    deck: shuffle(CARDS.map(c => c.id)), discard: [], market: [], turn: 0, round: 1, energy: 0, gifted: false,
    phase: 'play', queue: [], react: null, draft: null, seize: [], pick: null, claim: null, again: false, event: null, winner: null, log: [], seq: 0, turns: 0,
  };
  // بداية عادلة: كل لاعب أرضين وفلوس وأكشن ودفاع
  for (const t of ['prop', 'prop', 'money', 'act', 'trap']) for (const P of S.players) P.hand.push(S.deck.splice(S.deck.findLastIndex(x => CARDS[x].t === t && !(t === 'act' && ACTIONS[CARDS[x].k].tier === 'fire')), 1)[0]);
  fillMarket(S);
  S.turn = Math.floor(Math.random() * S.players.length);
  S.first = S.turn;
  log(S, `البداية من عند ${nm(S, S.turn)}`);
  startTurn(S); advance(S);
  return S;
}
function takeTop(S) {
  if (!S.deck.length) { S.deck = shuffle(S.discard); S.discard = []; }
  return S.deck.length ? S.deck.pop() : null;
}
function draw(S, P, n = 1) { while (n-- > 0) { const c = takeTop(S); if (c != null) P.hand.push(c); } }
// السحب بالاختيار: تشوف أكثر مما تاخذ، والباقي ينزل آخر الشدّة
function offer(S, p, keep, extra = 2) {
  const cards = []; for (let i = 0; i < keep + extra; i++) { const c = takeTop(S); if (c != null) cards.push(c); }
  if (cards.length <= keep) S.players[p].hand.push(...cards); else S.draft = { by: p, cards, n: keep };
}
function fillMarket(S) { while (S.market.length < 3) { const c = takeTop(S); if (c == null) break; S.market.push(c); } }

function startTurn(S) {
  const p = S.turn, P = S.players[p];
  S.turns++;
  if (S.claim === p) {
    if (sideHayba(S, p) >= S.target && !sideDebt(S, p)) {
      S.phase = 'over'; S.winner = side(S, p);
      log(S, `محد كدر يوقفه! الفوز لـ${S.teams ? 'فريق ' : ''}${S.players.filter((_, i) => side(S, i) === S.winner).map(x => x.name).join(' و')}`, { win: 1 });
      return;
    }
    S.claim = null;
  }
  S.energy = S.event === 'jam' ? 2 : 3;
  if (P.blocked) { S.energy = 1; P.blocked = false; }
  S.gifted = false; S.phase = 'play'; P.guard = {};
  const full = cityList(P).filter(c => isFull(P, c)).length;
  if (full) earn(S, p, full * 3);
  let n = P.hand.length ? 2 : 4;
  if (S.event === 'power') n++;
  const top = Math.max(...S.players.map((_, i) => sideHayba(S, i)));
  if (top - sideHayba(S, p) >= 4) { n++; log(S, `${P.name} متأخر، ياخذ ورقة زيادة`, { by: p }); }
  offer(S, p, n);
}
function nextTurn(S) {
  const p = S.turn;
  if (S.again) { S.again = false; S.claim = S.claim === p ? null : S.claim; log(S, `دور ثاني لـ${nm(S, p)}`, { by: p }); return startTurn(S); }
  if (S.claim == null && sideHayba(S, p) >= S.target && !sideDebt(S, p)) {
    S.claim = p; log(S, `${nm(S, p)} كمّل النقاط! عدكم دورة وحدة توقفوه`, { claim: 1, by: p });
  }
  S.turn = (p + 1) % S.players.length;
  if (S.turn === S.first) {
    S.round++; S.event = null;
    if (S.market.length) S.discard.push(S.market.shift());
    fillMarket(S);
    if (S.events && S.round >= 3 && S.round % 2) {
      const ks = Object.keys(EVENTS); S.event = ks[Math.floor(Math.random() * ks.length)];
      log(S, `خبر: ${EVENTS[S.event].n}. ${EVENTS[S.event].d}`, { ev: S.event });
      if (S.event === 'salary') S.players.forEach((_, i) => earn(S, i, 10));
    }
  }
  startTurn(S);
}

// ===== الفلوس والديون =====
function settle(S) {
  for (let go = true; go;) {
    go = false;
    S.players.forEach((P, i) => {
      for (const k of Object.keys(P.debt)) {
        const x = Math.min(P.cash, P.debt[k]);
        if (x > 0) { P.cash -= x; S.players[k].cash += x; P.debt[k] -= x; go = true; log(S, `تسديد دين: ${money(x)} من ${P.name} إلى ${nm(S, k)}`); }
        if (P.debt[k] <= 0) delete P.debt[k];
      }
    });
  }
}
function earn(S, p, n) { S.players[p].cash += n; settle(S); }
function pay(S, from, to, n) {
  const P = S.players[from], x = Math.min(P.cash, n), rest = n - x;
  P.cash -= x; S.players[to].cash += x;
  let t = `${P.name} دفع ${money(x)} إلى ${nm(S, to)}`;
  if (rest) { P.debt[to] = (P.debt[to] || 0) + rest; t = `${x ? `دفعة ${money(x)} و` : ''}${money(rest)} دين على ${P.name} لحساب ${nm(S, to)}`; }
  log(S, t, { pay: 1 });
  // دين متبادل ينطرح من بعضه
  const back = S.players[to].debt[from];
  if (back && P.debt[to]) { const m = Math.min(back, P.debt[to]); S.players[to].debt[from] -= m; P.debt[to] -= m; if (!S.players[to].debt[from]) delete S.players[to].debt[from]; if (!P.debt[to]) delete P.debt[to]; }
  settle(S);
  if ((P.debt[to] || 0) >= SEIZE_AT && P.props.length) S.seize.push({ by: to, from });
}

// ===== الأملاك =====
function fixUps(S) { for (const P of S.players) for (const c of Object.keys(P.up)) if (!isFull(P, c)) { S.discard.push(P.up[c] - 1); delete P.up[c]; } }
function moveProp(S, from, to, id) {
  const A = S.players[from], i = A.props.findIndex(x => x.c === id);
  if (i < 0) return false;
  S.players[to].props.push(A.props.splice(i, 1)[0]);
  return true;
}
function bestLoose(P) { return loose(P).sort((a, b) => inCity(P, b.city).length - inCity(P, a.city).length || CARDS[b.c].v - CARDS[a.c].v)[0]; }

// ===== تنفيذ الضربات =====
const MONEY_ATK = new Set(['season', 'eidiya', 'gen', 'khawa', 'rich']);
export const isMoneyAtk = k => MONEY_ATK.has(k);
function dropTwo(S, p) { const H = S.players[p].hand, n = Math.min(2, H.length); for (let i = 0; i < n; i++) S.discard.push(H.splice(Math.floor(Math.random() * H.length), 1)[0]); log(S, `${nm(S, p)} خسر ${n === 2 ? 'ورقتين' : n ? 'ورقة' : 'ولا ورقة'}`); }
function resolve(S, a) {
  const T = S.players[a.target], B = S.players[a.by];
  if (MONEY_ATK.has(a.k)) return a.amt ? pay(S, a.target, a.by, a.amt) : log(S, `ما طلع شي على ${T.name}`);
  if (a.k === 'steal' || a.k === 'seize') {
    if (a.k === 'steal' && !loose(T).some(x => x.c === a.take)) return log(S, 'الأرض مو بمكانها');
    if (moveProp(S, a.target, a.by, a.take)) { if (a.k === 'seize') delete T.debt[a.by]; log(S, `${CARDS[a.take].n} انتقلت من ${T.name} إلى ${B.name}`); }
  } else if (a.k === 'swap') {
    if (!loose(T).some(x => x.c === a.take) || !loose(B).some(x => x.c === a.give)) return log(S, 'التبديل ما صار');
    moveProp(S, a.target, a.by, a.take); moveProp(S, a.by, a.target, a.give);
    log(S, `تبديل: ${CARDS[a.give].n} مقابل ${CARDS[a.take].n}`);
  } else if (a.k === 'spy') { if (T.hand.length) S.pick = { by: a.by, from: a.target }; else log(S, `إيد ${T.name} فارغة`); }
  else if (a.k === 'block' || a.k === 'curfew') { T.blocked = true; log(S, `${T.name} عنده حركة وحدة بس بدوره الجاي`); }
  else if (a.k === 'drop') dropTwo(S, a.target);
  else if (a.k === 'equal') { const sum = T.cash + B.cash; B.cash = Math.floor(sum / 2); T.cash = sum - B.cash; log(S, `صار عند ${B.name} و${T.name} ${money(B.cash)} لكل واحد`, { pay: 1 }); settle(S); }
  else if (a.k === 'kick') { const i = T.props.findIndex(x => x.c === a.take); if (i >= 0) { T.props.splice(i, 1); T.hand.push(a.take); log(S, `${CARDS[a.take].n} رجعت لإيد ${T.name}`); } }
  else if (a.k === 'force') { if (B.cash < 25) return log(S, 'الفلوس ما تكفي للشراء'); B.cash -= 25; T.cash += 25; moveProp(S, a.target, a.by, a.take); log(S, `${CARDS[a.take].n} صارت لـ${B.name} مقابل 25 ألف`, { pay: 1 }); settle(S); }
  else if (a.k === 'hands') { [T.hand, B.hand] = [B.hand, T.hand]; log(S, `تبدلت الإيدين بين ${B.name} و${T.name}`); }
  else if (a.k === 'coup') {
    const mine = inCity(B, a.city), th = inCity(T, a.city2);
    if (!mine.length || !th.length) return log(S, 'تبديل المدن ما صار');
    const u1 = B.up[a.city], u2 = T.up[a.city2]; delete B.up[a.city]; delete T.up[a.city2]; delete B.guard[a.city];
    B.props = B.props.filter(x => !mine.includes(x)).concat(th); T.props = T.props.filter(x => !th.includes(x)).concat(mine);
    const put = (P, c, u) => { if (!u) return; if (P.up[c]) S.discard.push(u - 1); else P.up[c] = u; };
    put(T, a.city, u1); put(B, a.city2, u2);
    log(S, `تبديل مدن! ${CITIES[a.city2].n} صارت عند ${B.name}، و${CITIES[a.city].n} عند ${T.name}`);
  }
}
function reactEffect(S, a, r) {
  const me = r.by, R = S.players[me], B = S.players[a.by];
  if (r.k === 'absorb') { if (rm(S.discard, a.card)) R.hand.push(a.card); }
  else if (r.k === 'hole') pay(S, a.by, me, 15);
  else if (r.k === 'comp') { resolve(S, a); draw(S, R, 3); }
  else if (r.k === 'stop') { S.energy = 0; S.ending = true; S.again = false; log(S, `دور ${B.name} انتهى`); }
  else if (r.k === 'kafeel') { if (MONEY_ATK.has(a.k) && r.to != null) { log(S, `لازم يدفع هسه ${nm(S, r.to)}`); S.queue.unshift({ ...a, target: r.to }); } }
  else if (r.k === 'flip') {
    if (MONEY_ATK.has(a.k)) { if (a.amt) pay(S, a.by, a.target, a.amt); }
    else if (a.k === 'steal' || a.k === 'seize') { const x = bestLoose(B); if (x) { moveProp(S, a.by, a.target, x.c); log(S, `${CARDS[x.c].n} انتقلت من ${B.name} إلى ${nm(S, a.target)}`); } }
    else if (a.k === 'drop') dropTwo(S, a.by);
    else if (a.k === 'block' || a.k === 'curfew') { B.blocked = true; log(S, `${B.name} عنده حركة وحدة بس بدوره الجاي`); }
    else if (a.k === 'spy') { if (B.hand.length) S.pick = { by: a.target, from: a.by }; }
  }
}
export function responders(S, a, mode) {
  if (mode === 'counter') return S.players[a.by].stash.length ? [a.by] : [];
  return [a.target, ...mates(S, a.target)].filter(i => S.players[i].stash.length);
}
function openReact(S, a, mode, r) {
  const who = responders(S, a, mode);
  if (!who.length) return false;
  S.react = { a, mode, r, wait: who }; return true;
}
function advance(S) {
  for (let guard = 0; guard < 200; guard++) {
    fixUps(S);
    if (S.claim != null && (sideHayba(S, S.claim) < S.target || sideDebt(S, S.claim))) { log(S, `توقف ${nm(S, S.claim)}! اللعبة تكمل`, { broke: 1 }); S.claim = null; }
    if (S.phase === 'over') return;
    if (S.react) { S.phase = 'react'; return; }
    S.seize = S.seize.filter(z => (S.players[z.from].debt[z.by] || 0) >= SEIZE_AT && S.players[z.from].props.length);
    if (S.seize.length) { S.phase = 'seize'; return; }
    if (S.pick) { if (S.players[S.pick.from].hand.length) { S.phase = 'pick'; return; } S.pick = null; }
    if (S.draft && !S.ending) { S.phase = 'draft'; return; }
    if (S.queue.length) { const a = S.queue.shift(); if (!openReact(S, a, 'react', null)) resolve(S, a); continue; }
    if (S.ending) {
      if (S.players[S.turn].hand.length > HAND_MAX) { S.phase = 'discard'; return; }
      S.ending = false; nextTurn(S); continue;
    }
    S.phase = 'play'; return;
  }
}

// من لازم يتصرف هسه؟
export function actors(S) {
  if (S.phase === 'over') return [];
  if (S.phase === 'react') return S.react.wait;
  if (S.phase === 'seize') return [S.seize[0].by];
  if (S.phase === 'pick') return [S.pick.by];
  return [S.turn];
}

// هل الورقة تنلعب هسه؟ يرجع سبب المنع أو null
export function blockedWhy(S, p, id) {
  const c = CARDS[id], P = S.players[p];
  if (c.t === 'prop') return null;
  if (c.t === 'money') return null;
  if (c.t === 'trap') return 'هاي ورقة دفاع، اخفيها حتى تشتغل';
  const F = foes(S, p).map(i => S.players[i]), k = c.k;
  if (S.event === 'dust' && ['steal', 'swap', 'coup', 'force', 'kick', 'rotate', 'seize'].includes(k)) return 'عاصفة ترابية، ممنوعة هاي الدورة';
  if (S.event === 'power' && k === 'gen') return 'الوطنية إجت، ماكو فاتورة مولّدة';
  if (['kick', 'force'].includes(k) && !F.some(x => open(x).length)) return 'ماكو أرض تكدر تاخذها';
  if (k === 'force' && P.cash < 25) return 'تحتاج 25 ألف';
  if (k === 'rich' && !F.some(x => x.cash > 1)) return 'كل الخصوم بلا فلوس';
  if (k === 'equal' && !F.some(x => x.cash > P.cash + 1)) return 'ماكو خصم عنده فلوس أكثر منك';
  if (k === 'drop' && !F.some(x => x.hand.length)) return 'كل الإيدين فارغة';
  if (['grant', 'guard'].includes(k) && !P.props.length) return 'ما عندك ولا أرض بعد';
  if (k === 'market' && !S.market.length) return 'السوق فارغ';
  if (k === 'recycle' && !S.discard.length) return 'ماكو أوراق مرمية';
  if (k === 'season' && !P.props.length) return 'ما عندك ولا أرض بعد';
  if (k === 'gen' && !F.some(x => x.props.length)) return 'ماكو خصم عنده أراضي';
  if (k === 'mudheef' && !cityList(P).some(x => isFull(P, x) && !P.up[x])) return 'تحتاج مدينة كاملة بلا مضيف';
  if (k === 'steal' && !F.some(x => loose(x).length)) return 'ماكو أرض تنخطف هسه';
  if (k === 'swap' && (!loose(P).length || !F.some(x => loose(x).length))) return 'تحتاج أرض من مدينة ناقصة عندك وعند خصم';
  if (k === 'spy' && !F.some(x => x.hand.length)) return 'كل الإيدين فارغة';
  if (k === 'expose' && !F.some(x => x.stash.length)) return 'محد عنده أوراق مخفية';
  if (k === 'seize' && !F.some(x => (x.debt[p] || 0) >= 10 && open(x).length)) return 'محد عليه دين إلك 10 آلاف أو أكثر';
  if (k === 'coup' && (!P.props.length || !F.some(x => open(x).length))) return 'لازم عندك مدينة وعند الخصم مدينة';
  if (k === 'amnesty' && !debtOf(P)) return 'ما عليك ديون';
  if (k === 'rotate' && !S.players.some(x => loose(x).length)) return 'ماكو أراضي تتحرك';
  return null;
}
export function validTargets(S, p, k) {
  return foes(S, p).filter(i => { const x = S.players[i];
    return k === 'steal' || k === 'swap' ? loose(x).length : k === 'gen' ? x.props.length : ['coup', 'kick', 'force'].includes(k) ? open(x).length : k === 'equal' ? x.cash > S.players[p].cash + 1 : k === 'spy' || k === 'drop' ? x.hand.length : k === 'expose' ? x.stash.length : k === 'seize' ? (x.debt[p] || 0) >= 10 && open(x).length : true; });
}

// ===== الحركة الوحيدة اللي تغير الحالة. ترجع نص خطأ أو null =====
export function act(S, p, m) {
  const err = step(S, p, m);
  if (!err) advance(S);
  return err;
}
function step(S, p, m) {
  const P = S.players[p];
  if (!P || !m || !actors(S).includes(p)) return 'مو دورك هسه';
  const no = 'حركة ما تصير';
  if (S.phase === 'react') {
    const R = S.react;
    if (m.t === 'pass') {
      R.wait = R.wait.filter(x => x !== p);
      if (R.wait.length) return null;
      S.react = null;
      if (R.mode === 'react') resolve(S, R.a); else reactEffect(S, R.a, R.r);
      return null;
    }
    if (m.t !== 'react' || !P.stash.includes(m.card)) return no;
    const c = CARDS[m.card];
    if (c.t !== 'trap') return 'هاي مو ورقة دفاع';
    if (R.mode === 'counter') {
      if (c.k !== 'no') return 'بس «إلغاء الضربة» تنفع هنا';
      rm(P.stash, m.card); S.discard.push(m.card); S.react = null;
      log(S, `${P.name} لغى الدفاع!`, { by: p, card: m.card });
      if (!openReact(S, R.a, 'react', null)) resolve(S, R.a);
      return null;
    }
    const others = S.players.map((_, i) => i).filter(i => i !== R.a.by && i !== R.a.target && side(S, i) !== side(S, p));
    let to = null;
    if (c.k === 'kafeel' && MONEY_ATK.has(R.a.k) && others.length) { if (!others.includes(m.to)) return 'اختار منو يدفع'; to = m.to; }
    rm(P.stash, m.card); S.discard.push(m.card); S.react = null;
    const r = { k: c.k, by: p, to };
    log(S, `${P.name} دافع: ${c.n}`, { by: p, card: m.card });
    if (!openReact(S, R.a, 'counter', r)) reactEffect(S, R.a, r);
    return null;
  }
  if (S.phase === 'seize') {
    const z = S.seize[0];
    if (m.t !== 'seize' || !S.players[z.from].props.some(x => x.c === m.card)) return no;
    S.seize.shift(); moveProp(S, z.from, z.by, m.card); delete S.players[z.from].debt[z.by];
    log(S, `${CARDS[m.card].n} صارت لـ${P.name} بدل الدين`, { by: p, card: m.card });
    return null;
  }
  if (S.phase === 'pick') {
    const F = S.players[S.pick.from];
    if (m.t !== 'pick' || !rm(F.hand, m.card)) return no;
    P.hand.push(m.card); S.pick = null; log(S, `ورقة من إيد ${F.name} صارت عند ${P.name}`);
    return null;
  }
  if (S.phase === 'draft') {
    const D = S.draft, c = m.cards;
    if (m.t !== 'draft' || !Array.isArray(c) || c.length !== D.n || new Set(c).size !== c.length || !c.every(x => D.cards.includes(x))) return no;
    P.hand.push(...c); S.deck.unshift(...D.cards.filter(x => !c.includes(x))); S.draft = null; return null;
  }
  if (S.phase === 'discard') {
    if (m.t !== 'discard' || !P.hand.includes(m.card)) return no;
    rm(P.hand, m.card); S.discard.push(m.card); return null;
  }
  // ---- دور عادي ----
  if (m.t === 'end') { S.ending = true; return null; }
  if (m.t === 'move') {
    const x = P.props.find(y => y.c === m.card);
    if (!x || !CARDS[m.card].wild || !CARDS[m.card].cities.includes(m.city)) return no;
    x.city = m.city; return null;
  }
  if (m.t === 'unstash') { if (!rm(P.stash, m.card)) return no; P.hand.push(m.card); return null; }
  if (m.t === 'buy') {
    if (!S.market.includes(m.card)) return 'راحت، انباعت';
    const pr = priceOf(S, m.card);
    if (P.cash < pr) return `تحتاج ${money(pr)}`;
    if (S.energy < 1) return 'خلصت حركاتك';
    P.cash -= pr; S.energy--; rm(S.market, m.card); P.hand.push(m.card); fillMarket(S);
    log(S, `شراء من السوق: ${CARDS[m.card].n} لـ${P.name}`, { by: p, card: m.card }); return null;
  }
  if (!P.hand.includes(m.card)) return no;
  const c = CARDS[m.card];
  if (m.t === 'gift') {
    if (!S.teams || S.gifted || !mates(S, p).includes(m.to)) return no;
    if (S.energy < 1) return 'خلصت حركاتك';
    S.energy--; S.gifted = true; rm(P.hand, m.card); S.players[m.to].hand.push(m.card);
    log(S, `هدية: ورقة من ${P.name} إلى ${nm(S, m.to)}`, { by: p }); return null;
  }
  if (m.t === 'sell') {
    if (S.energy < 1) return 'خلصت حركاتك';
    S.energy--; rm(P.hand, m.card); S.discard.push(m.card); log(S, `${money(c.v)} لـ${P.name}`, { by: p }); earn(S, p, c.v); return null;
  }
  if (m.t === 'stash') {
    if (S.energy < 1) return 'خلصت حركاتك';
    if (P.stash.length >= STASH_MAX) return 'مكان الأوراق المخفية متروس';
    S.energy--; rm(P.hand, m.card); P.stash.push(m.card); log(S, `${P.name} خفى ورقة`, { by: p, hid: 1 }); return null;
  }
  if (m.t !== 'play') return no;
  if (c.t === 'money') return step(S, p, { ...m, t: 'sell' });
  if (c.t === 'prop') {
    if (S.energy < 1) return 'خلصت حركاتك';
    const city = c.wild ? m.city : c.cities[0];
    if (!c.cities.includes(city)) return no;
    S.energy--; rm(P.hand, m.card); P.props.push({ c: m.card, city });
    log(S, `${c.wild ? c.n + ' على ' + CITIES[city].n : c.n + '، ' + CITIES[city].n} لـ${P.name}`, { by: p, card: m.card });
    return null;
  }
  const why = blockedWhy(S, p, m.card); if (why) return why;
  const cost = costOf(m.card); if (S.energy < cost) return `تحتاج ${cost} حركات`;
  const k = c.k, A = ACTIONS[k], F = foes(S, p), T = S.players[m.target];
  if ((A.need.includes('foe') || A.need.includes('debtor')) && !validTargets(S, p, k).includes(m.target)) return 'اختار خصم';
  if (k === 'season' && !cityList(P).includes(m.city)) return no;
  if (k === 'mudheef' && (!CITIES[m.city] || !isFull(P, m.city) || P.up[m.city])) return no;
  if (k === 'steal' || k === 'swap') { if (!loose(T).some(x => x.c === m.take)) return no; }
  if (k === 'swap' && !loose(P).some(x => x.c === m.give)) return no;
  if (['seize', 'kick', 'force'].includes(k) && !open(T).some(x => x.c === m.take)) return no;
  if (k === 'guard' && !cityList(P).includes(m.city)) return no;
  if (k === 'market' && !S.market.includes(m.pick)) return no;
  if (k === 'recycle' && !junk(S).includes(m.pick)) return no;
  if (k === 'coup' && (!cityList(P).includes(m.city) || !cityList(T).includes(m.city2) || guarded(T, m.city2))) return no;
  S.energy -= cost; rm(P.hand, m.card);
  if (k === 'recycle') { rm(S.discard, m.pick); P.hand.push(m.pick); }
  if (k !== 'mudheef') S.discard.push(m.card);
  log(S, `${A.n} من ${P.name}${T && (A.need.includes('foe') || A.need.includes('debtor')) ? ' على ' + T.name : ''}`, { by: p, card: m.card });
  const hit = (target, amt) => S.queue.push({ k, by: p, target, amt, card: m.card, take: m.take, give: m.give, city: m.city, city2: m.city2 });
  if (k === 'season') { const f = feeOf(P, m.city) * (S.event === 'season' ? 2 : 1); F.forEach(i => hit(i, f)); }
  else if (k === 'eidiya') F.forEach(i => hit(i, 6));
  else if (k === 'gen') hit(m.target, Math.min(24, T.props.length * 4));
  else if (k === 'khawa') hit(m.target, 20);
  else if (k === 'rich') { const r = richest(S, p); hit(r, Math.floor(S.players[r].cash / 2)); }
  else if (k === 'curfew') F.forEach(i => hit(i));
  else if (k === 'energy') S.energy += 2;
  else if (k === 'grant') earn(S, p, cityList(P).length * 6);
  else if (k === 'guard') P.guard[m.city] = 1;
  else if (k === 'market') { rm(S.market, m.pick); P.hand.push(m.pick); fillMarket(S); log(S, `${CARDS[m.pick].n} من السوق لـ${P.name}`); }
  else if (k === 'recycle') log(S, `${CARDS[m.pick].n} رجعت لإيد ${P.name}`);
  else if (k === 'again') S.again = true;
  else if (k === 'tea') offer(S, p, 3);
  else if (k === 'amnesty') { P.debt = {}; earn(S, p, 5); }
  else if (k === 'mudheef') P.up[m.city] = m.card + 1;
  else if (k === 'expose') { log(S, `انكشف: ${T.stash.map(x => CARDS[x].n).join(' و')}`); S.discard.push(...T.stash); T.stash = []; }
  else if (k === 'rotate') {
    const best = S.players.map(bestLoose), n = S.players.length;
    best.forEach((x, i) => x && moveProp(S, i, (i + 1) % n, x.c));
    log(S, 'الأراضي انتقلت للجيران');
  } else hit(m.target);
  return null;
}

// ===== لاعب آلي =====
const pickMax = (a, f) => a.reduce((b, x) => b == null || f(x) > f(b) ? x : b, null);
export function bot(S, p) {
  const P = S.players[p], R = Math.random;
  if (S.phase === 'react') {
    const { a, mode } = S.react, traps = P.stash.filter(x => CARDS[x].t === 'trap');
    if (mode === 'counter') { const c = traps.find(x => CARDS[x].k === 'no'); return c != null ? { t: 'react', card: c } : { t: 'pass' }; }
    if (!traps.length || (isMoneyAtk(a.k) && a.amt < 9 && R() < .8)) return { t: 'pass' };
    const order = isMoneyAtk(a.k) ? ['flip', 'kafeel', 'hole', 'stop', 'absorb', 'no', 'comp'] : ['stop', 'flip', 'hole', 'absorb', 'no', 'kafeel', 'comp'];
    const card = traps.sort((x, y) => order.indexOf(CARDS[x].k) - order.indexOf(CARDS[y].k))[0];
    const others = S.players.map((_, i) => i).filter(i => i !== a.by && i !== a.target && side(S, i) !== side(S, p));
    return { t: 'react', card, to: others[Math.floor(R() * others.length)] };
  }
  const worth = (X, x) => { const n = inCity(X, x.city).length, s = CITIES[x.city].size; return (n >= s ? 20 : 0) + n * 3 + CARDS[x.c].v / 10; };
  const gain = (id, city) => { const n = inCity(P, city).length, s = CITIES[city].size; return n >= s ? -5 : n + 1 === s ? 40 + CITIES[city].hay * 3 : 8 + n * 5 - s; };
  const bestCity = id => pickMax(CARDS[id].cities, c => gain(id, c));
  if (S.phase === 'seize') { const X = S.players[S.seize[0].from]; return { t: 'seize', card: pickMax(X.props, x => worth(X, x) + gain(x.c, x.city) / 4).c }; }
  const cv = id => { const c = CARDS[id]; return c.t === 'prop' ? 20 + gain(id, bestCity(id)) : c.t === 'trap' ? 18 : c.t === 'money' ? c.v / 2 : ACTIONS[c.k].v * 2; };
  if (S.phase === 'pick') return { t: 'pick', card: pickMax(S.players[S.pick.from].hand, cv) };
  if (S.phase === 'draft') return { t: 'draft', cards: [...S.draft.cards].sort((a, b) => cv(b) - cv(a)).slice(0, S.draft.n) };
  if (S.phase === 'discard') return { t: 'discard', card: pickMax(P.hand, x => -cv(x)) };
  // رتب الطابوات: إذا نقلة وحدة تكمل مدينة
  for (const x of P.props) if (CARDS[x.c].wild && !isFull(P, x.city)) for (const c of CARDS[x.c].cities)
    if (c !== x.city && inCity(P, c).length === CITIES[c].size - 1) return { t: 'move', card: x.c, city: c };
  const danger = i => sideHayba(S, i) * 4 + (S.claim != null && side(S, S.claim) === side(S, i) ? 60 : 0) + S.players[i].cash / 10;
  const opt = [{ s: 0, m: { t: 'end' } }], add = (s, m) => opt.push({ s: s + R() * 4, m });
  for (const id of P.hand) {
    const c = CARDS[id];
    if (S.energy < 1) break;
    if (c.t === 'prop') { const city = bestCity(id); add(gain(id, city) < 0 ? 4 : 22 + gain(id, city), gain(id, city) < 0 ? { t: 'sell', card: id } : { t: 'play', card: id, city }); continue; }
    if (c.t === 'money') { add(8 + c.v / 2 + (debtOf(P) ? 12 : 0), { t: 'sell', card: id }); continue; }
    if (P.hand.length > 6) add(5, { t: 'sell', card: id });
    if (c.t === 'trap') { if (P.stash.length < STASH_MAX) add(19 + sideHayba(S, p) * 2, { t: 'stash', card: id }); continue; }
    if (S.energy < costOf(id) || blockedWhy(S, p, id)) continue;
    const ts = validTargets(S, p, c.k), t = ts.length ? pickMax(ts, danger) : null, d = t != null ? danger(t) : 0, m = { t: 'play', card: id, target: t };
    switch (c.k) {
      case 'season': { const city = pickMax(cityList(P), x => feeOf(P, x)); add(4 + feeOf(P, city) * 1.2 + (S.claim != null ? 15 : 0), { ...m, target: undefined, city }); break; }
      case 'tea': add(26, m); break;
      case 'energy': if (P.hand.length > 2) add(27, m); break;
      case 'grant': add(cityList(P).length * 5, m); break;
      case 'guard': { const full = cityList(P).filter(x => isFull(P, x)); if (full.length) add(14 + sideHayba(S, p) * 2, { ...m, city: pickMax(full, x => CITIES[x].hay) }); break; }
      case 'market': add(17, { ...m, pick: pickMax(S.market, cv) }); break;
      case 'recycle': add(16, { ...m, pick: pickMax(junk(S), cv) }); break;
      case 'drop': add(7 + d / 4, m); break;
      case 'rich': add(Math.max(...foes(S, p).map(i => S.players[i].cash)) * .5, m); break;
      case 'equal': { const b = pickMax(ts, i => S.players[i].cash); add((S.players[b].cash - P.cash) * .5, { ...m, target: b }); break; }
      case 'kick': case 'force': { const all = ts.flatMap(i => open(S.players[i]).map(x => ({ i, x }))), f = o => (isFull(S.players[o.i], o.x.city) ? 25 : 0) + danger(o.i) + (c.k === 'force' ? gain(o.x.c, o.x.city) : 0), b = pickMax(all, f); if (f(b) > 25) add(f(b) * .7, { ...m, target: b.i, take: b.x.c }); break; }
      case 'again': add(24, m); break;
      case 'curfew': add(14 + d / 3, m); break;
      case 'eidiya': add(8 + foes(S, p).length * 2, m); break;
      case 'gen': add(S.players[t].props.length * 4 + d / 4, m); break;
      case 'khawa': add(17 + d / 3, m); break;
      case 'mudheef': add(30, { ...m, city: cityList(P).find(x => isFull(P, x) && !P.up[x]) }); break;
      case 'amnesty': add(debtOf(P) * 1.5 + 5, m); break;
      case 'expose': add(8 + d / 4, m); break;
      case 'spy': add(12 + S.players[t].hand.length, m); break;
      case 'block': add(8 + d / 3, m); break;
      case 'steal': case 'swap': {
        const all = ts.flatMap(i => loose(S.players[i]).map(x => ({ i, x }))), b = pickMax(all, o => gain(o.x.c, o.x.city));
        const g = gain(b.x.c, b.x.city), mm = { ...m, target: b.i, take: b.x.c };
        if (c.k === 'steal') add(12 + g, mm);
        else { const give = pickMax(loose(P).filter(y => y.city !== b.x.city), y => -worth(P, y)); if (give && g >= 13) add(g + 5, { ...mm, give: give.c }); }
        break;
      }
      case 'seize': { const X = S.players[t]; add(40 + d / 2, { ...m, take: pickMax(open(X), x => worth(X, x)).c }); break; }
      case 'coup': {
        const mine = pickMax(cityList(P), x => -(isFull(P, x) ? 50 : 0) - inCity(P, x).length);
        const all = ts.flatMap(i => cityList(S.players[i]).filter(x => isFull(S.players[i], x) && !guarded(S.players[i], x)).map(x => ({ i, x })));
        if (all.length && !isFull(P, mine)) { const b = pickMax(all, o => danger(o.i) + CITIES[o.x].hay * 5); add(45 + danger(b.i), { ...m, target: b.i, city: mine, city2: b.x }); }
        break;
      }
      case 'hands': if (P.hand.length <= 2) { const b = pickMax(ts, i => S.players[i].hand.length); if (S.players[b].hand.length >= 5) add(25, { ...m, target: b }); } break;
      case 'rotate': if (loose(P).length === 0) add(20, m); break;
    }
  }
  if (S.energy >= 1) for (const id of S.market) if (P.cash >= priceOf(S, id) && P.hand.length < HAND_MAX) {
    const c = CARDS[id]; if (c.t === 'money') { if (priceOf(S, id) < c.v) add(20, { t: 'buy', card: id }); continue; }
    add(c.t === 'prop' ? 6 + gain(id, bestCity(id)) : c.t === 'trap' ? 10 : 7, { t: 'buy', card: id });
  }
  return opt.sort((a, b) => b.s - a.s)[0].m;
}
