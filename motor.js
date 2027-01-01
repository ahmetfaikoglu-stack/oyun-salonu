// Ortak motor. Her oyun OYUNLAR dizisine {id,ad,is,eklendi,hikaye,nasil[],tus,dokun,surukle?,kaydir?,dugme?,can?,kur(g),demo?(g,t)} ekler.
// kur(g) -> {adim(dt), ciz(c), ust?(c)}. Alan 600x600 birimdir; adim saniyede 60 kez çalışır.
// dokun: telefonda gösterilen kontrol yazısı. surukle: parmak iz sürer gibi çalışır, karakteri kapatmaz.
// uc: 3D oyun (uc.js). direksiyon: parmak kalkınca yön ortaya döner.
// cevir: sürükleme oyun.cevir(dx,dy) çağırır, kısa dokunuş seçer. oyun.bakis() doğruysa kaydırmalı oyun da geçici olarak böyle çalışır.
// kalici: skor seviyedir, cihazda saklanır ve oyun oradan devam eder (g.seviye()).
// kaydir: parmak kaydırma g.yon olarak gelir. dugme: alttaki düğmelerin adları; oyun.dugme(sıra) çağrılır.
const OYUNLAR = [];
let HUD = 1; // küçük ekranda göstergeleri büyütür
const TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const pick = a => a[Math.random() * a.length | 0];
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

