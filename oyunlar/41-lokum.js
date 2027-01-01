OYUNLAR.push({
  eklendi: '2027-01-01T07:31:20+03:00',
  id: 'lokum', ad: 'Lokum Şöleni', is: 'Kaydır, eşleştir, tepsiyi coştur', tur: 'Bulmaca', uc: true, kalici: true, dugme: ['İpucu', 'Karıştır'],
  hikaye: 'Bayram sabahı, bakır tepsi ve durmadan yağan lokumlar. Usta Nuri Dede tek şey istiyor: aynı lokumlar yan yana gelsin.',
  nasil: ['Bir lokumu komşusuna doğru kaydır. Üç aynı lokum yan yana gelince toplanır.', 'Dördü şeritli, L ve T biçimi fıstıklı, beşi sihirli lokum olur. İki özel lokumu birbirine kaydırırsan tepsi şenlenir.', 'Yukarıdaki hedefi tamamla. Hamle biterse bir kez 5 hamle hediye gelir. Bölümlerin sonu yok.'],
  dokun: 'Lokumu komşusuna doğru kaydır', tus: 'Fare: sürükle · Klavye: oklarla gez, boşlukla tut, okla kaydır', demoSure: 2.2,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(9); if (k > 5) g.oyun.oto(); },
  kur(g) {
    const N = 8, NN = 64, RENK = ['#ff5f98', '#ffd02e', '#4cc566', '#3f9df2', '#ff8a35', '#9a62e6'];
    let mk, T, S, hedef, hamle, hediye, evre = 'bekle', t = 0, a = -1, b = -1, tut = null, im = 27, sec = -1, zin = 0, puan = 0, isin = [], giden = [], durgun = 0, ip = null, rs = 4, ceviz = 0, bitis = 0;
    const X = x => x - 3.5, Y = y => 3.2 - y, ic = (x, y) => x >= 0 && y >= 0 && x < N && y < N && mk[y * N + x];
    const SEKIL = [() => 1, (x, y) => !((x < 1 || x > 6) && (y < 1 || y > 6)), (x, y) => Math.abs(x - 3.5) + Math.abs(y - 3.5) < 6, (x, y) => !(x > 2 && x < 5 && y > 2 && y < 5), (x, y) => !((x < 2 || x > 5) && y > 2 && y < 5), (x, y) => !((y === 3 || y === 4) && (x === 1 || x === 6)), (x, y) => Math.abs(x - 3.5) < 4 - Math.max(0, y - 4)];
    const es = () => { const G = []; for (const [dx, dy] of [[1, 0], [0, 1]]) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const r = T[y * N + x]?.r; if (r == null || r < 0 || x >= dx && y >= dy && T[(y - dy) * N + x - dx]?.r === r) continue; const l = []; let p = x, q = y; while (p < N && q < N && T[q * N + p]?.r === r) { l.push(q * N + p); p += dx; q += dy; } if (l.length > 2) G.push({ l, r, d: dx ? 'y' : 'd', u: l.length, k: 1 }); } for (let i = 0; i < G.length; i++) for (let j = G.length - 1; j > i; j--) if (G[i].l.some(c => G[j].l.includes(c))) { G[i].kes = G[i].l.find(c => G[j].l.includes(c)); G[i].u = Math.max(G[i].u, G[j].u); G[i].k++; G[i].l = [...new Set([...G[i].l, ...G[j].l])]; G.splice(j, 1); } return G; };
    const degis = (i, j) => { [T[i], T[j]] = [T[j], T[i]]; }, ozel = (p, q) => p && q && (p.r === -1 && q.r !== -2 || q.r === -1 && p.r !== -2 || p.o && q.o);
    const hamleler = () => { const L = []; for (let i = 0; i < NN; i++) for (const d of [1, N]) { const j = i + d; if (d === 1 && i % N === 7 || j >= NN || !T[i] || !T[j]) continue; if (ozel(T[i], T[j])) { L.push([i, j, 14]); continue; } if (T[i].r === T[j].r) continue; degis(i, j); const G = es(); degis(i, j); if (G.length) L.push([i, j, G.reduce((s, q) => s + q.l.length + (q.u > 3 ? 3 : 0) + (q.k > 1 ? 3 : 0) + q.l.reduce((m, c) => m + (S[c] ? .8 : 0) + (ceviz && c / N > 4 ? .3 : 0), 0) + (hedef.some(h => h.r === q.r && h.n > 0) ? 3 : 0), 0)]); } return L; };
    const yeni = (r, x, y) => ({ r, o: 0, x, y, v: 0, s: 1 }), doldur = () => { let d = 0; do { for (let i = 0; i < NN; i++) { if (!mk[i]) { T[i] = null; continue; } if (T[i]?.r === -2) continue; const x = i % N, y = i / N | 0; let r, k = 0; do r = Math.random() * rs | 0; while (k++ < 30 && (x > 1 && T[i - 1]?.r === r && T[i - 2]?.r === r || y > 1 && T[i - N]?.r === r && T[i - 2 * N]?.r === r)); T[i] = yeni(r, x, y - N - rnd(0, .6)); } } while (d++ < 40 && (es().length || !hamleler().length)); };
    const kur = n => {
      const f = SEKIL[n < 3 ? 0 : (n * 3 + (n / 7 | 0)) % SEKIL.length]; mk = Array.from({ length: NN }, (_, i) => !!f(i % N, i / N | 0)); rs = n < 3 ? 4 : n % 3 && n % 7 ? 5 : n < 16 ? 5 : 6; T = Array(NN).fill(null); S = Array(NN).fill(0); ceviz = 0; puan = 0; hediye = true; sec = -1; isin = []; giden = []; ip = null; durgun = 0; bitis = 0;
      const tip = n < 3 ? 0 : n % 3, zor = Math.min(1, n / 40); hamle = Math.round(27 - zor * 4);
      if (tip === 0) { const k = karis([...Array(rs).keys()]).slice(0, n < 2 ? 1 : n < 9 ? 2 : 3); hedef = k.map(r => ({ r, n: Math.round((n < 2 ? 14 : 15 + zor * 7) * (k.length === 3 ? .85 : 1)) })); }
      else if (tip === 1) { const c = karis([...mk.keys()].filter(i => mk[i] && (i / N | 0) > 1)).slice(0, Math.round(10 + zor * 6)); hamle += 6; for (const i of c) S[i] = n > 12 && Math.random() < zor * .22 ? 2 : 1; hedef = [{ r: 'cam', n: c.length }]; }
      else { ceviz = n < 12 ? 2 : 3; hamle += 5; hedef = [{ r: 'ceviz', n: ceviz }]; for (const x of karis([1, 2, 3, 4, 5, 6]).slice(0, ceviz)) { const y = [...Array(N).keys()].find(y => mk[y * N + x]); T[y * N + x] = yeni(-2, x, y - N); } }
      doldur(); evre = 'dus'; zin = 0;
    };
    const B = Bolum(g, kur);
    const patlat = (ks, oz = []) => {
      const K = new Set(), q = [...ks]; zin++; t = 0; evre = 'patla';
      while (q.length) { const i = q.pop(), p = T[i]; if (K.has(i) || !p || p.r === -2) continue; K.add(i); const x = i % N, y = i / N | 0;
        if (p.o === 'y') { for (let k = 0; k < N; k++) q.push(y * N + k); isin.push({ x: 3.5, y, w: 8, h: .35, t: 0 }); } if (p.o === 'd') { for (let k = 0; k < N; k++) q.push(k * N + x); isin.push({ x, y: 3.5, w: .35, h: 8, t: 0 }); }
        if (p.o === 'b') { for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) if (ic(x + u, y + v)) q.push((y + v) * N + x + u); isin.push({ x, y, top: 1.9, t: 0 }); }
        if (p.r === -1) { const r = p.hedef ?? (Math.random() * rs | 0); for (let k = 0; k < NN; k++) if (T[k]?.r === r) { q.push(k); isin.push({ a: [X(x), Y(y)], b: [X(k % N), Y(k / N | 0)], t: 0 }); } } }
      let sx = 0, sy = 0; for (const i of K) { const p = T[i], e = ekr(X(i % N), Y(i / N | 0), .4); sx += e[0]; sy += e[1]; for (const h of hedef) if (h.r === p.r && h.n > 0) h.n--; if (S[i]) { S[i]--; g.toz(...e, '#e6f6ff', 6, 130); if (!S[i]) for (const h of hedef) if (h.r === 'cam') h.n--; } g.toz(...e, RENK[p.r] || '#fff', 7, 190); giden.push({ ...p, x: i % N, y: i / N | 0, t: 0 }); T[i] = null; }
      for (const o of oz) T[o.i] = { ...yeni(o.r, o.i % N, o.i / N | 0), o: o.o, s: .2 };
      const p = K.size * 10 * zin; puan += p; if (K.size) g.yazi.push({ s: '+' + p, x: sx / K.size, y: sy / K.size, t: 0, col: '#fff3c0' }); if (K.size > 11) g.shake = .22; g.ses(nota(zin * 2 + 1), .22, 'triangle', nota(zin * 2 + 4)); g.ses(nota(zin * 2 + 6), .16, 'sine', nota(zin * 2 + 6), .05);
      if (zin === 3) g.soyle('Eline sağlık!'); if (zin === 5) g.soyle('Şerbet gibi oldu!'); if (zin === 7) g.soyle('Nuri Dede ayağa kalktı!');
    };
    const topla = (G, yer) => patlat(G.flatMap(q => q.l), G.flatMap(q => { const i = q.l.includes(yer[0]) ? yer[0] : q.l.includes(yer[1]) ? yer[1] : q.kes ?? q.l[q.l.length >> 1]; return q.u > 4 ? [{ i, r: -1, o: 0 }] : q.k > 1 ? [{ i, r: q.r, o: 'b' }] : q.u > 3 ? [{ i, r: q.r, o: q.d === 'y' ? 'd' : 'y' }] : []; }));
    const dusur = () => { evre = 'dus'; for (let x = 0; x < N; x++) { const h = []; for (let y = N - 1; y >= 0; y--) if (mk[y * N + x]) h.push(y * N + x); const p = h.map(i => T[i]).filter(Boolean); let ek = 0; h.forEach((i, k) => { T[i] = p[k] || yeni(Math.random() * rs | 0, x, -1.2 - ek++ - .1); }); } };
    const takas = (i, j) => { if (evre !== 'bekle' || B.bek || !T[i] || !T[j]) return; a = i; b = j; evre = 'takas'; t = 0; sec = -1; ip = null; durgun = 0; g.ses(320, .1, 'sine', 460, .07); };
    const sonuc = () => { // takas bitti
      const p = T[a], q = T[b]; zin = 0;
      if (ozel(p, q)) { hamle--; const x = b % N, y = b / N | 0, K = [a, b];
        if (p.r === -1 && q.r === -1) { for (let i = 0; i < NN; i++) K.push(i); g.soyle('Bayram geldi!'); p.hedef = q.hedef = 0; }
        else if (p.r === -1 || q.r === -1) { const s = p.r === -1 ? p : q, o = p.r === -1 ? q : p; s.hedef = o.r; if (o.o) for (const k of T) if (k?.r === o.r) k.o = o.o === 'b' ? 'b' : pick(['y', 'd']); }
        else if (p.o === 'b' && q.o === 'b') { for (let u = -2; u < 3; u++) for (let v = -2; v < 3; v++) if (ic(x + u, y + v)) K.push((y + v) * N + x + u); isin.push({ x, y, top: 3, t: 0 }); }
        else { const g3 = p.o === 'b' || q.o === 'b' ? [-1, 0, 1] : [0]; for (const u of g3) { for (let k = 0; k < N; k++) { if (ic(k, y + u)) K.push((y + u) * N + k); if (ic(x + u, k)) K.push(k * N + x + u); } isin.push({ x: 3.5, y: y + u, w: 8, h: .4, t: 0 }, { x: x + u, y: 3.5, w: .4, h: 8, t: 0 }); } }
        return patlat(K); }
      degis(a, b); for (const i of [a, b]) { T[i].x = i % N; T[i].y = i / N | 0; } const G = es(); if (G.length) { hamle--; topla(G, [b, a]); } else { degis(a, b); evre = 'geri'; t = 0; g.ses(200, .12, 'sine', 150, .07); }
    };
    const turSonu = () => {
      if (hedef.every(h => h.n <= 0)) { B.tamam(hamle > 9 ? 'Ustalık belgesi hak edildi!' : 'Tepsi tamam!'); evre = 'bekle'; return; }
      if (hamle <= 0) { if (hediye) { hediye = false; hamle = 5; g.soyle('Nuri Dede 5 hamle hediye etti'); } else { bitis = .01; return; } }
      let d = 0; while (!hamleler().length && d++ < 30) karistir(); evre = 'bekle'; durgun = 0;
    };
    const karistir = () => { const y = [...T.keys()].filter(i => T[i] && T[i].r !== -2), p = karis(y.map(i => T[i])); y.forEach((i, k) => { T[i] = p[k]; }); g.soyle('Lokumlar karıştı'); };
    const ipucu = () => hamleler().sort((p, q) => q[2] - p[2])[0];
    B.yeni(g.skor + 1);
    return {
      kur: n => B.yeni(n), durum: () => ({ hamle, hedef, evre }), oto() { if (evre === 'bekle' && !B.bek && !bitis) { const h = ipucu(); if (h) takas(h[0], h[1]); } },
      dugme(i) { if (evre !== 'bekle' || B.bek) return; if (!i) { ip = ipucu(); durgun = 0; } else { karistir(); evre = 'dus'; zin = 0; } },
      adim(dt) {
        t += dt; for (const i of isin) i.t += dt; isin = isin.filter(i => i.t < .4); for (const p of giden) p.t += dt; giden = giden.filter(p => p.t < .22);
        if (bitis) { if ((bitis += dt) > .9) g.bit('Hamleler bitti ama tepsi seni bekliyor. Aynı bölümden devam edersin.'); return; }
        if (B.adim(dt)) return;
        let oynar = false; const hz = 1 - Math.exp(-20 * dt);
        for (let i = 0; i < NN; i++) { const p = T[i]; if (!p) continue; const x = i % N, y = i / N | 0; p.s += (1 - p.s) * hz; p.x += (x - p.x) * hz; if (evre === 'dus' && p.y < y - .001) { p.v += 46 * dt; p.y += p.v * dt; if (p.y >= y) { p.y = y; if (p.v > 7) p.ez = .16; p.v = 0; } else oynar = true; } else { p.y += (y - p.y) * hz; p.v = 0; if (Math.abs(p.y - y) > .05) oynar = true; } p.ez = Math.max(0, (p.ez || 0) - dt); }
        if (evre === 'takas' && t > .17) sonuc(); else if (evre === 'geri' && t > .17) evre = 'bekle'; else if (evre === 'patla' && t > .2) dusur();
        else if (evre === 'dus' && !oynar) { let al = 0; for (let x = 0; x < N; x++) { let y = N - 1; while (y >= 0 && !mk[y * N + x]) y--; const i = y * N + x; if (T[i]?.r === -2) { T[i] = null; al++; ceviz--; hedef[0].n--; g.toz(...ekr(X(x), Y(y), .4), '#c98a4a', 20); g.ses(523, .3, 'triangle', 784); } } if (al) { g.soyle('Ceviz tabağa indi!'); dusur(); } else { const G = es(); if (G.length) topla(G, [-1, -1]); else turSonu(); } }
        if (evre !== 'bekle') return; durgun += dt; if (durgun > 9 && !ip) ip = ipucu();
        if (g.mode === 'key') { const d = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[g.yon]; if (d) { const x = im % N + d[0], y = (im / N | 0) + d[1]; if (ic(x, y)) { const j = y * N + x; if (sec === im) takas(im, j); im = j; } else if (x >= 0 && y >= 0 && x < N && y < N && sec < 0) im = y * N + x; } if (g.hit) sec = sec === im ? -1 : im; }
        else if (U.K) { const yer = () => { let e = 34, r = -1; for (let i = 0; i < NN; i++) if (T[i]) { const [x, y] = U.ekran(X(i % N), Y(i / N | 0), .3), d = Math.max(Math.abs(x - g.ptr.x), Math.abs(y - g.ptr.y)); if (d < e) { e = d; r = i; } } return r; }; if (g.hit) { const i = yer(); if (i >= 0) { const f = Math.abs(i - sec); if (sec >= 0 && (f === N || f === 1 && (i / N | 0) === (sec / N | 0))) takas(sec, i); else { sec = i; tut = { i, x: g.ptr.x, y: g.ptr.y }; } } else sec = -1; } if (!g.ptr.down) tut = null; if (tut) { const dx = g.ptr.x - tut.x, dy = g.ptr.y - tut.y; if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) { const yat = Math.abs(dx) > Math.abs(dy), x = tut.i % N + (yat ? Math.sign(dx) : 0), y = (tut.i / N | 0) + (yat ? 0 : Math.sign(dy)); if (ic(x, y)) takas(tut.i, y * N + x); tut = null; } } }
        g.yon = null;
      },
      ciz(c) {
        U.sahne({ goz: [0, -2.3, 12.4], hedef: [0, .02, 0], aci: 42, gok: ['#5b2a7a', '#f6a6b8'], yer: '#b0708a', gunes: [-.35, .75, .85], alan: 8, sis: [40, 90], ortam: .68 });
        for (let i = 0; i < 14; i++) { const f = kesr(i), y = ((kesr(i + 40) * 18 + g.t * (.2 + f * .3)) % 18) - 9; U.yumusak((f - .5) * 20, y, -7 - f * 4, .9, .9, .9, RENK[i % 6], { r: [g.t * .3 + i, g.t * .2 + i, 0], parlak: .5 }); }
        U.yumusak(0, -.3, -.62, 9, 9, .5, '#c9793e', { parlak: .9 }); U.yumusak(0, -.3, -.5, 8.55, 8.55, .4, '#7a3f5c', { parlak: .3 }); for (const s of [-1, 1]) for (const u of [-1, 1]) U.kure(s * 4.3, u * 4.3 - .3, -.3, .3, '#f4c65a', { parlak: 1 });
        for (let i = 0; i < NN; i++) if (mk[i]) { const x = i % N, y = i / N | 0; U.yumusak(X(x), Y(y), -.32, .95, .95, .18, (x + y) % 2 ? '#a65f84' : '#b56c91', { parlak: .1 }); if (S[i]) U.yumusak(X(x), Y(y), -.2, .96, .96, .1 + S[i] * .05, S[i] > 1 ? '#ffffff' : '#cfeaff', { parlak: 1, isik: .25 }); }
        const par = (p, x, y, s, i) => U.grup([X(x), Y(y), .1], { s, r: [0, 0, ip && durgun < 99 && (i === ip[0] || i === ip[1]) ? Math.sin(g.t * 12) * .16 : 0] }, () => {
          const e = p.ez > 0 ? Math.sin(p.ez / .16 * Math.PI) * .16 : 0, k = RENK[p.r], O = { parlak: .75, isik: .12 }; U.grup([0, -e * .4, 0], {}, () => { const w = 1 + e, h = 1 - e;
            if (p.r === -2) { U.elips(0, 0, .05, .36 * w, .4 * h, .33, '#a8703c', { parlak: .3 }); U.halka(0, 0, .05, .37, '#8a5528', { r: [TAU / 4, 0, 0] }); U.kure(0, .36, .05, .08, '#6e4320'); return; }
            if (p.r === -1) { U.kure(0, 0, .06, .36, '#fff6e8', { parlak: 1, isik: .35 }); for (let j = 0; j < 9; j++) { const a = g.t * 1.6 + j * TAU / 9, z = Math.sin(j * 2.4) * .8, q = Math.sqrt(1 - z * z) * .36; U.kure(Math.cos(a) * q, z * .36, .06 + Math.sin(a) * q, .085, RENK[j % 6], { isik: .5 }); } return; }
            if (p.r === 0) U.yumusak(0, 0, 0, .72 * w, .72 * h, .6, k, O); else if (p.r === 1) U.kure(0, 0, .02, .39, k, O); else if (p.r === 2) U.yumusak(0, 0, 0, .6 * w, .6 * h, .56, k, { ...O, r: [0, 0, TAU / 8] }); else if (p.r === 3) U.silindir(0, 0, 0, .4, .5, k, { ...O, r: [TAU / 4, 0, 0] }); else if (p.r === 4) { U.halka(0, 0, .04, .46, k, { ...O, r: [TAU / 4, 0, 0] }); U.kure(0, 0, .02, .27, k, O); } else for (let j = 0; j < 5; j++) { const a = j * TAU / 5 + TAU / 4; U.kure(Math.cos(a) * .21, Math.sin(a) * .21, .02, .22, k, O); }
            if (p.r !== 5) for (let j = 0; j < 3; j++) U.kure(-.1 + j * .1, .13 - j % 2 * .09, p.r === 1 ? .36 : p.r === 4 ? .27 : .29, .035, '#ffffff', { isik: .5 }); else U.kure(0, 0, .2, .13, '#ffe9a0', { isik: .4 });
            if (p.o === 'y' || p.o === 'd') for (const s of [-1, 0, 1]) U.yumusak(p.o === 'y' ? 0 : s * .2, p.o === 'y' ? s * .2 : 0, .3, p.o === 'y' ? .8 : .08, p.o === 'y' ? .08 : .8, .12, '#ffffff', { isik: .65 + Math.sin(g.t * 6) * .2 });
            if (p.o === 'b') { U.halka(0, 0, .1, .52, '#ffe27a', { r: [TAU / 4, 0, 0], isik: .6 }); for (let j = 0; j < 6; j++) { const a = j * TAU / 6 + g.t; U.elips(Math.cos(a) * .24, Math.sin(a) * .24, .33, .05, .08, .05, '#8fd060', { r: [0, 0, a], isik: .3 }); } }
          }); });
        const E = evre === 'takas' || evre === 'geri'; for (let i = 0; i < NN; i++) { const p = T[i]; if (!p || p.y < -.9) continue; let x = p.x, y = p.y, u = ease(t / .17); if (E && (i === a || i === b)) { const o = i === a ? b : a; if (evre === 'takas') { x = i % N + (o % N - i % N) * u; y = (i / N | 0) + ((o / N | 0) - (i / N | 0)) * u; } else { x = o % N + (i % N - o % N) * u; y = (o / N | 0) + ((i / N | 0) - (o / N | 0)) * u; } } par(p, x, y, p.s * (i === sec ? 1.1 + Math.sin(g.t * 8) * .05 : 1), i); }
        for (const p of giden) par(p, p.x, p.y, Math.max(.01, (1 - p.t / .22) * 1.2), -1);
        if (sec >= 0 || g.mode === 'key') { const i = sec >= 0 ? sec : im; U.halka(X(i % N), Y(i / N | 0), .1, .6, '#ffffff', { r: [TAU / 4, 0, 0], isik: .9 }); }
        for (const i of isin) { const s = 1 - i.t / .4; if (i.a) U.cubuk([...i.a, .5], [...i.b, .4], .05 * s + .01, '#fff3b0', { isik: 1, saydam: s }); else if (i.top) U.kure(X(i.x), Y(i.y), .3, i.top * (1 - s * s * .7), '#fff0a8', { isik: 1, saydam: s * .5 }); else U.yumusak(X(i.x), Y(i.y), .45, i.w, i.h * s, .1, '#fffbe0', { isik: 1, saydam: s * .9 }); }
        U.bitir(c);
      },
      ust(c) {
        rect(c, 14, 8, 572, 50, '#4a1f4ee8', 25); text(c, 'Bölüm ' + B.no, 34, 34, 21, '#fff', 'left'); text(c, String(Math.max(0, hamle)), 548, 31, 30, hamle < 5 ? '#ff9a9a' : '#ffe27a'); text(c, 'hamle', 548, 50, 12, '#fff'); let x = 300 - (hedef.length - 1) * 54;
        for (const h of hedef) { if (h.r === 'cam') { rect(c, x - 36, 20, 26, 26, '#dff2ff', 7); } else if (h.r === 'ceviz') oval(c, x - 23, 33, 12, 14, '#b87c44'); else { disc(c, x - 23, 33, 14, RENK[h.r]); disc(c, x - 27, 28, 4, '#fff9'); } text(c, h.n > 0 ? String(h.n) : '✓', x + 8, 34, 25, h.n > 0 ? '#fff' : '#9df09a'); x += 108; }
        text(c, puan.toLocaleString('tr-TR'), 300, 582, 24, '#fff');
      }
    };
  }
});
