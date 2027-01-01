// node test.mjs: her oyunu sahte tuvalde çalıştırır (demo pilotu, rastgele girdi, hareketsiz)
import fs from 'fs'; import vm from 'vm';
const grad = { addColorStop() { } };
const c = new Proxy({}, { get: (t, k) => k in t ? t[k] : k === "measureText" ? () => ({ width: 50 }) : (...a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) throw Error('NaN ' + String(k)); return grad; }, set: (t, k, v) => (t[k] = v, true) });
const src = ['motor.js', 'uc.js', 'kit.js', 'avlu-motor.js', 'avlu-harita.js', 'menajer-motor.js', 'menajer-veri.js', 'menajer-yorum.js', ...fs.readdirSync('oyunlar').sort().map(f => 'oyunlar/' + f)].map(f => fs.readFileSync(f, 'utf8')).join('\n');
const { OYUNLAR, Tur } = vm.runInNewContext(src + ';U.denet=true;({OYUNLAR,Tur})', { Math, console });
const uzak = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), yakin = (l, p) => l.slice().sort((a, b) => uzak(a, p) - uzak(b, p))[0];
const git = (g, x, y) => { g.mode = 'ptr'; g.ptr.x = x; g.ptr.y = y; };
const PILOT = { // orta halli bir oyuncu gibi oynar
  golge(g) { const o = g.oyun, b = yakin(o.bulut, o.p); if (o.erime > .5) o.kac = 1; if (o.erime < .12) o.kac = 0; const h = o.kac || !o.kiraz.length ? b : yakin(o.kiraz, o.p); git(g, h.x, h.y); },
  yanki(g, i) { const o = g.oyun, h = yakin(o.perv, o.p); if (!h) return; let x = h.x - o.p.x, y = h.y - o.p.y; const d = Math.hypot(x, y) || 1; x /= d; y /= d; for (const k of [...o.kaya, { ...o.bay, r: 45 }]) { const m = uzak(k, o.p) - k.r; if (m < 50) { const q = (50 - m) / 28, nx = (o.p.x - k.x) / uzak(k, o.p), ny = (o.p.y - k.y) / uzak(k, o.p); x += nx * q - ny * q * .8; y += ny * q + nx * q * .8; } } const n = Math.hypot(x, y) || 1, a = Math.min(70, d + 10); git(g, o.p.x + x / n * a, o.p.y + y / n * a); if (i % 150 === 0) g.hit = true; },
  ruzgar(g) { const { m, kutu, karga } = g.oyun; let x = (kutu.x - m.x) / 60 - m.vx / 90, y = (kutu.y - m.y) / 60 - m.vy / 90; for (const k of karga) if (uzak(k, m) < 110) y += m.y < k.y ? -2 : 2; g.mode = 'key'; g.keys = { l: x < -.2, r: x > .2, u: y < .1, d: y > .6 }; },
  coban(g) { const o = g.oyun, s = yakin(o.y_.filter(s => !s.ev), o.p); if (!s) return; const d = uzak(s, o.ay); git(g, s.x + (s.x - o.ay.x) / d * 60, s.y + (s.y - o.ay.y) / d * 60); },
  esneme(g) { if (g.oyun.bos()) { const e = g.oyun.oner(); if (e) { git(g, e.x, e.y); g.hit = true; } } },
  koyun(g) { const s = g.oyun.cevap(); if (s) { git(g, s.x, s.y); g.hit = true; } },
  kazi(g, i) { if (i % 20) return; const k = g.oyun.oner(); if (k) { git(g, k.x, k.y); g.hit = true; } },
  karagoz(g, i) { const h = g.oyun.hedef(); git(g, h.x, h.y); if (i % 240 === 239) g.hit = true; },
  mimar(g, i) { if (i % 12 === 0) g.oyun.coz(); }, domino(g, i) { if (i % 60 === 0 && g.oyun.bos()) { g.oyun.coz(); g.oyun.dugme(); } }, salyangoz(g, i) { if (i % 10 === 0) g.oyun.coz(); }, ev(g, i) { if (i % 5 === 0) g.oyun.coz(); },
  bavul(g, i) { if (i % 15 === 0) g.oyun.coz(); }, su(g, i) { if (i % 15 === 0) g.oyun.coz(); }, tren(g) { g.oyun.oto(); },
  ikiz(g, i) { if (i % 90 === 0) g.oyun.coz(); }, aci(g) { g.oyun.coz(); }, ahtapot(g, i) { if (i % 12 === 0 && g.oyun.bos()) { const k = g.oyun.sira(); git(g, k.x, k.y); g.oyun.dene(k.i); } }, kuyruk(g) { if (g.oyun.bos()) g.oyun.coz(); },
  kaplumbaga(g, i) { if (i % 50 === 0) { const p = g.oyun.oner(); if (p) g.oyun.koy(p); } },
  kartopu(g, i) { if (i % 45 === 0) g.oyun.coz(); }
};
const kar = OYUNLAR.find(o => o.id === 'kartopu');
if (!process.argv[2] || process.argv[2] === 'kartopu') for (let B = 1; B <= 300; B += B < 40 ? 1 : 13) for (let n = 0; n < 8; n++) { // her bölüm çözülebilmeli
  const g = new Tur(kar, true); g.skor = B - 1; g.oyun.kurBolum(B); let k = 0; for (; k < 60 && g.skor === B - 1; k++) { g.oyun.coz(); if (g.oyun.durum().n < 1) throw Error('kartopu eridi ' + B); for (let q = 0; q < 40; q++) g.adim(1 / 60); }
  if (g.skor !== B) throw Error('kartopu cozulemedi ' + B);
}
const TEKRAR = +process.env.N || 15;
const sec = process.argv[2]; // node test.mjs golge: yalnızca o oyun
for (const o of OYUNLAR) if (!sec || o.id === sec) for (const mod of ['pilot', 'rastgele', 'bos']) {
  const s = [], t = [];
  for (let n = 0; n < TEKRAR; n++) {
    const g = new Tur(o); let i = 0;
    for (; i < 60 * 180 && !g.bitti; i++) {
      if (mod === 'pilot') (PILOT[o.id] || (g.oyun.oto ? () => g.oyun.oto(i) : () => o.demo(g, g.t)))(g, i);
      if (mod === 'rastgele' && i % 20 === 0) { if (Math.random() < .5) { g.ptr.x = Math.random() * 600; g.ptr.y = Math.random() * 600; g.ptr.down = Math.random() < .5; g.mode = 'ptr'; g.hit = Math.random() < .5; } else { const k = 'lrud'[Math.random() * 4 | 0]; g.keys = { [k]: true }; g.yon = k; g.mode = 'key'; } }
      if (mod === 'rastgele') { if (i % 7 === 0) g.oyun.cevir?.(Math.random() * 60 - 30, Math.random() * 60 - 30); if (i % 97 === 0 && o.dugme) g.oyun.dugme(Math.random() * o.dugme.length | 0); }
      g.adim(1 / 60); if (i % 10 === 0) g.ciz(c, 2);
    }
    s.push(g.skor); t.push(Math.round(i / 60));
  }
  const m = a => a.slice().sort((x, y) => x - y)[TEKRAR >> 1];
  console.log(o.id.padEnd(8), mod.padEnd(9), 'skor', m(s), 'sure', m(t));
}
