OYUNLAR.push({
  eklendi: '2027-01-01T07:31:20+03:00',
  id: 'tunel', ad: 'Ateşböceği Tüneli', is: 'Borunun içinde dön dur', tur: 'Beceri', uc: true, can: 3,
  hikaye: 'Ateşböceği Fıs, yeraltındaki eski bir tünelde çiy tanesi topluyor. Yerçekimi burada biraz kafasına göre.',
  nasil: ['Parmağını sağa sola kaydır: Fıs tünelin duvarında döner, tavana bile çıkar.', 'Köklerin arasındaki boşluktan geç, çiy tanelerini topla.', 'Her kapı 1, her çiy tanesi 1 puan. Parlak halka kısa süre korur.'],
  dokun: 'Sağa sola kaydır: tünelde dön', tus: 'Fare: sürükle · Klavye: sağ ve sol ok', cevir: true, demoSure: 5,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const R = 2.5, N = 12; let a = 0, ha = 0, z = 0, kap = [], ciy = [], kor = 0, son = 14, hz = 8, sira = 0; const PAL = [['#2b1656', '#7a3fa0'], ['#0f3a4a', '#2f9a90'], ['#4a1a2a', '#d0603f'], ['#15264f', '#4a78d8']];
    const ek = () => { const n = sira++, bos = Math.max(3, 7 - (n / 9 | 0)), o = Math.random() * N | 0, cift = n > 6 && Math.random() < .4, d = new Set(); for (let i = 0; i < bos; i++) d.add((o + i) % N); if (cift && bos < 6) for (let i = 0; i < 2; i++) d.add((o + 6 + i) % N); const w = n > 10 && Math.random() < .5 ? rnd(-.5, .5) : 0; kap.push({ z: son, d, o: (o + (bos - 1) / 2) / N * TAU, w, a: 0 }); const q = (o + (bos - 1) / 2) / N * TAU; if (n % 7 === 5) ciy.push({ z: son + 3.5, a: rnd(0, TAU), kor: true }); else for (let i = 0; i < 4; i++) ciy.push({ z: son + 1.6 + i * .9, a: q + Math.sin(i * .6 + n) * .4 }); son += Math.max(7.2, 10.5 - n * .05); }; for (let i = 0; i < 8; i++) ek();
    return {
      bakis: () => true, oto() { const k = kap.find(k => k.z > z - .1); if (!k) return; const h = k.o + k.a + k.w * (k.z - z) / hz; ha = a + angDiff(h, a); }, cevir(dx) { ha += dx * .0125; },
      adim(dt) {
        hz = Math.min(15, 7.4 + g.skor * .028); ha += g.ax * 3.6 * dt; a = yak(a, ha, 13, dt); const z0 = z; z += hz * dt; kor -= dt; for (const k of kap) { k.a += k.w * dt; if (k.z > z0 && k.z <= z) { const i = ((Math.round((a - k.a) / TAU * N) % N) + N) % N; if (k.d.has(i) || kor > 0) { g.puan(1, 300, 210); if (!k.d.has(i)) g.toz(300, 420, '#9a6a4a', 20); } else { g.yara('Fıs başını köke çarptı, yıldız saydı ve güldü.'); kor = 1.6; g.toz(300, 430, '#ffb070', 24); } } }
        for (const c of ciy) if (!c.al && Math.abs(c.z - z) < .45 && Math.abs(angDiff(c.a, a)) < .3) { c.al = true; if (c.kor) { kor = 4.5; g.soyle('Işık kalkanı!'); g.ses(400, .4, 'triangle', 1000); } else { g.skor++; g.ses(nota(5 + g.skor % 6), .16, 'sine', nota(5 + g.skor % 6)); } g.toz(300, 430, '#bff6ff', 8); } kap = kap.filter(k => k.z > z - 4); ciy = ciy.filter(c => !c.al && c.z > z - 3); while (kap.length < 8) ek();
      },
      ciz(c) {
        const K = PAL[(g.skor / 45 | 0) % 4], s = a; const P = (q, r, zz) => [Math.sin(q - s) * r, -Math.cos(q - s) * r, -(zz - z)]; U.sahne({ goz: [0, .15, 4.6], hedef: [0, -.35, -4], aci: 62, gok: [K[0], K[1]], yer: K[1], gunes: [0, .6, 1], guc: .5, ortam: .6, alan: 7, merkez: [0, 0, -4], sis: [9, 38] });
        const z0 = Math.floor(z / 1.5) * 1.5; for (let j = -2; j < 22; j++) { const zz = z0 + j * 1.5; for (let i = 0; i < N; i++) { const q = i / N * TAU, p = P(q, R + .28, zz), m = (i + Math.round(zz / 1.5)) % 2; U.yumusak(...p, 1.36, .22, 1.46, m ? K[0] : K[1], { r: [0, 0, q - s], parlak: .35 }); if (kesr(i * 7 + Math.round(zz / 1.5) * 13) > .93) { const u = P(q, R - .05, zz); U.kure(...u, .13, '#ffb0e0', { isik: .9 }); U.cubuk(P(q, R + .2, zz), u, .04, '#e8d8ff'); } } }
        for (const k of kap) if (k.z < z + 32 && k.z > z - .3) { for (let i = 0; i < N; i++) if (!k.d.has(i)) { const q = i / N * TAU + k.a, p = P(q, R * .62, k.z); U.yumusak(...p, .5 + .55, R * .82, .36, i % 2 ? '#9a6440' : '#84532f', { r: [0, 0, q - s], parlak: .15 }); const u = P(q, R * .24, k.z); U.kure(...u, .3, '#7cc46a', { parlak: .2 }); } for (const i of k.d) { const q = i / N * TAU + k.a; U.kure(...P(q, R * .98, k.z), .1, '#c8ffb0', { isik: 1 }); } }
        for (const q of ciy) if (q.z < z + 30) { const p = P(q.a, R - .5, q.z); if (q.kor) { U.halka(...p, .42, '#ffe27a', { isik: 1, r: [TAU / 4, 0, 0] }); U.kure(...p, .16, '#fff', { isik: 1 }); } else U.elips(...p, .15, .19, .15, '#aef2ff', { isik: .7, parlak: 1 }); }
        const e = clamp((ha - a) * .8, -.6, .6), y = -R + .62 + Math.sin(g.t * 7) * .05; U.isik(0, y, .4, '#ffe08a', 5); if (kor <= 0 || Math.sin(g.t * 26) > -.4) U.grup([0, y, 0], { r: [.1, Math.PI - e, 0], s: .8 }, () => { U.elips(0, 0, .18, .25, .24, .3, '#5a3a7a', { parlak: .6 }); U.elips(0, .02, -.3, .27, .27, .36, '#ffe86a', { isik: .9 }); U.kure(0, .1, .46, .2, '#3a2452', { parlak: .7 }); Sus.goz(0, .15, .58, .08, .1); for (const q of [-1, 1]) { U.elips(q * .42, .24, -.02, .4, .03, .17, '#e8f6ff', { saydam: .6, r: [0, q * .3, q * (.5 + Math.sin(g.t * 50) * .4)] }); U.cubuk([q * .07, .25, .5], [q * .16, .48, .62], .018, '#3a2452'); U.kure(q * .16, .48, .62, .045, '#ffe86a', { isik: 1 }); } }); if (kor > 0) U.kure(0, y, 0, .75, '#fff2a0', { saydam: .22, isik: 1 }); U.bitir(c);
      }
    };
  }
});
