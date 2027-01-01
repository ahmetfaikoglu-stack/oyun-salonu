OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'nilufer', ad: 'Nilüfer Valsi', uc: true, is: 'El ele iki kurbağa, tek dokunuş', can: 3,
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
        const Z0 = Tepe({ gok: ['#3a8a98', '#1f6a7a'], yer: '#1f6a70', gunes: [-.45, .85, .35], gunesRenk: '#fff0d0', guc: .95, ortam: .58 }), Z = y => Z0(y - cam.y), X = KX, o = { parlak: .35 };
        U.kutu(0, -.4, 0, 16, .3, 20, '#17707e', { parlak: .9 }); const m7 = (v, n) => ((v % n) + n) % n; for (let i = 0; i < 34; i++) { const y = m7(i * 97 - cam.y * .96, 700) - 50, x = (i * 181) % 620; U.elips(X(x), -.25, Z0(y), .3 + kesr(i) * .4, .012, .05, i % 2 ? '#3f9aa6' : '#58b4bc', { parlak: 1 }); } for (let i = 0; i < 5; i++) { const y = m7(i * 151 - cam.y, 755) - 60, x = 90 + kesr(i) * 420 + Math.sin(g.t * .7 + i) * 30; U.grup([X(x), -.27, Z0(y)], { r: [0, Math.cos(g.t * .7 + i) > 0 ? 0 : Math.PI, 0] }, () => { U.elips(0, 0, 0, .28, .03, .12, '#e88a4a', { saydam: .55 }); U.elips(-.32, 0, 0, .1, .02, .12, '#e88a4a', { saydam: .5 }); }); }
        for (let i = 0; i < 16; i++) { const y = m7(i * 88 - cam.y, 1408) - 400; if (y > 680 || y < -60) continue; const x = i % 2 ? 22 : 578; for (let k = 0; k < 4; k++) { const e = X(x + k * 13 - 20), w = Math.sin(g.t * 1.3 + i + k) * .08, h = 1.1 + kesr(i * 4 + k) * .6; U.cubuk([e, -.3, Z0(y + k * 7)], [e + w, h, Z0(y + k * 7)], .035, '#4a9a52'); if (k % 2) U.elips(e + w, h + .15, Z0(y + k * 7), .08, .24, .08, '#8a5230'); else U.koni(e + w, h + .1, Z0(y + k * 7), .05, .5, '#62b45a'); } U.elips(X(x), -.28, Z0(y + 12), .7, .1, .5, '#6a8a50'); }
        const q = r() / 60; for (let i = ya.length; i--;) { if (i < s - 1) continue; const p = ya[i], bt = i === s ? Math.max(0, don / TAU - 2) : i < s ? .6 : 0, z = (q + .09) * (1 - bt * .25), yy = -.18 - bt * .1 + Math.sin(g.t * 1.6 + i) * .012, C = i === s + 1 ? '#a8e85a' : i === s ? '#6abf58' : '#4fa058', K = i === s + 1 ? '#7cc43a' : '#3f8a48'; if (i === s + 1) U.silindir(X(p.x), -.235, Z(p.y), z + .13 + Math.sin(g.t * 5) * .03, .02, '#eaffb0', { isik: .7 }); U.grup([X(p.x), yy, Z(p.y)], { r: [0, i * 1.9, 0] }, () => { U.silindir(0, 0, 0, z, .07, C, o); U.silindir(0, .02, 0, z * .9, .06, karma(C, '#ffffff', .12), o); for (let k = 0; k < 7; k++) { const e = .5 + k * .88; U.cubuk([0, .055, 0], [Math.cos(e) * z * .86, .055, Math.sin(e) * z * .86], .014, K); } U.koy('kutu', z * .72, .03, 0, z * .62, .09, z * .2, '#17707e', { r: [0, 0, 0] });
            if (p.f && i !== s) U.grup([-z * .45, .08, -z * .45], {}, () => { for (let k = 0; k < 8; k++) { const e = k * TAU / 8; U.elips(Math.cos(e) * .15, .07, Math.sin(e) * .15, .12, .05, .07, '#ffb0d0', { r: [0, -e, .5] }); } for (let k = 0; k < 5; k++) { const e = k * TAU / 5; U.elips(Math.cos(e) * .07, .13, Math.sin(e) * .07, .08, .05, .05, '#ffdcea', { r: [0, -e, .8] }); } U.kure(0, .15, 0, .06, '#ffd23f', { isik: .4 }); }); }); }
        const A = ya[s], b = B(), tek = (s + (ya.kay || 0)) % 2, zip = .2 + Math.abs(Math.sin(g.t * 6)) * .16;
        const kurb = (x, z, y, col, k2, bay, dx, dz) => U.grup([x, y, z], { s: 1.1, r: [0, clamp(dx, -.7, .7), 0] }, () => { for (const e of [-1, 1]) { U.elips(e * .24, .1, -.05, .15, .11, .2, k2, o); U.elips(e * .28, .03, .15, .12, .03, .13, k2, o); U.elips(e * .15, .48, .06, .13, .13, .13, col, o); U.kure(e * .15, .51, .13, .095, '#ffffff'); U.kure(e * .15 + dx * .03, .52, .205, .05, '#14303a', { parlak: 1 }); U.elips(e * .2, .28, .24, .05, .03, .03, '#ff9a9a'); } U.elips(0, .2, 0, .28, .24, .25, col, o); U.elips(0, .14, .1, .2, .17, .17, '#f4f8c8', o); U.elips(0, .35, .04, .27, .18, .23, col, o); U.elips(0, .29, .26, .12, .02, .03, '#2a5a3a'); if (bay) { U.silindir(0, .62, -.02, .24, .035, '#2a2038', { parlak: .7 }); U.silindir(0, .78, -.02, .15, .3, '#2a2038', { parlak: .7 }); U.silindir(0, .67, -.02, .155, .06, '#e8344a'); U.elips(-.06, .13, .28, .06, .045, .03, '#e8344a'); U.elips(.06, .13, .28, .06, .045, .03, '#e8344a'); } else { for (const e of [-1, 1]) U.elips(e * .12, .63, .02, .13, .09, .06, '#ff6f9a', { r: [0, 0, e * .4] }); U.kure(0, .62, .05, .06, '#e83a6a'); U.silindir(0, .1, 0, .31, .06, '#ff9ac0'); } });
        const bx = X(b.x), bz = Z(b.y), axx = X(A.x), az = Z(A.y); U.cubuk([axx, .2, az], [bx, zip + .22, bz], .055, '#d4f4a0', o); U.kure((axx + bx) / 2, zip / 2 + .22, (az + bz) / 2, .09, '#fff0c0'); const d = (bx - axx) * .4; kurb(axx, az, -.1, tek ? '#8fdc4a' : '#4fc8ac', tek ? '#6ab034' : '#349a84', tek, d); kurb(bx, bz, zip - .1, tek ? '#4fc8ac' : '#8fdc4a', tek ? '#349a84' : '#6ab034', !tek, -d); U.elips(bx, -.16, bz, .26, .01, .22, '#0a3a44', { saydam: .35 }); U.bitir(c);
      }
    };
  }
});
