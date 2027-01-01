OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'dunku', ad: 'Dünkü Ben', uc: true, is: 'Geçmişin peşinde, hem de adım adım', can: 3,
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
        const Z = Tepe({ gok: ['#6a3a4e', '#4a2638'], yer: '#7a4a4a', gunes: [-.4, .9, .35], gunesRenk: '#ffe0b0', guc: .95, ortam: .55 }), X = KX;
        for (let j = 0; j < 11; j++) for (let i = 0; i < 6; i++) { const q = kesr(i * 7 + j * 3); U.yumusak(X(i * 130 - 20 + (j % 2) * 65), -.16 - q * .015, Z(j * 60), 2.14, .2, 1.17, ['#7a4632', '#84503a', '#70402e', '#8a563e'][q * 4 | 0], { parlak: .35 }); }
        const M = [0, .0, Z(318)]; U.silindir(0, -.04, M[2], 2.7, .06, '#c8425a', { parlak: 0 }); U.silindir(0, -.025, M[2], 2.5, .06, '#f0d8a8', { parlak: 0 }); U.silindir(0, -.01, M[2], 2.3, .06, '#8f3f5c', { parlak: 0 }); for (let i = 0; i < 12; i++) { const q = i * TAU / 12; U.grup([Math.cos(q) * 2, .03, M[2] + Math.sin(q) * 2], { r: [0, -q, 0] }, () => U.yumusak(0, 0, 0, i % 3 ? .25 : .42, .03, .1, '#ffd37a', { parlak: .8 })); } for (const [v, u, w] of [[.5, 1.5, .05], [.04, 1.05, .08]]) { const q = g.t * v - 1.5; U.cubuk([0, .05, M[2]], [Math.cos(q) * u, .05, M[2] + Math.sin(q) * u], w, '#ffd37a', { parlak: .8 }); }
        const cark = (x, z, r, v, col) => U.grup([x, .05, z], { r: [0, g.t * v, 0] }, () => { U.silindir(0, 0, 0, r, .16, col, { parlak: 1 }); U.silindir(0, .08, 0, r * .5, .1, '#8a5a2a', { parlak: .8 }); U.silindir(0, .12, 0, r * .18, .14, '#fff0c0', { parlak: 1 }); const n = Math.round(r * 13); for (let i = 0; i < n; i++) { const q = i * TAU / n; U.grup([Math.cos(q) * r, 0, Math.sin(q) * r], { r: [0, -q, 0] }, () => U.yumusak(.05, 0, 0, .2, .14, .13, col, { parlak: 1 })); } }); cark(-4.75, Z(70), .95, .5, '#d9a35f'); cark(-4.8, Z(175), .62, -.78, '#c0c4cc'); cark(4.8, Z(540), 1, -.5, '#d9a35f'); cark(4.75, Z(430), .6, .8, '#c98a50'); cark(4.8, Z(60), .7, .6, '#c0c4cc'); cark(-4.8, Z(560), .75, -.6, '#c98a50');
        for (let i = 0; i < yol.length; i += 3) U.elips(X(yol[i][0]), .05, Z(yol[i][1]), .07, .02, .07, '#ffffff', { isik: .5 }); for (const h of hay) for (let i = 0; i < h.yol.length; i += 4) U.elips(X(h.yol[i][0]), .045, Z(h.yol[i][1]), .05, .018, .05, h.renk, { isik: .35 });
        const cocuk = (x, y, r, ten, t, vx, o) => { const w = Math.sin(t * 14) * .14, zp = t ? Math.abs(Math.sin(t * 14)) * .06 : 0; U.grup([X(x), zp, Z(y + 20)], { s: 1.1, r: [0, clamp(vx / 160, -.9, .9), 0] }, () => { for (const s of [-1, 1]) { U.cubuk([s * .1, .25, 0], [s * .11, .05, s * w], .07, ten ? '#2a3a7a' : r, o); U.elips(s * .11, .05, s * w + .05, .09, .06, .14, ten ? '#6a3a22' : r, o); U.cubuk([s * .2, .5, 0], [s * .28, .33, -s * w + .05], .06, r, o); U.kure(s * .28, .31, -s * w + .05, .065, ten || r, o); } U.elips(0, .42, 0, .23, .25, .2, r, o); U.kure(0, .82, 0, .25, ten || r, o); U.koni(0, 1.16, -.04, .26, .48, r, { r: [-.15, 0, 0], ...o }); U.halka(0, .97, 0, .26, ten ? '#ffffff' : r, o); U.kure(0, 1.41, -.08, .075, '#ffffff', o); Sus.goz(0, .84, .2, .05, .09, 0, 0); if (ten) { U.kure(0, .77, .25, .04, '#e89a7a'); } else U.elips(0, .72, .23, .05, .05, .03, '#4a2a4a'); }); };
        for (const h of hay) cocuk(h.x, h.y, h.renk, null, h.dogum > 1.4 ? g.t + h.i : 0, 0, h.dogum < 1.4 ? { isik: .5, saydam: .4 } : { isik: .32 });
        const s = saat; U.grup([X(s.x), .1 + Math.abs(Math.sin(g.t * 5)) * .1, Z(s.y + 10)], { s: 1.05, r: [0, Math.sin(g.t * 2) * .3, Math.sin(g.t * 18) * .05] }, () => { for (const q of [-1, 1]) { U.cubuk([q * .16, .12, 0], [q * .28, 0, 0], .045, '#b87a30', { parlak: 1 }); U.elips(q * .22, .82, 0, .16, .12, .14, '#ffcf5a', { parlak: 1, r: [0, 0, -q * .5] }); } U.silindir(0, .45, 0, .4, .2, '#ffb83a', { r: [TAU / 4, 0, 0], parlak: 1 }); U.silindir(0, .45, .09, .33, .06, '#fffaf0', { r: [TAU / 4, 0, 0], isik: .3 }); U.cubuk([0, .45, .14], [Math.cos(g.t * 3) * .22, .45 - Math.sin(g.t * 3) * .22, .14], .025, '#7a3b4e'); U.cubuk([0, .45, .14], [0, .6, .14], .03, '#7a3b4e'); U.kure(0, .92, 0, .06, '#b87a30', { parlak: 1 }); });
        if (!(bag > 0 && g.t * 12 % 2 < 1)) cocuk(p.x, p.y, '#3f6ae0', '#f6c8a2', Math.hypot(p.vx || 0, p.vy || 0) > 20 ? g.t : 0, p.vx || 0, {}); U.bitir(c); c.save(); c.globalCompositeOperation = 'lighter'; isikla(c, s.x, s.y - 14, 62, '#ffcf6a', .38); c.restore();
      }
    };
  }
});
