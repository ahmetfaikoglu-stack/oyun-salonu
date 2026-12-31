OYUNLAR.push({
  id: 'kartopu', ad: 'Kartopu Hesabı', is: "Kardan adam seçici: kafası tam ölçüsünde olmalı",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Kardan adamların kafası yok ve hepsi çok titiz. Atkının üstündeki sayı, istediği kartopunun boyudur.",
  nasil: [
    "Her karlı kare topu 1 büyütür ve karı biter. Çıplak kare 1 eritir.",
    "Kardan adamın karesi de karlıdır, son adımda top 1 daha büyür. O an sayı tam tutmalı.",
    "Tıkandığında \"Baştan al\" ile bölümü yeniden dene. Süre işlemeye devam eder."
  ],
  dokun: "Topu götürmek için parmağını o yöne kaydır", kaydir: true, dugme: 'Baştan al',
  tus: "Fare ya da parmak: gideceğin yöne dokun · Klavye: ok tuşları", demoSure: 1.2,
  demo(g, t) { if (t < .02) g.oyun.kurBolum(8); const k = Math.round(t * 60); if (k === 20 || k === 45) g.oyun.ipucu(); },
  kur(g) {
    const N = 6, S = 82, X0 = 54, Y0 = 84; let bol, top_, sure = 75, eski = null, sal = 0, cozum = [], varis = null;
    const D = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
    const kurBolum = L => {
      let y;
      for (let deneme = 0; ; deneme++) {
        y = [[Math.random() * N | 0, Math.random() * N | 0]]; 
        while (y.length <= L) { const [x, q] = y[y.length - 1], s = Object.values(D).map(d => [x + d[0], q + d[1]]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !y.some(p => p[0] === a && p[1] === b)); if (!s.length) break; y.push(pick(s)); }
        const b = y[y.length - 1], m = Math.abs(b[0] - y[0][0]) + Math.abs(b[1] - y[0][1]);
        if (y.length > L && (m > 1 && (L < 6 || m < L - 1) || deneme > 4000)) break;
      }
      cozum = y.slice(1); const zemin = Array.from({ length: N * N }, (_, i) => { const x = i % N, q = i / N | 0; return y.some(p => p[0] === x && p[1] === q) ? 1 : Math.random() < .42 ? 2 : 1; });
      zemin[y[0][1] * N + y[0][0]] = 0; const h = y[L]; zemin[h[1] * N + h[0]] = 3;
      bol = { zemin, bas: y[0], hedef: h, n: L + 1 }; geri();
    };
    const geri = () => { varis = null; top_ = { x: bol.bas[0], y: bol.bas[1], px: bol.bas[0], py: bol.bas[1], n: 1, z: bol.zemin.slice() }; };
    // Sayı 5'ten başlar, 25'e kadar büyür; 25'ten sonra her bölüm 20-25 arası gelir
    const yeni = () => kurBolum(g.skor <= 20 ? 4 + g.skor : 19 + (Math.random() * 6 | 0)); yeni();
    // Top kardan adama varınca sayı kısa süre görünür, sonra sonuç açıklanır
    const sonuc = () => {
      const x = X0 + top_.x * S + 41, y = Y0 + top_.y * S;
      if (top_.n === bol.n) { g.toz(x, y + 14, '#fff', 26); g.puan(1, x, y); sure = Math.min(120, sure + 10 + bol.n * 1.5); yeni(); }
      else { const e = top_.n - bol.n; g.soyle(`${bol.n} istedi, ${top_.n} getirdin: ${Math.abs(e)} ${e < 0 ? 'eksik' : 'fazla'}`); sal = .4; g.ses(220, .25, 'sawtooth', 120, .07); geri(); }
    };
    const yuru = k => {
      if (varis) return;
      const x = top_.x + D[k][0], y = top_.y + D[k][1], q = y * N + x; if (x < 0 || y < 0 || x >= N || y >= N || top_.z[q] === 2) { g.ses(140, .08, 'square', 110, .05); return; }
      if (top_.z[q] === 3) { top_.x = x; top_.y = y; top_.n++; varis = { t: 0 }; g.ses(300 + top_.n * 40, .09, 'sine', 380 + top_.n * 40); return; }
      top_.x = x; top_.y = y; if (top_.z[q] === 1) { top_.n++; top_.z[q] = 0; g.ses(300 + top_.n * 40, .09, 'sine', 380 + top_.n * 40); } else { top_.n--; g.ses(260, .1, 'sine', 180); }
      if (top_.n < 1) { g.soyle('Kartopu eridi'); sal = .4; geri(); }
    };
    return {
      kurBolum, durum: () => ({ n: top_.n, istenen: bol.n, sure }), dugme: () => geri(), coz() { if (varis) return; const h = cozum.shift(); for (const k in D) if (h && top_.x + D[k][0] === h[0] && top_.y + D[k][1] === h[1]) return yuru(k); }, ipucu() { const h = cozum.shift(); if (cozum.length) for (const k in D) if (top_.x + D[k][0] === h[0] && top_.y + D[k][1] === h[1]) return yuru(k); },
      adim(dt) {
        if (varis) { if ((varis.t += dt) > .55) sonuc(); } else sure -= dt;
        sal = Math.max(0, sal - dt);
        if (g.yon) { yuru(g.yon); g.yon = null; }
        else if (g.hit && g.mode === 'ptr') {
          { const dx = g.ptr.x - (X0 + top_.x * S + 41), dy = g.ptr.y - (Y0 + top_.y * S + 41); if (Math.hypot(dx, dy) > 24) yuru(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'r' : 'l' : dy > 0 ? 'd' : 'u'); }
        }
        const k = 1 - Math.exp(-18 * dt); top_.px += (top_.x - top_.px) * k; top_.py += (top_.y - top_.py) * k;
        if (sure <= 0) g.bit('Güneş çıktı. Bugün ' + g.skor + ' kardan adam kafasına kavuştu.');
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#3b8fb5'); rect(c, X0 - 12, Y0 - 12, N * S + 24, N * S + 30, '#2a6c8c', 20); rect(c, X0 - 12, Y0 - 12, N * S + 24, N * S + 24, '#d8eef7', 20);
        top_.z.forEach((z, i) => {
          const x = X0 + i % N * S, y = Y0 + (i / N | 0) * S; rect(c, x + 2, y + 2, S - 4, S - 4, z === 1 || z === 3 ? '#fff' : z === 0 ? '#a9c46c' : '#d8eef7', 12);
          if (z === 1) { oval(c, x + 26, y + 56, 11, 4, '#dcebf5'); oval(c, x + 54, y + 28, 9, 3, '#dcebf5'); }
          if (z === 0) for (const [a, b] of [[22, 52], [52, 34], [58, 60]]) line(c, [[x + a - 4, y + b - 7], [x + a, y + b], [x + a + 4, y + b - 7]], '#7f9d45', 3);
          if (z === 2) { rect(c, x + 36, y + 56, 10, 16, '#7a4a2c'); poly(c, [[x + 12, y + 60], [x + 70, y + 60], [x + 41, y + 26]], '#1f6b52'); poly(c, [[x + 19, y + 40], [x + 63, y + 40], [x + 41, y + 8]], '#2b8a68'); poly(c, [[x + 31, y + 22], [x + 51, y + 22], [x + 41, y + 8]], '#fff'); }
          if (z === 3) { const q = x + 41 + Math.sin(sal * 40) * sal * 14; line(c, [[q - 16, y + 48], [q - 34, y + 34]], '#7a4a2c', 4); line(c, [[q + 16, y + 48], [q + 34, y + 34]], '#7a4a2c', 4); disc(c, q, y + 54, 23, '#cfe2ee'); disc(c, q - 2, y + 52, 21, '#eef6fb'); rect(c, q - 17, y + 27, 34, 9, '#d8243c', 4); rect(c, q + 6, y + 30, 9, 22, '#a81529', 3); disc(c, q, y + 14, 17, '#d8243c'); text(c, bol.n, q, y + 16, 22, '#fff'); }
        });
        const r = Math.min(34, 17 + top_.n * 1.2), x = X0 + top_.px * S + 41, y = Y0 + top_.py * S + 41 - (varis ? Math.min(1, varis.t * 6) * 26 : 0); oval(c, x + 4, y + r * .8, r, r * .35, '#2a6c8c55'); disc(c, x, y, r, '#b9d5e6'); disc(c, x - 2, y - 3, r * .9, '#f4fafd'); text(c, top_.n, x, y + 1, 24, '#1d4d68');
      },
      ust(c) { bar(c, Math.ceil(Math.max(0, sure)) + ' sn', sure / 75, sure < 12 ? '#ff5a4f' : '#ffd23f'); text(c, 'Bölüm ' + (g.skor + 1), 584, 28 * HUD, 22 * HUD, '#fff', 'right'); }
    };
  }
});
