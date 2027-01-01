OYUNLAR.push({
  eklendi: '2027-01-01T03:03:38+03:00',
  id: 'kuyruk', ad: 'Kuyruklu Yıldız Postası', is: 'Düz gitme, gezegenlerin çekimine bin', uc: true, kalici: true, dugme: ['Başka gökyüzü'],
  hikaye: 'Uzayda mektuplar kuyruklu yıldızla gider. Yıldızın direksiyonu yoktur ama gezegenler onu seve seve kendine çeker.',
  nasil: ['Parmağını bas, çekip yönü ve hızı ayarla, bırakınca yıldız fırlar.', 'Gezegenler yıldızı çeker ve yolunu büker. Büyük olan daha güçlü çeker.', 'Mektubu halkalı posta kutusuna ulaştır. Her ıskada yol çizgisi biraz uzar, yani vazgeçmeyen kazanır.'],
  dokun: 'Bas, sürükle, bırak: yıldızı fırlat', tus: 'Fare: bas, sürükle, bırak · Klavye: ok tuşlarıyla ayarla, boşlukla fırlat', demoSure: 1.9,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(9); if (k === 4) g.oyun.coz(); },
  kur(g) {
    const B0 = [-4.5, 0]; let B, gez, hed, bas, cz, yil = null, iz = [], isk = 0, nis = null, bek = 0, eski = false, aci = 0, guc = .6; const ilk = (a, p) => ({ x: bas[0], z: bas[1], vx: Math.cos(a) * (2.2 + p * 4.3), vz: Math.sin(a) * (2.2 + p * 4.3), t: 0 });
    const it = (y, dt) => { for (const q of gez) { const dx = q.x - y.x, dz = q.z - y.z, d2 = dx * dx + dz * dz, d = Math.sqrt(d2); if (d < q.r + .1) return 'gez'; const k = q.m / Math.max(.3, d2) / d * dt; y.vx += dx * k; y.vz += dz * k; } y.x += y.vx * dt; y.z += y.vz * dt; y.t += dt; if (Math.hypot(y.x - hed[0], y.z - hed[1]) < .5) return 'hed'; return Math.abs(y.x) > 7.5 || Math.abs(y.z) > 7.5 || y.t > 9 ? 'dis' : null; }, son = (a, p) => { const y = ilk(a, p); let s; while (!(s = it(y, 1 / 60))); return [s, y.t]; };
    const kur = b => { B = b; for (let d = 0; d < 120; d++) { const n = b < 2 ? 1 : b < 6 ? 2 : b < 16 ? 3 : 4; bas = [-4.5, rnd(-2.6, 3)]; hed = [rnd(2.6, 4.5), rnd(-3.6, 3.4)]; gez = []; for (let e = 0; e < 200 && gez.length < n; e++) { const r = rnd(.42, .95), q = { x: rnd(-2.7, 3.4), z: rnd(-3.6, 3.6), r, m: r * r * 15, c: Math.random() * 6 | 0, h: Math.random() < .35 }; if (e < 60 && !gez.length) { const f = rnd(.35, .65); q.x = bas[0] + (hed[0] - bas[0]) * f; q.z = bas[1] + (hed[1] - bas[1]) * f; } if (Math.hypot(q.x - hed[0], q.z - hed[1]) > r + 1.05 && gez.every(o => Math.hypot(o.x - q.x, o.z - q.z) > o.r + r + .7)) gez.push(q); } const ok = []; for (let i = 0; i < 64; i++) for (const p of [.2, .5, .8]) { const a = (i / 64 - .5) * 2.8, [s, t] = son(a, p); if (s === 'hed') ok.push([a, p, t]); } const zor = Math.max(3, 14 - b * .5); if (ok.length && (ok.length <= zor || d > 90)) { cz = ok[ok.length >> 1]; break; } cz = ok[0] || cz; if (d === 119 && !ok.length) d = 60; } yil = null; iz = []; isk = 0; bek = 0; nis = null; };
    const at = () => { yil = ilk(aci, guc); iz = []; g.ses(240, .5, 'sine', 900, .1); };
    g.skor = g.seviye(); kur(g.skor + 1);
    return {
      kur, bos: () => !yil && !bek, coz() { if (yil || bek) return; [aci, guc] = cz; at(); }, dugme() { if (!yil && !bek) kur(B); },
      adim(dt) {
        if (bek) { if ((bek += dt) > 1.5) { g.puan(1, 300, 280); kur(g.skor + 1); } return; }
        if (yil) { const s = it(yil, 1 / 60); iz.push([yil.x, yil.z]); if (iz.length > 70) iz.shift(); if (s) { const e = U.K ? U.ekran(yil.x, 0, yil.z) : [300, 300]; if (s === 'hed') { bek = .01; g.soyle('Mektup yerine ulaştı!'); for (const f of [523, 784, 1047]) g.ses(f, .7, 'sine'); g.toz(...e, '#ffd23f', 36, 260); } else { isk++; if (s === 'gez') { g.toz(...e, '#fff', 20); g.ses(160, .25, 'triangle', 80); } g.soyle(s === 'gez' ? 'Gezegene misafir oldu' : 'Uzayın derinliklerine gitti'); yil = null; iz = []; } } eski = g.ptr.down; return; }
        if (g.mode === 'key') { aci += g.ay * 1.1 * dt; guc = clamp(guc + g.ax * .6 * dt, 0, 1); if (g.hit) at(); return; }
        if (g.ptr.down && U.K) { const p = U.isin(g.ptr.x, g.ptr.y, 0); if (p) { const dx = p[0] - bas[0], dz = p[2] - bas[1], d = Math.hypot(dx, dz); nis = d > .5; if (nis) { aci = Math.atan2(dz, dx); guc = clamp((d - .6) / 4.4, 0, 1); } } } else if (eski && nis) { nis = false; at(); } eski = g.ptr.down;
      },
      ciz(c) {
        const RN = [['#f08a5a', '#ffc08a'], ['#5aa8f0', '#a8dcff'], ['#8a6ae0', '#c8a8ff'], ['#4fb890', '#a8f0c8'], ['#f0c050', '#fff0a8'], ['#e86a9a', '#ffb0d0']]; U.sahne({ goz: [0, 10.6, 6.2], hedef: [0, 0, .35], aci: 52, gok: ['#1a1440', '#2a1a5a'], yer: '#2a1f58', gunes: [-.7, .65, .35], guc: 1.1, ortam: .5, alan: 7.5, sis: [50, 120] });
        for (let i = 0; i < 90; i++) { const a = i * 2.399, r = Math.sqrt(i) * 1.15; U.kure(Math.cos(a) * r, -3 - i % 5, Math.sin(a) * r, .03 + i % 4 * .012, i % 7 ? '#fff' : '#ffe27a', { isik: 1 }); }
        gez.forEach((q, i) => { const [a, b] = RN[q.c]; for (let k = 1; k < 4; k++) U.halka(q.x, -.05, q.z, q.r + k * .38 + (1 - (g.t * .5) % 1) * .38, a, { isik: 1, saydam: .16 - k * .035 }); U.grup([q.x, 0, q.z], { r: [.3, g.t * .4 + i, .2] }, () => { U.kure(0, 0, 0, q.r, a, { parlak: .4 }); for (let k = -1; k < 2; k++) U.silindir(0, k * q.r * .42, 0, q.r * Math.sqrt(1 - (k * .42) ** 2) * 1.01, q.r * .13, b, { parlak: .3 }); U.kure(q.r * .6, q.r * .5, q.r * .45, q.r * .24, b); if (q.h) U.grup([0, 0, 0], { r: [.35, 0, 0] }, () => { U.torna([[q.r * 1.3, -.02], [q.r * 1.75, -.02], [q.r * 1.75, .02], [q.r * 1.3, .02]], 0, 0, 0, '#ffe8c0', { parlak: .5 }); }); }); });
        U.halka(hed[0], 0, hed[1], .62 + Math.sin(g.t * 4) * .05, '#ffd23f', { isik: .9 }); U.halka(hed[0], 0, hed[1], .85 + Math.sin(g.t * 4 + 1) * .05, '#ffd23f', { isik: 1, saydam: .35 }); U.grup([hed[0], .1 + (bek ? Math.abs(Math.sin(bek * 9)) * .4 : 0), hed[1]], { r: [.5, Math.sin(g.t) * .3, 0] }, () => { U.yumusak(0, 0, 0, .55, .42, .34, '#e8433f', { parlak: .6 }); U.kutu(0, .06, .175, .32, .05, .02, '#3a1a2a'); U.kutu(.32, .15, 0, .05, .26, .12, '#ffe27a', { isik: .6 }); });
        U.grup([bas[0], 0, bas[1]], { r: [0, -aci, 0] }, () => { U.silindir(0, -.25, 0, .6, .2, '#8a86b8', { parlak: .7 }); U.silindir(.15, .02, 0, .26, .9, '#d8d4f0', { r: [0, 0, TAU / 4], parlak: .8 }); U.halka(.6, .02, 0, .3, '#ff8ab0', { r: [0, 0, TAU / 4], isik: .4 }); });
        if (!yil && !bek && (nis || g.mode === 'key' || !g.ptr.down)) { const y = ilk(aci, guc), m = .55 + Math.min(3.2, isk * .22) + (B < 4 ? .5 : 0); let n = 0; while (y.t < m && !it(y, 1 / 60)) if (++n % 5 === 0) U.kure(y.x, .05, y.z, .075 * (1 - y.t / m * .6), nis || g.mode === 'key' ? '#fff' : '#8a80b8', { isik: 1 }); }
        iz.forEach((p, i) => U.kure(p[0], 0, p[1], .03 + i / iz.length * .15, i % 3 ? '#7fe0ff' : '#fff', { isik: 1, saydam: .15 + i / iz.length * .6 })); if (yil && !bek) { U.kure(yil.x, 0, yil.z, .2, '#fff', { isik: 1 }); U.kure(yil.x, 0, yil.z, .36, '#9ff0ff', { isik: 1, saydam: .35 }); U.isik(yil.x, .8, yil.z, '#9ff0ff', 3.5); }
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#1a1440e0', 21); text(c, 'Bölüm ' + B, 34, 32, 24, '#fff', 'left'); text(c, `Deneme: ${isk + 1}`, 566, 32, 24, '#ffe2a0', 'right'); }
    };
  }
});
