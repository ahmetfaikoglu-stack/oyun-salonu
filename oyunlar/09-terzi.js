OYUNLAR.push({
  id: 'terzi', ad: 'Ninenin Yorganı', uc: true, is: "Kedi tırmaladı, dikmek sana kaldı", can: 3,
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
        const Y = On({ gok: ['#f4d8c0', '#e8b8a0'], yer: '#a06a5a', gunes: [-.5, .7, .55], gunesRenk: '#fff0dc', guc: .95, ortam: .62 }), X = KX, K = 120, ren = ['#d9574a', '#f0b64a', '#3f9aa0', '#e88aa0', '#f4e3c3', '#7a5a9a'];
        for (let x = Math.floor(yol / K) - 1; x < yol / K + 6; x++) for (let y = 0; y < 5; y++) { const n = ((x * 7 + y * 11 + x * y * 3) % 6 + 6) % 6, m = ren[(n + 3) % 6], px = X(x * K - yol + 60), py = Y(y * K + 60); U.yumusak(px, py, -.7, 1.99, 1.99, .8, ren[n], { parlak: .03 }); for (let i = 0; i < 4; i++) { const q = -.66 + i * .44; for (const s of [-1, 1]) { U.elips(px + q, py + s * .86, -.29, .1, .022, .02, '#fff6ea'); U.elips(px + s * .86, py + q, -.29, .022, .1, .02, '#fff6ea'); } }
          const t = (((x + y) % 3) + 3) % 3; if (!t) for (const [a, b] of [[-.45, .45], [.45, .45], [0, 0], [-.45, -.45], [.45, -.45]]) U.elips(px + a, py + b, -.3, .15, .15, .06, m, { parlak: .1 }); else if (t === 1) for (let i = 0; i < 5; i++) { const q = i * TAU / 5 + TAU / 4; U.grup([px + Math.cos(q) * .26, py + Math.sin(q) * .26, -.31], { r: [0, 0, q - TAU / 4] }, () => U.koy('koni', 0, .05, 0, .36, .46, .12, m, { parlak: .1 })); } else U.yumusak(px, py, -.31, .8, .8, .12, m, { r: [0, 0, TAU / 8], parlak: .1 }); }
        for (let x = -12; x <= 615; x += 17) { const w = Math.round((x + yol) / 17) * 17, xx = w - yol, y = yirtik(w), ac = ((xx < i.x ? 4 : 20) + Math.sin(w * .09) * 4) / 60; U.elips(X(xx), Y(y), -.3, .24, ac + .03, .14, '#fffdf6', { parlak: 0, isik: .1 }); if (xx > i.x) { U.kure(X(xx), Y(y) + Math.sin(w) * .12, -.16, .17 + kesr(w) * .07, '#ffffff', { parlak: 0, isik: .12 }); } for (const s of [-1, 1]) U.elips(X(xx), Y(y) + s * (ac + .05), -.24, .17, .05, .08, '#6a2c40', { r: [0, 0, (yirtik(w - 9) - yirtik(w + 9)) / 18] }); if (xx < i.x - 8 && w % 34 === 0) U.cubuk([X(xx - 7), Y(y - 15), -.16], [X(xx + 7), Y(y + 15), -.16], .035, '#2f5ad0', { parlak: .6 }); }
        for (const h of il) { const x = h.x - yol; if (x < -50 || x > 660) continue; if (h.d === 1) { U.cubuk([X(x - 9), Y(h.y - 20), 0], [X(x + 9), Y(h.y + 20), 0], .055, '#2f5ad0', { parlak: .7 }); U.cubuk([X(x + 9), Y(h.y - 20), 0], [X(x - 9), Y(h.y + 20), 0], .055, '#2f5ad0', { parlak: .7 }); } else U.koy('halka', X(x), Y(h.y), .1, h.r / 30, .8, .95, h.d === 2 ? '#9a8a90' : '#ffb52e', { r: [0, Math.PI * .36, TAU / 4], parlak: 1, isik: h.d ? 0 : .28 }); }
        const q = iz.filter((_, k) => k % 3 === iz.length % 3 || k === iz.length - 1).map(([x, y]) => [X(x - yol), Y(y), .12 + Math.sin(x * .03) * .08]); for (let k = 1; k < q.length; k++) U.cubuk(q[k - 1], q[k], .045, '#2f5ad0', { parlak: .7 });
        U.grup([X(i.x), Y(i.y), .15], { s: 1, r: [0, 0, -i.v / 520] }, () => { U.silindir(.1, 0, 0, .065, 1, '#e8f0f8', { r: [0, 0, TAU / 4], parlak: 1 }); U.koni(.85, 0, 0, .065, .52, '#e8f0f8', { r: [0, 0, -TAU / 4], parlak: 1 }); U.elips(-.42, 0, 0, .14, .1, .065, '#e8f0f8', { parlak: 1 }); U.elips(-.42, 0, .05, .08, .04, .03, '#5a2436'); });
        U.grup([X(66), Y(545), .8], { s: 1 }, () => { const u = seri > 2 ? Math.abs(Math.sin(g.t * 8)) * .15 : 0; U.elips(0, 0, 0, .52, .36, .3, '#e89a4a'); U.kure(.42, .3 + u, .12, .32, '#e89a4a'); for (const s of [-1, 1]) { U.koni(.42 + s * .18, .63 + u, .1, .1, .22, '#e89a4a'); U.elips(.3 + s * .2, -.28, .2, .14, .1, .16, '#fff0dc'); } Sus.goz(.44, .36 + u, .38, .06, .12, 1, 0); U.kure(.45, .25 + u, .44, .04, '#ff7a8a'); U.cubuk([-.45, 0, 0], [-.75, .4 + Math.sin(g.t * 3) * .15, 0], .08, '#d8843a'); }); U.bitir(c);
      },
      ust(c) { if (seri > 2) rect(c, 300 - 125 * HUD, 32 - 18 * HUD, 250 * HUD, 36 * HUD, '#2a0a10b0', 18 * HUD); if (seri > 2) text(c, seri + ' ilmek üst üste', 300, 32, 22 * HUD, '#fff'); }
    };
  }
});
