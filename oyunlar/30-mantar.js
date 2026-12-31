OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'mantar', ad: 'Mantar Trambolini', is: 'Durmak yok, gölgene bak ve zıpla', can: 3, uc: true,
  hikaye: 'Ormanın mantarları trambolin gibi. Küçük astronot buraya zıplaya zıplaya geldi, zıplaya zıplaya da gidecek.',
  nasil: ['Astronot hep zıplar. Sen havadayken sola ve sağa kaydırırsın.', 'Yerdeki halka, tam altını gösterir. Onu bir mantarın üstüne denk getir.', 'Havadaki yıldızlar 2 puan. Mavi mantar iki sıra birden uçurur. İlerledikçe mantarlar kayar.'],
  dokun: 'Parmağını sola ve sağa kaydır', surukle: true, tus: 'Fare: sola ve sağa · Klavye: sol ve sağ ok', demoSure: 6.35,
  demo(g) { g.ptr.x = g.oyun.hedef(); g.ptr.y = g.kahraman ? g.kahraman.y : 300; },
  kur(g) {
    const o = { x: 300, y: 300 }, ZA = 4.2, X = () => (o.x - 300) / 300 * 5; let i = 0, f = 0, atla = 1, sira = [], bag = 0, ez = 0, sonX = 0;
    const uret = () => { while (sira.length < i + 16) { const n = sira.length; if (!n) { sira.push([{ x: 0, r: 1.5 }]); continue; } sonX = clamp(sonX + rnd(-1, 1) * Math.min(4, 1.8 + n * .06), -4, 4); const r = Math.max(.82, 1.25 - n * .006), l = [{ x: sonX, r, v: n > 18 && Math.random() < .45 ? rnd(.6, 1.2) : 0, f: rnd(0, 6), mavi: n > 5 && Math.random() < .14 }]; if (Math.random() < .4) { const x = sonX > 0 ? sonX - rnd(3.2, 4.6) : sonX + rnd(3.2, 4.6); l.push({ x, r, v: 0, f: 0 }); } if (n % 3 === 2) l.yildiz = { x: sonX + rnd(-.5, .5) }; sira.push(l); } }; uret();
    const mx = m => m.x + (m.v ? Math.sin(g.t * m.v + m.f) * 1.1 : 0), sure = () => Math.max(.62, .98 - i * .004) * (atla > 1 ? 1.45 : 1);
    return {
      hedef() { const kal = (1 - f) * sure(), l = sira[i + atla]; const m = l[0]; return 300 + (m.x + (m.v ? Math.sin((g.t + kal) * m.v + m.f) * 1.1 : 0)) * 60; },
      adim(dt) {
        g.takip(o, 520, dt); o.y = 300; bag -= dt; ez = Math.max(0, ez - dt); f += dt / sure(); const x = X();
        if (f > .35 && f < .7) { const y = sira[i + 1].yildiz; if (y && !y.al && atla === 1 && Math.abs(y.x - x) < .95) { y.al = true; const e = U.K ? U.ekran(x, 3, 2) : [300, 250]; g.puan(2, ...e, '#ffe27a'); } }
        if (f >= 1) {
          f -= 1; i += atla; atla = 1; uret(); const m = sira[i].find(m => Math.abs(mx(m) - x) < m.r + .18);
          if (m) { m.ez = g.t; ez = .16; g.skor++; if (m.mavi) { atla = 2; g.ses(400, .35, 'sine', 1200); g.soyle('Hoop!'); } else g.ses(330 + (i % 5) * 50, .14, 'sine', 560); }
          else { g.toz(300, 400, '#c8f0a0', 24); g.yara('Astronot yumuşak bir çalının içinde. Biraz dinlenecek.'); const t = sira[i][0]; o.x = 300 + mx(t) * 60; o.vx = 0; g.ptr.x = o.x; bag = 1.2; f = 0; }
        }
      },
      ciz(c) {
        const x = X(), z = -(i + f * atla) * ZA, y = 4 * (atla > 1 ? 4.4 : 2.5) * f * (1 - f) + .95; U.sahne({ goz: [x * .55, 6.2, z + 8.6], hedef: [x * .75, 1.1, z - 4.6], aci: 52, gok: ['#1f2f6a', '#c06a9a'], yer: '#3a4a5a', gunes: [-.4, .85, .35], gunesRenk: '#ffd9e8', guc: .85, ortam: .7, sis: [18, 50], yildiz: .8, alan: 11, merkez: [x * .7, 0, z - 4] });
        U.kutu(0, -1.15, z - 15, 90, .5, 110, '#2f6a5a', { parlak: .05 }); const k0 = Math.floor(-z / 3); for (let k = k0 - 3; k < k0 + 15; k++) for (const s of [-1, 1]) { const h = Math.abs(Math.sin(k * 12.9 + s * 4.1)) , xx = s * (7.2 + h * 3.5), zz = -k * 3 + h; U.silindir(xx, .4, zz, .24, 3, '#5a3a5a'); U.koni(xx, 2.5, zz, 1.5, 2.6, h > .5 ? '#2f8a7a' : '#3a7a9a'); U.koni(xx, 3.9, zz, 1.1, 2, h > .5 ? '#3aa08a' : '#4a90b0'); U.kure(s * (5.6 + h), -.6, zz + 1, .4 + h * .3, '#3f8a6a'); if (h > .4) U.kure(s * (5.2 + h * 2), .4 + Math.sin(g.t * 2 + k) * .4, zz, .07, '#fff7a0', { isik: 1 }); }
        for (let n = Math.max(0, i - 1); n < i + 12 && n < sira.length; n++) { const zz = -n * ZA; for (const m of sira[n]) { const xx = mx(m), e = m.ez != null ? Math.max(0, .3 - (g.t - m.ez)) * 1.6 * Math.cos((g.t - m.ez) * 30) : 0, col = m.mavi ? '#4fb0ff' : '#f0503f'; U.silindir(xx, -.35, zz, m.r * .34, 1.5, '#fbeed8', { parlak: .2 }); U.elips(xx, .42 - e * .4, zz, m.r * (1 + e * .3), .5 * (1 - e), m.r * (1 + e * .3), col, { parlak: .7, isik: m.mavi ? .35 : .08 }); U.silindir(xx, .32, zz, m.r * .92, .06, '#ffd9c0'); for (let q = 0; q < 6; q++) { const a = q * 1.05 + n; U.elips(xx + Math.cos(a) * m.r * .6, .74 - e * .5, zz + Math.sin(a) * m.r * .6, .15, .08, .15, '#fff4e0'); } }
          const t = sira[n].yildiz; if (t && !t.al && n > i) { const yy = 3.1, zy = zz + ZA / 2; U.grup([t.x, yy + Math.sin(g.t * 3 + n) * .15, zy], { r: [0, g.t * 3, 0] }, () => { for (let q = 0; q < 5; q++) { const a = q * TAU / 5 + TAU / 4; U.koni(Math.cos(a) * .26, Math.sin(a) * .26, 0, .16, .4, '#ffe03f', { r: [0, 0, a - TAU / 4], isik: .7 }); } U.kure(0, 0, 0, .22, '#ffe03f', { isik: .7 }); }); } }
        U.halka(x, .98, z, .55, '#fff', { isik: 1, saydam: .75 }); U.silindir(x, (y + .9) / 2, z, .03, Math.max(.05, y - .9), '#fff', { isik: 1, saydam: .3 });
        if (!(bag > 0 && g.t * 12 % 2 < 1)) U.grup([x, y + .1, z], { r: [(f - .5) * .5, 0, clamp((o.vx || 0) / -900, -.5, .5)], s: 1.15 }, () => { const e = ez ? .8 : 1 + (f > .1 && f < .4 ? .08 : 0); U.elips(0, .38 * e, 0, .3, .33 * e, .26, '#f4f6fb', { parlak: .5 }); U.kure(0, .92 * e, 0, .34, '#f4f6fb', { parlak: .6 }); U.elips(0, .93 * e, -.1, .3, .25, .29, '#ffb03f', { parlak: 1 }); U.yumusak(0, .45 * e, .28, .4, .44, .2, '#d8433a', { parlak: .4 }); for (const s of [-1, 1]) { U.elips(s * .15, .02, Math.sin(f * 9 + s) * .06, .12, .2, .14, '#dfe5f0'); U.elips(s * .38, .5 * e + (f < .6 ? .1 : -.05), 0, .1, .23, .1, '#dfe5f0', { r: [0, 0, s * (f < .6 ? 2.2 : .8)] }); } U.cubuk([.15, 1.2 * e, 0], [.2, 1.45 * e, 0], .02, '#9aa4b8'); U.kure(.2, 1.48 * e, 0, .06, '#ff5a6a', { isik: .9 }); });
        U.bitir(c);
      }
    };
  }
});
