OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'nilufer', ad: 'Nilüfer Valsi', is: 'El ele iki kurbağa, tek dokunuş', can: 3,
  hikaye: 'Gölde balo var. İki kurbağa el ele tutuşmuş, biri dururken öteki etrafında dönüyor. Sakın ellerini bırakmasınlar.',
  nasil: ['Dönen kurbağa bir nilüferin üstüne gelince dokun: o durur, öteki dönmeye başlar.', 'Boş suya basarsan ıslanır ve can kaybedersin.', 'Aynı yaprakta üç turdan fazla oyalanma, yaprak batar. Dans gittikçe hızlanır.'],
  dokun: 'Kurbağa yaprağın üstündeyken ekrana dokun', tus: 'Fare: tıkla · Klavye: boşluk', demoSure: 5,
  demo(g) { if (g.oyun.uzerinde() < 9) g.hit = true; },
  kur(g) {
    const R = 98; let ya = [{ x: 300, y: 440 }], s = 0, a = 0, don = 0, cam = { x: 0, y: 0 }, bat = 0, yon = 1, y0 = -TAU / 4, bas = 0;
    const r = () => Math.max(21, 33 - g.skor * .16), uret = () => { while (ya.length < s + 5) { const q = ya[ya.length - 1]; let n = 0, p; do { const b = y0 + rnd(-1.05, 1.05); p = { x: q.x + Math.cos(b) * R, y: q.y + Math.sin(b) * R }; } while (n++ < 30 && (p.x < 90 || p.x > 510 || ya.slice(-3, -1).some(k => dist(k, p) < 85))); p.f = Math.random() < .4; ya.push(p); } }; uret();
    const B = () => ({ x: ya[s].x + Math.cos(a) * R, y: ya[s].y + Math.sin(a) * R });
    return {
      uzerinde: () => dist(B(), ya[s + 1]),
      adim(dt) {
        const w = (2.3 + Math.min(2.6, g.skor * .045)) * dt; a += yon * w; don += w; bas = Math.max(0, bas - dt); cam.y += (Math.max(-1e9, ya[s].y - 380) - cam.y) * Math.min(1, 4 * dt);
        if (g.hit) {
          const b = B(); if (dist(b, ya[s + 1]) < r() + 6) { const eski = ya[s]; s++; a = Math.atan2(eski.y - ya[s].y, eski.x - ya[s].x); if (g.skor > 8 && Math.random() < .25) yon *= -1; don = 0; bas = .25; const iyi = dist(b, ya[s]) < 9; g.puan(iyi ? 2 : 1, b.x, b.y - cam.y); g.ses([523, 587, 659, 784, 880][s % 5], .22, 'sine'); uret(); if (s > 8) { ya.kay = (ya.kay || 0) + s - 6; ya.splice(0, s - 6); s = 6; } }
          else { g.toz(b.x, b.y - cam.y, '#cfeef0', 22); g.soyle('Cup!'); g.yara('İkisi de suya düştü ama elleri hiç ayrılmadı.'); }
        }
        if (don > TAU * 3) { don = 0; g.toz(ya[s].x, ya[s].y - cam.y, '#cfeef0', 22); g.soyle('Yaprak battı'); g.yara('Vals bitti, göl sessiz.'); }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#1f6f78'); for (let i = 0; i < 26; i++) { const y = ((i * 97 - cam.y * .9) % 660 + 660) % 660 - 30, x = (i * 181) % 600; c.strokeStyle = '#2f8790'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 26 + i % 3 * 9, 8, 0, 0, TAU); c.stroke(); } for (let i = 0; i < 9; i++) { const y = ((i * 163 - cam.y * .9) % 700 + 700) % 700 - 40, x = i % 2 ? 20 : 580; for (let k = 0; k < 3; k++) { line(c, [[x + k * 12 - 12, y + 30], [x + k * 14 - 12, y - 34 - k * 9]], '#2e5a3a', 4); oval(c, x + k * 14 - 12, y - 40 - k * 9, 5, 14, '#7a4a2c'); } }
        c.translate(0, -cam.y); const q = r();
        for (let i = ya.length; i--;) { if (i < s - 1) continue; const p = ya[i], z = i === s ? 1 - Math.max(0, don / TAU - 2) * .35 : i < s ? .8 : 1; c.globalAlpha = i < s ? .5 : i > s + 1 ? .75 : 1; oval(c, p.x + 3, p.y + 6, q * z + 5, (q * z + 5) * .95, '#17555d'); c.fillStyle = i === s + 1 ? '#a6dc6a' : '#5faa58'; c.beginPath(); c.moveTo(p.x, p.y); c.arc(p.x, p.y, (q + 4) * z, .5, TAU + .1); c.closePath(); c.fill(); for (let k = 0; k < 5; k++) line(c, [[p.x, p.y], [p.x + Math.cos(1.2 + k) * q * .8 * z, p.y + Math.sin(1.2 + k) * q * .8 * z]], '#ffffff30', 2); if (p.f && i !== s) { for (let k = 0; k < 6; k++) oval(c, p.x + Math.cos(k * TAU / 6) * 8 + 14, p.y + Math.sin(k * TAU / 6) * 8 - 14, 8, 4, '#ffc4dc', k * TAU / 6); disc(c, p.x + 14, p.y - 14, 5, '#ffd23f'); } } c.globalAlpha = 1;
        const A = ya[s], b = B(); line(c, [[A.x, A.y], [b.x, b.y]], '#d9f2a8', 7);
        const kur = (x, y, col, k2, z, bay) => { c.save(); c.translate(x, y); c.scale(z, z); oval(c, -15, 12, 9, 6, k2, .5); oval(c, 15, 12, 9, 6, k2, -.5); oval(c, 0, 2, 19, 17, col); oval(c, 0, 8, 12, 9, '#f2f7c4'); for (const e of [-9, 9]) { disc(c, e, -14, 8, col); disc(c, e, -15, 5.5, '#fff'); disc(c, e, -15, 2.8, '#14303a'); } line(c, [[-7, 0], [0, 4], [7, 0]], '#14303a', 2.4); if (bay) { rect(c, -11, -36, 22, 15, '#2a2038', 2); rect(c, -17, -23, 34, 5, '#2a2038', 2); } else { oval(c, -7, -26, 9, 6, '#ff6f8f', .5); oval(c, 7, -26, 9, 6, '#ff6f8f', -.5); disc(c, 0, -25, 4, '#d8436a'); } c.restore(); };
        const tek = (s + (ya.kay || 0)) % 2; kur(A.x, A.y, tek ? '#8fd14f' : '#4fb8a0', tek ? '#6aaa38' : '#38917d', 1, tek); kur(b.x, b.y - 8 - Math.sin(g.t * 9) * 3, tek ? '#4fb8a0' : '#8fd14f', tek ? '#38917d' : '#6aaa38', 1.1, !tek);
      }
    };
  }
});
