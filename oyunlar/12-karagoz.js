OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'karagoz', ad: 'Karagöz Perdesi', uc: true, is: 'Kuklaya değil, ışığa hükmedersin', can: 3,
  hikaye: 'Perde kuruldu, seyirci bekliyor, ama kuklalar çivili. Hareket ettirebildiğin tek şey arkadaki mum.',
  nasil: ['Mumu gezdir. Gölgeler ters yöne kayar, yakındaki kukla uzaktakinden daha çok oynar.', 'Bütün gölgeleri kesikli çizgilere aynı anda oturt, sonra dokunup perdeyi aç.', 'İlerledikçe kukla çoğalır, mum titrer, çizgiler silinir. Kusursuz denk getirirsen 3 puan.'],
  dokun: 'Kaydırarak mumu gezdir, hazır olunca kısaca dokun', surukle: true, tus: 'Fare: mumu gezdir, tıkla: perdeyi aç · Klavye: ok tuşları ve boşluk', demoSure: 1.1,
  demo(g) { const h = g.oyun.hedef(); g.ptr.x = h.x + 14; g.ptr.y = h.y + 8; },
  kur(g) {
    const m = { x: 300, y: 300 }; let L, kuk, bol = 0, sure = 0, son = null; const mum = { x: 300, y: 300 };
    const SEK = [ // tek parça siluetler
      [[-30, 48], [-34, 10], [-20, -2], [-28, -14], [-18, -22], [-30, -34], [-10, -56], [22, -52], [30, -30], [20, -18], [22, -4], [36, 8], [58, 2], [60, 12], [36, 24], [30, 48]],
      [[-55, 0], [-30, -24], [5, -30], [30, -12], [56, -30], [50, 0], [56, 30], [30, 12], [5, 28], [-30, 22]],
      [[-40, 46], [-40, -6], [-54, -6], [0, -52], [18, -36], [18, -50], [30, -50], [30, -26], [54, -6], [40, -6], [40, 46]],
      [[-44, 46], [-40, 0], [-50, -26], [-46, -50], [-30, -36], [-14, -36], [0, -50], [2, -22], [30, -6], [40, 20], [56, -18], [62, -12], [48, 46]],
      [[-9, 50], [-9, 18], [-44, 18], [-22, -8], [-34, -8], [0, -56], [34, -8], [22, -8], [44, 18], [9, 18], [9, 50]]];
    const kur = () => {
      bol++; sure = 0; const n = 2 + (bol > 3) + (bol > 9); L = { x: rnd(120, 480), y: rnd(150, 450) }; if (dist(L, m) < 120) L.x = L.x > 300 ? 130 : 470;
      const yer = [[150, 200], [440, 220], [180, 440], [430, 440]].sort(() => Math.random() - .5), sek = [0, 1, 2, 3, 4].sort(() => Math.random() - .5);
      kuk = Array.from({ length: n }, (_, i) => { const s = 1.35 + i * .38 + rnd(0, .15), t = { x: yer[i][0] + rnd(-30, 30), y: yer[i][1] + rnd(-30, 30) }; return { s, t, x: L.x + (t.x - L.x) / s, y: L.y + (t.y - L.y) / s, sek: sek[i], b: .75 + i * .13 }; });
    }; kur();
    const golge = k => ({ x: mum.x + (k.x - mum.x) * k.s, y: mum.y + (k.y - mum.y) * k.s });
    const hata = () => Math.max(...kuk.map(k => dist(golge(k), k.t))), pay = () => Math.max(11, 27 - bol);
    const gorunur = () => bol < 7 ? 1 : clamp(5 - sure, .0, 1);
    return {
      hedef: () => { const q = Math.min(9, Math.max(0, bol - 4) * 1.5); return { x: L.x - Math.sin(g.t * 2.1) * q, y: L.y - Math.cos(g.t * 1.7) * q }; },
      adim(dt) {
        if (son) { if ((son.t += dt) > 1) { son = null; kur(); } return; }
        sure += dt; g.takip(m, 330, dt); const q = Math.min(9, Math.max(0, bol - 4) * 1.5); mum.x = m.x + Math.sin(g.t * 2.1) * q; mum.y = m.y + Math.cos(g.t * 1.7) * q;
        if (g.hit && sure > .35) {
          const e = hata(); if (e < pay()) { g.puan(e < pay() / 3 ? 3 : e < pay() / 1.6 ? 2 : 1, 300, 300, '#ffd23f'); g.soyle(e < pay() / 3 ? 'Kusursuz!' : 'Perde açıldı'); son = { t: 0 }; for (const k of kuk) g.toz(k.t.x, k.t.y, '#ffd23f', 10); }
          else { sure = 0; g.soyle('Gölgeler tutmadı'); g.yara('Seyirci ıslıkladı, perde kapandı.'); }
        }
      },
      ciz(c) {
        const Y = On({ gok: ['#2a1420', '#1a0c16'], yer: '#4a2230', gunes: [-.3, .8, .7], gunesRenk: '#ffdca0', guc: .9, ortam: .5 }), X = KX;
        U.kutu(0, 0, -2, 12, 12, .3, '#3a1826'); for (const q of [-1, 1]) for (let i = 0; i < 5; i++) U.elips(q * (5.05 - i * .2), 0, -.2 - i * .12, .17, 5.6, .24, i % 2 ? '#a81c34' : '#d02c46', { parlak: .15 }); for (let i = 0; i < 9; i++) { U.elips(-4.8 + i * 1.2, Y(2), .25, .68, .62, .2, i % 2 ? '#a81c34' : '#d02c46'); U.elips(-4.8 + i * 1.2, Y(-3), .2, .7, .68, .2, '#ffcf5a', { parlak: .8 }); U.kure(-4.8 + i * 1.2, Y(42), .3, .07, '#ffcf5a', { parlak: 1 }); }
        U.yumusak(0, Y(594), .2, 12, .5, .8, '#7a3c22', { parlak: .5 }); for (let i = 0; i < 11; i++) U.kure(-5 + i, Y(592), .62, .09, '#ffcf5a', { parlak: 1 }); U.bitir(c);
        c.save(); c.beginPath(); c.roundRect(50, 34, 500, 536, 6); c.clip(); const f = c.createRadialGradient(mum.x, mum.y, 6, mum.x, mum.y, 480); f.addColorStop(0, '#fffdf0'); f.addColorStop(.12, '#fff0c0'); f.addColorStop(.4, '#ffd488'); f.addColorStop(1, '#b8602e'); c.fillStyle = f; c.fillRect(40, 20, 520, 560);
        c.globalAlpha = .05; for (let i = 0; i < 90; i++) { rect(c, 50, 36 + i * 6, 500, 1.5, '#5a2a10'); rect(c, 50 + i * 6, 34, 1.5, 540, '#5a2a10'); } c.globalAlpha = 1; // bez dokusu
        for (const q of [-1, 1]) { const x = 300 + q * 205, k = 1 + Math.sin(g.t * 15) * .01; c.globalAlpha = .16; c.fillStyle = '#5a2010'; c.beginPath(); c.moveTo(x - 46, 570); c.lineTo(x - 46, 470 * k); c.quadraticCurveTo(x, 400 * k, x + 46, 470 * k); c.lineTo(x + 46, 570); c.fill(); rect(c, x + q * 18 - 6, 400, 12, 175, '#5a2010', 5); } c.globalAlpha = 1;
        const yolla = (x, y, s, sek) => { c.beginPath(); SEK[sek].forEach(([a, b], i) => i ? c.lineTo(x + a * s, y + b * s) : c.moveTo(x + a * s, y + b * s)); c.closePath(); }, RN = [['#c8342c', '#2f8a7a'], ['#2a7fa8', '#f0a030'], ['#b8482a', '#e8c040'], ['#8a3a8a', '#e87a3a'], ['#2a7a4a', '#c8342c']];
        c.lineJoin = 'round'; for (const k of kuk) { const q = golge(k), z = k.b * 1.1, [r1, r2] = RN[k.sek]; c.globalAlpha = .16; c.strokeStyle = '#3b1626'; for (const w of [22, 13, 7]) { c.lineWidth = w; yolla(q.x, q.y, z, k.sek); c.stroke(); } c.globalAlpha = .4; line(c, [[q.x, q.y + 20 * z], [q.x + (q.x - mum.x) * .25, 640]], '#3b1626', 5);
          c.globalAlpha = .93; const d = c.createLinearGradient(q.x, q.y - 55 * z, q.x, q.y + 50 * z); d.addColorStop(0, r1); d.addColorStop(.55, r1); d.addColorStop(.56, r2); d.addColorStop(1, r2); c.fillStyle = d; yolla(q.x, q.y, z, k.sek); c.fill(); c.save(); c.clip(); c.globalAlpha = .9; for (let i = -3; i < 4; i++) { disc(c, q.x + i * 15 * z, q.y + 2 * z, 3.4 * z, '#fff0b8'); poly(c, [[q.x + i * 15 * z + 7 * z, q.y + 14 * z], [q.x + i * 15 * z + 11 * z, q.y + 22 * z], [q.x + i * 15 * z + 7 * z, q.y + 30 * z], [q.x + i * 15 * z + 3 * z, q.y + 22 * z]], '#fff0b8'); } rect(c, q.x - 70 * z, q.y + 36 * z, 140 * z, 4 * z, '#3b1626'); c.restore(); c.strokeStyle = '#2b0f1c'; c.lineWidth = 5 * z; yolla(q.x, q.y, z, k.sek); c.stroke(); }
        for (const k of kuk) { c.globalAlpha = son ? 1 : gorunur(); c.setLineDash([]); c.strokeStyle = '#5a201055'; c.lineWidth = 7; yolla(k.t.x, k.t.y, k.b * 1.1, k.sek); c.stroke(); c.strokeStyle = son ? '#ffd23f' : '#ffffff'; c.lineWidth = 4; c.setLineDash([11, 8]); c.lineDashOffset = -g.t * 10; c.stroke(); } c.setLineDash([]); c.globalAlpha = 1;
        c.globalCompositeOperation = 'lighter'; isikla(c, mum.x, mum.y, 110 + Math.sin(g.t * 15) * 5, '#ffd070', .5); c.globalCompositeOperation = 'source-over'; rect(c, mum.x - 8, mum.y + 8, 16, 30, '#fff4dc', 4); rect(c, mum.x + 3, mum.y + 8, 5, 30, '#e8cfa0', 3); line(c, [[mum.x, mum.y + 9], [mum.x, mum.y + 2]], '#3a1a10', 2.5); const a = Math.sin(g.t * 15) * 3; for (const [w, h, col] of [[10, 30, '#ff8a2a'], [6.5, 20, '#ffd84a'], [3.5, 11, '#fffbe0']]) { c.fillStyle = col; c.beginPath(); c.moveTo(mum.x + a * .6, mum.y - h); c.bezierCurveTo(mum.x + w, mum.y - h * .35, mum.x + w, mum.y + 5, mum.x, mum.y + 6); c.bezierCurveTo(mum.x - w, mum.y + 5, mum.x - w, mum.y - h * .35, mum.x + a * .6, mum.y - h); c.fill(); }
        c.restore(); c.strokeStyle = '#8a4a26'; c.lineWidth = 9; c.beginPath(); c.roundRect(48, 32, 504, 540, 8); c.stroke(); c.strokeStyle = '#ffcf5a'; c.lineWidth = 2; c.beginPath(); c.roundRect(52, 36, 496, 532, 6); c.stroke();
      }
    };
  }
});
