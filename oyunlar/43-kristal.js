OYUNLAR.push({
  eklendi: '2027-01-01T07:31:20+03:00',
  id: 'kristal', ad: 'Kristal Mağara', is: 'Işığı sektir, kristalleri uyandır', tur: 'Beceri', uc: true, can: 3,
  hikaye: 'Mağaranın kristalleri yüz yıldır uyuyor. Onları yalnızca içine ışık değen bir bilye uyandırabilir.',
  nasil: ['Parmağını kaydır, mantar tepsi peşinden gelir ve ışığı geri sektirir.', 'Kristalleri uyandır. Koyu olanlar birkaç dokunuş ister.', 'Düşen kozalar iyidir: üç ışık, geniş tepsi, delip geçen ışık. Son ışık düşerse bir can gider.'],
  dokun: 'Kaydır: tepsiyi yürüt', tus: 'Fare: gezdir · Klavye: sağ ve sol ok', demoSure: 6,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const W = 4.6, UST = -5.6, TY = 4.3, REN = ['#ff6f9c', '#ffb340', '#58d68a', '#4fb4f6', '#a97cf0', '#f6f0ff']; let B = 0, tug = [], top = [], koz = [], px = 0, gen = 1.15, gt = 0, del = 0, bek = 0, kiv = [];
    const kur = n => { B = n; tug = []; const s = Math.min(7, 4 + (n / 3 | 0)), D = n % 6; for (let y = 0; y < s; y++) for (let x = 0; x < 9; x++) { const m = Math.abs(x - 4); if (D === 1 && (x + y) % 2 || D === 2 && m + y > 6 || D === 3 && (x === 2 || x === 6) || D === 4 && m < 2 && y > 0 && y < s - 1 || D === 5 && y % 2 && m % 2) continue; const k = n > 2 && kesr(x * 7 + y * 31 + n) < Math.min(.5, n * .05) ? n > 9 ? 3 : 2 : 1; tug.push({ x: (x - 4) * 1.0, z: -4.5 + y * .62, k, c: (y + n) % 6, s: 0, v: 0 }); } top = [{ x: 0, z: TY - .5, vx: 0, vz: 0, yap: true }]; koz = []; };
    const hiz = () => Math.min(9.4, 6.2 + B * .22), at = b => { const a = rnd(-.45, .45); b.yap = false; b.vx = Math.sin(a) * hiz(); b.vz = -Math.cos(a) * hiz(); g.ses(440, .15, 'triangle', 660); }; kur(1); let bt = 0;
    return {
      kur, oto() { const b = top.filter(b => b.vz > 0).sort((p, q) => q.z - p.z)[0], k = koz[0], h = b && b.z > -1 ? b.x + Math.sin(g.t * 1.7) * .5 : k ? k.x : px; g.mode = 'ptr'; const e = ekr(h, 0, TY); g.ptr.x = e[0]; if (top[0]?.yap) g.hit = true; },
      adim(dt) {
        const e = U.K ? U.isin(g.ptr.x, ekr(0, 0, TY)[1], 0) : null, hx = g.mode === 'key' ? px + g.ax * 9 * dt * 1.4 : e ? e[0] : px; px = g.mode === 'key' ? hx : yak(px, hx, 26, dt); gen = yak(gen, gt > 0 ? 1.85 : 1.15, 8, dt); gt -= dt; del -= dt; px = clamp(px, -W + gen, W - gen); bt += dt;
        for (const t of tug) { t.s = Math.max(0, t.s - dt * 4); t.v = Math.min(1, t.v + dt * 2.5); }
        for (const b of top) {
          if (b.yap) { b.x = px; b.z = TY - .5; if (g.hit && bt > .2 || bt > 2.4) { at(b); } continue; }
          for (let q = 0; q < 3; q++) { const d = dt / 3; b.x += b.vx * d; b.z += b.vz * d; if (Math.abs(b.x) > W - .2) { b.x = Math.sign(b.x) * (W - .2); b.vx *= -1; g.ses(180, .05, 'sine', 200, .05); } if (b.z < UST + .2) { b.z = UST + .2; b.vz = Math.abs(b.vz); }
            if (b.vz > 0 && b.z > TY - .32 && b.z < TY + .2 && Math.abs(b.x - px) < gen + .2) { const a = clamp((b.x - px) / gen, -1, 1) * 1.02, h = hiz(); b.vx = Math.sin(a) * h; b.vz = -Math.cos(a) * h; b.z = TY - .33; g.ses(300, .1, 'triangle', 420); kiv.push({ x: b.x, z: TY, t: 0 }); }
            for (const t of tug) { const x = b.x - clamp(b.x, t.x - .45, t.x + .45), z = b.z - clamp(b.z, t.z - .25, t.z + .25), m = Math.hypot(x, z); if (m > .2) continue; if (del <= 0) { if (Math.abs(x) * 1.1 > Math.abs(z)) b.vx = Math.abs(b.vx) * (Math.sign(x) || 1); else b.vz = Math.abs(b.vz) * (Math.sign(z) || 1); } t.k -= del > 0 ? 9 : 1; t.s = 1; const p = ekr(t.x, .3, t.z); if (t.k <= 0) { g.puan(1, ...p, REN[t.c]); g.toz(...p, REN[t.c], 14); g.ses(nota(4 + t.c + (Math.random() * 3 | 0)), .3, 'sine', nota(5 + t.c), .1); if (Math.random() < .13) koz.push({ x: t.x, z: t.z, c: pick(['uc', 'gen', 'del']) }); } else g.ses(700, .06, 'square', 600, .04); break; }
            tug = tug.filter(t => t.k > 0); }
          if (Math.abs(b.vz) < 1.3) b.vz += (b.vz < 0 ? -1 : 1) * 3 * dt;
        }
        top = top.filter(b => b.z < TY + 2); for (const k of koz) { k.z += 2.5 * dt; if (Math.abs(k.z - TY) < .35 && Math.abs(k.x - px) < gen + .3) { k.al = true; g.ses(520, .25, 'triangle', 1040); if (k.c === 'uc') { const b = top.find(b => !b.yap) || top[0]; if (b) for (const s of [-1, 1]) top.push({ x: b.x, z: b.z, vx: s * hiz() * .55, vz: -hiz() * .83 }); g.soyle('Üç ışık!'); } else if (k.c === 'gen') { gt = 14; g.soyle('Geniş tepsi!'); } else { del = 5; g.soyle('Işık her şeyi delip geçiyor!'); } } } koz = koz.filter(k => !k.al && k.z < TY + 2); for (const k of kiv) k.t += dt; kiv = kiv.filter(k => k.t < .4);
        if (!top.length) { g.yara('Işık söndü ama kristaller seni rüyalarında görecek.'); top = [{ x: px, z: TY - .5, yap: true }]; bt = 0; }
        if (!tug.length && !bek) { bek = .01; g.soyle('Mağara uyandı!'); } if (bek && (bek += dt) > 1.3) { bek = 0; kur(B + 1); bt = 0; }
      },
      ciz(c) {
        U.sahne({ goz: [0, 11.2, 7.6], hedef: [0, 0, -.35], aci: 46, gok: ['#150f3a', '#3b2a78'], yer: '#3a2a6a', gunes: [-.4, .9, .3], gunesRenk: '#c9b8ff', guc: .95, ortam: .72, alan: 8, sis: [24, 56] });
        U.kutu(0, -.6, 0, 40, .4, 40, '#2a2158', { parlak: .7 }); for (let j = 0; j < 9; j++) for (let i = 0; i < 7; i++) { const q = kesr(i * 5 + j * 11); U.yumusak((i - 3) * 1.45 + (j % 2) * .72, -.38 - q * .04, -5.6 + j * 1.35, 1.4, .2, 1.3, ['#33286c', '#3b2f7c', '#2e2464'][q * 3 | 0], { parlak: .9 }); if (q > .8) U.kure((i - 3) * 1.45 + .7, -.28, -5.6 + j * 1.35 + .65, .07, ['#7de3ff', '#ff9ae0', '#a8ffc0'][i % 3], { isik: 1 }); } for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, z = -3 + i * 1.5, k = ['#ff8ac8', '#7de3ff', '#ffd27a'][i % 3]; U.silindir(s * (W + .25), .1, z, .09, .8, '#e8dcff'); U.elips(s * (W + .25), .55, z, .38, .24, .38, k, { isik: .55, parlak: .8 }); } for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = -6.5 + (i >> 1) * 1, f = kesr(i); U.koni(s * (W + .6 + f * .5), .4 + f * .5, z, .45 + f * .2, 1.6 + f * 1.3, f > .6 ? '#5a3fa0' : '#40307e', { parlak: .7, r: [0, 0, s * -.15] }); if (f > .7) U.koni(s * (W + .35), .25, z + .4, .16, .9, '#7de3ff', { isik: .7, parlak: 1 }); } for (let i = 0; i < 9; i++) U.koni((i - 4) * 1.2, .5, UST - .6, .6, 1.8 + kesr(i + 50), '#40307e', { parlak: .7 });
        for (const t of tug) { const k = ease(t.v), y = .1 + (1 - k) * 3; U.grup([t.x, y, t.z], { s: k + t.s * .08, r: [0, 0, 0] }, () => { U.yumusak(0, 0, 0, .92, .5, .52, REN[t.c], { parlak: 1, isik: t.k > 1 ? 0 : .22 + t.s * .5 }); U.grup([0, .2, 0], { r: [0, TAU / 8, 0] }, () => U.koni(0, .1, 0, .34, .3, karma(REN[t.c], '#ffffff', .35), { parlak: 1, isik: t.k > 1 ? .05 : .3 + t.s * .5 })); for (const s of [-1, 1]) U.grup([s * .3, .18, .02], { r: [0, TAU / 8, -s * .25] }, () => U.koni(0, .08, 0, .17, .3, karma(REN[t.c], '#ffffff', .2), { parlak: 1, isik: t.k > 1 ? 0 : .25 })); U.elips(-.2, .24, .14, .12, .03, .04, '#ffffff', { isik: .8 }); if (t.k > 1) U.yumusak(0, -.02, 0, .97, .36, .57, '#4a4470', { parlak: .8 }); if (t.k > 1) for (let j = 1; j < t.k; j++) U.halka(.2 * j - .1, .28, .05, .11, '#ffffff', { parlak: 1 }); }); }
        for (const b of top) { U.isik(b.x, .6, b.z, '#ffd98a', 3.4); U.kure(b.x, .15, b.z, .21, del > 0 ? '#ff9a5a' : '#fff6c8', { isik: 1 }); for (let i = 1; i < 6; i++) if (!b.yap) U.kure(b.x - b.vx * .018 * i, .15, b.z - b.vz * .018 * i, .19 - i * .028, '#ffd98a', { isik: 1, saydam: .5 - i * .07 }); }
        U.yumusak(px, .08, TY, gen * 2, .34, .5, '#f2e2cf', { parlak: .3 }); U.elips(px, .22, TY, gen, .26, .36, '#e85a6a', { parlak: .7 }); for (let i = -2; i < 3; i++) U.kure(px + i * gen * .36, .43 - Math.abs(i) * .035, TY + .06, .09, '#fff'); Sus.goz(px, .12, TY + .28, .07, .16);
        for (const k of koz) { U.elips(k.x, .3, k.z, .26, .2, .2, { uc: '#ffd23f', gen: '#7fe0a0', del: '#ff8a5a' }[k.c], { isik: .5, parlak: 1, r: [0, g.t * 4, .4] }); U.halka(k.x, .3, k.z, .36, '#ffffff', { isik: .6, r: [g.t * 3, 0, 0] }); } for (const k of kiv) U.halka(k.x, .2, k.z, .3 + k.t * 2, '#fff0b0', { isik: 1, saydam: 1 - k.t / .4 });
        U.bitir(c);
      },
      ust(c) { pano(c, `${B}. mağara`, `Uyuyan kristal: ${tug.length}`, '#2c2066e0'); }
    };
  }
});
