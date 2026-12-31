OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'ay', ad: 'Ayın Çekimi', is: 'Kayığa dokunamazsın, denizi kaldırırsın', can: 3,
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
        const f = c.createLinearGradient(0, 0, 0, 480); f.addColorStop(0, '#1b2350'); f.addColorStop(1, '#a14f7c'); c.fillStyle = f; c.fillRect(-20, -20, 640, 640);
        for (let i = 0; i < 50; i++) disc(c, (i * 173) % 600, (i * 89) % 330, i % 4 ? 1.3 : 2.2, '#ffffff88');
        c.fillStyle = '#6b3468'; c.beginPath(); c.moveTo(-20, 410); c.quadraticCurveTo(100, 330, 220, 400); c.quadraticCurveTo(380, 340, 620, 410); c.lineTo(620, 600); c.lineTo(-20, 600); c.fill();
        c.globalAlpha = .16; poly(c, [[m.x - 26, m.y], [m.x + 26, m.y], [dal.x + 90, 430], [dal.x - 90, 430]], '#fff7d0'); c.globalAlpha = 1;
        disc(c, m.x, m.y, 46, '#fff7d030'); disc(c, m.x, m.y, 34, '#fff3c4'); disc(c, m.x - 12, m.y - 10, 6, '#ecd9a0'); disc(c, m.x + 14, m.y + 14, 5, '#ecd9a0'); const bx = clamp((b.x - m.x) / 60, -4, 4); disc(c, m.x - 9 + bx, m.y + 2, 3, '#4a2a50'); disc(c, m.x + 9 + bx, m.y + 2, 3, '#4a2a50'); line(c, [[m.x - 6 + bx, m.y + 12], [m.x + bx, m.y + 15], [m.x + 6 + bx, m.y + 12]], '#4a2a50', 2.5);
        for (const k of kaya) { poly(c, [[k.x - 44, 620], [k.x - 26, k.y + 14], [k.x - 6, k.y - 4], [k.x + 18, k.y + 6], [k.x + 40, 620]], '#4a3350'); poly(c, [[k.x - 26, k.y + 14], [k.x - 6, k.y - 4], [k.x + 2, k.y + 40], [k.x - 16, k.y + 60]], '#75567a'); }
        c.save(); c.translate(b.x, b.y); c.rotate(b.a); if (!(bag > 0 && g.t * 12 % 2 < 1)) { line(c, [[0, -8], [0, -54]], '#6d3917', 4); poly(c, [[4, -54], [4, -14], [30, -14]], '#fff'); poly(c, [[-4, -48], [-4, -14], [-20, -14]], '#ffd9c9'); poly(c, [[-32, -10], [32, -10], [20, 9], [-22, 9]], '#d8433a'); rect(c, -32, -12, 64, 5, '#fff', 2); } c.restore();
        const su1 = [[-20, 640]]; for (let x = -20; x <= 620; x += 10) su1.push([x, su(x)]); su1.push([620, 640]); c.globalAlpha = .86; poly(c, su1, '#2b6fa8'); c.globalAlpha = 1; line(c, su1.slice(1, -1), '#a8e0f0', 5); poly(c, su1.map(([x, y], i) => i && i < su1.length - 1 ? [x, y * .55 + 262] : [x, y]), '#1f5288');
        for (const s of sise) { const q = Math.sin(g.t * 3 + s.x) * 3; if (s.y < 375) disc(c, s.x, s.y + q, 26, '#a8f0d82e'); c.save(); c.translate(s.x, s.y + q); c.rotate(.35); rect(c, -9, -10, 18, 28, '#7fdcc0', 7); rect(c, -4, -20, 8, 13, '#7fdcc0', 2); rect(c, -5, -24, 10, 7, '#b5793a', 2); rect(c, -5, -4, 10, 17, '#fff7d0', 2); c.restore(); }
      }
    };
  }
});
