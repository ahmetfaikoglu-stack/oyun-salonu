OYUNLAR.push({
  id: 'fener', ad: 'Fener Bekçisi', is: "Işığın gemileri kurtarır, hayaletleri uyandırır", can: 3,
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
        rect(c, -20, -20, 640, 640, '#0a4650');
        for (let i = 0; i < 46; i++) { const x = (i * 137 + g.t * 9) % 660 - 30, y = (i * 83) % 610; line(c, [[x, y], [x + 9, y - 4], [x + 18, y]], '#17606a', 2.5); }
        const f = c.createRadialGradient(300, 300, 30, 300, 300, 430); f.addColorStop(0, '#fff3b8e6'); f.addColorStop(1, '#fff3b826');
        c.fillStyle = f; c.beginPath(); c.moveTo(300, 300); c.arc(300, 300, 430, a - .17, a + .17); c.fill();
        for (const s of gemi) {
          const yon = Math.cos(s.yon) < 0 ? -1 : 1, bob = Math.sin(g.t * 3 + s.v) * 2;
          c.save(); c.translate(s.x, s.y + bob); c.scale(yon, 1);
          const g1 = s.hayalet ? '#2f8f78' : '#b9382c', g2 = s.hayalet ? '#8ff0c0' : '#fff';
          c.globalAlpha = s.hayalet ? .85 : 1;
          oval(c, 0, 13, 30, 5, '#06323a'); poly(c, [[-26, 0], [28, 0], [18, 14], [-19, 14]], g1); line(c, [[0, 0], [0, -32]], '#3a2417', 3);
          poly(c, [[3, -31], [3, -4], [23, -4]], g2); poly(c, [[-3, -26], [-3, -4], [-18, -4]], s.hayalet ? '#5fc9a0' : '#ffd9c9');
          if (s.hayalet) { disc(c, 8, -13, 2.5, '#0a4650'); disc(c, 14, -11, 2.5, '#0a4650'); }
          c.restore();
          if (s.isik > 0 && !s.don) { c.strokeStyle = s.hayalet ? '#8ff0c0' : '#ffe27a'; c.lineWidth = 5; c.beginPath(); c.arc(s.x, s.y - 6, 38, -TAU / 4, -TAU / 4 + TAU * s.isik); c.stroke(); }
        }
        poly(c, [[232, 318], [250, 276], [282, 262], [330, 258], [360, 288], [368, 326], [330, 346], [268, 344]], '#5d6a62');
        poly(c, [[250, 276], [282, 262], [330, 258], [360, 288], [320, 300], [270, 298]], '#8b9988');
        poly(c, [[282, 318], [318, 318], [312, 246], [288, 246]], '#fff'); poly(c, [[284, 298], [316, 298], [314.5, 280], [285.5, 280]], '#e8523f'); poly(c, [[287, 262], [313, 262], [312, 246], [288, 246]], '#e8523f');
        rect(c, 284, 230, 32, 17, '#ffe27a', 3); poly(c, [[280, 231], [320, 231], [300, 212]], '#8d2318'); rect(c, 296, 306, 9, 12, '#3a2417');
      }
    };
  }
});
