// شبكة «گوترة»: عميل MQTT صغير فوق WebSocket على كذا وسيط عام بنفس الوقت، وكل الرسائل مشفرة بمفتاح من كود الغرفة.
// واحد من الموبايلات يدير اللعبة، وإذا طلع يستلم غيره من آخر حالة محفوظة.
import { newGame, act, bot, actors, CARDS } from './engine.js';

const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const enc = new TextEncoder(), dec = new TextDecoder();
export const rid = (n = 10) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');

class Mqtt {
  constructor(url, topics, onMsg, onUp) { Object.assign(this, { url, topics, onMsg, onUp, up: false, dead: false, wait: 1000 }); this.open(); }
  open() {
    if (this.dead) return;
    let ws; try { ws = new WebSocket(this.url, 'mqtt'); } catch { return; }
    this.ws = ws; ws.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0);
    const kill = setTimeout(() => { if (!this.up) this.reset(); }, 30000);
    ws.onopen = () => { const id = this.str('gwt' + rid(12)); this.pkt(0x10, [...this.str('MQTT'), 4, 2, 0, 40, ...id]); };
    ws.onmessage = e => { this.last = Date.now(); const n = new Uint8Array(e.data), b = new Uint8Array(this.buf.length + n.length); b.set(this.buf); b.set(n, this.buf.length); this.buf = b; this.parse(); };
    ws.onclose = () => {
      if (this.ws !== ws) return;
      clearTimeout(kill); clearInterval(this.ping); const was = this.up; this.up = false; if (was) this.onUp();
      if (!this.dead) { this.timer = setTimeout(() => this.open(), this.wait); this.wait = Math.min(this.wait * 1.6, 6000); }
    };
  }
  str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  pkt(h, body) {
    if (this.ws?.readyState !== 1) return;
    const len = []; let l = body.length; do { let d = l % 128; l = Math.floor(l / 128); if (l) d |= 128; len.push(d); } while (l);
    const out = new Uint8Array(1 + len.length + body.length); out[0] = h; out.set(len, 1); out.set(body, 1 + len.length); this.ws.send(out);
  }
  parse() {
    for (;;) {
      const b = this.buf; if (b.length < 2) return;
      let len = 0, mul = 1, i = 1; for (;; i++) { if (i >= b.length) return; len += (b[i] & 127) * mul; mul *= 128; if (!(b[i] & 128)) { i++; break; } if (i > 4) return this.ws.close(); }
      if (b.length < i + len) return;
      const type = b[0] >> 4, qos = (b[0] >> 1) & 3, p = b.slice(i, i + len); this.buf = b.slice(i + len);
      if (type === 2) {
        if (p[1] !== 0) return this.ws.close();
        this.up = true; this.wait = 1000; this.pkt(0x82, [0, 1, ...this.topics.flatMap(t => [...this.str(t), 0])]);
        clearInterval(this.ping); this.ping = setInterval(() => this.probe(28000), 9000);
      } else if (type === 9) this.onUp();
      else if (type === 3) { const tl = (p[0] << 8) | p[1]; this.onMsg(dec.decode(p.slice(2, 2 + tl)), p.slice(2 + tl + (qos ? 2 : 0))); }
    }
  }
  // الاتصال ممكن يموت بصمت: إذا ما وصل أي شي نفتحه من جديد
  reset() { const ws = this.ws, f = ws?.onclose; if (!f) return; ws.onclose = ws.onmessage = ws.onopen = null; try { ws.close(); } catch {} f(); }
  probe(max) { if (!this.up) return; if (Date.now() - this.last > max) return this.reset(); this.pkt(0xC0, []); }
  wake() { if (!this.up) return this.kick(); const t = Date.now(); this.pkt(0xC0, []); setTimeout(() => { if (this.up && this.last < t) this.reset(); }, 6000); }
  // بالنت البطيء ما نكدس حالات قديمة، ندز الأخيرة بس
  state(topic, data) { this.next = [topic, data]; if (!this.wt) this.flush(); }
  flush() { this.wt = 0; if (!this.next || !this.up) return; if (this.ws.bufferedAmount > 6000) { this.wt = setTimeout(() => this.flush(), 300); return; } const [t, d] = this.next; this.next = null; this.pub(t, d, true); }
  pub(topic, data, retain) { if (this.up) { const t = this.str(topic), b = new Uint8Array(t.length + data.length); b.set(t); b.set(data, t.length); this.pkt(retain ? 0x31 : 0x30, b); } }
  kick() { if (!this.dead && !this.up && this.ws?.readyState !== 0) { clearTimeout(this.timer); this.wait = 1000; this.open(); } }
  close() { this.dead = true; clearTimeout(this.timer); clearTimeout(this.wt); clearInterval(this.ping); this.ws?.close(); }
}

