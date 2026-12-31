OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'dunku', ad: 'Dünkü Ben', is: 'Geçmişin peşinde, hem de adım adım', can: 3,
  hikaye: 'Dedenin saatçi dükkânında zaman bozulmuş. Aldığın her saat, az önceki seni geri getiriyor.',
  nasil: ['Saatleri topla. Her saatte, oraya gelirken yürüdüğün yol bir hayalete dönüşür.', 'Hayaletlerin senin yolunu sonsuza dek yürür. Kendine çarparsan can gider.', 'Zorluğu sen oluşturursun: bugün dolambaçlı yürürsen yarın başın belada.'],
  dokun: 'Parmağını ekranın herhangi bir yerinde kaydır', surukle: true, tus: 'Fare: peşinden gelir · Klavye: ok tuşları', demoSure: 13,
  demo(g) { const o = g.oyun, h = o.saat, p = o.p; let x = h.x - p.x, y = h.y - p.y; const d = Math.hypot(x, y) || 1; x /= d; y /= d; for (const q of o.hay) { const m = dist(q, p); if (m < 80 && q.dogum > 1) { const k = (80 - m) / 32; x += (p.x - q.x) / m * k - (p.y - q.y) / m * k * .6; y += (p.y - q.y) / m * k + (p.x - q.x) / m * k * .6; } } const n = Math.hypot(x, y) || 1; g.ptr.x = p.x + x / n * 60; g.ptr.y = p.y + y / n * 60; },
  kur(g) {
    const p = { x: 300, y: 330 }, saat = { x: 440, y: 170 }, hay = []; let yol = [[300, 330]], say = 0, bag = 0; const renk = ['#7fe0d0', '#f7a8c4', '#ffd37a', '#a9c8ff', '#c9f08a'];
    return {
      p, saat, hay,
      adim(dt) {
        g.takip(p, 235, dt); bag -= dt;
        const s = yol[yol.length - 1]; if (Math.hypot(p.x - s[0], p.y - s[1]) > 5) yol.push([p.x, p.y]);
        for (const h of hay) { h.dogum += dt; if (h.dogum < 1) continue; h.i += h.yon * 29 * dt; if (h.i <= 0) { h.i = 0; h.yon = 1; } if (h.i >= h.yol.length - 1) { h.i = h.yol.length - 1; h.yon = -1; } const a = h.yol[h.i | 0], b = h.yol[Math.min(h.yol.length - 1, (h.i | 0) + 1)], k = h.i % 1; h.x = a[0] + (b[0] - a[0]) * k; h.y = a[1] + (b[1] - a[1]) * k; }
        if (bag < 0) for (let i = hay.length; i--;) if (hay[i].dogum > 1.4 && dist(hay[i], p) < 27) { g.toz(p.x, p.y, hay[i].renk, 22); hay.splice(i, 1); bag = 1.4; g.yara('Kendinle karşılaştın. İkiniz de çok şaşırdınız.'); break; }
        if (dist(p, saat) < 34) {
          g.puan(1, saat.x, saat.y); g.toz(saat.x, saat.y, '#ffd37a'); yol.push([p.x, p.y]);
          hay.push({ yol, i: yol.length - 1, yon: -1, x: p.x, y: p.y, dogum: 0, renk: renk[say++ % 5] }); if (hay.length > 12) hay.shift(); yol = [[p.x, p.y]];
          const e = { ...saat }; do { saat.x = rnd(50, 550); saat.y = rnd(80, 550); } while (dist(e, saat) < 190);
        }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#7a3b4e'); for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) if ((x + y) % 2) rect(c, x * 60 - 20, y * 60 - 20, 60, 60, '#86455a');
        c.strokeStyle = '#d9a35f'; c.lineWidth = 8; c.beginPath(); c.roundRect(30, 60, 540, 515, 40); c.stroke(); disc(c, 300, 318, 120, '#8f4c62'); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(c, [[300 + Math.cos(a) * 98, 318 + Math.sin(a) * 98], [300 + Math.cos(a) * 112, 318 + Math.sin(a) * 112]], '#d9a35f', 5); }
        line(c, yol, '#ffffff30', 5);
        for (const h of hay) { c.globalAlpha = .22; line(c, h.yol, h.renk, 3); } c.globalAlpha = 1;
        const cocuk = (x, y, r, a, t) => { c.globalAlpha = a; const b = Math.sin(t * 14) * 5; oval(c, x, y + 24, 14, 5, '#00000040'); line(c, [[x - 5, y + 12], [x - 5, y + 22 + b * .5]], r, 7); line(c, [[x + 5, y + 12], [x + 5, y + 22 - b * .5]], r, 7); rect(c, x - 11, y - 4, 22, 20, r, 7); disc(c, x, y - 12, 13, a < 1 ? r : '#f3c6a0'); poly(c, [[x - 14, y - 15], [x + 14, y - 15], [x + 12, y - 38]], r); disc(c, x + 12, y - 38, 4, '#fff'); disc(c, x - 5, y - 11, 2.2, '#3a1020'); disc(c, x + 5, y - 11, 2.2, '#3a1020'); c.globalAlpha = 1; };
        for (const h of hay) cocuk(h.x, h.y, h.renk, h.dogum < 1.4 ? .3 : .78, g.t + h.i);
        const s = saat, q = Math.sin(g.t * 6) * 2; disc(c, s.x - 12, s.y - 19 + q, 7, '#d9a35f'); disc(c, s.x + 12, s.y - 19 + q, 7, '#d9a35f'); disc(c, s.x, s.y + q, 21, '#ffd37a'); disc(c, s.x, s.y + q, 16, '#fff'); line(c, [[s.x, s.y + q], [s.x + Math.cos(g.t * 3) * 11, s.y + q + Math.sin(g.t * 3) * 11]], '#7a3b4e', 3); line(c, [[s.x, s.y + q], [s.x, s.y + q - 8]], '#7a3b4e', 3);
        if (!(bag > 0 && g.t * 12 % 2 < 1)) cocuk(p.x, p.y, '#3f63c9', 1, Math.hypot(p.vx || 0, p.vy || 0) > 20 ? g.t : 0);
      }
    };
  }
});
