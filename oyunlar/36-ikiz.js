OYUNLAR.push({
  eklendi: '2027-01-01T03:03:38+03:00',
  id: 'ikiz', ad: 'İkiz Adalar', is: 'Birebir aynılar. Neredeyse.', can: 3, uc: true, cevir: true, dugme: ['İpucu'],
  hikaye: 'Maketçi iki adayı tıpatıp aynı yaptığını söylüyor. Kedisi ise geceleyin bir şeylere dokunduğunu itiraf etmiyor.',
  nasil: ['Sürükle: iki ada birlikte döner. Arkalarına da bak.', 'Farklı olanı bulunca üstüne dokun, hangi adada dokunduğun fark etmez.', 'Renk, boy, yön ya da eşyanın kendisi değişmiş olabilir. İlerledikçe ada kalabalıklaşır, fark sayısı artar.'],
  dokun: 'Sürükle: döndür · Dokun: farkı seç', tus: 'Fare: sürükle ve tıkla · Klavye: ok tuşlarıyla seç, boşlukla onayla', demoSure: .1,
  demo(g) { if (g.t < .02) g.oyun.kur(14); },
  kur(g) {
    const REN = ['#e8574a', '#3f8fd0', '#f2b52f', '#49a878', '#a06ad0', '#ff8ab0'], TUR = 9; let es, kalan, ya = .5, yu = .62, bek = 0, kare = [], ipu = 0, say = 0;
    const kur = n => { const ad = Math.min(17, 6 + Math.floor(n * .6)); es = []; for (let d = 0; d < 900 && es.length < ad; d++) { const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * 1.62, x = Math.cos(a) * r, z = Math.sin(a) * r; if (es.every(e => Math.hypot(e.x - x, e.z - z) > .66)) es.push({ x, z, a: [{ k: Math.random() * TUR | 0, c: Math.random() * 6 | 0, s: rnd(.85, 1.05), y: rnd(0, TAU) }] }); }
      for (const e of es) e.a[1] = { ...e.a[0] }; const f = n < 6 ? 1 : n < 16 ? 2 : 3; for (const e of es.slice().sort(() => Math.random() - .5).slice(0, f)) { const b = e.a[1], m = Math.random() * (n < 3 ? 2 : 4) | 0; if (m === 0) b.k = (b.k + 1 + Math.random() * (TUR - 1) | 0) % TUR; else if (m === 1 || m === 3 && [1, 4, 6, 7].includes(b.k)) b.c = (b.c + 1 + Math.random() * 5 | 0) % 6; else if (m === 2) b.s *= b.s > .95 ? .6 : 1.5; else b.y += TAU / 2; e.fark = true; } kalan = f; bek = 0; kare = es.flatMap(e => [0, 1].map(i => ({ e, i, x: 0, y: 0 }))); }; kur(0);
    const M = i => (i ? 1 : -1) * 2.12, yer = (e, i) => [M(i) + e.x * Math.cos(ya) + e.z * Math.sin(ya), .35, -e.x * Math.sin(ya) + e.z * Math.cos(ya)];
    const nes = (k, c) => {
      if (k === 0) { U.silindir(0, .14, 0, .06, .3, '#8a5a3c'); U.koni(0, .45, 0, .26, .5, c); U.koni(0, .68, 0, .19, .4, c); }
      else if (k === 1) { U.silindir(0, .15, 0, .09, .32, '#fff1dc'); U.elips(0, .33, 0, .27, .18, .27, c, { parlak: .7 }); for (let i = 0; i < 4; i++) U.kure(Math.cos(i * 1.6) * .17, .43, Math.sin(i * 1.6) * .17, .045, '#fff'); }
      else if (k === 2) { U.kutu(0, .2, 0, .42, .4, .38, '#fff4e0'); U.koni(0, .55, 0, .38, .34, c); U.kutu(0, .13, .2, .12, .26, .02, '#7a4a30'); U.silindir(.14, .6, 0, .04, .24, '#9a5a4a'); }
      else if (k === 3) { U.yumusak(0, .17, 0, .3, .17, .58, c, { parlak: .9 }); U.yumusak(0, .31, -.03, .25, .17, .3, '#d9f0fa', { parlak: 1 }); for (const x of [-.15, .15]) for (const z of [-.18, .18]) U.silindir(x, .09, z, .085, .06, '#2a2433', { r: [0, 0, TAU / 4] }); }
      else if (k === 4) { U.silindir(0, .35, 0, .03, .7, '#3a3a52'); U.silindir(0, .03, 0, .1, .06, '#3a3a52'); U.kure(0, .76, 0, .12, c, { isik: .7 }); }
      else if (k === 5) { U.elips(0, .2, 0, .15, .15, .25, c); U.kure(0, .37, .2, .15, c); for (const s of [-1, 1]) { U.koni(s * .08, .53, .18, .05, .13, c); U.kure(s * .055, .4, .335, .025, '#1a1424'); } U.cubuk([0, .25, -.2], [.1, .5, -.32], .035, c); }
      else if (k === 6) { for (let i = 0; i < 5; i++) { const a = i * TAU / 5; U.elips(Math.cos(a) * .12, .5 + Math.sin(a) * .12, .02, .075, .075, .04, c, { isik: .15 }); } U.kure(0, .5, .05, .065, '#fff3b0'); U.silindir(0, .22, 0, .025, .45, '#3f8a4a'); U.elips(.1, .2, 0, .1, .03, .05, '#5ab060'); }
      else if (k === 7) { U.silindir(0, .3, 0, .17, .6, '#fff4e0'); for (const y of [.14, .4]) U.silindir(0, y, 0, .176, .12, c); U.silindir(0, .67, 0, .12, .14, '#ffe27a', { isik: .9 }); U.koni(0, .82, 0, .18, .18, c); }
      else { U.elips(0, .12, 0, .22, .12, .42, c, { parlak: .8 }); U.elips(0, .2, 0, .15, .06, .32, '#7a4a30'); U.silindir(0, .45, 0, .02, .6, '#7a4a30'); U.grup([0, .48, .12], { r: [0, TAU / 4, 0] }, () => U.koni(0, 0, 0, .18, .4, '#fff')); } };
    return {
      kur, coz() { const e = es.find(e => e.fark && !e.bul); if (e) this.dene({ e, i: 0 }); }, cevir(dx, dy) { ya += dx * .01; yu = clamp(yu + dy * .005, .25, 1.25); }, dugme() { if (bek || ipu) return; if (g.skor < 1) { g.soyle('İpucu 1 puan ister'); return; } g.skor--; ipu = 2.5; },
      dene(k) { if (bek || k.e.bul) return; if (k.e.fark) { k.e.bul = true; kalan--; say++; const p = yer(k.e, k.i); g.puan(1, ...(U.K ? U.ekran(...p) : [300, 300])); if (!kalan) { bek = .01; g.soyle(pick(['Keskin göz!', 'Kedi yakalandı!', 'Maketçi kızardı'])); } } else { g.soyle('Bunlar aynı'); g.yara('Gözler yoruldu. Maketçi sana bir limonata ısmarladı.'); } },
      adim(dt) { ipu = Math.max(0, ipu - dt); if (bek) { if ((bek += dt) > 1.3) kur(say); return; } if (U.K) for (const k of kare) [k.x, k.y] = U.ekran(...yer(k.e, k.i)); const k = g.sec(kare, 42); if (k) this.dene(k); },
      ciz(c) {
        U.sahne({ goz: U.yor(0, yu, 10.6, [0, .2, 0]), hedef: [0, .2, 0], aci: 45, gok: ['#8a7ad8', '#fbd8d0'], yer: '#9a80a0', gunes: [-.5, .9, .5], alan: 5.5, sis: [50, 120] }); U.kutu(0, -1.6, 0, 60, .4, 60, '#c8b0e0', { parlak: .2 });
        for (const i of [0, 1]) U.grup([M(i), bek ? Math.sin(Math.min(1, bek) * Math.PI) * .5 : 0, 0], { r: [0, ya, 0] }, () => { U.silindir(0, -.14, 0, 2, .3, '#8fcc6a', { parlak: .05 }); U.silindir(0, -.42, 0, 1.92, .3, '#c9905e', { parlak: .05 }); U.silindir(0, -.85, 0, 1.35, .6, '#a8714a', { parlak: .05 }); U.silindir(0, .015, 0, .3, .02, '#e8d0a0'); for (const e of es) { if (e.bul || ipu && e.fark) U.halka(e.x, .06, e.z, .36, e.bul ? '#ffd23f' : '#fff', { isik: .9 }); const b = e.a[i]; U.grup([e.x, e.bul ? Math.abs(Math.sin(g.t * 6)) * .15 : 0, e.z], { r: [0, b.y, 0], s: b.s }, () => nes(b.k, REN[b.c])); } });
        if (g.mode === 'key' && g.imlec?.e) U.halka(...yer(g.imlec.e, g.imlec.i), .42, '#ffd23f', { isik: 1 }); U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 220, 42, '#4a3a6ae0', 21); text(c, `Kalan fark: ${kalan}`, 124, 32, 24, '#fff'); }
    };
  }
});
