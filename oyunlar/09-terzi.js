OYUNLAR.push({
  id: 'terzi', ad: 'Ninenin Yorganı', is: "Kedi tırmaladı, dikmek sana kaldı", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Kedi, ninenin elli yıllık yorganını boydan boya tırmaladı. Nine uyanmadan dik, yoksa ikiniz de yandınız.",
  nasil: [
    "Basılı tutunca iğne yükselir, bırakınca alçalır.",
    "İğneyi ilmeklerin içinden geçir. Tam ortasından geçersen 2 puan alırsın.",
    "Üç ilmek kaçırırsan bütün pamuk dışarı dökülür."
  ],
  dokun: "Basılı tut: iğne yükselir. Bırak: alçalır",
  tus: "Fare ya da parmak: basılı tut · Klavye: boşluk", demoSure: 5,
  demo(g) { const h = g.oyun.sonraki(); g.ptr.down = h && g.oyun.i.y + g.oyun.i.v * .22 > h.y; },
  kur(g) {
    const i = { x: 190, y: 300, v: 0 }; let yol = 0, iz = [], il = [], sonX = 560, sonY = 300, seri = 0;
    const uret = () => { while (sonX < yol + 900) { sonY = clamp(sonY + rnd(-1, 1) * Math.min(165, 80 + g.skor * 4), 110, 490); il.push({ x: sonX, y: sonY, r: Math.max(27, 42 - g.skor * .35), d: 0 }); sonX += rnd(150, 200); } };
    uret();
    const yirtik = x => { let a = { x: 0, y: 300 }; for (const h of il) { if (h.x >= x) { const q = clamp((x - a.x) / (h.x - a.x), 0, 1), s = (1 - Math.cos(q * Math.PI)) / 2; return a.y + (h.y - a.y) * s; } a = h; } return a.y; };
    return {
      i, sonraki: () => il.find(h => !h.d && h.x > yol + i.x - 5),
      adim(dt) {
        const up = g.hold || g.keys.u; i.v = clamp(i.v + (up ? -760 : 640) * dt, -270, 270); i.y += i.v * dt;
        if (i.y < 40) { i.y = 40; i.v = 0; } if (i.y > 560) { i.y = 560; i.v = 0; }
        yol += (158 + Math.min(120, g.skor * 2.4)) * dt; uret(); iz.push([yol + i.x, i.y]); if (iz.length > 170) iz.shift();
        for (const h of il) if (!h.d && h.x <= yol + i.x) {
          if (Math.abs(i.y - h.y) < h.r) { h.d = 1; h.iy = i.y; seri++; const n = Math.abs(i.y - h.y) < 10 ? 2 : 1; g.puan(n, i.x, i.y, '#ffd8a0'); g.toz(i.x, h.y, '#ffd8a0', 8); }
          else { h.d = 2; seri = 0; g.toz(i.x, h.y, '#fff', 18); g.yara('Yorgan pamuk oldu uçtu. Nine kediyi değil, seni suçladı.'); }
        }
        if (il[1] && il[1].x < yol - 150) il.shift();
      },
      ciz(c) {
        const K = 120, ren = ['#d9574a', '#f0b64a', '#3f9aa0', '#e88aa0', '#f4e3c3', '#7a5a9a'];
        for (let x = Math.floor(yol / K) - 1; x < yol / K + 6; x++) for (let y = 0; y < 5; y++) {
          const n = ((x * 7 + y * 11 + x * y * 3) % 6 + 6) % 6, px = x * K - yol, py = y * K, m = ren[(n + 3) % 6]; rect(c, px, py, K + 1, K + 1, ren[n]);
          if ((x + y) % 3 === 0) for (const [a, b] of [[30, 30], [90, 30], [60, 60], [30, 90], [90, 90]]) disc(c, px + a, py + b, 8, m); else if ((x + y) % 3 === 1) star(c, px + 60, py + 60, 34, m); else poly(c, [[px + 60, py + 22], [px + 98, py + 60], [px + 60, py + 98], [px + 22, py + 60]], m);
          c.setLineDash([7, 6]); c.strokeStyle = '#ffffffb0'; c.lineWidth = 2.5; c.strokeRect(px + 6, py + 6, K - 12, K - 12); c.setLineDash([]);
        }
        const ust = [], alt = []; for (let x = -10; x <= 620; x += 14) { const w = x + yol, y = yirtik(w), ac = (x < i.x ? 4 : 19) + Math.sin(w * .09) * 4; ust.push([x, y - ac]); alt.unshift([x, y + ac]); }
        poly(c, [...ust, ...alt], '#fffdf6'); ust.forEach(([x, y], k) => { if (k % 2 && x > i.x) disc(c, x + 5, y + 14, 9, '#fffdf6'); }); line(c, ust, '#5a2436', 5); line(c, alt, '#5a2436', 5);
        for (const h of il) {
          const x = h.x - yol; if (x < -50 || x > 660) continue; if (!h.d) { c.strokeStyle = '#5a2436'; c.lineWidth = 13; c.beginPath(); c.ellipse(x, h.y, 14, h.r, 0, 0, TAU); c.stroke(); }
          if (h.d === 1) line(c, [[x - 9, h.y - 20], [x + 9, h.y + 20]], '#1f3f8f', 5);
          else { c.strokeStyle = h.d === 2 ? '#8f7f86' : '#ffb13d'; c.lineWidth = 7; c.beginPath(); c.ellipse(x, h.y, 14, h.r, 0, 0, TAU); c.stroke(); if (!h.d) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, h.y, 14, h.r, 0, 3.3, 4.6); c.stroke(); } }
        }
        if (iz.length > 1) { const q = iz.map(([x, y]) => [x - yol, y]); line(c, q.map(([x, y]) => [x + 1, y + 5]), '#3a142066', 5); line(c, q, '#1f3f8f', 5); }
        c.save(); c.translate(i.x, i.y); c.rotate(i.v / 520); poly(c, [[-26, -4], [-20, -8], [26, -4], [66, 0], [26, 4], [-20, 8], [-26, 4]], '#e4ebf2'); poly(c, [[-24, 5], [26, 1], [66, 0], [26, 4], [-20, 8]], '#93a3b8'); oval(c, -12, 0, 7, 2.6, '#5a2436'); c.restore();
        disc(c, i.x - 12, i.y, 3, '#1f3f8f');
      },
      ust(c) { if (seri > 2) rect(c, 300 - 125 * HUD, 32 - 18 * HUD, 250 * HUD, 36 * HUD, '#2a0a10b0', 18 * HUD); if (seri > 2) text(c, seri + ' ilmek üst üste', 300, 32, 22 * HUD, '#fff'); }
    };
  }
});
