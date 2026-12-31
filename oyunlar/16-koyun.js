OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'koyun', ad: 'Koyun Sayarken', is: 'Uyuma, koyunlar bitmedi', can: 3,
  hikaye: 'Uyumak için koyun sayılır. Sen uyumamak için sayacaksın, çünkü aralarında birileri hile yapıyor.',
  nasil: ['Gecenin kuralını oku, sonra çitten atlayanları içinden say.', 'Göz kapakların ağırlaşır, koyunlar hızlanır, kurtlar kuzu postuna bürünür.', 'Sonunda doğru sayıyı seç. Kurdu kuyruğundan ve dişinden tanırsın.'],
  dokun: 'İzle ve say, sonunda doğru sayıya dokun', tus: 'Fare: sayıyı seç · Klavye: ok tuşları ve boşluk', demoSure: 4.2,
  kur(g) {
    let bol = 0, asama, t, kural, sur, cev, sec = [], uyari;
    const KUR = [['Bütün koyunları say', k => k !== 'kurt'], ['Yalnızca beyaz koyunları say', k => k === 'beyaz'], ['Yalnızca kara koyunları say', k => k === 'kara'], ['Kaç kurt geçti?', k => k === 'kurt'], ['Şapkalı koyunları say', k => k === 'sapka']];
    const kur = () => {
      bol++; asama = 'kural'; t = 0; const hav = bol < 3 ? [0] : bol < 5 ? [1, 2] : bol < 7 ? [0, 1, 2, 3] : [0, 1, 2, 3, 4]; kural = KUR[pick(hav)];
      const tip = bol < 3 ? ['beyaz', 'beyaz', 'kara'] : bol < 5 ? ['beyaz', 'kara'] : bol < 7 ? ['beyaz', 'beyaz', 'kara', 'kurt'] : ['beyaz', 'kara', 'sapka', 'kurt'];
      const n = Math.min(30, 5 + bol + (Math.random() * 3 | 0)), ara = Math.max(.3, .95 - bol * .05); let z = 0; sur = Array.from({ length: n }, () => { z += ara * rnd(.45, 1.5); return { z, k: pick(tip), y: rnd(-14, 14) }; }); cev = sur.filter(s => kural[1](s.k)).length;
      const o = new Set([cev]); while (o.size < 3) o.add(Math.max(0, cev + pick([-3, -2, -1, 1, 2, 3]))); sec = [...o].sort((a, b) => a - b).map((v, i) => ({ v, x: 140 + i * 160, y: 470 }));
    }; kur();
    const hiz = () => 1 / Math.max(1.25, 2.1 - bol * .06);
    return {
      cevap: () => asama === 'soru' ? sec.find(s => s.v === cev) : null,
      adim(dt) {
        t += dt; if (asama === 'kural' && t > 2) { asama = 'gec'; t = 0; }
        else if (asama === 'gec') { for (const s of sur) { const q = (t - s.z) * hiz(); if (q > .42 && !s.ses) { s.ses = true; g.ses(s.k === 'kurt' ? 170 : 420, .12, 'triangle', s.k === 'kurt' ? 120 : 360, .06); } } if (t > sur[sur.length - 1].z + 1 / hiz() + .2) { asama = 'soru'; t = 0; } }
        else if (asama === 'soru') { const s = g.sec(sec, 80); if (s) { asama = 'son'; t = 0; uyari = s.v; if (s.v === cev) { g.puan(1, s.x, s.y - 40); g.toz(s.x, s.y, '#fff'); } else { g.soyle('Doğrusu ' + cev + ' idi'); g.yara('Saymayı bıraktın ve mışıl mışıl uyudun.'); } } }
        else if (asama === 'son' && t > 1.3) { const ok = uyari === cev; if (!ok) bol--; kur(); }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#33457a'); for (let i = 0; i < 40; i++) disc(c, (i * 151) % 600, (i * 71) % 280, i % 5 ? 1.4 : 2.6, '#ffffffaa'); disc(c, 490, 100, 44, '#ffeec2'); disc(c, 472, 90, 38, '#33457a');
        c.fillStyle = '#3f6a5a'; c.beginPath(); c.moveTo(-20, 380); c.quadraticCurveTo(150, 300, 320, 370); c.quadraticCurveTo(470, 310, 620, 370); c.lineTo(620, 620); c.lineTo(-20, 620); c.fill(); c.fillStyle = '#4f8a62'; c.beginPath(); c.moveTo(-20, 430); c.quadraticCurveTo(300, 370, 620, 430); c.lineTo(620, 620); c.lineTo(-20, 620); c.fill();
        const koyun = s => {
          const q = (t - s.z) * hiz(); if (asama !== 'gec' || q < 0 || q > 1) return; const x = -60 + q * 720, u = clamp((q - .33) / .34, 0, 1), y = 420 + s.y - Math.sin(u * Math.PI) * 130, a = u > 0 && u < 1 ? (u - .5) * .7 : 0, kr = s.k === 'kara' ? '#3a3142' : '#fff', kt = s.k === 'kurt', by = Math.sin(q * 60) * 7;
          c.save(); c.translate(x, y); c.rotate(a); for (const l of [-16, -6, 10, 19]) line(c, [[l, 14], [l + (l % 4 ? by : -by), 32]], kt ? '#77706e' : '#2b2433', 6);
          if (kt) poly(c, [[-30, -6], [-62, -20], [-54, 0], [-34, 8]], '#77706e'); for (const [m, n, r] of [[-20, 0, 15], [-6, -10, 17], [10, -8, 16], [18, 4, 14], [0, 8, 17], [-14, 9, 14]]) disc(c, m, n, r, kr);
          if (kt) { poly(c, [[22, -20], [46, -16], [62, -4], [46, 6], [26, 4]], '#8b8482'); poly(c, [[26, -18], [30, -34], [38, -18]], '#77706e'); poly(c, [[44, 4], [48, 11], [52, 2]], '#fff'); poly(c, [[52, 2], [55, 8], [59, -1]], '#fff'); disc(c, 40, -9, 2.6, '#ffd23f'); disc(c, 62, -4, 3.5, '#2b2433'); }
          else { oval(c, 34, -8, 13, 10, s.k === 'kara' ? '#241d2b' : '#4a3d52', .3); oval(c, 24, -14, 8, 4, s.k === 'kara' ? '#241d2b' : '#4a3d52', -.4); disc(c, 37, -11, 2.6, '#fff'); if (s.k === 'sapka') { rect(c, 18, -24, 30, 5, '#d8243c', 2); rect(c, 24, -42, 18, 20, '#d8243c', 3); rect(c, 24, -29, 18, 4, '#fff'); } } c.restore();
        };
        for (const s of sur) if (s.y < 0) koyun(s); rect(c, 284, 368, 9, 92, '#b98a5a', 3); rect(c, 318, 368, 9, 92, '#b98a5a', 3); rect(c, 266, 380, 80, 11, '#d9ac78', 3); rect(c, 266, 412, 80, 11, '#d9ac78', 3); for (const s of sur) if (s.y >= 0) koyun(s);
        if (asama === 'gec') { const k = Math.min(135, bol * 11) * (.6 + .4 * Math.sin(t * 1.3)) + Math.max(0, Math.sin(t * .9 - 1) - .75) * bol * 22; if (k > 6) { c.fillStyle = '#d99a80'; for (const s of [0, 1]) { c.beginPath(); const y = s ? 600 - k * .6 : 150 + k * 1.1; c.moveTo(-20, s ? 640 : -20); c.lineTo(-20, y); c.quadraticCurveTo(300, s ? y - 40 : y + 50, 620, y); c.lineTo(620, s ? 640 : -20); if (s || bol > 3) c.fill(); } } }
        if (asama === 'soru' || asama === 'son') for (const s of sec) { rect(c, s.x - 62, s.y - 48, 124, 100, '#1f2c55', 24); rect(c, s.x - 62, s.y - 52, 124, 100, asama === 'son' && s.v === cev ? '#ffd23f' : '#fff', 24); text(c, s.v, s.x, s.y + 2, 60, '#33457a'); if (g.imlec === s) { c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.roundRect(s.x - 68, s.y - 58, 136, 112, 28); c.stroke(); } }
      },
      ust(c) { rect(c, 50, asama === 'kural' ? 200 : 14, 500, asama === 'kural' ? 110 : 54, '#1f2c55f0', 27); if (asama === 'kural') { text(c, bol + '. gece', 300, 232, 24, '#ffd98a'); text(c, kural[0], 300, 274, 32, '#fff'); } else text(c, asama === 'gec' ? kural[0] : 'Kaç tane saydın?', 300, 42, 27, '#fff'); }
    };
  }
});
