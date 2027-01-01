OYUNLAR.push({
  id: 'yanki', ad: 'Yankı', uc: true, is: "Zifiri karanlıkta sesinle gören bir yarasa", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Mağara zifiri karanlık ama sen bir yarasasın: bağır, yankıyı dinle, yolunu bul. Yalnız unutma, seni duyan başkaları da var.",
  nasil: [
    "Ses yolladığında kayalar ve pervaneler kısa süreliğine belirir.",
    "Her pervane 1 puan. Hepsini yiyince yeni mağaraya geçersin.",
    "Baykuş son bağırdığın yere uçar. Seslen ve hemen uzaklaş."
  ],
  dokun: "Kaydırarak uç. Seslenmek için kısaca dokun ya da ikinci parmağını kullan", surukle: true,
  tus: "Fare ya da parmak: uç, tıklayınca seslen · Klavye: ok tuşları ve boşluk", demoSure: 4,
  demo(g, t) { g.ptr.x = 300; g.ptr.y = 320; if (Math.abs(t - 3.1) < .009) g.hit = true; },
  kur(g) {
    const p = { x: 300, y: 300 }; let kaya, perv, dalga = [], bag = 0, soguk = 0, yenen = 0; const bay = { x: 560, y: 40, hx: 560, hy: 40 };
    const bos = (r, uz) => { for (let i = 0; i < 300; i++) { const q = { x: rnd(40, 560), y: rnd(60, 560) }; if (dist(q, p) > uz && kaya.every(k => dist(k, q) > k.r + r)) return q; } return { x: 300, y: 60 }; };
    const magara = () => {
      kaya = []; const n = 7 + Math.min(6, yenen / 4);
      for (let i = 0; i < n; i++) { const r = rnd(24, 44), q = bos(r + 38, 110); kaya.push({ ...q, r, g: 0, s: Array.from({ length: 9 }, () => rnd(.82, 1.1)) }); }
      perv = Array.from({ length: 4 }, () => ({ ...bos(16, 90), g: 0, f: rnd(0, 9) }));
    };
    const sesle = () => { dalga.push({ x: p.x, y: p.y, r: 10 }); soguk = .55; bay.hx = p.x; bay.hy = p.y; g.ses(1500, .3, 'sine', 500, .1); };
    magara(); sesle(); bay.hx = 560; bay.hy = 40;
    return {
      p, bay, get kaya() { return kaya; }, get perv() { return perv; },
      adim(dt) {
        g.takip(p, 175, dt); soguk -= dt; bag -= dt;
        if (g.hit && soguk < 0) sesle();
        for (const d of dalga) { const e = d.r; d.r += 430 * dt; for (const q of [...kaya, ...perv, bay]) { const m = Math.hypot(q.x - d.x, q.y - d.y); if (m >= e && m < d.r) q.g = 1; } }
        dalga = dalga.filter(d => d.r < 420);
        for (const q of [...kaya, ...perv, bay]) q.g = Math.max(0, (q.g || 0) - dt * .3);
        const m = Math.hypot(bay.hx - bay.x, bay.hy - bay.y), v = 82 + Math.min(70, g.skor * 2.5);
        if (m > 4) { bay.x += (bay.hx - bay.x) / m * v * dt; bay.y += (bay.hy - bay.y) / m * v * dt; }
        for (const k of kaya) { const d = dist(k, p); if (d < k.r + 11) { const nx = (p.x - k.x) / (d || 1), ny = (p.y - k.y) / (d || 1); p.x = k.x + nx * (k.r + 12); p.y = k.y + ny * (k.r + 12); k.g = 1; if (bag < 0) { bag = 1.3; p.vx = nx * 260; p.vy = ny * 260; g.yara('Kayalar sandığından daha yakındı.'); } } }
        if (bag < 0 && dist(bay, p) < 34) { bag = 1.8; g.toz(p.x, p.y, '#e9c9a0'); g.yara('Baykuş sesini çok beğendi. Fazla beğendi.'); }
        for (const q of perv) { q.x += Math.sin(g.t * 2 + q.f) * 12 * dt; q.y += Math.cos(g.t * 1.6 + q.f) * 12 * dt; }
        for (let i = perv.length; i--;) if (dist(perv[i], p) < 26) { g.toz(perv[i].x, perv[i].y, '#ffe9b0'); perv.splice(i, 1); yenen++; g.puan(1, p.x, p.y); }
        if (!perv.length) { magara(); bay.x = p.x < 300 ? 560 : 40; bay.y = 40; bay.hx = bay.x; bay.hy = 40; g.soyle('Yeni mağara'); sesle(); bay.hx = bay.x; bay.hy = 40; }
      },
      ciz(c) {
        const Z = Tepe({ gok: ['#1a1230', '#0c0814'], yer: '#1a1028', gunes: [-.3, .9, .3], gunesRenk: '#ffc8a0', guc: .8, ortam: .42 }), X = KX, K0 = '#120d1c';
        U.kutu(0, -.6, 0, 16, .3, 18, K0, { parlak: .05 }); for (let i = 0; i < 26; i++) { const q = i * TAU / 26, r = 5.5 + kesr(i) * .5; U.grup([Math.cos(q) * r, -.3, Math.sin(q) * r * 1.12], { r: [0, i, kesr(i) * .3] }, () => U.koni(0, .4, 0, .6, 1.2 + kesr(i + 4), '#221732', { parlak: .2 })); } for (let i = 0; i < 20; i++) U.elips((kesr(i) - .5) * 9, -.44, (kesr(i + 40) - .5) * 11, .3, .02, .2, '#1c142a');
        for (const k of kaya) if (k.g > .02) { const q = k.g, C = karma(K0, '#a85a72', q), C2 = karma(K0, '#e08a80', q); U.elips(X(k.x), 0, Z(k.y), k.r / 60, .5, k.r / 60 * 1.1, C, { parlak: .3 }); k.s.forEach((s, i) => { const b = i / 9 * TAU, r = k.r / 60 * .66; U.grup([X(k.x) + Math.cos(b) * r, .05 + (i % 3) * .06, Z(k.y) + Math.sin(b) * r * 1.1], { r: [s * 9, b, s * 5] }, () => U.yumusak(0, 0, 0, k.r / 60 * .62 * s, .7 * s, k.r / 60 * .6, i % 2 ? C : C2, { parlak: .4 })); }); for (let i = 0; i < 3; i++) U.koni(X(k.x) + (i - 1) * .16, .6, Z(k.y) + (i % 2) * .1, .1, .36 + i * .08, karma(K0, '#9fe8ff', q), { isik: q * .7, parlak: 1 }); }
        for (const q of perv) if (q.g > .02) { const w = Math.sin(g.t * 24 + q.f) * .7, C = karma(K0, '#ffe9a8', q.g); U.grup([X(q.x), .5, Z(q.y)], { r: [0, q.f, 0] }, () => { U.elips(0, 0, 0, .05, .05, .17, karma(K0, '#b87a40', q.g)); for (const s of [-1, 1]) { U.elips(s * .17, .05, -.05, .17, .02, .15, C, { r: [0, 0, s * (.3 + w)], isik: q.g * .6 }); U.elips(s * .12, .03, .12, .11, .02, .1, C, { r: [0, 0, s * (.3 + w)], isik: q.g * .6 }); } }); }
        { const q = Math.max(.14, bay.g), C = karma(K0, '#a0703f', q), C2 = karma(K0, '#e0b47a', q), f = Math.sin(g.t * 7) * .3, dx = bay.hx - bay.x; U.grup([X(bay.x), .7, Z(bay.y)], { s: 1.2 }, () => { U.elips(0, 0, 0, .36, .42, .3, C); U.elips(0, -.06, .18, .24, .3, .15, C2); U.elips(0, .42, .03, .36, .29, .28, C); for (const s of [-1, 1]) { U.koni(s * .22, .74, 0, .1, .24, C, { r: [0, 0, -s * .3] }); U.elips(s * .48, .08, -.05, .32, .06, .2, C, { r: [0, 0, s * (.2 + f)] }); U.silindir(s * .15, .46, .28, .14, .05, C2, { r: [TAU / 4, 0, 0] }); U.kure(s * .15, .46, .28, .1, '#ffd23f', { isik: 1 }); U.kure(s * .15 + clamp(dx / 900, -.03, .03), .46, .36, .05, '#1a1020'); } U.koni(0, .36, .36, .05, .13, '#ff9a3a', { r: [1.9, 0, 0] }); }); }
        if (!(bag > 0 && g.t * 12 % 2 < 1)) U.grup([X(p.x), .55, Z(p.y)], { s: 1.15, r: [0, 0, clamp(-(p.vx || 0) / 500, -.4, .4)] }, () => { const k = Math.sin(g.t * 16) * .5; U.elips(0, 0, 0, .19, .2, .18, '#c79bdc', { isik: .18 }); U.elips(0, -.06, .12, .12, .13, .1, '#ecd0f4', { isik: .15 }); for (const s of [-1, 1]) { U.koni(s * .12, .25, 0, .07, .22, '#c79bdc', { r: [0, 0, -s * .25], isik: .18 }); U.grup([s * .15, .03, 0], { r: [0, 0, s * k] }, () => { U.elips(s * .22, 0, 0, .24, .03, .17, '#a070c0', { isik: .22 }); U.elips(s * .46, -.02, .04, .16, .025, .11, '#8a5aac', { isik: .22 }); U.cubuk([0, .02, -.04], [s * .6, .02, -.04], .018, '#e4c4f0'); }); } Sus.goz(0, .05, .15, .055, .08, (p.vx || 0) / 200, 0); U.elips(0, -.06, .21, .05, .02, .02, '#5a2a5a'); });
        U.isik(X(p.x), .9, Z(p.y), '#d0a0ff', 1.7); U.bitir(c);
        c.save(); c.globalCompositeOperation = 'lighter'; for (const d of dalga) { const q = 1 - d.r / 420; for (const [w, k, z] of [[26, '#ff7a5a', .1], [9, '#ff9d7a', .35], [3, '#ffe0c8', .9]]) { c.globalAlpha = q * z; c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.arc(d.x, d.y, d.r, 0, TAU); c.stroke(); } } isikla(c, p.x, p.y, 70, '#b080ff', .35); for (const q of perv) if (q.g > 0) isikla(c, q.x, q.y - 14, 40, '#ffe08a', q.g * .5); c.restore();
      }
    };
  }
});
