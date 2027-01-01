OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'ay', ad: 'Ayın Çekimi', uc: true, is: 'Kayığa dokunamazsın, denizi kaldırırsın', can: 3,
  hikaye: 'Sen aysın. Denizi kendine çekebilirsin ama kayığa asla dokunamazsın. Şişelerdeki mektuplar seni bekliyor.',
  nasil: ['Ay nereye giderse deniz orada kabarır. Ayı alçaltırsan dalga yükselir.', 'Kayık dalgadan aşağı kayar: solunda dalga kaldır, sağa gitsin.', 'Havadaki şişelere dalganın sırtında ulaş. Kayaların üstünden ancak su yükselince geçersin.'],
  dokun: 'Kaydırarak ayı gezdir', surukle: true, tus: 'Fare: ayı gezdir · Klavye: ok tuşları', demoSure: 6,
  demo(g) { const o = g.oyun, b = o.b, h = o.sise[0]; let d = h.x - b.x; const k = o.kaya.find(k => Math.abs(k.x - b.x) < 110 && (k.x - b.x) * d > 0); const yuk = h.y < 370 && Math.abs(d) < 60 || k; if (!yuk && Math.abs(d) < 45) { g.ptr.x = b.x < 300 ? 560 : 40; g.ptr.y = 60; return; } g.ptr.x = b.x - clamp((d * .9 - b.vx * .55), -75, 75); g.ptr.y = yuk ? 205 : 120; },
  kur(g) {
    const m = { x: 200, y: 130 }, b = { x: 300, y: 400, vx: 0, a: 0 }, dal = { x: 200, A: 70 }; const sise = [], kaya = []; let bag = 0; const TA = 430;
    const su = x => TA - dal.A * Math.exp(-(((x - dal.x) / 105) ** 2)) + Math.sin(x / 42 + g.t * 2.2) * 4;
    const siseKoy = () => { let q; do { q = { x: rnd(50, 550), y: Math.random() < Math.min(.65, .2 + g.skor * .03) ? rnd(285, 360) : rnd(385, 405) }; } while (Math.abs(q.x - b.x) < 110 || kaya.some(k => Math.abs(k.x - q.x) < 60)); sise.push(q); };
    const kayaKoy = () => { let x, n = 0; do { x = rnd(90, 510); } while (n++ < 60 && (Math.abs(x - b.x) < 120 || sise.some(s => Math.abs(s.x - x) < 60) || kaya.some(k => Math.abs(k.x - x) < 130))); if (n < 60) kaya.push({ x, y: rnd(388, 400), c: 0 }); };
    siseKoy(); siseKoy();
    return {
      b, sise, kaya,
      adim(dt) {
        g.takip(m, 620, dt); m.y = clamp(m.y, 60, 215); bag -= dt;
        dal.x += (m.x - dal.x) * (1 - Math.exp(-7 * dt)); dal.A += (35 + (m.y - 60) * .95 - dal.A) * (1 - Math.exp(-5 * dt));
        const eg = (su(b.x + 6) - su(b.x - 6)) / 12; b.vx += (eg * 430 - b.vx * 1.1) * dt; b.x += b.vx * dt; if (b.x < 30) { b.x = 30; b.vx = Math.abs(b.vx) * .6; } if (b.x > 570) { b.x = 570; b.vx = -Math.abs(b.vx) * .6; }
        b.y = su(b.x); b.a += (Math.atan(eg) - b.a) * .2;
        for (const k of kaya) if (Math.abs(k.x - b.x) < 34 && b.y > k.y - 6) { b.vx = (b.x < k.x ? -1 : 1) * 150; b.x = k.x + (b.x < k.x ? -35 : 35); if (bag < 0) { bag = 1.3; g.toz(b.x, b.y, '#d9a35f', 16); g.yara('Kayık kayalara oturdu. Mektuplar başka geceye.'); } }
        for (let i = sise.length; i--;) if (Math.hypot(sise[i].x - b.x, sise[i].y - (b.y - 16)) < 38) { g.puan(1, sise[i].x, sise[i].y); g.toz(sise[i].x, sise[i].y, '#a8f0d8'); sise.splice(i, 1); siseKoy(); if (g.skor % 5 === 0 && kaya.length < 3) { kayaKoy(); g.soyle('Deniz çekildi, bir kaya belirdi'); } }
      },
      ciz(c) {
        const Y = On({ gok: ['#141b4a', '#b0588a'], yildiz: .8, yer: '#5a3a70', gunes: [(m.x - 300) / 420, .9, .7], gunesRenk: '#ffeec8', guc: .85, ortam: .6 }), X = KX;
        for (let i = 0; i < 8; i++) U.elips(-6 + i * 1.75, Y(425), -5 + (i % 2), 1.5, 1 + kesr(i + 2) * .8, .6, i % 2 ? '#5a3070' : '#6f3c78', { parlak: 0 }); for (let i = 0; i < 7; i++) { const x = -5 + kesr(i * 3) * 10; U.yumusak(x, Y(392), -3.4, .32, .5, .3, '#4a2c60'); U.koni(x, Y(392) + .36, -3.4, .26, .25, '#3a2050'); U.kutu(x, Y(392), -3.23, .1, .12, .02, '#ffd98a', { isik: 1 }); } for (let i = 0; i < 3; i++) Sus.bulut(X((i * 250 + g.t * 7) % 780 - 90), Y(70 + i * 85), -4.5, .65, '#7a5aa0');
        U.grup([X(m.x), Y(m.y), -.5], { r: [clamp((400 - m.y) / 1500, 0, .25), clamp((b.x - m.x) / 500, -.5, .5), 0] }, () => { const o = { isik: .5, parlak: .05 }; U.kure(0, 0, 0, .62, '#fff0c0', o); for (const [a, h, r] of [[-.3, .28, .12], [.34, .2, .09], [-.1, -.42, .1], [.38, -.22, .08]]) U.elips(a, h, .5 - r * .6, r, r, .08, '#e8d090', o); for (const s of [-1, 1]) { U.kure(s * .19, 0, .56, .075, '#4a2a50'); U.kure(s * .19 + .02, .03, .62, .025, '#ffffff', { isik: 1 }); U.elips(s * .32, -.15, .5, .08, .05, .05, '#ffb8a0', { isik: .4 }); } U.elips(0, -.17, .6, .09, .03, .03, '#8a4a50'); });
        for (let x = -30; x < 640; x += 15) { const y = su(x) - 9 + Math.sin(x / 30 - g.t * 1.6) * 5; U.yumusak(X(x), Y(y) - 2, -1.6, .34, 4, .5, '#3f86c0', { parlak: .7 }); }
        for (const k of kaya) { const h = (620 - k.y) / 60; for (const [dx, w, e, z] of [[0, .62, 0, 0], [-.3, .5, .5, .1], [.3, .55, .35, -.1], [.05, .5, .8, .3]]) U.grup([X(k.x) + dx, Y(k.y) - e, z], { r: [0, kesr(dx * 9 + 1), dx * .3] }, () => { U.elips(0, -.25, 0, w * .55, .34, .4, dx ? '#6a4a78' : '#80608c', { parlak: .5 }); U.yumusak(0, -h / 2 - .2, 0, w, h, .6, '#5a3e6a', { parlak: .3 }); }); U.elips(X(k.x), Y(k.y) + .06, .1, .17, .06, .15, '#8fc07a'); }
        for (const s of sise) U.grup([X(s.x), Y(s.y) + Math.sin(g.t * 3 + s.x) * .05, .4], { s: 1.1, r: [0, g.t * .8, -.35] }, () => { U.yumusak(0, 0, 0, .1, .3, .1, '#fff4d0', { isik: .6 }); U.halka(0, 0, 0, .075, '#e8344a'); U.silindir(0, .4, 0, .06, .12, '#c08a50'); U.elips(0, -.02, 0, .19, .28, .19, '#7ff0d0', { saydam: .45, parlak: 1, isik: .3 }); U.silindir(0, .28, 0, .07, .2, '#7ff0d0', { saydam: .5, parlak: 1, isik: .3 }); });
        if (!(bag > 0 && g.t * 12 % 2 < 1)) U.grup([X(b.x), Y(b.y) + .08, .3], { s: 1.12, r: [0, .25, -b.a] }, () => { U.elips(0, -.02, 0, .62, .26, .3, '#e0402f', { parlak: .6 }); U.yumusak(0, .1, 0, 1.12, .09, .5, '#fff6ea'); U.yumusak(0, .14, 0, .9, .06, .36, '#9a5c34'); U.silindir(0, .6, 0, .03, 1.05, '#8a5232'); U.koni(.26, .58, 0, .26, .86, '#ffffff', { isik: .15 }); U.koni(-.2, .52, .02, .19, .66, '#ffd0c0', { isik: .1 }); U.yumusak(.1, 1.16, 0, .22, .1, .02, '#ffcf3a'); U.kure(-.36, .26, .1, .11, '#f6c8a2'); U.koni(-.36, .4, .1, .11, .16, '#3f6ae0'); U.kure(.5, .22, .12, .07, '#ffd98a', { isik: 1 }); }); U.bitir(c);
        c.save(); c.globalCompositeOperation = 'lighter'; isikla(c, m.x, m.y, 130, '#ffe9b0', .42); c.globalAlpha = .1; const hz = c.createLinearGradient(0, m.y, 0, 440); hz.addColorStop(0, '#fff0c0'); hz.addColorStop(1, '#fff0c020'); c.fillStyle = hz; c.beginPath(); c.moveTo(m.x - 26, m.y); c.lineTo(m.x + 26, m.y); c.lineTo(dal.x + 95, 440); c.lineTo(dal.x - 95, 440); c.fill(); for (const s of sise) isikla(c, s.x, s.y, 42, '#7ff0d0', .35); c.restore();
        const u = []; for (let x = -20; x <= 620; x += 8) u.push([x, su(x)]); const ALT = [[620, 640], [-20, 640]], d = c.createLinearGradient(0, 330, 0, 600); d.addColorStop(0, '#5fc4ecd8'); d.addColorStop(.35, '#2f7fc4e0'); d.addColorStop(1, '#152f6cf4'); c.fillStyle = d; c.beginPath(); for (const [x, y] of [...u, ...ALT]) c.lineTo(x, y); c.fill();
        for (let n = 1; n < 4; n++) { c.globalAlpha = .2; c.fillStyle = '#123a78'; c.beginPath(); for (const [x, y] of u) c.lineTo(x, y * (1 - n * .2) + n * 102 + Math.sin(x / 38 + g.t * (1.4 - n * .25) + n * 2) * 5); for (const [x, y] of ALT) c.lineTo(x, y); c.fill(); } c.globalAlpha = 1; line(c, u, '#e8fbff', 5); line(c, u.map(([x, y]) => [x, y + 7]), '#a8ecff80', 4);
        c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const q = kesr(i), y = 20 + q * 150, x = dal.x + (kesr(i + 40) - .5) * (60 + y * 1.1); c.globalAlpha = .5 * Math.abs(Math.sin(g.t * 2 + i * 1.7)); rect(c, x - 11, su(x) + y, 22, 3, '#ffe9b0', 2); } c.restore();
      }
    };
  }
});
