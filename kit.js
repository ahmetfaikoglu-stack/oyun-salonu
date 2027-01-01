// Ortak yardımcılar: bölüm akışı, kamera, nişan, renkler ve 3D süsler. 41. oyundan sonrakiler kullanır.
const yak = (a, b, h, dt) => a + (b - a) * (1 - Math.exp(-h * dt)); // yumuşak yaklaşma
const ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const karis = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nota = i => 261.6 * 2 ** (([0, 2, 4, 7, 9][(i % 5 + 5) % 5] + 12 * Math.floor(i / 5)) / 12); // beş sesli dizi
const ekr = (x, y, z) => U.K ? U.ekran(x, y, z) : [300, 300];
const kesr = i => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5; return s - Math.floor(s); }; // sabit rastgelelik
const pano = (c, sol, sag, col = '#2b1b3de0', vurgu = '#ffe2a0') => { rect(c, 14, 14, 572, 42, '#0000003a', 21); rect(c, 14, 10, 572, 42, col, 21); rect(c, 24, 13, 552, 15, '#ffffff1c', 8); text(c, sol, 34, 32, 23, '#fff', 'left'); text(c, sag, 566, 32, 23, vurgu, 'right'); };
const Kam = (ya, yu, m, h = [0, 0, 0], lo = .3, hi = 1.45) => ({ ya, yu, m, h, cevir(dx, dy) { this.ya -= dx * .009; this.yu = clamp(this.yu + dy * .006, lo, hi); }, goz() { return U.yor(this.ya, this.yu, this.m, this.h); } });
// Bitmeyen bölümler: kur(no) bölümü hazırlar, tamam() kutlar, adim() doğruysa kutlama sürüyordur
const Bolum = (g, kur) => {
  g.skor = g.seviye();
  return {
    no: 1, bek: 0, yeni(n) { this.no = n; this.bek = 0; kur(n); },
    tamam(s = 'Bölüm tamam!') { if (this.bek) return; this.bek = .001; g.soyle(s); [0, 2, 4, 5].forEach((n, i) => g.ses(nota(n + 3), .25 + i * .12, 'triangle', nota(n + 3), .07)); },
    adim(dt, sure = 1.8) { if (!this.bek) return false; if (Math.random() < dt * 16) g.toz(rnd(90, 510), rnd(120, 380), pick(['#ffd23f', '#ff7fae', '#7fd0f6', '#9be07a']), 9, 190); if ((this.bek += dt) > sure) { g.puan(1, 300, 280); this.yeni(g.skor + 1); } return true; }
  };
};
// Çekip bırakma nişanı: x sağ, y ileri, boyu en çok 1. Klavyede oklar ayarlar, boşluk atar
const Sapan = (g, R = 150) => ({
  x: 0, y: 0, on: false, a: null, kx: 0, ky: .6,
  adim(dt) {
    if (g.mode === 'key') { this.a = null; this.kx = clamp(this.kx + g.ax * dt * .8, -1, 1); this.ky = clamp(this.ky + g.ay * -dt * .8, -1, 1); this.x = this.kx; this.y = this.ky; this.sinir(); this.on = true; return g.hit ? { x: this.x, y: this.y } : null; }
    if (g.ptr.down) { this.a ??= { x: g.ptr.x, y: g.ptr.y }; this.x = (this.a.x - g.ptr.x) / R; this.y = (g.ptr.y - this.a.y) / R; this.sinir(); this.on = Math.hypot(this.x, this.y) > .1; return null; }
    const v = this.a && this.on ? { x: this.x, y: this.y } : null; this.a = null; this.on = false; return v;
  },
  sinir() { const n = Math.hypot(this.x, this.y); if (n > 1) { this.x /= n; this.y /= n; } }
});
const Sus = {
  goz(x, y, z, r, ara, dx = 0, dy = 0) { for (const s of [-1, 1]) { U.kure(x + s * ara, y, z, r, '#ffffff', { parlak: .8 }); U.kure(x + s * ara + dx * r * .35, y + dy * r * .35, z + r * .6, r * .56, '#1c1424', { parlak: 1 }); } },
  agac(x, y, z, s = 1, c = '#5aa04e') { U.silindir(x, y + .35 * s, z, .1 * s, .7 * s, '#8a5a3c', { parlak: .05 }); U.kure(x, y + .95 * s, z, .45 * s, c, { parlak: .05 }); U.kure(x + .24 * s, y + .78 * s, z + .1 * s, .3 * s, c, { parlak: .05 }); U.kure(x - .22 * s, y + 1.1 * s, z + .12 * s, .28 * s, c, { parlak: .05 }); },
  cam(x, y, z, s = 1, c = '#3f8f68') { U.silindir(x, y + .15 * s, z, .09 * s, .3 * s, '#7a4a30'); for (let i = 0; i < 3; i++) U.koni(x, y + (.5 + i * .36) * s, z, (.5 - i * .12) * s, .6 * s, c, { parlak: .05 }); },
  cicek(x, y, z, s = 1, c = '#ff8ab0') { U.silindir(x, y + .12 * s, z, .02 * s, .24 * s, '#4a8a44'); for (let i = 0; i < 5; i++) U.kure(x + Math.cos(i * TAU / 5) * .08 * s, y + .26 * s, z + Math.sin(i * TAU / 5) * .08 * s, .06 * s, c); U.kure(x, y + .29 * s, z, .05 * s, '#ffe27a', { isik: .3 }); },
  bulut(x, y, z, s = 1, c = '#ffffff') { for (const [a, b, r] of [[0, 0, .6], [.6, -.08, .45], [-.6, -.1, .42], [.2, .25, .45], [-.25, .2, .38]]) U.kure(x + a * s, y + b * s, z, r * s, c, { isik: .35, parlak: 0 }); },
  cali(x, y, z, s = 1, c = '#5aa04e') { U.kure(x, y + .18 * s, z, .3 * s, c, { parlak: .03 }); U.kure(x + .26 * s, y + .13 * s, z + .05 * s, .22 * s, c, { parlak: .03 }); U.kure(x - .24 * s, y + .12 * s, z + .08 * s, .2 * s, c, { parlak: .03 }); },
  ev(x, y, z, s = 1, d = '#fff1dc', c = '#e8574a', r = 0) { U.grup([x, y, z], { s, r: [0, r, 0] }, () => { U.yumusak(0, .4, 0, 1, .8, .9, d); U.grup([0, .8, 0], { r: [0, TAU / 8, 0] }, () => U.koni(0, .28, 0, .78, .6, c)); U.kutu(0, .25, .46, .22, .45, .04, '#7a4a30'); for (const s of [-1, 1]) U.kutu(s * .3, .5, .46, .17, .2, .04, '#ffe27a', { isik: .5 }); }); }
};
// Eski düz oyunların üç boyutlu sahneleri: 600x600 ekran noktası dünyaya birebir oturur, dokunma hesabı değişmez
const KX = x => (x - 300) / 60; // yatay: 60 birim = 1 dünya birimi
const Tepe = (o, e = 1) => { const s = Math.sin(e); U.sahne({ goz: [0, s * 47.6, Math.cos(e) * 47.6], hedef: [0, 0, 0], aci: 12, sis: [300, 500], uzak: true, alan: 8.5, duz: true, ...o }); return y => (y - 300) / 60 / s; }; // üstten eğik; dönen işlev ekran y -> z
const On = o => { U.sahne({ goz: [0, 0, 47.6], hedef: [0, 0, 0], aci: 12, sis: [300, 500], uzak: true, alan: 8.5, duz: true, gunes: [-.45, .7, .75], ...o }); return y => (300 - y) / 60; }; // karşıdan; dönen işlev ekran y -> dünya y
const karma = (a, b, u) => { u = Math.round(clamp(u, 0, 1) * 16) / 16; return '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - u) + parseInt(b.slice(i, i + 2), 16) * u).toString(16).padStart(2, '0')).join(''); };
const hsl = (h, s, l) => { h = Math.round(h); s /= 100; l /= 100; const f = n => { const k = (n + h / 30) % 12; return Math.round((l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
const yaz3 = (c, s, x, y, b, col, al) => { text(c, s, x + b * .05, y + b * .08, b, '#0006', al); text(c, s, x, y, b, col, al); };
const isikla = (c, x, y, r, col, a = 1) => { const f = c.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, col); f.addColorStop(1, col.slice(0, 7) + '00'); c.globalAlpha = a; c.fillStyle = f; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };
