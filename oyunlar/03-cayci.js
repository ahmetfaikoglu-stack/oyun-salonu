OYUNLAR.push({
  id: 'cayci', ad: 'Vapurda Çaycı', is: "Boğaz dalgalı, tepsi dolu, müşteri sabırsız", can: 3,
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
        rect(c, -20, -20, 640, 640, '#f3e4c8');
        c.save(); c.beginPath(); c.roundRect(40, 60, 520, 230, 26); c.clip();
        c.translate(300, 190); c.rotate(-sal() * 1.2); rect(c, -500, -400, 1000, 420, '#9fdcea'); disc(c, 170, -70, 30, '#fff6d0');
        c.fillStyle = '#5a8fa8'; c.beginPath(); c.moveTo(-500, 30); c.lineTo(-250, -8); c.quadraticCurveTo(-180, -40, -110, -8); c.lineTo(-60, -14); c.arc(-20, -14, 32, Math.PI, 0); c.lineTo(60, -6); c.lineTo(500, 10); c.lineTo(500, 40); c.fill();
        rect(c, -66, -76, 6, 70, '#5a8fa8'); rect(c, 18, -76, 6, 70, '#5a8fa8'); poly(c, [[-68, -76], [-58, -76], [-63, -94]], '#5a8fa8'); poly(c, [[16, -76], [26, -76], [21, -94]], '#5a8fa8');
        rect(c, -500, 12, 1000, 400, '#1b7f96');
        for (let i = 0; i < 18; i++) { const x = ((i * 97 + g.t * 30) % 900) - 450, y = 26 + (i * 31) % 90; line(c, [[x, y], [x + 14, y - 5], [x + 28, y]], '#6fc3d1', 3); }
        c.restore();
        c.strokeStyle = '#8a4b22'; c.lineWidth = 16; c.beginPath(); c.roundRect(40, 60, 520, 230, 26); c.stroke(); rect(c, 292, 60, 16, 230, '#8a4b22');
        rect(c, -20, 520, 640, 100, '#8a4b22'); for (let i = 0; i < 7; i++) rect(c, i * 100 - 12, 520, 4, 90, '#6d3917');
        const T = egim + sal();
        c.save(); c.translate(300, 440); 
        poly(c, [[-26, 180], [26, 180], [20, 50], [-20, 50]], '#fff'); rect(c, -24, 26, 48, 34, '#e9a77c', 14); for (let i = 0; i < 4; i++) rect(c, -24 + i * 12.5, 8, 10, 30, '#e9a77c', 5);
        c.rotate(T);
        rect(c, -L - 12, 0, 2 * L + 24, 12, '#c9ced2', 6); rect(c, -L - 12, 7, 2 * L + 24, 5, '#8f989e', 3);
        for (const b of bar_) {
          c.save(); c.translate(b.s, -b.h); 
          oval(c, 0, -3, 19, 4, '#fff'); oval(c, 0, -3, 12, 2, '#d8382c');
          const B = (m, y0) => { c.beginPath(); c.moveTo(-13 + m, y0); c.quadraticCurveTo(-4 + m, -26, -11 + m, -10); c.quadraticCurveTo(-9, -4 - m, 0, -4 - m); c.quadraticCurveTo(9, -4 - m, 11 - m, -10); c.quadraticCurveTo(4 - m, -26, 13 - m, y0); c.closePath(); };
          c.fillStyle = '#ffffffcc'; B(0, -48); c.fill(); c.fillStyle = '#b3401a'; B(1.5, -41); c.fill(); line(c, [[-7, -38], [-4, -28]], '#f0a070', 2.5);
          c.globalAlpha = .6; line(c, [[-3, -54], [1 + Math.sin(g.t * 4 + b.f * 9) * 4, -64], [-2, -74]], '#fff', 3); c.globalAlpha = 1;
          c.restore();
        }
        c.restore();
      }
    };
  }
});
