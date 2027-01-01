OYUNLAR.push({
  id: 'fener', ad: 'Fener Bekçisi', uc: true, is: "Işığın gemileri kurtarır, hayaletleri uyandırır", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Fırtınalı gecede kayalıkların tek bekçisi sensin. Denizdeki her yelken dost değil.",
  nasil: [
    "Işığı kırmızı geminin üzerinde tut; halka dolunca gemi rotasını değiştirir.",
    "Yeşil hayalet gemileri karanlıkta bırak. Uyanan hayalet doğruca fenere saldırır.",
    "Kayalığa çarpan her gemi bir can götürür."
  ],
  dokun: "Işığı çevirmek için geminin olduğu yöne dokun ya da parmağını gezdir",
  tus: "Fare ya da parmak: ışığı çevir · Klavye: sol ve sağ ok", demoSure: 9,
  demo(g) { const s = g.oyun.gemi.find(s => !s.hayalet && !s.don); if (s) { g.ptr.x = s.x; g.ptr.y = s.y; } },
  kur(g) {
    const gemi = []; let a = -.6, bekle = .3; const M = { x: 300, y: 300 };
    return {
      gemi,
      adim(dt) {
        if (g.mode === 'key') a += g.ax * 2.8 * dt; else a += clamp(angDiff(Math.atan2(g.ptr.y - 300, g.ptr.x - 300), a), -5 * dt, 5 * dt);
        if ((bekle -= dt) < 0) {
          bekle = Math.max(.95, 2.3 - g.t / 60);
          const q = rnd(0, TAU), h = g.t > 10 && Math.random() < .3, x = 300 + Math.cos(q) * 400, y = 300 + Math.sin(q) * 400;
          gemi.push({ x, y, hayalet: h, isik: 0, yon: q + Math.PI + (h ? pick([-1, 1]) * rnd(.42, .55) : 0), v: rnd(38, 52) + g.t * .25 });
        }
        for (const s of gemi) {
          const d = dist(s, M), lit = !s.don && d < 420 && Math.abs(angDiff(Math.atan2(s.y - 300, s.x - 300), a)) < .17;
          s.isik = clamp(s.isik + (lit ? dt / (s.hayalet ? .9 : .7) : -dt * .35), 0, 1);
          if (s.isik >= 1 && !s.don) {
            s.don = true;
            if (s.hayalet) { s.yon = Math.atan2(300 - s.y, 300 - s.x); s.v = 170; g.soyle('Hayalet uyandı!'); g.ses(140, .5, 'sine', 420); }
            else { s.hedef = Math.atan2(s.y - 300, s.x - 300) + .5; s.v *= 2; g.puan(1, s.x, s.y); }
          }
          if (s.hedef != null) s.yon += clamp(angDiff(s.hedef, s.yon), -3 * dt, 3 * dt);
          s.x += Math.cos(s.yon) * s.v * dt; s.y += Math.sin(s.yon) * s.v * dt; s.omur = (s.omur || 0) + dt;
          if (s.hedef == null && dist(s, M) < 70) { s.bitti = true; g.toz(s.x, s.y, s.hayalet ? '#8ff0c0' : '#e8523f', 18); g.yara('Bu gece kayalıklar kazandı. Fenerin yarın yine yanacak.'); }
          if (dist(s, M) > 460 && s.omur > 3) s.bitti = true;
        }
        for (let i = gemi.length; i--;) if (gemi[i].bitti) gemi.splice(i, 1);
      },
      ciz(c) {
        const Z = Tepe({ gok: ['#1b3a5a', '#0c2436'], yer: '#0c2a3a', gunes: [-.5, .8, .3], gunesRenk: '#9fc4ff', guc: .5, ortam: .5 }), X = KX, bx = Math.cos(a), bz = Math.sin(a) / Math.sin(1);
        U.kutu(0, -.3, 0, 16, .3, 18, '#0f4a5c', { parlak: .8 }); for (let i = 0; i < 70; i++) { const x = ((i * 137 + g.t * (6 + i % 5 * 3)) % 700) - 50, y = (i * 83) % 640 - 20; U.elips(X(x), -.14, Z(y), .22 + kesr(i) * .25, .03, .05, i % 3 ? '#1b6678' : '#3f8fa0', { parlak: 1 }); }
        for (let i = 0; i < 13; i++) { const q = i * TAU / 13, r = .95 + kesr(i) * .35; U.grup([Math.cos(q) * r, -.05, Math.sin(q) * r * 1.1], { r: [kesr(i) * 2, q, kesr(i + 4)] }, () => U.yumusak(0, 0, 0, .5 + kesr(i + 2) * .35, .45 + kesr(i) * .3, .5, i % 2 ? '#6a7570' : '#56615f', { parlak: .3 })); } for (let i = 0; i < 12; i++) { const q = i * TAU / 12 + g.t * .1, n = .5 + Math.sin(g.t * 2 + i) * .5; U.elips(Math.cos(q) * (1.5 + n * .12), -.12, Math.sin(q) * (1.6 + n * .12), .2, .03, .12, '#cfeef2', { saydam: .7 }); }
        U.silindir(0, .12, 0, .85, .35, '#7c8a80'); U.yumusak(-.55, .5, .35, .5, .5, .45, '#f4e6cc'); U.grup([-.55, .75, .35], { r: [0, TAU / 8, 0] }, () => U.koni(0, .15, 0, .42, .32, '#b9382c')); U.kutu(-.55, .45, .59, .14, .22, .02, '#ffd98a', { isik: 1 });
        for (let i = 0; i < 5; i++) U.silindir(.1, .5 + i * .36, 0, .37 - i * .035, .37, i % 2 ? '#e8503f' : '#fff6ea', { parlak: .5 }); U.silindir(.1, 2.2, 0, .36, .08, '#3a2a30'); U.silindir(.1, 2.42, 0, .2, .4, '#fff0a8', { isik: 1 }); for (let i = 0; i < 6; i++) U.cubuk([.1 + Math.cos(i) * .3, 2.24, Math.sin(i) * .3], [.1 + Math.cos(i) * .3, 2.42, Math.sin(i) * .3], .015, '#3a2a30'); U.koni(.1, 2.78, 0, .32, .34, '#a82a20'); U.kure(.1, 2.98, 0, .06, '#ffd23f');
        for (let i = 1; i < 4; i++) U.isik(bx * i * 1.7, .9, bz * i * 1.7, '#ffe9a0', 1.6 + i * .5);
        for (const s of gemi) { const h = s.hayalet, sal = Math.sin(g.t * 3 + s.v) * .07, o = h ? { isik: .35 + s.isik * .5, parlak: .5 } : { parlak: .5 }, G = h ? '#2f9f86' : '#c93a2c'; U.grup([X(s.x), .05, Z(s.y)], { s: 1.15, r: [sal, -s.yon, sal] }, () => {
          U.elips(0, .06, 0, .56, .2, .24, G, o); U.yumusak(0, .18, 0, .86, .1, .36, h ? '#4fc0a0' : '#8a4a2a', o); U.elips(.48, .2, 0, .2, .1, .12, G, o); U.silindir(0, .62, 0, .03, .95, '#5a3a24', o); U.cubuk([.5, .22, 0], [.78, .36, 0], .025, '#5a3a24', o);
          const k = h ? '#9ff6d0' : '#fff6ea'; U.elips(.04, .74, 0, .07, .3, .3, k, o); U.elips(.06, .42, 0, .07, .12, .34, k, o); U.elips(.3, .5, 0, .05, .2, .13, h ? '#6fd8b0' : '#ffd0bc', o); U.kutu(-.06, 1.1, 0, .2, .1, .02, h ? '#9ff6d0' : '#e8344a', o); if (h) for (const q of [-1, 1]) U.kure(.11, .76, q * .1, .045, '#083a3a'); else U.kure(-.4, .32, 0, .06, '#ffd98a', { isik: 1 }); }); } U.bitir(c);
        c.save(); c.globalCompositeOperation = 'lighter'; const f = c.createRadialGradient(300, 300, 20, 300, 300, 430); f.addColorStop(0, '#ffeaa0a0'); f.addColorStop(.5, '#ffe08a48'); f.addColorStop(1, '#ffe08a10'); for (const [w, q] of [[.17, .75], [.11, .45], [.05, .4]]) { c.globalAlpha = q; c.fillStyle = f; c.beginPath(); c.moveTo(300, 290); c.arc(300, 300, 430, a - w, a + w); c.fill(); } const L = ekr(.1, 2.42, 0); isikla(c, L[0], L[1], 90, '#ffe9a0', .8); c.restore();
        for (const s of gemi) if (s.isik > 0 && !s.don) { c.lineCap = 'round'; for (const [k, w, q] of [['#0008', 10, 1], [s.hayalet ? '#8ff0c0' : '#ffe27a', 6, s.isik]]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.arc(s.x, s.y - 12, 42, -TAU / 4, -TAU / 4 + TAU * q); c.stroke(); } }
      }
    };
  }
});
