OYUNLAR.push({
  id: 'golge', ad: 'Gölgeye Kaç', uc: true, is: "Külahından firar etmiş bir dondurma, öğle güneşinde",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Öğle vakti, kızgın bir meydan ve külahından firar etmiş bir dondurma. Tek dostun, tepeden geçen bulutlar.",
  nasil: [
    "Güneşte erir, bulut gölgesinde yeniden serinlersin.",
    "Her kiraz 1 puan. Uzaktaki kiraz için güneşe çıkmaya değer mi, sen karar ver.",
    "Bulutlar zamanla küçülür ve hızlanır."
  ],
  dokun: "Ekranın herhangi bir yerinde parmağını kaydır, dondurma o yöne gider", surukle: true,
  tus: "Fare ya da parmak: dondurma peşinden gelir · Klavye: ok tuşları",
  demo(g, t) { const b = g.oyun.bulut[0]; g.ptr.x = b.x; g.ptr.y = b.y; },
  kur(g) {
    const p = { x: 300, y: 300 }; let erime = 0;
    const yeni = x => ({ x, y: rnd(60, 540), v: rnd(26, 52), s: rnd(1.05, 1.4), top: [[-44, 8, 40], [0, -10, 54], [46, 8, 42], [4, 22, 44]] });
    const bulut = [300, 60, 520, -80].map(yeni); bulut[0].y = 300;
    const kiraz = [];
    const olcek = b => b.s * Math.max(.62, 1 - g.t / 200);
    const golgede = (x, y) => bulut.some(b => b.top.some(q => Math.hypot(x - b.x - q[0] * olcek(b), y - b.y - q[1] * olcek(b)) < q[2] * olcek(b)));
    return {
      bulut, p, kiraz, get erime() { return erime; },
      adim(dt) {
        for (const b of bulut) { b.x += b.v * dt * (1 + g.t / 90); if (b.x > 720) Object.assign(b, yeni(-120)); }
        g.takip(p, 250, dt);
        while (kiraz.length < 3) kiraz.push({ x: rnd(50, 550), y: rnd(70, 550) });
        for (let i = 3; i--;) if (dist(kiraz[i], p) < 42) { g.puan(1, p.x, p.y - 30, '#b3122e'); g.toz(kiraz[i].x, kiraz[i].y, '#d91e3f'); kiraz.splice(i, 1); }
        erime = clamp(erime + (golgede(p.x, p.y) ? -.34 : .15 + g.t / 900) * dt, 0, 1);
        if (erime >= 1) g.bit('Meydanda pembe bir su birikintisi kaldı. Bir de mutlu bir kedi.');
      },
      ciz(c) {
        const Z = Tepe({ gok: ['#ffe9b0', '#ffd98a'], yer: '#d8a860', gunes: [0, 1, .02], gunesRenk: '#fff0cc', guc: 1.05, ortam: .5 }), X = KX;
        for (let j = -1; j < 9; j++) for (let i = -1; i < 9; i++) { const q = (i * 7 + j * 5 + 70) % 4; U.yumusak(X(i * 80 + (j % 2 ? 0 : 40)), -.1 - kesr(i * 9 + j) * .03, Z(j * 76 + 38), 1.28, .2, 1.45, ['#f6c469', '#ffd98c', '#fbcf78', '#ffe2a2'][q], { parlak: .12 }); } U.kutu(0, -.24, 0, 14, .1, 16, '#c99347');
        for (const b of bulut) for (const q of b.top) { const s = olcek(b); U.koy('kure', X(b.x + q[0] * s), 9, Z(b.y + q[1] * s), q[2] * s / 30, 1, q[2] * s / 30 / Math.sin(1), '#ffffff', { golge: true }); }
        for (const [x, y] of [[16, 20], [584, 20], [16, 585], [584, 585]]) { U.yumusak(X(x), .2, Z(y), .9, .5, .9, '#d9764a'); for (let i = 0; i < 6; i++) U.kure(X(x) + Math.cos(i) * .25, .55 + kesr(i) * .15, Z(y) + Math.sin(i) * .25, .2, i % 2 ? '#5aa04e' : '#ff8ab0'); }
        U.grup([X(556), 0, Z(315)], { r: [0, .5, 0] }, () => { const n = Math.sin(g.t * 2) * .01; U.elips(0, .16, 0, .42, .2 + n, .28, '#8a8f9c'); U.kure(.36, .22, .12, .17, '#8a8f9c'); for (const s of [-1, 1]) U.koni(.36 + s * .09, .4, .1, .06, .14, '#8a8f9c'); U.halka(-.1, .1, .1, .34, '#a5aab8'); });
        for (const k of kiraz) U.grup([X(k.x), .08 + Math.abs(Math.sin(g.t * 3 + k.x)) * .1, Z(k.y)], { s: 1.15 }, () => { for (const s of [-1, 1]) { U.kure(s * .16, .16, 0, .17, s < 0 ? '#e8193f' : '#c81236', { parlak: 1 }); U.cubuk([s * .16, .3, 0], [.05, .62, 0], .022, '#4a8a34'); } U.elips(.18, .62, 0, .15, .03, .08, '#5fae3c'); });
        const er = erime, zip = Math.hypot(p.vx || 0, p.vy || 0) > 20 ? Math.abs(Math.sin(g.t * 11)) * .1 : 0; U.silindir(X(p.x), .012, Z(p.y) + .1, .34 + er * .5, .02, '#ff9dc0', { parlak: 1 }); U.silindir(X(p.x) + .25 * er, .011, Z(p.y) + .3, .15 + er * .32, .02, '#ff9dc0', { parlak: 1 });
        U.grup([X(p.x), zip, Z(p.y) + .25], { s: 1.25, r: [0, 0, clamp(-(p.vx || 0) / 900, -.25, .25)] }, () => {
          for (const s of [-1, 1]) { U.cubuk([s * .1, .16, 0], [s * .13, 0, Math.sin(g.t * 11) * s * zip * 1.5], .035, '#8a4a20'); U.elips(s * .13, .03, .04, .07, .04, .1, '#e8344a'); U.cubuk([s * .26, .55, .05], [s * .46, .5 + zip * 2, .1], .035, '#8a4a20'); }
          U.grup([0, .46, 0], { r: [Math.PI, 0, 0] }, () => { U.koni(0, 0, 0, .33, .72, '#dc9040', { parlak: .1 }); for (let i = 0; i < 3; i++) U.halka(0, -.25 + i * .18, 0, .3 - i * .09, '#b8702a'); });
          const r = .4 - er * .14; U.kure(0, .95 - er * .1, 0, r, '#ff7fae', { parlak: .7 }); U.elips(0, .8 - er * .06, 0, .36, .12, .36, '#ff9dc0', { parlak: .7 }); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; U.elips(Math.cos(a) * .31, .73 - er * .16, Math.sin(a) * .31, .085, .11 + er * .16, .085, '#ff8fb8', { parlak: .7 }); }
          U.kure(0, 1.3 - er * .3, 0, .11, '#e8193f', { parlak: 1 }); for (let i = 0; i < 7; i++) U.grup([Math.cos(i * 2.3) * r * .7, .97 - er * .1 + Math.sin(i * 3) * .18, Math.sin(i * 2.3) * r * .7], { r: [i, i, i] }, () => U.silindir(0, r * .25, 0, .02, .09, ['#ffe27a', '#8fe0ff', '#ffffff'][i % 3]));
          Sus.goz(0, .98 - er * .1, r * .84, .075, .14, (p.vx || 0) / 250, -(p.vy || 0) / 250); if (er > .5) U.elips(0, .8 - er * .08, r * .95, .06, .08, .04, '#7a1f3a'); else U.elips(0, .82, r * .98, .08, .025, .03, '#7a1f3a'); }); U.bitir(c);
      },
      ust(c) { bar(c, 'Serinlik', 1 - erime, erime > .6 ? '#ff5a4f' : '#6fd3ff'); }
    };
  }
});
