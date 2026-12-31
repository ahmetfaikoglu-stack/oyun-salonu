OYUNLAR.push({
  id: 'kartopu', ad: 'Kartopu Hesabı', is: "Kardan adam seçici: kafası tam ölçüsünde olmalı",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Kardan adamların kafası yok ve hepsi çok titiz. Şapkadaki sayı, istediği kartopunun boyudur. Acele yok, süre yok.",
  nasil: [
    "Karlı kare topu 1 büyütür ve karı biter. Çıplak kare 1 eritir. Son kare de sayılır.",
    "Bölümler ilerledikçe kar yığını, kamp ateşi ve buz çıkar; harita da büyür.",
    "Bölümlerin sonu yok. Kaldığın bölüm bu cihazda saklanır."
  ],
  dokun: "Topu götürmek için parmağını o yöne kaydır", kaydir: true, kalici: true, dugme: ['Geri al', 'Baştan al'],
  tus: "Fare: gideceğin yöne tıkla · Klavye: ok tuşları", demoSure: 1.2,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kurBolum(14); if (k === 20 || k === 40) g.oyun.coz(); },
  kur(g) {
    let N, S, bol, top_, gecmis = [], sal = 0, cozum = [], varis = null; const X0 = 54, Y0 = 84;
    const D = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }; // zemin: 0 çıplak, 1 kar, 2 ağaç, 3 kardan adam, 4 yığın, 5 ateş, 6 buz
    const etki = (z, yig) => z === 0 ? -1 : z === 4 ? yig : z === 5 ? -2 : z === 6 ? 0 : 1;
    const kurBolum = B => { // B: 1'den başlayan bölüm numarası, üst sınırı yok
      N = B < 12 ? 6 : B < 30 ? 7 : 8; S = 492 / N; const L = Math.min(Math.round(N * N * .56), 3 + Math.ceil(B * .8)), yig = 3 + Math.floor(B / 15); let y;
      for (let d = 0; ; d++) {
        y = [[Math.random() * N | 0, Math.random() * N | 0]];
        while (y.length <= L) { const [x, q] = y[y.length - 1], s = Object.values(D).map(d => [x + d[0], q + d[1]]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !y.some(p => p[0] === a && p[1] === b)); if (!s.length) break; y.push(pick(s)); }
        const b = y[y.length - 1], m = Math.abs(b[0] - y[0][0]) + Math.abs(b[1] - y[0][1]);
        if (y.length > L && (m > 1 && (L < 6 || m < L - 1) || d > 4000)) break;
      }
      const tur = () => { const r = Math.random(); return B >= 6 && r < .1 ? 4 : B >= 12 && r < .18 ? 5 : B >= 18 && r < .27 ? 6 : 1; };
      const zemin = Array.from({ length: N * N }, () => Math.random() < .42 ? 2 : tur());
      let n = 1; for (let i = 1; i < L; i++) { let z = tur(); if (n + etki(z, yig) < 1) z = 1; n += etki(z, yig); zemin[y[i][1] * N + y[i][0]] = z; }
      zemin[y[0][1] * N + y[0][0]] = 0; zemin[y[L][1] * N + y[L][0]] = 3;
      cozum = y.slice(1); bol = { B, zemin, bas: y[0], n: n + 1, yig }; bastan();
    };
    const bastan = () => { varis = null; gecmis = []; top_ = { x: bol.bas[0], y: bol.bas[1], px: bol.bas[0], py: bol.bas[1], n: 1, z: bol.zemin.slice() }; };
    const geriAl = () => { varis = null; const e = gecmis.pop(); if (e) Object.assign(top_, e); };
    g.skor = g.seviye(); kurBolum(g.skor + 1);
    const yuru = k => {
      if (varis) return;
      const x = top_.x + D[k][0], y = top_.y + D[k][1], q = y * N + x, z = top_.z[q]; if (x < 0 || y < 0 || x >= N || y >= N || z === 2) { g.ses(140, .08, 'square', 110, .05); return; }
      gecmis.push({ x: top_.x, y: top_.y, n: top_.n, z: top_.z.slice() });
      const e = etki(z, bol.yig); top_.x = x; top_.y = y; top_.n += e; if (z === 1 || z === 4) top_.z[q] = 0;
      if (e > 0) g.ses(300 + top_.n * 14, .09, 'sine', 400 + top_.n * 14); else g.ses(260, .1, 'sine', 180);
      if (z === 3) varis = 0.001;
      else if (top_.n < 1) { g.soyle('Kartopu eridi, bir adım geri'); sal = .4; geriAl(); }
    };
    const sonuc = () => {
      const x = X0 + (top_.x + .5) * S, y = Y0 + top_.y * S, e = top_.n - bol.n;
      if (!e) { g.toz(x, y + 14, '#fff', 26); g.puan(1, x, y); kurBolum(g.skor + 1); const yeni = { 6: 'Yeni: kar yığını', 12: 'Yeni: kamp ateşi, 2 eritir', 18: 'Yeni: buz, sayı değişmez' }[g.skor + 1]; if (yeni) g.soyle(yeni); }
      else { g.soyle(`${bol.n} istedi, ${top_.n} getirdin: ${Math.abs(e)} ${e < 0 ? 'eksik' : 'fazla'}`); sal = .4; g.ses(220, .25, 'sawtooth', 120, .07); geriAl(); }
    };
    return {
      kurBolum, durum: () => ({ n: top_.n, istenen: bol.n }), dugme: i => i ? bastan() : geriAl(),
      coz() { const h = cozum.shift(); if (h) for (const k in D) if (top_.x + D[k][0] === h[0] && top_.y + D[k][1] === h[1]) return yuru(k); },
      adim(dt) {
        sal = Math.max(0, sal - dt); if (varis && (varis += dt) > .55) sonuc();
        if (g.yon) { yuru(g.yon); g.yon = null; }
        else if (g.hit && g.mode === 'ptr') { const dx = g.ptr.x - (X0 + (top_.x + .5) * S), dy = g.ptr.y - (Y0 + (top_.y + .5) * S); if (Math.hypot(dx, dy) > S * .3) yuru(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'r' : 'l' : dy > 0 ? 'd' : 'u'); }
        const k = 1 - Math.exp(-18 * dt); top_.px += (top_.x - top_.px) * k; top_.py += (top_.y - top_.py) * k;
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#3b8fb5'); rect(c, X0 - 12, Y0 - 12, 516, 522, '#2a6c8c', 20); rect(c, X0 - 12, Y0 - 12, 516, 516, '#d8eef7', 20);
        top_.z.forEach((z, i) => {
          c.save(); c.translate(X0 + i % N * S, Y0 + (i / N | 0) * S); c.scale(S / 82, S / 82);
          rect(c, 2, 2, 78, 78, z === 2 ? '#d8eef7' : z === 0 ? '#a9c46c' : z === 6 ? '#8fd3ee' : '#fff', 12);
          if (z === 1) { oval(c, 26, 56, 11, 4, '#dcebf5'); oval(c, 54, 28, 9, 3, '#dcebf5'); }
          if (z === 0) for (const [a, b] of [[22, 52], [52, 34], [58, 60]]) line(c, [[a - 4, b - 7], [a, b], [a + 4, b - 7]], '#7f9d45', 3);
          if (z === 2) { rect(c, 36, 56, 10, 16, '#7a4a2c'); poly(c, [[12, 60], [70, 60], [41, 26]], '#1f6b52'); poly(c, [[19, 40], [63, 40], [41, 8]], '#2b8a68'); poly(c, [[31, 22], [51, 22], [41, 8]], '#fff'); }
          if (z === 3) { const q = 41 + Math.sin(sal * 40) * sal * 14; line(c, [[q - 16, 48], [q - 34, 34]], '#7a4a2c', 4); line(c, [[q + 16, 48], [q + 34, 34]], '#7a4a2c', 4); disc(c, q, 54, 23, '#cfe2ee'); disc(c, q - 2, 52, 21, '#eef6fb'); rect(c, q - 17, 29, 34, 9, '#d8243c', 4); disc(c, q, 14, 19, '#d8243c'); text(c, bol.n, q, 16, 24, '#fff'); }
          if (z === 4) { c.fillStyle = '#c4dcea'; c.beginPath(); c.moveTo(8, 68); c.quadraticCurveTo(24, 14, 41, 18); c.quadraticCurveTo(60, 14, 74, 68); c.fill(); text(c, '+' + bol.yig, 41, 50, 26, '#1d4d68'); }
          if (z === 5) { line(c, [[20, 66], [62, 56]], '#7a4a2c', 8); line(c, [[20, 56], [62, 66]], '#5e3520', 8); const f = Math.sin(g.t * 9 + i) * 4; poly(c, [[22, 54], [30, 30], [38, 40], [43, 12 + f], [52, 36], [58, 28], [60, 54]], '#f0702c'); poly(c, [[31, 54], [41, 30 - f], [51, 54]], '#ffd23f'); text(c, '-2', 66, 20, 20, '#b3401a'); }
          if (z === 6) { line(c, [[18, 50], [42, 24]], '#fff', 4); line(c, [[38, 60], [60, 36]], '#fff', 4); }
          c.restore();
        });
        const r = Math.min(.42, .22 + top_.n * .012) * S, x = X0 + (top_.px + .5) * S, y = Y0 + (top_.py + .5) * S - Math.min(1, (varis || 0) * 6) * S * .32;
        oval(c, x + 4, y + r * .8, r, r * .35, '#2a6c8c55'); disc(c, x, y, r, '#b9d5e6'); disc(c, x - 2, y - 3, r * .9, '#f4fafd'); text(c, top_.n, x, y + 1, S * .3, '#1d4d68');
      },
      ust(c) { text(c, 'Bölüm ' + bol.B, 42, 40, 30, '#fff', 'left'); text(c, 'İstenen: ' + bol.n, 558, 40, 30, '#fff', 'right'); }
    };
  }
});
