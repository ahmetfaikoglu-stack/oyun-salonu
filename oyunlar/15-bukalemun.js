OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'bukalemun', ad: 'Utangaç Bukalemun', uc: true, is: 'Görünmezliğin sırrı doğru tonda', can: 3,
  hikaye: 'Çiçek tarlalarından geçmek zorunda olan utangaç bir bukalemun. Yukarıda aç bir atmaca, aşağıda bin bir renk.',
  nasil: ['Parmağın bukalemunun rengini belirler. Rengini arkandaki tarlaya uydur.', 'Renk tutmadıkça atmacanın gözü açılır. Göz tam açılırsa saldırır.', 'Gizlice geçtiğin her tarla 1 puan. Tarlalar daralır, tonlar birbirine yaklaşır.'],
  dokun: 'Parmağını sola ve sağa götür, renk değişsin', tus: 'Fare: sola ve sağa · Klavye: sol ve sağ ok', demoSure: 7,
  demo(g) { g.ptr.x = g.oyun.ton() / 330 * 540 + 30; },
  kur(g) {
    let h = 100, yol = 0, sup = 0, temiz = true, son = 0; const X = 210, ban = [{ x: -100, w: 520, h: 100 }];
    const uret = () => { while (ban[ban.length - 1].x + ban[ban.length - 1].w < yol + 1000) { const s = ban[ban.length - 1], n = ban.length + son; let q; do { q = rnd(0, 330); } while (Math.abs(q - s.h) < Math.max(28, 80 - n * 2)); ban.push({ x: s.x + s.w, w: Math.max(170, rnd(290, 380) - n * 5), h: q }); } }; uret();
    const simdi = () => ban.find(b => yol + X >= b.x && yol + X < b.x + b.w), pay = () => Math.max(17, 32 - g.skor * .5);
    const renk = (t, d = 62, l = 55) => `hsl(${t} ${d}% ${l}%)`;
    return {
      ton: () => (ban.find(b => yol + X + 24 >= b.x && yol + X + 24 < b.x + b.w) || ban[0]).h,
      adim(dt) {
        if (g.mode === 'key') h = clamp(h + g.ax * 210 * dt, 0, 330); else h += (clamp((g.ptr.x - 30) / 540, 0, 1) * 330 - h) * (1 - Math.exp(-14 * dt));
        yol += (105 + Math.min(130, g.skor * 3)) * dt; uret();
        const b = simdi(), fark = Math.abs(b.h - h), ok = fark < pay(); sup = clamp(sup + (ok ? -.8 : .2 + Math.min(.3, fark / 400)) * dt, 0, 1);
        if (!b.girdi) { b.girdi = true; if (yol > 200) { if (temiz) { g.puan(1, X, 380); } temiz = true; } }
        if (sup >= 1) { sup = 0; temiz = false; g.toz(X, 430, renk(h), 24); g.soyle('Atmaca seni gördü!'); g.yara('Atmaca renk körü değilmiş.'); }
        if (ban[0].x + ban[0].w < yol - 200) { ban.shift(); son++; }
      },
      ciz(c) {
        const Y = On({ gok: ['#6cc4ee', '#dff5f8'], yer: '#c8c0a0', gunesRenk: '#fff4dc', guc: .9, ortam: .68 }), P = KX;
        U.kure(P(90), Y(90), -6, .62, '#fff0a0', { isik: 1 }); for (let i = 0; i < 3; i++) Sus.bulut(P((i * 270 + 700 - yol * .08 % 810) % 810 - 100), Y(70 + i * 50), -5, .7); for (let i = 0; i < 9; i++) { const x = ((i * 130 - yol * .25) % 1170 + 1170) % 1170 - 240; U.elips(P(x), Y(245), -4.5, 1.7, .9 + kesr(i) * .7, .6, i % 2 ? '#9fd0b0' : '#8ac4a8', { parlak: 0 }); }
        for (const b of ban) { const x = b.x - yol; if (x > 660 || x + b.w < -40) continue; const C = hsl(b.h, 62, 55), A = hsl(b.h, 66, 67), K = hsl(b.h, 55, 42); const l = Math.max(x, -40), r = Math.min(x + b.w, 650); U.kutu(P((l + r) / 2), Y(430), -1.5, (r - l) / 60, 6.6, .6, C, { parlak: 0 });
          for (let i = Math.max(0, Math.floor((-60 - x) / 42)); i < b.w / 42; i++) { const px = x + 20 + i * 42; if (px > 660) break; if (px < x + b.w - 8) U.kure(P(px), Y(236) + kesr(i) * .12, -1.5, .42, C, { parlak: 0 }); for (let j = 0; j < 8; j++) { const q = px + (j % 2) * 21, y = 262 + j * 44; if (q > x + b.w - 14 || q < -30 || q > 630) continue; const w = Math.sin(g.t * 1.5 + q / 40 + j) * .04; for (let n = 0; n < 5; n++) { const e = n * TAU / 5 + j; U.elips(P(q) + w + Math.cos(e) * .13, Y(y) + Math.sin(e) * .13, -1.14, .1, .1, .05, A, { parlak: .05 }); } U.kure(P(q) + w, Y(y), -1.1, .07, K); } } }
        U.silindir(0, Y(472), -.1, .17, 12, '#8a5836', { r: [0, 0, TAU / 4], parlak: .1 }); for (let i = 0; i < 8; i++) { const x = ((i * 95 - yol) % 760 + 760) % 760 - 80; U.elips(P(x), Y(472) + .1, .05, .13, .1, .12, '#6e4428'); U.grup([P(x + 30), Y(458), .05], { r: [0, 0, .6] }, () => U.elips(.14, .05, 0, .2, .05, .1, '#6fbf4a')); }
        const a = hsl(h, 62, 55), k = hsl(h, 55, 43), q = Math.sin(g.t * 7) * .08, o = { parlak: .3 }; U.grup([P(X), Y(440), .15], { s: 1.1 }, () => {
          for (let i = 0; i < 24; i++) { const e = i * .38 - 1, r = .46 - i * .0165; U.kure(-1.38 + Math.cos(e) * r, -.02 - Math.sin(e) * r, -.02, .115 - i * .0025, i % 4 === 3 ? k : a, o); } U.cubuk([-1.12, .3, 0], [-.6, .2, 0], .12, a, o);
          U.elips(-.25, .22, 0, .72, .36, .28, a, o); U.elips(-.22, .08, .05, .55, .24, .26, hsl(h, 60, 64), o); for (let i = 0; i < 8; i++) U.koni(-.78 + i * .16, .5 + Math.sin(i / 7 * Math.PI) * .1, 0, .06, .17, k, o); for (let i = 0; i < 4; i++) for (const r of [0, 1]) U.kure(-.6 + i * .24, .3 - r * .16, .24, .05, k, o);
          for (const [x, z, s] of [[-.62, .18, 1], [-.3, -.18, -1], [.18, .18, -1], [.42, -.18, 1]]) { U.cubuk([x, .05, z], [x + .1 * s + q * s, -.14, z * 1.3], .07, z > 0 ? a : k, o); U.cubuk([x + .1 * s + q * s, -.14, z * 1.3], [x + q * 1.5 * s, -.34, z], .06, z > 0 ? a : k, o); U.elips(x + q * 1.5 * s + .04, -.36, z, .11, .05, .08, k, o); }
          U.elips(.72, .28, 0, .42, .3, .26, a, o); U.elips(.98, .2, 0, .24, .18, .2, a, o); U.koni(.5, .68, 0, .2, .42, a, { r: [0, 0, .5], ...o }); U.cubuk([.82, .12, .23], [1.18, .16, .13], .018, k); U.kure(.74, .36, .2, .19, k, o); U.kure(.74, .36, .29, .135, '#ffffff'); U.kure(.78 - sup * .05, .38 + sup * .06, .39, .065, '#1a1020', { parlak: 1 }); U.elips(.96, .1, .19, .07, .04, .03, '#ff9ab0', { saydam: .6 }); });
        const ax = P(400 + Math.sin(g.t * .8) * 90 - sup * 120), ay = Y(120 + Math.sin(g.t * 1.7) * 14 + sup * 60), kn = Math.sin(g.t * 5) * .3; U.grup([ax, ay, .5], { s: 1.15 }, () => { for (const s of [-1, 1]) U.grup([s * .25, .05, 0], { r: [0, 0, s * (.25 + kn)] }, () => { U.elips(s * .5, 0, 0, .58, .14, .24, '#7a4c34'); U.elips(s * 1, .04, 0, .42, .09, .18, '#5e3826'); for (let i = 0; i < 4; i++) U.elips(s * (.5 + i * .25), -.14, .02, .07, .2, .05, i % 2 ? '#8f5e40' : '#6b4530', { r: [0, 0, s * .2] }); }); U.elips(0, -.1, 0, .33, .46, .28, '#8a5a3c'); U.elips(0, -.2, .14, .22, .32, .18, '#f0d8b4'); U.kure(0, .28, .08, .29, '#8a5a3c'); U.elips(0, -.6, -.05, .18, .2, .06, '#6b4530'); for (const s of [-1, 1]) { U.elips(s * .13, .3, .29, .12, .025 + sup * .1, .09, '#ffffff'); U.kure(s * .13 - .03, .28, .37, .025 + sup * .035, '#1a1020'); U.elips(s * .13, .4 + sup * .04, .32, .14, .035, .06, '#5e3826', { r: [0, 0, s * .3] }); U.elips(s * .12, -.54, .12, .07, .08, .1, '#f0a030'); } U.koni(0, .17, .39, .07, .2, '#f0a030', { r: [2.1, 0, 0] }); }); U.bitir(c);
        rect(c, 24, 548, 552, 42, '#0005', 21); c.save(); c.beginPath(); c.roundRect(30, 554, 540, 28, 14); c.clip(); for (let i = 0; i < 54; i++) rect(c, 30 + i * 10, 554, 10.5, 28, hsl(i / 54 * 330, 62, 55)); rect(c, 30, 554, 540, 10, '#ffffff38'); c.restore(); const z = 30 + h / 330 * 540; disc(c, z, 570, 23, '#0004'); disc(c, z, 568, 22, '#fff'); disc(c, z, 568, 16, a);
      },
      ust(c) { bar(c, 'Atmacanın gözü', sup, sup > .6 ? '#ff5a4f' : '#ffd23f'); }
    };
  }
});
