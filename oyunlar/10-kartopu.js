OYUNLAR.push({
  id: 'kartopu', ad: 'Kartopu Hesabı', uc: true, is: "Kardan adam seçici: kafası tam ölçüsünde olmalı",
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
        const Z = Tepe({ gok: ['#8fd0ee', '#cfeaf6'], yer: '#9cc4da', gunes: [-.45, .9, .35], gunesRenk: '#fff2dc', guc: .92, ortam: .6 }), X = KX, b = S / 60, d = b / Math.sin(1), k = S / 82;
        U.kutu(0, -.6, 0, 16, .3, 18, '#5fa8cc'); U.yumusak(X(300), -.28, Z(333), 8.9, .5, 10.6, '#3f84ab', { parlak: .4 }); U.yumusak(X(300), -.16, Z(330), 8.55, .34, 10.2, '#cfe6f2');
        for (let i = 0; i < 12; i++) { const s_ = i % 2 ? 1 : -1; Sus.cam(s_ * (4.72 + kesr(i) * .2), -.3, -6 + i * 1.1, .42, '#2f7a60'); }
        const yazi = []; top_.z.forEach((z, i) => { const x = X(X0 + (i % N + .5) * S), zz = Z(Y0 + ((i / N | 0) + .5) * S), q = kesr(i + 3);
          U.yumusak(x, z === 0 ? -.02 : .03, zz, b - .05, z === 0 ? .14 : .26, d - .05, z === 0 ? '#9cc45c' : z === 6 ? '#7fd0f2' : q > .5 ? '#f4fbff' : '#eaf5fc', { parlak: z === 6 ? 1 : .2 });
          U.grup([x, .14, zz], { s: k }, () => {
            if (z === 1) for (let n = 0; n < 3; n++) U.elips((kesr(i + n) - .5) * .8, .02, (kesr(i * 3 + n) - .5) * 1, .17, .05, .12, '#ffffff');
            if (z === 0) for (let n = 0; n < 4; n++) U.koni((kesr(i + n) - .5) * .8, .02, (kesr(i * 3 + n) - .5) * .9, .05, .2, n % 2 ? '#7fb043' : '#6a9a38');
            if (z === 2) { Sus.cam(0, -.02, .22, .74, q > .5 ? '#2b8a68' : '#237a5c'); U.koni(0, .93, .22, .12, .2, '#ffffff'); U.elips(0, 0, .22, .36, .07, .3, '#ffffff'); }
            if (z === 3) { const w = Math.sin(sal * 40) * sal * .3; U.elips(w * .3, .3, .2, .42, .38, .4, '#ffffff'); for (const r of [-1, 1]) { U.cubuk([r * .32 + w * .3, .42, .25], [r * .66 + w, .72, .25], .035, '#7a4a2c'); U.kure(r * .1 * 0, .22 + r * .1, .6, .045, '#3a2a30'); } U.halka(w * .5, .62, .2, .3, '#e8344a'); if (!varis) { U.silindir(w, .76, .2, .38, .06, '#d8243c'); U.silindir(w, .96, .2, .27, .38, '#e8344a'); } else { U.silindir(w, 1.5 + Math.sin(varis * 6) * .2, .2, .38, .06, '#d8243c'); U.silindir(w, 1.7 + Math.sin(varis * 6) * .2, .2, .27, .38, '#e8344a'); } yazi.push([bol.n, x + w * k, .14 + (varis ? 1.66 : .98) * k, zz + .48 * k, 25 * k, '#fff']); }
            if (z === 4) { U.elips(0, .1, .05, .52, .5, .5, '#dcecf6'); U.elips(-.28, .06, .25, .3, .26, .28, '#f4fbff'); U.elips(.28, .06, .2, .28, .3, .28, '#e6f2fa'); yazi.push(['+' + bol.yig, x, .14 + .34 * k, zz + .5 * k, 27 * k, '#1d4d68', 1]); }
            if (z === 5) { for (const r of [-1, 1]) U.cubuk([-.34, .08, r * .22 + .1], [.34, .1, -r * .22 + .1], .08, r > 0 ? '#8a5232' : '#6a3a22'); for (let n = 0; n < 7; n++) { const e = n * .9; U.elips(Math.cos(e) * .38, .05, .1 + Math.sin(e) * .36, .1, .08, .1, '#8f8a92'); } const f = Math.sin(g.t * 11 + i) * .06; U.koni(0, .42 + f, .1, .22, .66 + f, '#ff7a2a', { isik: .9 }); U.koni(.12, .3 - f, .2, .13, .42, '#ffd23f', { isik: 1 }); U.koni(-.13, .28 + f, .18, .12, .4, '#ffb02e', { isik: 1 }); yazi.push(['−2', x, .2, zz + .58 * k, 25 * k, '#b3301a', 1]); }
            if (z === 6) for (const r of [-1, 1]) U.cubuk([r * .15 - .2, .02, .15], [r * .15 + .15, .02, -.25], .02, '#ffffff', { isik: .5 });
          }); if (z === 5 && U.isiklar.length < 4) U.isik(x, .8, zz + .2, '#ff9a4a', 1.7); });
        const r = Math.min(.42, .22 + top_.n * .012) * b, x = X(X0 + (top_.px + .5) * S), u = Math.min(1, (varis || 0) * 6), zz = Z(Y0 + (top_.py + .5) * S) + u * .2 * k, yy = .16 + r + u * .6 * k; U.grup([x, yy, zz], { r: [top_.py * d / r, 0, -top_.px * b / r] }, () => { U.kure(0, 0, 0, r, '#ffffff', { isik: .06 }); for (let i = 0; i < 9; i++) { const e = i * 2.4, h = -1 + (i + .5) / 4.5, w = Math.sqrt(1 - h * h); U.kure(Math.cos(e) * w * r * .84, h * r * .84, Math.sin(e) * w * r * .84, r * .24, i % 3 ? '#eef7fc' : '#dcecf6'); } }); U.bitir(c);
        for (const [s_, a, h, e, f, col, duz] of yazi) { const q = ekr(a, h, e); duz ? text(c, s_, q[0], q[1], f, col) : yaz3(c, s_, q[0], q[1], f, col); } const q = ekr(x, yy, zz + r); text(c, top_.n, q[0], q[1], S * .33, '#17465f');
      },
      ust(c) { text(c, 'Bölüm ' + bol.B, 42, 40, 30, '#fff', 'left'); text(c, 'İstenen: ' + bol.n, 558, 40, 30, '#fff', 'right'); }
    };
  }
});
