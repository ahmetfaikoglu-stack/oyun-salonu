OYUNLAR.push({
  id: 'terzi', ad: 'Gece Terzisi', is: "Gökyüzü yırtılmış, iğne iplik sende", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Gökyüzü boydan boya sökülmüş, arasından gündüz sızıyor. Sabah olmadan dikilmesi gerek.",
  nasil: [
    "Basılı tutunca iğne yükselir, bırakınca alçalır.",
    "İğneyi ilmeklerin içinden geçir. Tam ortasından geçersen 2 puan alırsın.",
    "Üç ilmek kaçırırsan dikiş baştan aşağı sökülür."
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
          else { h.d = 2; seri = 0; g.toz(i.x, h.y, '#fff', 18); g.yara('Dikiş söküldü, gece yarısı güneş doğdu.'); }
        }
        if (il[1] && il[1].x < yol - 150) il.shift();
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#2c3a8c');
        c.strokeStyle = '#34449c'; c.lineWidth = 2; c.beginPath(); for (let q = -yol % 24 - 600; q < 640; q += 24) { c.moveTo(q, -20); c.lineTo(q + 640, 620); } c.stroke();
        for (let q = 0; q < 34; q++) { const x = ((q * 191 - yol * .6) % 660 + 660) % 660 - 30, y = (q * 113) % 600; q % 5 ? disc(c, x, y, 2.4, '#c9d3ff') : star(c, x, y, 9, '#f5efc8', q); }
        const ust = [], alt = []; for (let x = -10; x <= 620; x += 14) { const w = x + yol, y = yirtik(w), ac = (x < i.x ? 4 : 19) + Math.sin(w * .09) * 4; ust.push([x, y - ac]); alt.unshift([x, y + ac]); }
        poly(c, [...ust, ...alt], '#fff0b8'); line(c, ust, '#1d276b', 5); line(c, alt.slice(), '#6c7ddb', 4);
        for (const h of il) {
          const x = h.x - yol; if (x < -50 || x > 660) continue;
          if (h.d === 1) line(c, [[x - 9, h.y - 20], [x + 9, h.y + 20]], '#ff6f61', 5);
          else { c.strokeStyle = h.d === 2 ? '#8791c9' : '#ffb13d'; c.lineWidth = 7; c.beginPath(); c.ellipse(x, h.y, 14, h.r, 0, 0, TAU); c.stroke(); if (!h.d) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, h.y, 14, h.r, 0, 3.3, 4.6); c.stroke(); } }
        }
        if (iz.length > 1) { const q = iz.map(([x, y]) => [x - yol, y]); line(c, q.map(([x, y]) => [x + 1, y + 5]), '#1d276b66', 5); line(c, q, '#ff6f61', 5); }
        c.save(); c.translate(i.x, i.y); c.rotate(i.v / 520); poly(c, [[-26, -4], [-20, -8], [26, -4], [66, 0], [26, 4], [-20, 8], [-26, 4]], '#e4ebf2'); poly(c, [[-24, 5], [26, 1], [66, 0], [26, 4], [-20, 8]], '#93a3b8'); oval(c, -12, 0, 7, 2.6, '#2c3a8c'); c.restore();
        disc(c, i.x - 12, i.y, 3, '#ff6f61');
      },
      ust(c) { if (seri > 2) text(c, seri + ' ilmek üst üste', 300, 32, 22 * HUD, '#fff'); }
    };
  }
});
