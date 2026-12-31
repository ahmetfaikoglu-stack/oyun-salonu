OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'bukalemun', ad: 'Utangaç Bukalemun', is: 'Görünmezliğin sırrı doğru tonda', can: 3,
  hikaye: 'Çiçek tarlalarından geçmek zorunda olan utangaç bir bukalemun. Yukarıda aç bir atmaca, aşağıda bin bir renk.',
  nasil: ['Parmağın bukalemunun rengini belirler. Rengini arkandaki tarlaya uydur.', 'Renk tutmadıkça atmacanın gözü açılır. Göz tam açılırsa saldırır.', 'Gizlice geçtiğin her tarla 1 puan. Tarlalar daralır, tonlar birbirine yaklaşır.'],
  dokun: 'Parmağını sola ve sağa götür, renk değişsin', tus: 'Fare: sola ve sağa · Klavye: sol ve sağ ok', demoSure: 7,
  demo(g) { g.ptr.x = g.oyun.ton() / 330 * 540 + 30; },
  kur(g) {
    let h = 100, yol = 0, sup = 0, temiz = true, son = 0; const X = 210, ban = [{ x: -100, w: 520, h: 100 }];
    const uret = () => { while (ban[ban.length - 1].x + ban[ban.length - 1].w < yol + 1000) { const s = ban[ban.length - 1], n = ban.length + son; let q; do { q = rnd(0, 330); } while (Math.abs(q - s.h) < Math.max(28, 80 - n * 2)); ban.push({ x: s.x + s.w, w: Math.max(170, rnd(290, 380) - n * 5), h: q }); } }; uret();
    const simdi = () => ban.find(b => yol + X >= b.x && yol + X < b.x + b.w), pay = () => Math.max(17, 32 - g.skor * .5);
    const renk = (t, d = 62, l = 55) => `hsl(${t} ${d}% ${l}%)`;
    return {
      ton: () => (ban.find(b => yol + X + 24 >= b.x && yol + X + 24 < b.x + b.w) || ban[0]).h,
      adim(dt) {
        if (g.mode === 'key') h = clamp(h + g.ax * 210 * dt, 0, 330); else h += (clamp((g.ptr.x - 30) / 540, 0, 1) * 330 - h) * (1 - Math.exp(-14 * dt));
        yol += (105 + Math.min(130, g.skor * 3)) * dt; uret();
        const b = simdi(), fark = Math.abs(b.h - h), ok = fark < pay(); sup = clamp(sup + (ok ? -.8 : .2 + Math.min(.3, fark / 400)) * dt, 0, 1);
        if (!b.girdi) { b.girdi = true; if (yol > 200) { if (temiz) { g.puan(1, X, 380); } temiz = true; } }
        if (sup >= 1) { sup = 0; temiz = false; g.toz(X, 430, renk(h), 24); g.soyle('Atmaca seni gördü!'); g.yara('Atmaca renk körü değilmiş.'); }
        if (ban[0].x + ban[0].w < yol - 200) { ban.shift(); son++; }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#cdeef5'); disc(c, 90, 90, 38, '#fff3b0');
        for (const b of ban) { const x = b.x - yol; if (x > 640 || x + b.w < -20) continue; rect(c, x, 230, b.w + 1, 400, renk(b.h, 58, 58)); c.fillStyle = renk(b.h, 58, 58); for (let i = 0; i < b.w / 34; i++) { c.beginPath(); c.arc(x + 17 + i * 34, 232, 19, 0, TAU); c.fill(); } for (let i = 0; i < b.w / 46; i++) for (let j = 0; j < 7; j++) { const q = x + 24 + i * 46 + (j % 2) * 20, y = 268 + j * 48; if (q < x + b.w - 8) { for (let a = 0; a < 5; a++) disc(c, q + Math.cos(a * TAU / 5) * 6, y + Math.sin(a * TAU / 5) * 6, 5, renk(b.h, 62, 66)); disc(c, q, y, 4, renk(b.h, 50, 44)); } } }
        rect(c, -20, 462, 640, 16, '#7a4a2c', 8); rect(c, -20, 462, 640, 6, '#96623c', 3);
        c.save(); c.translate(X, 440); const a = renk(h), k = renk(h, 58, 47), y = Math.sin(g.t * 7) * 4;
        c.strokeStyle = a; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 26; i++) { const q = i * .36, r = 27 - i * .95; const px = -84 + Math.cos(q - 1) * r, py = 4 + Math.sin(q - 1) * r; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); line(c, [[-70, -20], [-42, -10]], a, 13);
        line(c, [[-26, 6], [-34 + y, 24]], k, 9); line(c, [[24, 6], [32 - y, 24]], k, 9); c.fillStyle = a; c.beginPath(); c.moveTo(-58, 2); c.quadraticCurveTo(-34, -52, 18, -38); c.lineTo(34, -58); c.quadraticCurveTo(80, -48, 84, -14); c.quadraticCurveTo(56, 4, 30, 2); c.quadraticCurveTo(-10, 24, -58, 2); c.fill();
        line(c, [[-14, 8], [-22 - y, 25]], a, 9); line(c, [[34, 0], [44 + y, 24]], a, 9); for (let i = 0; i < 4; i++) disc(c, -34 + i * 17, -20 - i * 3, 5, k); disc(c, 50, -28, 14, k); disc(c, 50, -28, 9, '#fff'); disc(c, 53 - sup * 4, -29 - sup * 4, 4.5, '#1a1020'); line(c, [[60, -8], [82, -13]], k, 3); c.restore();
        const ax = 400 + Math.sin(g.t * .8) * 90 - sup * 120, ay = 120 + Math.sin(g.t * 1.7) * 14 + sup * 60, kn = Math.sin(g.t * 5) * 14; poly(c, [[ax - 10, ay - 6], [ax - 76, ay - 34 - kn], [ax - 96, ay - 8 - kn], [ax - 10, ay + 14]], '#6b4530'); poly(c, [[ax + 10, ay - 6], [ax + 76, ay - 34 - kn], [ax + 96, ay - 8 - kn], [ax + 10, ay + 14]], '#6b4530'); oval(c, ax, ay + 6, 24, 30, '#8a5a3c'); oval(c, ax, ay + 16, 14, 18, '#ecd2ad');
        for (const s of [-9, 9]) { disc(c, ax + s, ay - 8, 9, '#fff'); disc(c, ax + s - 2, ay - 4, 4, '#1a1020'); c.fillStyle = '#6b4530'; c.beginPath(); c.rect(ax + s - 10, ay - 18, 20, 18 * (1 - sup)); c.fill(); } poly(c, [[ax - 5, ay], [ax + 5, ay], [ax, ay + 12]], '#f0a030');
        for (let i = 0; i < 54; i++) rect(c, 30 + i * 10, 556, 10.5, 24, renk(i / 54 * 330)); const q = 30 + h / 330 * 540; rect(c, q - 7, 548, 14, 40, '#fff', 6); rect(c, q - 4, 551, 8, 34, renk(h), 4);
      },
      ust(c) { bar(c, 'Atmacanın gözü', sup, sup > .6 ? '#ff5a4f' : '#ffd23f'); }
    };
  }
});
