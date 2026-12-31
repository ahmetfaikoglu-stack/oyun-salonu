OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'karagoz', ad: 'Karagöz Perdesi', is: 'Kuklaya değil, ışığa hükmedersin', can: 3,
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
        const f = c.createRadialGradient(mum.x, mum.y, 10, mum.x, mum.y, 460); f.addColorStop(0, '#fffbe0'); f.addColorStop(.35, '#ffe0a0'); f.addColorStop(1, '#c9793f'); c.fillStyle = f; c.fillRect(-20, -20, 640, 640);
        const yolla = (x, y, s, sek) => { c.beginPath(); SEK[sek].forEach(([a, b], i) => i ? c.lineTo(x + a * s, y + b * s) : c.moveTo(x + a * s, y + b * s)); c.closePath(); };
        for (const k of kuk) { const q = golge(k); c.globalAlpha = .82; c.fillStyle = ['#3b1626', '#5a2030', '#74303a', '#8b4140'][kuk.indexOf(k)]; yolla(q.x, q.y, k.b * 1.1, k.sek); c.fill(); }
        c.lineJoin = 'round'; for (const k of kuk) { c.globalAlpha = son ? 1 : gorunur(); c.strokeStyle = son ? '#ffd23f' : '#fff'; c.lineWidth = 4; c.setLineDash([10, 8]); yolla(k.t.x, k.t.y, k.b * 1.1, k.sek); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1;
        poly(c, [[mum.x - 9, mum.y + 4], [mum.x, mum.y - 24 + Math.sin(g.t * 15) * 3], [mum.x + 9, mum.y + 4]], '#f0702c'); disc(c, mum.x, mum.y + 2, 6, '#fff7c0');
        for (const s of [0, 1]) for (let i = 0; i < 3; i++) rect(c, s ? 600 - i * 14 - 14 : i * 14, -20, 14, 640, i % 2 ? '#8d1a2b' : '#b3243a'); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#8d1a2b' : '#b3243a'; c.beginPath(); c.arc(i * 75, 0, 40, 0, Math.PI); c.fill(); } rect(c, -20, 584, 640, 40, '#5c2a1a');
      }
    };
  }
});