// Çizim yardımcıları
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const oval = (c, x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill(); };
const poly = (c, pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
const rect = (c, x, y, w, h, col, r = 0) => { c.fillStyle = col; c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); };
const line = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
const text = (c, s, x, y, size, col, al = 'center') => { c.fillStyle = col; c.font = `800 ${size}px "Baloo 2",system-ui,sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
const bar = (c, s, f, col) => { c.save(); c.scale(HUD, HUD); c.font = '800 17px "Baloo 2",system-ui,sans-serif'; rect(c, 10, 10, 206 + (c.measureText(s).width || 0), 34, '#2a0a10b0', 17); rect(c, 16, 16, 180, 22, '#0009', 11); rect(c, 19, 19, Math.max(16, 174 * clamp(f, 0, 1)), 16, col, 8); text(c, s, 206, 28, 17, '#fff', 'left'); c.restore(); };
const star = (c, x, y, r, col, rot = 0) => poly(c, Array.from({ length: 10 }, (_, i) => { const a = rot + i * TAU / 10 - TAU / 4, q = i % 2 ? r * .48 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), col);

// 2D sahnelere derinlik: üstten yumuşak ışık, kenarlarda hafif gölge
const kenar = c => { let g = c.createRadialGradient(300, 270, 200, 300, 300, 440); g.addColorStop(0, '#0000'); g.addColorStop(1, '#14061e5c'); c.fillStyle = g; c.fillRect(-20, -20, 640, 640); g = c.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#ffffff1f'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(-20, -20, 640, 300); };

// Ses
const Ses = {
  on: true, ac: null,
  wake() { try { this.ac ??= new (window.AudioContext || window.webkitAudioContext)(); this.ac.resume(); } catch { } },
  play(f, d = .12, type = 'triangle', to = f, v = .12) {
    if (!this.on || !this.ac) return;
    const t = this.ac.currentTime, o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    if (!this.cikis) { // hafif oda yankısı
      const A = this.ac, n = A.sampleRate * .9 | 0, b = A.createBuffer(2, n, A.sampleRate), k = A.createConvolver(), y = A.createGain(), s = this.cikis = A.createDynamicsCompressor();
      for (let q = 0; q < 2; q++) { const v = b.getChannelData(q); for (let i = 0; i < n; i++) v[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2; } k.buffer = b; y.gain.value = .22; s.connect(A.destination); s.connect(k).connect(y).connect(A.destination);
    }
    const s = this.ac.createBiquadFilter(); s.type = 'lowpass'; s.frequency.value = type === 'square' || type === 'sawtooth' ? 1800 : 7000;
    o.connect(s).connect(g).connect(this.cikis); o.start(t); o.stop(t + d);
  }
};

class Tur {
  constructor(def, sessiz) {
    Object.assign(this, { def, sessiz, skor: 0, can: def.can || 0, bitti: null, t: 0, shake: 0, parca: [], yazi: [], banner: null,
      keys: {}, mode: 'ptr', ptr: { x: 300, y: 300, down: false }, hit: false });
    this.oyun = def.kur(this);
  }
  ses(...a) { if (!this.sessiz) Ses.play(...a); }
  get ax() { const k = this.keys; return (k.r ? 1 : 0) - (k.l ? 1 : 0); }
  get ay() { const k = this.keys; return (k.d ? 1 : 0) - (k.u ? 1 : 0); }
  get hold() { return !!this.keys.act || this.ptr.down; }
  seviye() { return this.sessiz ? 0 : this.def.oku?.() || 0; }
  // Listeden dokunulan ya da okla seçilip boşlukla onaylanan ögeyi verir
  sec(liste, r) {
    if (this.yon) {
      const d = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[this.yon], a = liste.includes(this.imlec) ? this.imlec : null; this.yon = null;
      if (!a) this.imlec = liste[0];
      else { let en = 1e9; for (const o of liste) { const x = o.x - a.x, y = o.y - a.y, i = x * d[0] + y * d[1], k = i + Math.abs(x * d[1] + y * d[0]) * 2.5; if (i > 8 && k < en) { en = k; this.imlec = o; } } }
    }
    if (!this.hit) return null;
    if (this.mode === 'key') return liste.includes(this.imlec) ? this.imlec : null;
    this.imlec = null; const o = liste.reduce((a, b) => dist(b, this.ptr) < dist(a, this.ptr) ? b : a); return dist(o, this.ptr) < r ? o : null;
  }
  // o nesnesini ok tuşlarıyla ya da imlece doğru yürütür
  takip(o, hiz, dt) {
    this.kahraman = o;
    let x = this.ax, y = this.ay;
    if (this.mode === 'ptr') { const dx = this.ptr.x - o.x, dy = this.ptr.y - o.y, d = Math.hypot(dx, dy), q = d < 3 ? 0 : Math.min(1, d / 40) / d; x = dx * q; y = dy * q; }
    else if (x && y) { x *= .707; y *= .707; }
    const k = 1 - Math.exp(-10 * dt);
    o.vx = (o.vx || 0) + (x * hiz - (o.vx || 0)) * k; o.vy = (o.vy || 0) + (y * hiz - (o.vy || 0)) * k;
    o.x = clamp(o.x + o.vx * dt, 18, 582); o.y = clamp(o.y + o.vy * dt, 18, 582);
  }
  // Dokunmatik sürükleme: hedef parmakla birlikte kayar, karakterden en çok 80 birim uzaklaşır
  surukle(dx, dy) {
    const o = this.kahraman; if (!o) return;
    if (this.mode !== 'ptr' || !this.iz) { this.ptr.x = o.x; this.ptr.y = o.y; this.iz = true; }
    this.mode = 'ptr';
    const x = this.ptr.x + dx * 1.7 - o.x, y = this.ptr.y + dy * 1.7 - o.y, d = Math.hypot(x, y), k = d > 80 ? 80 / d : 1;
    this.ptr.x = clamp(o.x + x * k, 18, 582); this.ptr.y = clamp(o.y + y * k, 18, 582);
  }
  puan(n, x, y, col = '#fff') { this.skor += n; this.yazi.push({ s: '+' + n, x, y, t: 0, col }); this.ses(520, .16, 'triangle', 900); }
  toz(x, y, col, n = 12, v = 160) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), q = rnd(.3, 1) * v; this.parca.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, t: 0, r: rnd(2, 6), col }); } }
  soyle(s) { this.banner = { s, t: 0 }; }
  yara(neden) { this.can--; this.shake = .35; this.ses(190, .3, 'sawtooth', 60); if (this.can <= 0) this.bit(neden); }
  bit(neden) { if (this.sessiz || this.bitti) return; this.bitti = neden; this.shake = .4; this.ses(330, .6, 'triangle', 80); }
  adim(dt) {
    this.t += dt; this.shake = Math.max(0, this.shake - dt);
    this.oyun.adim(dt); this.hit = false;
    for (const p of this.parca) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy *= .95; }
    this.parca = this.parca.filter(p => p.t < .7);
    for (const y of this.yazi) y.t += dt; this.yazi = this.yazi.filter(y => y.t < .9);
    if (this.banner && (this.banner.t += dt) > 1.6) this.banner = null;
  }
  ciz(c, k, sakin) {
    c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1;
    if (this.shake && !sakin) c.translate(rnd(-1, 1) * this.shake * 22, rnd(-1, 1) * this.shake * 22);
    c.save(); this.oyun.ciz(c); c.restore();
    if (!this.def.uc && !this.def.tam) kenar(c);
    for (const p of this.parca) { const u = 1 - p.t / .7; c.globalAlpha = u * .28; disc(c, p.x, p.y, p.r * 2.3, p.col); c.globalAlpha = Math.min(1, u * 1.6); if (p.r > 4.6) star(c, p.x, p.y, p.r * 1.7 * (.4 + u * .6), p.col, p.t * 5 + p.r); else { disc(c, p.x, p.y, p.r * (.35 + u * .65), p.col); disc(c, p.x - p.r * .2, p.y - p.r * .2, p.r * .35 * u, '#fff'); } }
    c.globalAlpha = 1;
    if (this.sessiz) return;
    for (const y of this.yazi) { const u = y.t / .9, b = 30 * (1 + .55 * Math.exp(-y.t * 11) * Math.cos(y.t * 22)), Y = y.y - 20 - 46 * (1 - (1 - u) ** 2); c.globalAlpha = Math.min(1, (1 - u) * 2.2); c.lineWidth = b * .2; c.lineJoin = 'round'; c.strokeStyle = '#1a0c1ecc'; c.font = `800 ${b}px "Baloo 2",system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText(y.s, y.x, Y); text(c, y.s, y.x, Y, b, y.col); }
    c.globalAlpha = 1; c.setTransform(k, 0, 0, k, 0, 0);
    this.oyun.ust?.(c);
    if (this.banner) { c.globalAlpha = clamp((1.6 - this.banner.t) * 3, 0, 1); c.font = '800 24px "Baloo 2",system-ui,sans-serif'; const w = clamp((c.measureText(this.banner.s).width || 0) + 56, 200, 572), u = this.banner.t, k = 1 - Math.exp(-u * 12) * Math.cos(u * 17); c.save(); c.translate(300, 122); c.scale(k, k); rect(c, -w / 2, -24, w, 54, '#0006', 27); rect(c, -w / 2, -27, w, 54, '#fff', 27); rect(c, -w / 2 + 3, -24, w - 6, 48, '#2b1730', 24); text(c, this.banner.s, 0, 1, 24, '#fff'); c.restore(); c.globalAlpha = 1; }
  }
}
