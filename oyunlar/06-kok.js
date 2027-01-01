OYUNLAR.push({
  id: 'kok', ad: 'Kök Sal', uc: true, is: "Yukarıda bir fidan, aşağıda susuz bir kök",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Yukarıda minicik bir fidan suyunu bekliyor. Aşağısı karanlık, taşlı ve derin.",
  nasil: [
    "Kök hiç durmadan uzar, sen yalnızca yönünü seçersin.",
    "Su sürekli azalır. Damlalara uğramayı ihmal etme.",
    "Taşa çarparsan ya da susuz kalırsan oyun biter. Skorun, indiğin derinliktir."
  ],
  dokun: "Parmağını sola ya da sağa götür, kök o yana kıvrılsın",
  tus: "Fare ya da parmak: kök o yöne kıvrılır · Klavye: sol ve sağ ok", demoSure: 5,
  demo(g) { g.oyun.pilot(); },
  kur(g) {
    const iz = [[300, 60]]; const u = { x: 300, y: 70 }; let a = TAU / 4, su = 1, cam = 0, uretilen = 260; const tas = [], damla = [];
    const uret = () => { while (uretilen < u.y + 900) {
      const z = Math.min(1, uretilen / 5000), n = Math.random() < .3 + z * .5 ? 2 : 1, x0 = rnd(50, 550);
      for (let i = 0; i < n; i++) tas.push({ x: (x0 + i * rnd(230, 320) - 30) % 540 + 30, y: uretilen + rnd(-20, 20), r: rnd(24, 40 + z * 16), s: Array.from({ length: 8 }, () => rnd(.86, 1.06)) });
      if (Math.random() < .62 - z * .15) for (let k = 0; k < 20; k++) { const d = { x: rnd(50, 550), y: uretilen + rnd(30, 70) }; if (tas.every(t => dist(t, d) > t.r + 24)) { damla.push(d); break; } }
      uretilen += 118 - z * 22; } };
    uret();
    return {
      pilot() { let en = -1e9, x = 300; for (let i = 30; i < 580; i += 25) { let s = -Math.abs(i - u.x) * .3; for (const t of tas) if (t.y > u.y - 20 && t.y < u.y + 170 && Math.abs(t.x - i) < t.r + 34) s -= 300; for (const d of damla) if (d.y > u.y && d.y < u.y + 220) s += Math.max(0, 60 - Math.abs(d.x - i)); if (s > en) { en = s; x = i; } } g.mode = 'ptr'; g.ptr.x = x; g.ptr.y = u.y - cam + 90; },
      adim(dt) {
        const hiz = 100 + Math.min(110, u.y / 60);
        if (g.mode === 'key') a = clamp(a - g.ax * 3 * dt, .25, Math.PI - .25);
        else a += clamp(angDiff(clamp(Math.atan2(Math.max(20, g.ptr.y + cam - u.y), g.ptr.x - u.x), .25, Math.PI - .25), a), -3.4 * dt, 3.4 * dt);
        u.x += Math.cos(a) * hiz * dt; u.y += Math.sin(a) * hiz * dt; u.x = clamp(u.x, 14, 586);
        const s = iz[iz.length - 1]; if (Math.hypot(u.x - s[0], u.y - s[1]) > 9) iz.push([u.x, u.y]);
        cam += (Math.max(0, u.y - 210) - cam) * Math.min(1, 6 * dt); uret();
        su -= dt * (.075 + Math.min(.05, u.y / 120000)); g.skor = Math.floor((u.y - 70) / 20);
        for (let i = damla.length; i--;) { const d = damla[i]; if (dist(d, u) < 30) { su = Math.min(1, su + .28); g.toz(d.x, d.y - cam, '#7fdcff'); g.ses(700, .14, 'sine', 1200); damla.splice(i, 1); } else if (d.y < cam - 60) damla.splice(i, 1); }
        for (let i = tas.length; i--;) { const t = tas[i]; if (dist(t, u) < t.r * .95 + 6) { g.toz(u.x, u.y - cam, '#f2dcae', 20); g.bit('Taş inatçı çıktı. Fidan yine de ' + g.skor + ' cm derine tutundu.'); } if (t.y < cam - 80) tas.splice(i, 1); }
        if (su <= 0) g.bit('Kök ' + g.skor + ' cm derinde susuz kaldı.');
      },
      ciz(c) {
        const Y0 = On({ gok: ['#5a3040', '#3a1c28'], yer: '#6a4030', gunesRenk: '#ffe4c0', guc: .85, ortam: .62 }), Y = y => Y0(y - cam), X = KX, REN = ['#7d4a2c', '#8f4428', '#7a3836', '#623048', '#4a3458', '#5a4a3c'];
        for (let i = Math.floor((cam - 60) / 60); i * 60 < cam + 680; i++) for (let j = 0; j < 9; j++) { const q = kesr(i * 13 + j * 7), K = Math.floor((i * 60 + Math.sin(j * 1.3 + i) * 50) / 400), C = REN[((K % 6) + 6) % 6]; if (i * 60 > 20) U.yumusak(X(j * 75 + (i % 2) * 30), Y(i * 60 + 30), -1 - q * .25, 1.34, 1.1, .6, karma(C, q > .5 ? '#ffffff' : '#000000', .03 + q * .06), { parlak: .03 }); if (q > .72 && i * 60 > 80) { if (q > .93) U.grup([X(j * 75), Y(i * 60 + 30), -.55], { r: [0, 0, q * 50] }, () => { U.cubuk([-.14, 0, 0], [.14, 0, 0], .045, '#f0e4cc'); for (const s of [-1, 1]) for (const r of [-1, 1]) U.kure(s * .16, r * .05, 0, .06, '#f0e4cc'); }); else if (q > .88) U.koni(X(j * 75), Y(i * 60 + 30), -.6, .11, .3, ['#7fe0ff', '#ff9ad0', '#a0ffb0'][i % 3 < 0 ? 0 : i % 3], { isik: .6, parlak: 1, r: [0, 0, q * 40] }); else U.kure(X(j * 75), Y(i * 60 + 30), -.62, .05 + q * .05, '#c8a888'); } }
        if (cam < 320) { U.kutu(0, Y(-60), -1.5, 12, 3.3, .5, '#a8e0f4', { isik: .8 }); U.kure(X(500), Y(6), -.9, .4, '#ffd84a', { isik: 1 }); Sus.bulut(X(130), Y(4), -.9, .45); for (let i = 0; i < 46; i++) { U.koni(X(i * 13.5), Y(46), -.5 + (i % 3) * .25, .1, .34 + kesr(i) * .2, i % 2 ? '#62b440' : '#4f9a36'); } U.yumusak(0, Y(62), -.5, 11, .3, 1.2, '#6a3c22'); U.cubuk([0, Y(66), 0], [0, Y(18), 0], .06, '#4f9a36'); for (const s of [-1, 1]) U.elips(s * .28, Y(20 - s * 3), 0, .3, .1, .16, s > 0 ? '#6fc848' : '#8adc58', { r: [0, 0, s * .45], parlak: .5 }); U.kure(0, Y(12), 0, .1, '#a8ec70'); }
        for (const d of damla) if (d.y > cam - 40 && d.y < cam + 660) { const q = Math.sin(g.t * 4 + d.x) * .05; U.kure(X(d.x), Y(d.y + 5) + q, 0, .24, '#3fb8f8', { parlak: 1, isik: .35 }); U.koni(X(d.x), Y(d.y - 12) + q, 0, .2, .36, '#3fb8f8', { parlak: 1, isik: .35 }); U.elips(X(d.x - 5), Y(d.y + 3) + q, .2, .05, .08, .03, '#ffffff', { isik: 1 }); }
        for (const t of tas) if (t.y > cam - 80 && t.y < cam + 690) { const r = t.r / 60; U.elips(X(t.x), Y(t.y), -.1, r * .92, r * .9, .5, '#9a8f8a', { parlak: .15 }); t.s.forEach((s, i) => { const b = i / 8 * TAU; U.grup([X(t.x) + Math.cos(b) * r * .6, Y(t.y) + Math.sin(b) * r * .6, .05], { r: [s * 20, s * 30, b] }, () => U.yumusak(0, 0, 0, r * .68 * s, r * .66, .5, i % 2 ? '#a89c94' : '#8a7f7c', { parlak: .15 })); }); U.kure(X(t.x) - r * .2, Y(t.y) + r * .2, .32, r * .24, '#c4b8ae'); }
        const n = iz.length, gor = iz.slice(Math.max(0, n - 90)); gor.push([u.x, u.y]); for (let i = 1; i < gor.length; i++) { const a_ = gor[i - 1], b = gor[i], k = .1 + Math.min(.05, (gor.length - i) * .0012); U.cubuk([X(a_[0]), Y(a_[1]), .15], [X(b[0]), Y(b[1]), .15], k, '#ead0a0', { parlak: .2 }); if (i % 2) U.kure(X(b[0]), Y(b[1]), .15, k, i % 4 === 1 ? '#f4dfb4' : '#ead0a0'); if (i > 5 && i < gor.length - 3 && i % 7 === 0) { const s = i % 2 ? 1 : -1; U.cubuk([X(b[0]), Y(b[1]), .1], [X(b[0] + s * 16), Y(b[1] + 10), .05], .035, '#d8b886'); U.cubuk([X(b[0] + s * 16), Y(b[1] + 10), .05], [X(b[0] + s * 25), Y(b[1] + 24), 0], .022, '#d8b886'); } }
        U.kure(X(u.x), Y(u.y), .22, .2, '#fbeac4', { isik: .1 }); for (const s of [-1, 1]) { U.kure(X(u.x) + s * .08, Y(u.y) + .03, .39, .055, '#ffffff'); U.kure(X(u.x) + s * .08 + Math.cos(a) * .02, Y(u.y) + .015, .43, .03, '#3a1c10'); U.kure(X(u.x) + s * .13, Y(u.y) - .05, .36, .03, '#ff9a8a'); } U.isik(X(u.x), Y(u.y), 1.5, '#ffe0a0', 3); U.bitir(c);
      },
      ust(c) { bar(c, 'Su', su, su < .3 ? '#ff5a4f' : '#4cc3f5'); }
    };
  }
});
