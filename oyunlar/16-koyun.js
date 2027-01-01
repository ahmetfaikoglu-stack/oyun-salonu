OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'koyun', ad: 'Koyun Sayarken', uc: true, is: 'Uyuma, koyunlar bitmedi', can: 3,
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
        const Y = On({ gok: ['#1c2a66', '#5a6ab0'], yildiz: .9, yer: '#4a6a7a', gunes: [.5, .8, .6], gunesRenk: '#e4e8ff', guc: .8, ortam: .66 }), X = KX;
        for (let i = 0; i <= 22; i++) { const u = i / 22, q = -2.1 + u * 4.2 * .9; U.kure(X(490) + Math.cos(q) * .6, Y(105) + Math.sin(q) * .6, -5, .05 + Math.sin(u * Math.PI) * .2, '#ffeeb8', { isik: .8 }); } for (let i = 0; i < 3; i++) Sus.bulut(X((i * 260 + g.t * 8) % 780 - 90), Y(90 + i * 62), -4.5, .7, '#8090cc');
        for (let i = 0; i < 7; i++) U.elips(-6 + i * 2, Y(425), -4, 1.9, 1 + kesr(i + 1) * .9, .6, i % 2 ? '#3a6a6a' : '#33606a', { parlak: 0 }); for (let i = 0; i < 8; i++) Sus.cam(-5.2 + i * 1.5, Y(408), -3, .6 + kesr(i) * .3, '#2c5a58'); U.elips(0, Y(700), -1.2, 9, 4.6, 1.4, '#4f9468', { parlak: 0 }); U.elips(0, Y(740), .4, 9.5, 4.75, 1.3, '#5cab72', { parlak: 0 }); for (let i = 0; i < 26; i++) { const x = (kesr(i) - .5) * 10; U.koni(x, Y(478 + kesr(i + 4) * 110), 1.75, .05, .2, '#78c484'); if (i % 4 === 0) U.kure(x + .1, Y(490 + kesr(i + 4) * 100), 1.8, .06, ['#ffffff', '#ffd23f', '#ff9ac0'][i % 3]); }
        const koyun = s => { const q = (t - s.z) * hiz(); if (asama !== 'gec' || q < 0 || q > 1) return; const x = -60 + q * 720, u = clamp((q - .33) / .34, 0, 1), y = 420 + s.y - Math.sin(u * Math.PI) * 130, a = u > 0 && u < 1 ? (u - .5) * .7 : 0, kara = s.k === 'kara', kt = s.k === 'kurt', Y1 = kara ? '#3c3448' : '#ffffff', yz = kt ? '#8b8690' : kara ? '#262030' : '#5a4a62', by = Math.sin(q * 60) * .12;
          U.grup([X(x), Y(y), s.y < 0 ? -.55 : 1.1], { s: 1.12, r: [0, -.3, -a] }, () => { for (const [l, z, w] of [[-.28, .12, 1], [-.12, -.12, -1], [.2, .12, -1], [.34, -.12, 1]]) U.cubuk([l, -.15, z], [l + by * w, -.5, z], .05, kt ? '#77727c' : '#2b2433'); U.elips(0, 0, 0, .46, .3, .3, Y1, { parlak: 0 }); for (let i = 0; i < 15; i++) { const e = i * 2.4, h = -1 + (i + .5) / 7.5, w = Math.sqrt(1 - h * h); U.kure(h * .4, Math.cos(e) * w * .27, Math.sin(e) * w * .27, .15, Y1, { parlak: 0, isik: kara ? 0 : .08 }); }
            if (kt) { U.elips(-.66, .06, 0, .28, .1, .1, '#77727c', { r: [0, 0, -.5] }); U.kure(-.86, .18, 0, .08, '#ffffff'); U.elips(.58, .1, 0, .22, .17, .16, yz); U.elips(.82, .03, 0, .2, .08, .09, '#a8a2ac'); U.kure(1, .06, 0, .05, '#1a1420'); for (const e of [-1, 1]) { U.koni(.5, .33, e * .1, .07, .22, '#77727c'); U.kure(.68, .17, e * .12, .04, '#ffd23f', { isik: 1 }); } for (let i = 0; i < 3; i++) U.koni(.78 + i * .07, -.07, .07, .022, .09, '#ffffff', { r: [Math.PI, 0, 0] }); }
            else { U.elips(.56, .1, 0, .2, .16, .14, yz, { r: [0, 0, -.35] }); for (const e of [-1, 1]) { U.elips(.45, .14, e * .18, .07, .04, .12, yz, { r: [e * .4, 0, 0] }); U.kure(.64, .15, e * .11, .045, '#ffffff'); U.kure(.67, .15, e * .135, .025, '#111111'); } U.kure(.44, .26, 0, .13, Y1, { parlak: 0 }); if (s.k === 'sapka') { U.silindir(.46, .38, 0, .25, .04, '#e8344a'); U.silindir(.46, .52, 0, .16, .28, '#e8344a'); U.silindir(.46, .43, 0, .165, .06, '#ffffff'); } } }); };
        sur.forEach(koyun); for (const x of [-.22, .32]) { U.yumusak(x, Y(414), .25, .16, 1.5, .16, '#c8965e'); U.koni(x, Y(414) + .82, .25, .11, .16, '#e0b078'); } for (const y of [386, 418]) U.yumusak(.05, Y(y), .36, 1.35, .18, .09, '#e8be88'); U.bitir(c);
        if (asama === 'gec') { const k = Math.min(135, bol * 11) * (.6 + .4 * Math.sin(t * 1.3)) + Math.max(0, Math.sin(t * .9 - 1) - .75) * bol * 22; if (k > 6) for (const s of [0, 1]) { if (!s && bol <= 3) continue; const y = s ? 600 - k * .6 : 150 + k * 1.1, e = s ? -40 : 50, d = c.createLinearGradient(0, s ? 600 : 0, 0, y); d.addColorStop(0, '#b8705c'); d.addColorStop(1, '#f0b898'); c.fillStyle = d; c.beginPath(); c.moveTo(-20, s ? 640 : -20); c.lineTo(-20, y); c.quadraticCurveTo(300, y + e, 620, y); c.lineTo(620, s ? 640 : -20); c.fill(); const kv = []; for (let i = 0; i <= 20; i++) { const u = i / 20; kv.push([-20 + u * 640, y + 2 * u * (1 - u) * e]); } line(c, kv, '#5a2a2a', 6); for (let i = 1; i < 20; i++) line(c, [kv[i], [kv[i][0] + (i - 10) * 1.6, kv[i][1] + (s ? -16 : 24)]], '#4a2020', 4); } }
        if (asama === 'soru' || asama === 'son') for (const s of sec) { const dg = asama === 'son' && s.v === cev; rect(c, s.x - 62, s.y - 44, 124, 104, '#141d44', 26); const d = c.createLinearGradient(0, s.y - 52, 0, s.y + 48); d.addColorStop(0, dg ? '#ffe88a' : '#ffffff'); d.addColorStop(1, dg ? '#ffc02e' : '#d4dcf6'); rect(c, s.x - 62, s.y - 52, 124, 100, d, 26); rect(c, s.x - 50, s.y - 47, 100, 22, '#ffffff90', 11); yaz3(c, s.v, s.x, s.y + 2, 60, '#33457a'); if (g.imlec === s) { c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.roundRect(s.x - 68, s.y - 58, 136, 112, 30); c.stroke(); } }
      },
      ust(c) { rect(c, 50, asama === 'kural' ? 200 : 14, 500, asama === 'kural' ? 110 : 54, '#1f2c55f0', 27); if (asama === 'kural') { text(c, bol + '. gece', 300, 232, 24, '#ffd98a'); text(c, kural[0], 300, 274, 32, '#fff'); } else text(c, asama === 'gec' ? kural[0] : 'Kaç tane saydın?', 300, 42, 27, '#fff'); }
    };
  }
});