// AWAY: نكتب «النت طافي». AUTO: بعدها بس يلعب الآلي مكانه. GRACE: سماح لحركة متأخرة بالطريق.
const HOST_GONE = 24000, AWAY = 30000, AUTO = 180000, GRACE = 4000, REACT_MS = 35000, PICK_MS = 45000;

// شكد تبقى البطاقة أو الخبر على الشاشة. الآليين ينتظرون نفس الوقت حتى تلحگون تقرون
export const showMs = l => l.ev || l.claim || l.broke ? 5000 : l.card == null ? 0 : ['prop', 'money'].includes(CARDS[l.card].t) ? 2000 : 3800;

export class Room {
  // cb: { state(R), status(bool), error(text), missing() }
  constructor(code, me, cb) {
    Object.assign(this, { code, me, cb, R: null, peers: {}, seenIds: new Set(), pend: new Map(), hostSeen: Date.now(), hold: 0, lastTick: Date.now(), chain: Promise.resolve() });
  }
  async start(create, local) {
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('guwtra-room-' + this.code)));
    const base = await crypto.subtle.importKey('raw', enc.encode('guwtra-key-' + this.code), 'PBKDF2', false, ['deriveKey']);
    this.key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: h, iterations: 60000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const t = 'guwtra1/' + [...h.slice(0, 12)].map(x => x.toString(16).padStart(2, '0')).join('') + '/';
    this.T = { s: t + 's', m: t + 'm' };
    if (create) this.R = { epoch: 1, ver: 1, host: this.me.id, leader: this.me.tv ? null : this.me.id, phase: 'lobby', opts: { teams: false, events: true, timer: 90 }, list: this.me.tv ? [] : [this.me], off: [], acks: [], left: 0, S: null };
    const urls = local ? [] : BROKERS;
    this.links = urls.map(u => new Mqtt(u, [this.T.s, this.T.m], (topic, d) => this.recv(d), () => this.linkChange()));
    this.iv = setInterval(() => this.tick(), 500);
    this.bv = setInterval(() => this.beat(), 4000);
    this.vis = () => { if (!document.hidden) { this.links.forEach(l => l.wake()); this.tick(); this.beat(); if (!this.isHost()) this.send({ t: 'sync' }); } };
    document.addEventListener('visibilitychange', this.vis); addEventListener('online', this.vis);
    this.born = Date.now();
    if (create) this.changed();
  }
  online() { return this.links?.some(l => l.up); }
  ready() { return !this.links?.length || this.online(); }
  linkChange() {
    const on = !!this.online(), back = on && !this.wasOn, now = Date.now(); this.wasOn = on; this.cb.status(on); if (!on) return;
    this.beat(); this.send({ t: 'sync' });
    if (!this.isHost()) { if (back) this.hostSeen = Math.max(this.hostSeen, now - HOST_GONE / 2); return; }
    // رجع نتي: أتأكد أول إذا غيري استلم الإدارة، وما أحسب وقت الانقطاع على اللاعبين
    if (back && this.R.S) { this.hold = now + 3000; if (this.due) this.due = Math.max(this.due, now + 25000); for (const p of this.R.list) if (this.peers[p.id]) this.peers[p.id] = now; }
    clearTimeout(this.pt); this.pt = setTimeout(() => { if (!this.stopped && this.isHost()) this.publish(); }, back && this.R.S ? 2500 : 200);
  }
  isHost() { return this.R?.host === this.me.id; }
  stop() { clearInterval(this.iv); clearInterval(this.bv); document.removeEventListener('visibilitychange', this.vis); removeEventListener('online', this.vis); this.links?.forEach(l => l.close()); this.stopped = true; }

  // ---- إرسال واستلام ----
  send(m, retain) {
    m.id ??= rid(8); m.from = this.me.id; this.seenIds.add(m.id);
    const raw = enc.encode(JSON.stringify(m));
    this.chain = this.chain.then(async () => {
      const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, raw));
      const out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12);
      this.links.forEach(l => retain ? l.state(this.T.s, out) : l.pub(this.T.m, out));
    }).catch(() => {});
  }
  async recv(d) {
    let m; try { m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, this.key, d.slice(12)))); } catch { return; }
    if (this.stopped || this.seenIds.has(m.id)) return;
    this.seenIds.add(m.id); if (this.seenIds.size > 600) this.seenIds = new Set([...this.seenIds].slice(-300));
    this.peers[m.from] = Date.now();
    if (m.t === 'state') return this.gotState(m.R, m.at);
    if (m.t === 'bye') { this.peers[m.from] = 0; if (m.from === this.R?.host) this.hostSeen = Date.now() - HOST_GONE; return; }
    if (m.t === 'beat') {
      if (this.R && m.from === this.R.host) this.hostSeen = Date.now();
      if (m.v && this.R && !this.isHost() && (m.v[0] > this.R.epoch || (m.v[0] === this.R.epoch && m.v[1] > this.R.ver))) this.send({ t: 'sync' });
      if (m.v && this.isHost() && m.v[0] > this.R.epoch) this.send({ t: 'sync' });
      return;
    }
    if (!this.isHost()) return;
    if (m.t === 'sync') return this.publish();
    if (m.t === 'do') this.handle(m.from, m.a, m.id);
  }
  gotState(R, at) {
    const C = this.R;
    if (C && (R.epoch < C.epoch || (R.epoch === C.epoch && (R.host !== C.host ? R.host > C.host : R.ver < C.ver)))) return;
    if (C && R.epoch === C.epoch && R.ver === C.ver && R.host === C.host) { this.hostSeen = Math.max(this.hostSeen, at > Date.now() - 8000 ? Date.now() : 0); return; }
    this.R = R; this.hostSeen = Date.now(); this.due = Date.now() + R.left; this.hold = 0;
    for (const [id, e] of R.acks) if (this.pend.has(id)) { this.pend.delete(id); if (e) this.cb.error(e); }
    this.cb.state(R);
  }
  publish() { if (this.R) { this.R.left = Math.max(0, (this.due || 0) - Date.now()); this.send({ t: 'state', R: this.R, at: Date.now() }, true); } }
  beat() { if (this.online()) this.send({ t: 'beat', v: this.R && [this.R.epoch, this.R.ver] }); }
  changed() {
    this.R.ver++; this.setClock(); const S = this.R.S, now = Date.now();
    if (S) { const seq = this.logSeq ?? S.seq; for (const l of S.log) if (l.i > seq) this.busy = Math.min(Math.max(this.busy || 0, now) + showMs(l), now + 11000); this.logSeq = S.seq; } else this.logSeq = 0;
    this.publish(); this.cb.state(this.R); }

  // ---- طلبات اللاعبين ----
  do(a) {
    if (this.isHost() && Date.now() > this.hold && this.ready()) { const e = this.handle(this.me.id, a); if (e) this.cb.error(e); return; }
    const id = rid(8); this.pend.set(id, { a, n: 0, at: Date.now() }); this.send({ t: 'do', a, id });
  }
  handle(from, a, id) {
    const R = this.R;
    if (id && R.acks.some(x => x[0] === id)) { this.publish(); return; }
    let e; try { e = this.apply(from, a); } catch (x) { console.error(x); e = 'حركة ما تصير'; }
    if (id) { R.acks.push([id, e || 0]); if (R.acks.length > 30) R.acks.shift(); }
    if (!e || id) this.changed();
    return e;
  }
  apply(from, a) {
    const R = this.R, i = R.list.findIndex(p => p.id === from), boss = from === R.leader || (from === R.host && i >= 0 && !this.alive(R.leader));
    if (a.t === 'join') {
      const p = { id: from, name: String(a.name || '').trim().slice(0, 14) || 'لاعب', ava: (a.ava | 0) % 8 };
      if (i >= 0) { Object.assign(R.list[i], p); if (R.S) { const x = R.S.players.find(y => y.id === from); if (x) Object.assign(x, { name: p.name, ava: p.ava }); } return null; }
      if (R.phase !== 'lobby') return 'اللعبة بادية، انتظر الجولة الجاية';
      if (R.list.length >= 6) return 'الغرفة متروسة، أعلى شي 6';
      R.list.push(p); if (!R.list.some(x => x.id === R.leader)) R.leader = from; return null;
    }
    if (a.t === 'claim') {
      const o = R.list.find(p => p.id === a.id && !p.ai);
      if (!R.S || i >= 0 || !o) return 'هذا المكان ما موجود';
      if (!o.bot && this.alive(o.id)) return 'هذا اللاعب بعده متصل';
      const x = R.S.players.find(y => y.id === o.id); o.id = x.id = from; o.bot = x.bot = false; if (R.leader === a.id) R.leader = from; R.off = R.off.filter(y => y !== a.id); return null;
    }
    if (a.t === 'game') {
      if (!R.S) return 'ماكو لعبة'; const s = R.S.players.findIndex(p => p.id === from); if (s < 0) return 'أنت مو باللعبة';
      const C = structuredClone(R.S), e = act(C, s, a.m); if (!e) R.S = C; return e;
    }
    if (a.t === 'leave') { if (i < 0) return null; if (R.phase === 'lobby') R.list.splice(i, 1); else { R.list[i].bot = true; const x = R.S.players.find(y => y.id === from); if (x) x.bot = true; } if (R.leader === from) R.leader = R.list.find(p => !p.bot)?.id || from; return null; }
    if (a.t === 'back') { if (i >= 0) R.list[i].bot = false; const x = R.S?.players.find(y => y.id === from); if (x) x.bot = false; return null; }
    if (!boss) return 'بس صاحب الغرفة يغير هذا';
    if (a.t === 'opts') { Object.assign(R.opts, a.o); return null; }
    if (a.t === 'bot') { if (R.phase !== 'lobby' || R.list.length >= 6) return 'الغرفة متروسة'; const names = ['أبو سمرة', 'حجي جاسم', 'أم سلام', 'حمودي', 'خالة بدرية', 'أبو الچاي'].filter(n => !R.list.some(p => p.name === n)); R.list.push({ id: 'bot' + rid(6), name: names[0] || 'آلي', ava: Math.floor(Math.random() * 8), bot: true, ai: true }); return null; }
    if (a.t === 'kick') { if (R.phase !== 'lobby' || a.id === from) return null; R.list = R.list.filter(p => p.id !== a.id); return null; }
    if (a.t === 'move') { const j = R.list.findIndex(p => p.id === a.id); if (j < 0) return null; const k = (j + 1) % R.list.length; [R.list[j], R.list[k]] = [R.list[k], R.list[j]]; return null; }
    if (a.t === 'start') {
      if (R.list.length < 2) return 'تحتاج لاعبين اثنين على الأقل';
      if (R.opts.teams && (R.list.length < 4 || R.list.length % 2)) return 'التيمات تحتاج 4 أو 6 لاعبين';
      R.S = newGame(R.list, R.opts); R.phase = 'game'; return null;
    }
    if (a.t === 'again') { R.S = null; R.phase = 'lobby'; R.list = R.list.filter(p => p.ai || !p.bot); return null; }
    return 'ما مفهوم';
  }

  // ---- إدارة الوقت والآليين ----
  bye() { if (this.online()) this.send({ t: 'bye' }); }
  alive(id) { return id === this.me.id || Date.now() - (this.peers[id] || 0) < AWAY; }
  sig() { const S = this.R.S; return S ? [S.turns, S.phase, S.phase === 'react' ? S.seq + '/' + S.react.wait : S.phase === 'play' ? '' : S.seq].join() : ''; }
  setClock() {
    const S = this.R.S; if (!S || S.phase === 'over') { this.due = 0; this.lastSig = ''; return; }
    const g = this.sig(); if (g === this.lastSig) return;
    const now = Date.now();
    if (S.phase === 'play') {
      if (this.lastTurn !== S.turns) this.turnLeft = this.R.opts.timer ? this.R.opts.timer * 1000 : 0;
      this.lastTurn = S.turns; this.due = this.turnLeft ? now + Math.max(this.turnLeft, 12000) : 0;
    } else {
      if (this.lastPhase === 'play' && this.due) this.turnLeft = this.due - now;
      this.due = now + (S.phase === 'react' ? REACT_MS : PICK_MS);
    }
    this.lastPhase = S.phase; this.lastSig = g; this.actAt = now + 900 + Math.random() * 700;
  }
  tick() {
    if (this.stopped) return;
    const now = Date.now(), gap = now - this.lastTick; this.lastTick = now;
    if (gap > 7000) { this.links.forEach(l => l.wake()); this.hold = now + 4000; this.hostSeen = now; if (this.online()) this.send({ t: 'sync' }); }
    for (const [id, x] of this.pend) if (now - x.at > 2500) { if (!this.ready()) { x.at = now; continue; } if (++x.n > 16) { this.pend.delete(id); this.cb.error('النت ضعيف، جرب مرة ثانية'); } else if (this.isHost()) { if (now < this.hold) { x.at = now; continue; } this.pend.delete(id); const e = this.handle(this.me.id, x.a); if (e) this.cb.error(e); } else { x.at = now; this.send({ t: 'do', a: x.a, id, re: rid(4) }); } }
    if (!this.R) { if (now - this.born > 14000 && !this.warned) { this.warned = true; this.cb.missing(this.online()); } return; }
    if (now < this.hold || !this.ready()) return;
    if (!this.isHost()) {
      const live = this.R.list.filter(p => !p.ai && p.id !== this.R.host && this.alive(p.id)).map(p => p.id), k = live.indexOf(this.me.id);
      if (this.online() && k >= 0 && now - this.hostSeen > HOST_GONE + k * 5000) {
        this.R = structuredClone(this.R); this.R.epoch++; this.R.host = this.me.id; this.lastSig = ''; this.lastTurn = this.R.S?.turns; this.turnLeft = this.R.opts.timer * 1000; this.changed();
      }
      return;
    }
    const off = this.R.list.filter(p => !p.ai && !this.alive(p.id)).map(p => p.id).filter(() => now - this.born > AWAY);
    if (off.join() !== this.R.off.join()) {
      // رجع والدور عليه؟ ننطيه وقت يكمل
      const S = this.R.S; if (S && S.phase !== 'over' && this.due && actors(S).some(p => this.R.off.includes(S.players[p].id) && !off.includes(S.players[p].id))) this.due = Math.max(this.due, now + 40000); this.R.off = off; this.changed(); }
    const S = this.R.S; if (!S || S.phase === 'over' || now < (this.actAt || 0)) return;
    for (const p of actors(S)) {
      const P = S.players[p], late = this.due && now > this.due + GRACE, gone = off.includes(P.id) && now - (this.peers[P.id] || this.born) > AUTO;
      if (!(P.bot || gone || late) || (!late && now < (this.busy || 0))) continue;
      const C = structuredClone(S); let m = late && !P.bot && !gone ? S.phase === 'play' ? { t: 'end' } : S.phase === 'react' ? { t: 'pass' } : bot(C, p) : bot(C, p);
      if (act(C, p, m)) { act(C, p, S.phase === 'react' ? { t: 'pass' } : { t: 'end' }); }
      this.R.S = C; this.actAt = now + 1500; this.changed(); this.actAt = Math.max(this.actAt, now + (C.phase === 'react' ? 900 : 1500)); return;
    }
  }
}
