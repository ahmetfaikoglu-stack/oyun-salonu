OYUNLAR.push({
  id: 'cayci', ad: 'Vapurda Çaycı', uc: true, is: "Boğaz dalgalı, tepsi dolu, müşteri sabırsız", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Vapur Boğaz'ın ortasında, lodos sert, tepside tavşan kanı çaylar. Bir damla bile dökülmesin.",
  nasil: [
    "Pencereden ufka bak: vapur ne yana yatıyorsa tepsiyi öbür yana eğ.",
    "Tepsiye zamanla yeni bardaklar eklenir. Bardak çoğaldıkça puan hızlanır.",
    "Üç bardak düşerse mesai biter."
  ],
  dokun: "Parmağını sola ve sağa götür, tepsi o yana eğilsin",
  tus: "Fare ya da parmak: sola ve sağa götürerek eğ · Klavye: sol ve sağ ok", demoSure: 14,
  demo(g) { const o = g.oyun; g.ptr.x = 300 + 260 * clamp(-o.sal() / .5 - (o.ort() * .004 + o.hiz() * .006), -1, 1); },
  kur(g) {
    const L = 205, bar_ = []; let egim = 0, sayac = 0, ek = 0;
    const sal = () => (Math.sin(g.t * .9) * .6 + Math.sin(g.t * 1.7 + 1) * .4) * Math.min(.36, .15 + g.t * .004);
    const ekle = () => { for (let i = 0; i < 40; i++) { const s = rnd(-120, 120); if (bar_.every(b => Math.abs(b.s - s) > 46)) return bar_.push({ s, v: 0, h: 120, f: rnd(.8, 1.5) }); } };
    ekle(); ekle();
    const ort = () => bar_.reduce((a, b) => a + b.s, 0) / (bar_.length || 1), hiz = () => bar_.reduce((a, b) => a + b.v, 0) / (bar_.length || 1);
    return {
      sal, ort, hiz,
      adim(dt) {
        const hedef = g.mode === 'key' ? clamp(egim + g.ax * .16, -.5, .5) : clamp((g.ptr.x - 300) / 260, -1, 1) * .5;
        egim += (hedef - egim) * (1 - Math.exp(-9 * dt));
        if (g.mode === 'key' && !g.ax) egim *= 1 - dt * 1.2;
        if ((ek += dt) > 7 || !bar_.length) { ek = 0; if (bar_.length < 7) { ekle(); g.ses(1300, .1, 'sine', 1700); } }
        const T = egim + sal(); bar_.sort((a, b) => a.s - b.s);
        for (const b of bar_) { b.h = Math.max(0, b.h - 420 * dt); if (b.h) continue; b.v += (Math.sin(T) * 800 - b.v * b.f) * dt; b.s += b.v * dt; }
        for (let i = 1; i < bar_.length; i++) { const p = bar_[i - 1], q = bar_[i], e = 38 - (q.s - p.s); if (e > 0) { p.s -= e / 2; q.s += e / 2; const v = (p.v + q.v) / 2; if (Math.abs(p.v - q.v) > 60) g.ses(1800, .06, 'sine', 1500, .06); p.v = q.v = v; } }
        for (let i = bar_.length; i--;) if (Math.abs(bar_[i].s) > L) { const b = bar_.splice(i, 1)[0]; g.toz(300 + b.s * 1.1, 420, '#b3401a', 22, 260); g.yara('Çaylar güverteye, sen kaptanın odasına.'); }
        if ((sayac += dt * bar_.length) > 4) { sayac -= 4; g.skor++; }
      },
      ciz(c) {
        const Y = On({ gok: ['#9fd8f0', '#e4f6fa'], yer: '#c8a070', gunesRenk: '#fff2d8', guc: .95, ortam: .62 }), X = KX, S = sal(), T = egim + S;
        U.grup([0, Y(190), -6], { r: [0, 0, S * 1.2] }, () => { // pencereden Boğaz
          U.kutu(0, -3.2, 0, 20, 6, 1, '#1f8aa4', { parlak: .9, isik: .6 }); for (let i = 0; i < 34; i++) { const x = ((i * 97 + g.t * 30) % 1000 - 500) / 60; U.elips(x, -.35 - kesr(i) * 1.5, .5, .25, .035, .03, '#a8e4ee'); } for (let i = 0; i < 9; i++) U.elips(-8 + i * 2, -.3, -1.5, 1.6, .5 + kesr(i) * .8, .6, i % 2 ? '#5f9a7a' : '#4f8a78', { parlak: 0 });
          U.yumusak(-.7, .15, -.6, 1.5, .8, .5, '#e8d8c0'); U.kure(-.7, .58, -.6, .58, '#8ab0c0', { parlak: .8 }); for (const q of [-1, 1]) { U.kure(-.7 + q * .7, .42, -.6, .25, '#8ab0c0', { parlak: .8 }); U.silindir(-.7 + q * 1.15, .75, -.6, .07, 1.9, '#f0e4d0'); U.koni(-.7 + q * 1.15, 1.85, -.6, .1, .42, '#6a8a9a'); } U.silindir(3, .1, .2, .22, .9, '#fff6ea'); U.yumusak(3, -.2, .2, .9, .3, .5, '#d8c0a0'); U.koni(3, .72, .2, .3, .4, '#b9502c'); U.kure(4.4, 1.6, -1, .42, '#fff2b8', { isik: 1 });
          for (let i = 0; i < 4; i++) { const x = ((i * 3.1 + g.t * .4) % 12) - 6, y = 1.1 + kesr(i) * .5; for (const q of [-1, 1]) U.elips(x + q * .13, y + Math.sin(g.t * 8 + i) * .05, .6, .15, .025, .04, '#ffffff', { r: [0, 0, q * (.35 + Math.sin(g.t * 8 + i) * .3)] }); } });
        for (const [x, y, w, h] of [[0, 4.55, 11, 1.2], [0, -2.2, 11, 4.9], [-4.95, 1, 1.3, 9], [4.95, 1, 1.3, 9]]) U.kutu(x, y, -1, w, h, .5, '#f6e8cc'); for (let i = -9; i < 10; i++) U.kutu(i * .55, -1.9, -.73, .03, 3.6, .03, '#e2cda6'); for (const [x, y, w, h] of [[0, 4.05, 9.1, .3], [0, .12, 9.1, .3], [-4.4, 2.1, .3, 4.1], [4.4, 2.1, .3, 4.1], [0, 2.1, .26, 4]]) U.yumusak(x, y, -.62, w, h, .3, '#9a5628', { parlak: .5 }); for (const q of [-1, 1]) for (const r of [-1, 1]) U.kure(q * 4.4, r * 1.96 + 2.08, -.44, .08, '#e8c060', { parlak: 1 });
        U.kutu(0, -4.35, 0, 12, 1.5, 3, '#8f4f28', { parlak: .5 }); for (let i = -5; i < 6; i++) U.kutu(i * 1.05, -4.35, 1.51, .04, 1.5, .02, '#6a3818'); U.yumusak(0, -3.62, .3, 12, .16, 2.8, '#b0683a', { parlak: .6 }); for (const q of [-1, 1]) { U.halka(q * 4.4, -2.5, -.55, .62, '#fff6ea', { r: [TAU / 4, 0, 0] }); for (let i = 0; i < 4; i++) U.yumusak(q * 4.4 + Math.cos(i * TAU / 4 + .8) * .54, -2.5 + Math.sin(i * TAU / 4 + .8) * .54, -.53, .22, .22, .2, '#e8402f'); }
        U.grup([0, Y(440), 1], {}, () => {
          U.silindir(0, -2.1, 0, .36, 2.6, '#ffffff'); U.halka(0, -.86, 0, .37, '#e8eef2'); U.elips(0, -.55, 0, .38, .34, .3, '#efb088'); for (let i = 0; i < 4; i++) U.elips(-.27 + i * .18, -.2, .12, .08, .22, .1, '#efb088'); U.elips(.36, -.34, .2, .1, .22, .1, '#efb088', { r: [0, 0, -.7] });
          U.grup([0, 0, 0], { r: [0, 0, -T] }, () => { const B = L / 60 + .2; U.elips(0, -.1, 0, B, .1, .8, '#c8d0d6', { parlak: 1 }); U.yumusak(0, -.06, 0, B * 2, .08, 1.3, '#e8eef2', { parlak: 1 }); for (const q of [-1, 1]) U.kure(q * B, -.05, 0, .12, '#e8c060', { parlak: 1 });
            U.profil = [[0, 0], [.18, 0], [.21, .05], [.17, .2], [.14, .36], [.17, .52], [.23, .74], [.24, .8]]; for (const b of bar_) U.grup([b.s / 60, b.h / 60, 0], { r: [0, 0, clamp(b.v / 900, -.2, .2)] }, () => { U.silindir(0, .02, 0, .34, .04, '#ffffff', { parlak: 1 }); U.halka(0, .04, 0, .33, '#e8344a'); U.koy('torna', 0, .06, 0, .9, .84, .9, '#c8401a', { parlak: 1, isik: .22 }); U.koy('torna', 0, .05, 0, 1.06, 1.06, 1.06, '#f4fbff', { saydam: .34, parlak: 1 }); U.halka(0, .9, 0, .25, '#ffffff', { saydam: .8, parlak: 1 }); U.yumusak(.3, .08, .16, .12, .1, .12, '#ffffff'); for (let i = 0; i < 3; i++) { const f = (g.t * .6 + i / 3 + b.f) % 1; U.kure(Math.sin(g.t * 3 + i * 2 + b.f * 9) * .08, 1 + f * .7, 0, .06 + f * .07, '#ffffff', { saydam: .5 * (1 - f), isik: .5 }); } }); }); }); U.bitir(c);
      }
    };
  }
});
