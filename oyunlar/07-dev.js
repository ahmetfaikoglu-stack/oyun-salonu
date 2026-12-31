OYUNLAR.push({
  id: 'dev', ad: 'Uyuyan Dev', is: "Dev horlarken yürü, sustuğu an taş kesil",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Dev, köyün bütün çoraplarını almış ve ayağına geçirmiş. Kış geliyor, sen de onları sahiplerine geri götürecek cesur cücesin.",
  nasil: [
    "Dev horlarken yürü; horultu ayak sesini bastırır. Sustuğu anda dur.",
    "Z harfleri silikleşiyorsa horultu bitmek üzeredir.",
    "Ayağındaki çorabı alıp kapıya dön. Her çorap muma birkaç saniye ekler."
  ],
  dokun: "Yürümek için ekrana basılı tut, durmak için çek",
  tus: "Fare ya da parmak: basılı tutunca yürü · Klavye: boşluk", demoSure: 5.4,
  demo(g) { g.ptr.down = g.oyun.horlar(); },
  kur(g) {
    let x = 70, yon = 1, uyku = 0, mum = 45, hor = true, kal = 2.6, top_ = 2.6, adimT = 0, yurur = false; const renk = ['#e8433f', '#2fa7a0', '#f2a531', '#d45a93']; let r = 0;
    const gec = () => { hor = !hor; const z = Math.min(1, g.skor / 14); kal = top_ = hor ? rnd(1.1, 2.7 - z * 1.1) : rnd(.7, 1.9); if (hor) g.ses(70, kal * .9, 'sawtooth', 110, .07); };
    return {
      horlar: () => hor && kal > .15,
      adim(dt) {
        mum -= dt; if ((kal -= dt) < 0) gec();
        yurur = g.hold || g.ax !== 0;
        if (yurur) {
          x += yon * 130 * dt; if ((adimT += dt) > .2) { adimT = 0; g.ses(hor ? 160 : 420, .05, 'square', 90, hor ? .03 : .1); }
          if (!hor && top_ - kal > .13) uyku += dt * 1.25;
        } else uyku = Math.max(0, uyku - dt * .05);
        if (yon > 0 && x > 505) { yon = -1; g.ses(600, .15, 'triangle', 1000); g.soyle('Çorap sende, şimdi kapıya!'); }
        if (yon < 0 && x < 70) { yon = 1; g.puan(1, 90, 430); r++; mum = Math.min(60, mum + 9); uyku = Math.max(0, uyku - .25); }
        if (uyku >= 1) g.bit('Dev tek gözünü açtı. Köy bir gece daha çorapsız kaldı.');
        if (mum <= 0) g.bit('Mum söndü. Karanlıkta dokunduğun şey kapı değildi.');
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#3d6b74'); for (let i = 0; i < 9; i++) rect(c, i * 74 - 10, 0, 30, 490, '#45767f');
        rect(c, 200, 50, 130, 120, '#e8d9b0', 8); rect(c, 208, 58, 114, 104, '#16323f', 4); disc(c, 288, 92, 20, '#fff3c4'); rect(c, 261, 58, 7, 104, '#e8d9b0'); rect(c, 208, 106, 114, 7, '#e8d9b0');
        rect(c, -20, 480, 640, 140, '#8a4f33'); for (let i = 0; i < 4; i++) rect(c, -20, 480 + i * 34, 640, 3, '#6d3b25');
        rect(c, 22, 330, 86, 152, '#4a2618', 6); rect(c, 30, 338, 70, 144, '#ffcf70', 4); poly(c, [[30, 482], [100, 482], [150, 560], [0, 560]], '#ffcf7038');
        const n = hor ? Math.sin((1 - kal / top_) * Math.PI) : 0;
        rect(c, 150, 400, 24, 90, '#5e321f', 6); rect(c, 560, 330, 26, 160, '#5e321f', 8); rect(c, 150, 420, 420, 46, '#74412a', 6);
        oval(c, 210, 398, 60, 26, '#fff');
        c.fillStyle = '#c0394a'; c.beginPath(); c.moveTo(230, 424); c.bezierCurveTo(270, 270 - n * 34, 420, 280 - n * 30, 470, 372); c.lineTo(556, 384); c.lineTo(560, 424); c.fill();
        c.fillStyle = '#96263a'; c.beginPath(); c.moveTo(300, 424); c.bezierCurveTo(380, 400, 430, 330, 470, 372); c.lineTo(556, 384); c.lineTo(560, 424); c.fill();
        for (const [px, py] of [[310, 356], [360, 336], [400, 372], [345, 392]]) disc(c, px, py - n * 12, 9, '#ffd98a');
        disc(c, 228, 366, 46, '#e8a884'); c.fillStyle = '#8b3f22'; c.beginPath(); c.arc(222, 356, 47, Math.PI * .85, Math.PI * 1.75); c.lineTo(214, 340); c.fill(); oval(c, 256, 384, 28, 20, '#8b3f22', -.3); oval(c, 262, 362, 15, 12, '#d4876a');
        const goz = uyku > .6 && !hor;
        if (goz) { disc(c, 238, 348, 9, '#fff'); disc(c, 240, 350, 4, '#111'); } else line(c, [[228, 348], [236, 353], [246, 349]], '#5a2413', 4);
        oval(c, 263, 385, 5 + n * 5, 3 + n * 9, '#4a1210');
        rect(c, 528, 358, 24, 32, '#e8a884', 10); const alindi = yon < 0;
        const corap = (X, Y, s, col) => { c.save(); c.translate(X, Y); c.scale(s, s); rect(c, -9, -24, 18, 30, col, 5); rect(c, -9, -2, 34, 16, col, 8); rect(c, -9, -24, 18, 7, '#fff', 3); c.restore(); };
        if (!alindi) corap(540, 356, 1.15, renk[r % 4]);
        if (hor) for (let i = 0; i < 3; i++) { const q = (g.t * .7 + i / 3) % 1; c.globalAlpha = (1 - q) * Math.min(1, kal * 2.4); text(c, 'Z', 280 + q * 70 + i * 5, 340 - q * 180, 22 + q * 34, '#fff'); } c.globalAlpha = 1;
        const zip = yurur ? Math.abs(Math.sin(g.t * 13)) * 6 : 0, y = 522 - zip, s = yon;
        oval(c, x, 552, 22, 6, '#4a261866'); const b = yurur ? Math.sin(g.t * 13) * 8 : 4; line(c, [[x - 5, y + 14], [x - 5 - b, 550]], '#2a4a3a', 7); line(c, [[x + 5, y + 14], [x + 5 + b, 550]], '#2a4a3a', 7);
        poly(c, [[x - 15, y + 20], [x + 15, y + 20], [x + 9, y - 10], [x - 9, y - 10]], '#e8c23f'); disc(c, x, y - 20, 14, '#f3c6a0'); poly(c, [[x - 16, y - 24], [x + 16, y - 24], [x - s * 14, y - 54]], '#d8433a'); disc(c, x - s * 14, y - 54, 5, '#fff'); disc(c, x + s * 7, y - 20, 2.4, '#2a1010'); disc(c, x + s * 14, y - 17, 4, '#e8a884');
        if (alindi) corap(x - s * 22, y - 2, .8, renk[r % 4]);
      },
      ust(c) { bar(c, 'Uyanma', uyku, uyku > .6 ? '#ff5a4f' : '#ffd23f'); text(c, 'Mum ' + Math.ceil(Math.max(0, mum)) + ' sn', 584, 28 * HUD, 22 * HUD, mum < 10 ? '#ffb0a0' : '#fff', 'right'); }
    };
  }
});
