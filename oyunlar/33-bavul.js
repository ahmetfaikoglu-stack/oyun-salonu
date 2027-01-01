OYUNLAR.push({
  eklendi: '2027-01-01T03:03:38+03:00',
  id: 'bavul', ad: 'Tatil Bavulu', is: 'Üstüne oturmadan kapanacak', uc: true, kalici: true, dugme: ['İpucu', 'Boşalt'],
  hikaye: 'Herkes kapıda bekliyor, eşyalar halının üstünde, bavul ise hep aynı boyda. Sığacak. Sığmak zorunda.',
  nasil: ['Eşyayı parmağınla tutup bavula sürükle.', 'Bavulda tek boş kare kalmayınca kapak kapanır.', '6. bölümden sonra eşyalar dönük gelebilir: kısa dokununca çeyrek tur döner. Bölümlerin sonu yok.'],
  dokun: 'Sürükle: taşı · Kısa dokun: döndür', tus: 'Fare: sürükle, döndürmek için tıkla', demoSure: 1.2,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(9); if (k % 15 === 5) g.oyun.coz(); },
  kur(g) {
    const REN = ['#e8574a', '#3f8fd0', '#f2b03a', '#49a878', '#a06ad0', '#ee7fae', '#3ab0b8', '#e88a4a', '#7a86d8', '#9ab84a']; let W, H, B, par, S, el = null, onceki = false, bek = 0;
    const don = h => { const y = h.map(([a, b]) => [-b, a]), mx = Math.min(...y.map(p => p[0])), my = Math.min(...y.map(p => p[1])); return y.map(([a, b]) => [a - mx, b - my]); }, sek = p => { let h = p.h; for (let i = 0; i < p.d % 4; i++) h = don(h); return h; }, boy = h => [Math.max(...h.map(p => p[0])) + 1, Math.max(...h.map(p => p[1])) + 1];
    const kur = b => { B = b; W = b < 3 ? 3 : b < 7 ? 4 : b < 16 ? 5 : 6; H = b < 2 ? 2 : b < 5 ? 3 : b < 11 ? 4 : 5; S = 3.9 / Math.max(W, H + .6); let dn = 0;
      do { const id = Array(W * H).fill(-1); par = []; for (let i = 0; i < W * H; i++) { if (id[i] >= 0) continue; const n = par.length, l = [i], hd = 3 + (Math.random() * 3 | 0); id[i] = n; while (l.length < hd) { const k = []; for (const c of l) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = c % W + a, y = (c / W | 0) + b; if (x >= 0 && y >= 0 && x < W && y < H && id[y * W + x] < 0) k.push(y * W + x); } if (!k.length) break; const c = pick(k); id[c] = n; l.push(c); } const mx = Math.min(...l.map(c => c % W)), my = Math.min(...l.map(c => c / W | 0)); par.push({ h: l.map(c => [c % W - mx, (c / W | 0) - my]), cx: mx, cy: my, d: 0 }); } } while (dn++ < 400 && (par.length > 8 || par.some(p => p.h.length < 2)));
      par.sort(() => Math.random() - .5).forEach((p, i) => { p.c = REN[i % 10]; p.d = b < 6 ? 0 : Math.random() * 4 | 0; p.yer = null; const n = par.length, ust = Math.ceil(n / 2), s = i < ust ? 0 : 1, k = s ? n - ust : ust; p.ev = [((s ? i - ust : i) - (k - 1) / 2) * 7.6 / Math.max(k, 3), 2.35 + s * 1.95]; p.p = [...p.ev]; p.b = .6; }); el = null; bek = 0; };
    const X = i => (i - (W - 1) / 2) * S, Z = j => -1.55 + (j - (H - 1) / 2) * S, sigar = (p, x, y) => { const D = new Set(); for (const q of par) if (q !== p && q.yer) for (const [a, b] of sek(q)) D.add((q.yer[1] + b) * W + q.yer[0] + a); return sek(p).every(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < W && y + b < H && !D.has((y + b) * W + x + a)); };
    const orta = p => { const [a, b] = boy(sek(p)); return [X(p.yer[0]) + (a - 1) / 2 * S, Z(p.yer[1]) + (b - 1) / 2 * S]; }, bak = () => { if (par.every(p => p.yer)) { bek = .01; g.soyle('Kapandı! Üstüne oturmadan'); g.ses(520, .4, 'triangle', 1040); } };
    const coz = () => { if (bek) return; const p = par.find(p => !p.yer || p.d || p.yer[0] !== p.cx || p.yer[1] !== p.cy); if (!p) return; p.d = 0; p.yer = null; for (const q of par) if (q !== p && q.yer) { const D = p.h.map(([a, b]) => (p.cy + b) * W + p.cx + a); if (sek(q).some(([a, b]) => D.includes((q.yer[1] + b) * W + q.yer[0] + a))) q.yer = null; } p.yer = [p.cx, p.cy]; g.ses(300, .1, 'triangle', 420); bak(); };
    g.skor = g.seviye(); kur(g.skor + 1);
    return {
      kur, coz, dugme(i) { if (bek) return; if (i) { for (const p of par) p.yer = null; el = null; } else coz(); },
      adim(dt) {
        if (bek) { if ((bek += dt) > 1.9) { g.puan(1, 300, 280); kur(g.skor + 1); } }
        else if (U.K) {
          const f = U.isin(g.ptr.x, g.ptr.y, .3); if (g.hit && g.mode === 'ptr' && g.ptr.down && f && !el) { let en = .55, s = null; for (const p of par) { const [a, b] = boy(sek(p)), k = S * p.b; for (const [x, y] of sek(p)) { const d = Math.hypot(p.p[0] + (x - (a - 1) / 2) * k - f[0], p.p[1] + (y - (b - 1) / 2) * k - f[2]); if (d < en) { en = d; s = p; } } } if (s) { el = { p: s, t: g.t, x: g.ptr.x, y: g.ptr.y, yer: s.yer, uz: 0 }; s.yer = null; g.ses(260, .06, 'triangle', 320); } }
          if (el) { const p = el.p; el.uz = Math.max(el.uz, Math.hypot(g.ptr.x - el.x, g.ptr.y - el.y)); const h = U.isin(g.ptr.x, g.ptr.y - (el.uz > 14 ? 55 : 0), .3); if (h) p.p = [h[0], h[2]]; const [a, b] = boy(sek(p)), x = Math.round((p.p[0] - (a - 1) / 2 * S) / S + (W - 1) / 2), y = Math.round((p.p[1] + 1.55 - (b - 1) / 2 * S) / S + (H - 1) / 2); el.on = el.uz > 14 && sigar(p, x, y) ? [x, y] : null;
            if (!g.ptr.down) { if (el.uz <= 14 && g.t - el.t < .5) { if (B > 5) { p.d++; g.ses(420, .07, 'triangle', 520); } if (el.yer && sigar(p, ...el.yer)) p.yer = el.yer; } else if (el.on) { p.yer = el.on; g.ses(200, .1, 'sine', 140); } el = null; bak(); } }
        }
        for (const p of par) { const h = p.yer ? orta(p) : p.ev, tut = el?.p === p, k = 1 - Math.exp(-14 * dt); if (!tut) p.p = p.p.map((v, i) => v + (h[i] - v) * k); p.b += ((p.yer || tut && el.uz > 14 ? 1 : Math.min(.62, 1.5 / S / Math.max(...boy(p.h)))) - p.b) * k; }
      },
      ciz(c) {
        const w = W * S + .3, d = H * S + .3, kap = clamp((bek - .35) / .7, 0, 1), e = kap * kap * (3 - 2 * kap); U.sahne({ goz: [0, 10.4, 7.2], hedef: [0, 0, .75], aci: 45, gok: ['#f2b98a', '#fdebd0'], yer: '#b08a6a', gunes: [-.45, .9, .35], alan: 8, sis: [50, 120] });
        U.kutu(0, -.35, 0, 50, .3, 50, '#e9cda6', { parlak: .15 }); for (let i = -10; i < 10; i++) U.kutu(i * 1.6, -.195, 0, .04, .01, 50, '#d6b48a'); U.yumusak(0, -.15, 3.3, 8.8, .1, 3.9, '#5a9aa8', { parlak: 0 }); U.yumusak(0, -.12, 3.3, 8.3, .1, 3.5, '#6fb0b8', { parlak: 0 });
        U.yumusak(0, -.08, -1.55, w + .3, .16, d + .3, '#8a4a34'); for (const s of [-1, 1]) { U.yumusak(s * (w / 2 + .08), .2, -1.55, .2, .6, d + .35, '#a85a3c', { parlak: .5 }); U.yumusak(0, .2, -1.55 + s * (d / 2 + .08), w + .35, .6, .2, '#a85a3c', { parlak: .5 }); } U.halka(0, .25, -1.55 + d / 2 + .22, .35, '#5a2a1c', { r: [0, 0, 0] });
        U.grup([0, .5, -1.55 - d / 2 - .08], { r: [-1.95 + e * 1.95, 0, 0] }, () => { U.yumusak(0, .04, d / 2 + .08, w + .35, .16, d + .35, '#a85a3c', { parlak: .5 }); U.yumusak(0, -.05, d / 2 + .08, w - .1, .06, d - .1, '#f2d9b8'); for (const s of [-1, 1]) U.kutu(s * w * .28, .13, d / 2 + .08, .24, .03, d + .36, '#e0b050', { parlak: .8 }); U.silindir(w * .1, .14, d * .6, .32, .03, '#fff'); U.silindir(w * .1, .16, d * .6, .24, .03, '#3f8fd0'); });
        for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const on = el?.on && sek(el.p).some(([a, b]) => el.on[0] + a === i && el.on[1] + b === j); U.yumusak(X(i), .02, Z(j), S * .92, .06, S * .92, on ? '#ffe27a' : '#f6e0c0', { isik: on ? .6 : 0, parlak: .05 }); }
        for (const p of par) { const h = sek(p), [a, b] = boy(h), k = S * p.b, y = el?.p === p ? .8 : p.yer ? .26 : .12; for (const [x, z] of h) { const px = p.p[0] + (x - (a - 1) / 2) * k, pz = p.p[1] + (z - (b - 1) / 2) * k; U.yumusak(px, y, pz, k * .94, k * .5, k * .94, p.c, { parlak: .35 }); if (h.some(([u, v]) => u === x + 1 && v === z)) U.yumusak(px + k / 2, y, pz, k * .5, k * .44, k * .8, p.c, { parlak: .35 }); if (h.some(([u, v]) => u === x && v === z + 1)) U.yumusak(px, y, pz + k / 2, k * .8, k * .44, k * .5, p.c, { parlak: .35 }); U.kure(px, y + k * .25, pz, k * .1, '#fff', { parlak: .8 }); } }
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#5a2a1ce0', 21); text(c, 'Bölüm ' + B, 34, 32, 24, '#fff', 'left'); const n = par.filter(p => !p.yer).length; text(c, n ? `Dışarıda kalan: ${n}` : 'Hepsi sığdı!', 566, 32, 24, '#ffe2a0', 'right'); }
    };
  }
});
