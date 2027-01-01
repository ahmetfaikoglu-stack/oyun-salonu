OYUNLAR.push({
  id: 'dev', ad: 'Uyuyan Dev', uc: true, is: "Dev horlarken yürü, sustuğu an taş kesil",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Dev, köyün bütün çoraplarını almış ve ayağına geçirmiş. Kış geliyor, sen de onları sahiplerine geri götürecek cesur cücesin.",
  nasil: [
    "Dev horlarken yürü; horultu ayak sesini bastırır. Sustuğu anda dur.",
    "Z harfleri silikleşiyorsa horultu bitmek üzeredir.",
    "Ayağındaki çorabı alıp kapıya dön. Süre yok; her çoraptan sonra devin uykusu biraz hafifler."
  ],
  dokun: "Yürümek için ekrana basılı tut, durmak için çek",
  tus: "Fare ya da parmak: basılı tutunca yürü · Klavye: boşluk", demoSure: 5.4,
  demo(g) { g.ptr.down = g.oyun.horlar(); },
  kur(g) {
    let x = 70, yon = 1, uyku = 0, hor = true, kal = 2.6, top_ = 2.6, adimT = 0, yurur = false; const renk = ['#e8433f', '#2fa7a0', '#f2a531', '#d45a93']; let r = 0;
    const gec = () => { hor = !hor; const z = Math.min(1, g.skor / 14); kal = top_ = hor ? rnd(1.1, 2.7 - z * 1.1) : rnd(.7, 1.9); if (hor) g.ses(70, kal * .9, 'sawtooth', 110, .07); };
    return {
      horlar: () => hor && kal > .15,
      adim(dt) {
        if ((kal -= dt) < 0) gec();
        yurur = g.hold || g.ax !== 0;
        if (yurur) {
          x += yon * 130 * dt; if ((adimT += dt) > .2) { adimT = 0; g.ses(hor ? 160 : 420, .05, 'square', 90, hor ? .03 : .1); }
          if (!hor && top_ - kal > .13) uyku += dt * 1.25;
        } else uyku = Math.max(0, uyku - dt * .05);
        if (yon > 0 && x > 505) { yon = -1; g.ses(600, .15, 'triangle', 1000); g.soyle('Çorap sende, şimdi kapıya!'); }
        if (yon < 0 && x < 70) { yon = 1; g.puan(1, 90, 430); r++; uyku = Math.max(0, uyku - .25); }
        if (uyku >= 1) g.bit('Dev tek gözünü açtı. Köy bir gece daha çorapsız kaldı.');
      },
      ciz(c) {
        const Y = On({ gok: ['#2a4a5c', '#3d6b74'], yer: '#6a4a3a', gunes: [-.5, .7, .7], gunesRenk: '#ffdca8', guc: .8, ortam: .6 }), X = KX, n = hor ? Math.sin((1 - kal / top_) * Math.PI) : 0;
        U.kutu(0, 1, -3, 12, 9, .3, '#41707c'); for (let i = -7; i < 8; i++) U.kutu(i * .8, 1, -2.84, .3, 9, .04, '#4a7c88'); U.kutu(0, -3.05, -2.7, 12, .3, .2, '#7a4a30'); U.kutu(0, Y(560), 0, 12, 1.9, 6.4, '#9a5c3a', { parlak: .4 }); for (let i = 0; i < 5; i++) U.kutu(0, Y(503) + .005, -2.4 + i * 1.3, 12, .02, .04, '#6d3b25'); U.elips(X(330), Y(504), 1.2, 3.2, .05, 1.2, '#c0505a'); U.elips(X(330), Y(504) + .02, 1.2, 2.5, .05, .9, '#e8c078');
        U.yumusak(X(265), Y(110), -2.75, 2.3, 2.1, .2, '#e8d9b0'); U.kutu(X(265), Y(110), -2.63, 1.95, 1.75, .04, '#16243f'); U.kure(X(288), Y(92), -2.55, .34, '#fff3c4', { isik: 1 }); for (let i = 0; i < 7; i++) U.kure(X(215 + kesr(i) * 100), Y(65 + kesr(i + 5) * 85), -2.58, .025, '#ffffff', { isik: 1 }); U.kutu(X(265), Y(110), -2.5, .09, 1.8, .06, '#e8d9b0'); U.kutu(X(265), Y(110), -2.5, 2, .09, .06, '#e8d9b0'); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) U.elips(X(265) + s * (1.2 + i * .14), Y(112), -2.45, .1, 1.15, .1, i % 2 ? '#a8384a' : '#c84a58');
        U.yumusak(X(65), Y(405), -2.5, 1.5, 2.9, .3, '#4a2618'); U.kutu(X(65), Y(408), -2.3, 1.16, 2.6, .04, '#ffcf70', { isik: .9 }); U.yumusak(X(20), Y(405), -2, .16, 2.6, 1, '#7a4428'); U.yumusak(X(500), Y(215), -2.6, 2.4, .14, .5, '#8a5232'); for (let i = 0; i < 5; i++) U.yumusak(X(445 + i * 25), Y(188), -2.55, .26, .6 + kesr(i) * .25, .36, ['#d8644a', '#4a90a0', '#e8b04a', '#7a5a9a', '#5aa070'][i]);
        // Yatak ve dev
        for (const x of [160, 574]) { U.yumusak(X(x), Y(x < 300 ? 425 : 405), -1.1, .4, x < 300 ? 2 : 2.7, 2, '#6a3a22', { parlak: .4 }); U.kure(X(x), Y(x < 300 ? 360 : 318), -.3, .22, '#8a5232', { parlak: .5 }); } U.yumusak(X(366), Y(443), -1.1, 6.8, .7, 2, '#7d4830', { parlak: .4 }); U.yumusak(X(366), Y(418), -1.1, 6.5, .4, 1.9, '#f4ecdc'); U.elips(X(212), Y(398), -.9, 1, .42, .8, '#ffffff');
        const S = 1 + n * .1; U.elips(X(372), Y(392), -.9, 2.15, 1.05 * S, .95, '#d04558', { parlak: .1 }); U.elips(X(495), Y(394), -.8, 1.15, .55, .75, '#d04558', { parlak: .1 }); for (let i = 0; i < 12; i++) { const a_ = (i % 6) / 5 * 2.2 + .47, b = i < 6 ? .25 : .75; U.kure(X(372) - Math.cos(a_) * 2.1 * Math.cos(b * .9), Y(392) + Math.sin(a_) * 1.02 * S * Math.cos(b * .9), -.9 + Math.sin(b) * .98, .14, i % 2 ? '#ffd98a' : '#ffffff'); } U.elips(X(285), Y(405), -.3, .35, .5, .5, '#fff4e4');
        U.grup([X(228), Y(366), -.5], { s: 1, r: [0, 0, .12] }, () => { U.kure(0, 0, 0, .78, '#efb08c'); U.elips(-.25, .22, -.12, .72, .68, .72, '#a04a28'); U.elips(.12, -.45, .35, .55, .38, .45, '#a04a28'); U.kure(.3, .02, .72, .22, '#e0907a'); for (const s of [-1, 1]) U.elips(.3 + s * .27, -.2, .7, .3, .13, .14, '#8b3f22', { r: [0, 0, s * -.25] }); U.elips(.3, -.38, .72, .12 + n * .08, .05 + n * .16, .08, '#5a1418'); const ac = uyku > .6 && !hor; for (const s of [-1, 1]) if (ac && s > 0) { U.kure(.55, .24, .62, .14, '#ffffff'); U.kure(.58, .22, .74, .07, '#2a1a10'); } else U.elips(.3 + s * .25, .24, .7, .11, .025, .03, '#6a2c18'); for (const s of [-1, 1]) U.elips(.3 + s * .25, .42, .64, .15, .045, .05, '#8b3f22', { r: [0, 0, s * .2] }); U.elips(-.1, .62, .1, .62, .3, .55, '#4a80c0'); U.cubuk([-.1, .8, .1], [-.8, .9 + n * .1, .2], .12, '#4a80c0'); U.kure(-.85, .9 + n * .1, .2, .18, '#ffffff'); });
        const corap = (x, y, z, s, col) => U.grup([x, y, z], { s }, () => { U.silindir(0, .2, 0, .17, .5, col); U.elips(.14, -.06, 0, .3, .17, .17, col); U.silindir(0, .44, 0, .19, .12, '#ffffff'); U.halka(0, .2, 0, .18, '#ffffff'); U.kure(.36, -.06, 0, .12, '#ffffff'); }), al = yon < 0; U.elips(X(540), Y(378), -.4, .2, .36, .2, '#efb08c'); U.elips(X(540), Y(352), -.3, .26, .22, .3, '#efb08c'); if (!al) corap(X(534), Y(368), -.2, 1.15, renk[r % 4]);
        // Cüce
        const zp = yurur ? Math.abs(Math.sin(g.t * 13)) * .1 : 0, w = yurur ? Math.sin(g.t * 13) * .16 : 0; U.grup([X(x), Y(552) + zp, 2], { s: 1.05, r: [0, yon > 0 ? 1 : -1, 0] }, () => { for (const s of [-1, 1]) { U.cubuk([s * .12, .32, 0], [s * .13, .08, s * w], .08, '#2f5a48'); U.elips(s * .13, .06, s * w + .05, .1, .07, .16, '#4a2a1c'); U.cubuk([s * .24, .62, 0], [s * .3, .42, s * -w + .08], .07, '#f0c83f'); U.kure(s * .3, .4, s * -w + .1, .075, '#f3c6a0'); } U.elips(0, .52, 0, .27, .3, .24, '#f0c83f'); U.halka(0, .42, 0, .26, '#6a3a22'); U.kure(0, .93, .02, .25, '#f3c6a0'); U.elips(0, .8, .14, .2, .17, .14, '#ffffff'); U.kure(0, .92, .27, .07, '#f0907a'); Sus.goz(0, 1, .2, .045, .1, 0, .5); U.koni(0, 1.3, -.03, .28, .62, '#e0402f', { r: [-.18, 0, 0] }); U.halka(0, 1.06, 0, .26, '#ffffff'); U.kure(0, 1.6, -.1, .09, '#ffffff'); if (al) U.grup([0, .55, -.34], { r: [0, 0, .4] }, () => corap(0, 0, 0, .8, renk[r % 4])); });
        U.yumusak(X(118), Y(470), -.6, .8, .12, .6, '#8a5232'); U.silindir(X(118), Y(488), -.6, .07, .5, '#6a3a22'); U.silindir(X(118), Y(448), -.6, .1, .5, '#fff6e0'); U.koni(X(118), Y(426) + .03, -.6, .07, .26 + Math.sin(g.t * 11) * .03, '#ffc040', { isik: 1 }); U.isik(X(118), Y(426), .2, '#ffb050', 3.4); U.bitir(c);
        c.save(); c.globalCompositeOperation = 'lighter'; isikla(c, 118, 424, 120, '#ffb050', .45 + Math.sin(g.t * 9) * .04); isikla(c, 65, 420, 170, '#ffc860', .3); isikla(c, 288, 92, 90, '#fff0b0', .35); c.restore();
        if (hor) for (let i = 0; i < 3; i++) { const q = (g.t * .7 + i / 3) % 1; c.globalAlpha = (1 - q) * Math.min(1, kal * 2.4); yaz3(c, 'Z', 285 + q * 80 + i * 5, 330 - q * 180, 26 + q * 38, '#fff'); } c.globalAlpha = 1;
      },
      ust(c) { bar(c, 'Uyanma', uyku, uyku > .6 ? '#ff5a4f' : '#ffd23f'); text(c, 'Çorap ' + g.skor, 584, 28 * HUD, 22 * HUD, '#fff', 'right'); }
    };
  }
});
