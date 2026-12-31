OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'balon', ad: 'Kapadokya Balonu', is: 'Direksiyon yok, dümen yok, rüzgâr var', can: 3, uc: true,
  hikaye: 'Gerçek balonlarda direksiyon olmaz. Pilot yalnızca yükselir ve alçalır, yönü her yükseklikte başka esen rüzgâr verir.',
  nasil: ['Basılı tutunca alev yanar ve yükselirsin, bırakınca alçalırsın.', 'Sağdaki göstergede her katın rüzgâr yönü var. Hedefe doğru esen kata çık.', 'Işık sütununun içinde hava sakindir: oraya girince ateşi kes ve kon. Peribacalarına çarpma. Her inişte rüzgârlar değişir.'],
  dokun: 'Basılı tut: yüksel. Bırak: alçal', tus: 'Fare: basılı tut · Klavye: boşluk', demoSure: 6,
  demo(g) { g.ptr.down = g.oyun.yuksel(); },
  kur(g) {
    const b = { x: 0, y: .9, z: 0, vx: 0, vy: 0, vz: 0 }; let ruz, hed, bag = 0, konma = 0, alev = 0; const YON = [[0, -1], [1, 0], [0, 1], [-1, 0]], REN = ['#ff8a5a', '#ffd23f', '#5fd0a0', '#6fa8ff'];
    const kari = () => { ruz = YON.map((v, i) => ({ v, c: REN[i] })).sort(() => Math.random() - .5); };
    const has = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5; return s - Math.floor(s); };
    const bacalar = () => { const l = [], ci = Math.round(b.x / 6), cj = Math.round(b.z / 6); for (let i = ci - 5; i <= ci + 5; i++) for (let j = cj - 6; j <= cj + 3; j++) { const h = has(i, j); if (h > .4) continue; const x = i * 6 + has(i + 9, j) * 3 - 1.5, z = j * 6 + has(i, j + 9) * 3 - 1.5; if (Math.hypot(x - hed.x, z - hed.z) < 4.2 || Math.hypot(x - hed.ox, z - hed.oz) < 4.2) continue; l.push({ x, z, h: 1.2 + has(i + 3, j + 5) * Math.min(4.4, 1.3 + g.skor * .2), r: .7 + h * .8, f: h }); } return l; };
    const yeni = () => { const a = rnd(0, TAU), d = 11 + Math.min(12, g.skor); hed = { ox: b.x, oz: b.z, x: b.x + Math.cos(a) * d, z: b.z + Math.sin(a) * d }; kari(); }; yeni();
    const kat = y => y < 1.7 ? -1 : Math.min(3, (y - 1.7) / 2.4 | 0);
    return {
      yuksel() { const dx = hed.x - b.x, dz = hed.z - b.z; if (Math.hypot(dx, dz) < 2.8) return b.vy < -2.1; const i = ruz.map((r, i) => [r.v[0] * dx + r.v[1] * dz, i]).sort((a, c) => c[0] - a[0])[0][1]; let hy = 1.7 + (i + .5) * 2.4; const e = bacalar().some(k => k.h + 1.3 > hy && Math.hypot(k.x - b.x, k.z - b.z) < k.r + 3.2); if (e) hy = 9.8; return b.y + b.vy * .5 < hy; },
      adim(dt) {
        bag -= dt; const y = g.hold || g.keys.u; alev += ((y ? 1 : 0) - alev) * .2; if (y && Math.random() < .12) g.ses(90, .2, 'sawtooth', 60, .02);
        b.vy += ((y ? 3.1 : -2.3) - b.vy) * 1.9 * dt; b.y += b.vy * dt; if (b.y < .9) { b.y = .9; b.vy = Math.max(0, b.vy); } if (b.y > 11.6) { b.y = 11.6; b.vy = Math.min(0, b.vy); }
        const k = kat(b.y), r = k < 0 ? [0, 0] : ruz[k].v, h = (2.6 + Math.min(1.6, g.skor * .06)) * (Math.hypot(hed.x - b.x, hed.z - b.z) < 3 ? .12 : 1); b.vx += (r[0] * h - b.vx) * 1.5 * dt; b.vz += (r[1] * h - b.vz) * 1.5 * dt; if (b.y <= .95) { b.vx *= .9; b.vz *= .9; } b.x += b.vx * dt; b.z += b.vz * dt;
        if (bag < 0) for (const q of bacalar()) { const d = Math.hypot(q.x - b.x, q.z - b.z), rr = q.r * clamp(1.15 - (b.y - .9) / (q.h + .6), .25, 1); if (b.y - .9 < q.h && d < rr + .5) { bag = 1.8; b.vy = 4.5; b.vx = (b.x - q.x) / (d || 1) * 4; b.vz = (b.z - q.z) / (d || 1) * 4; g.toz(300, 330, '#e8c9a0', 22); g.yara('Sepet peribacasına takıldı. Manzara güzel, inmek zor.'); break; } }
        if (b.y < .95 && Math.hypot(hed.x - b.x, hed.z - b.z) < 3) { if ((konma += dt) > .35) { konma = 0; g.puan(1, 300, 300); g.toz(300, 330, '#ffd23f', 26); g.soyle('Yumuşak iniş! Rüzgâr değişti'); yeni(); } } else konma = 0;
      },
      ciz(c) {
        U.sahne({ goz: [b.x, b.y * .75 + 6.2, b.z + 12], hedef: [b.x, b.y * .72 + .6, b.z - 2.5], aci: 48, gok: ['#5a7fd0', '#ffd0a8'], yer: '#c08a68', gunes: [.7, .62, .3], gunesRenk: '#ffdcae', guc: 1.05, sis: [24, 62], alan: 14, merkez: [b.x, 2, b.z - 2] });
        U.kutu(b.x, -.25, b.z, 150, .5, 150, '#dba679', { parlak: .02 });
        for (const q of bacalar()) { U.koni(q.x, q.h * .5 - .1, q.z, q.r * 1.25, q.h + .2, q.f > .25 ? '#e8bd92' : '#dcab80', { parlak: .02 }); U.silindir(q.x, q.h * .36, q.z, q.r * .55, q.h * .72, '#e2b48a', { parlak: .02 }); U.koni(q.x, q.h + .02, q.z, q.r * .62, .7, '#8f6a58', { parlak: .1 }); if (q.f < .3) { U.kutu(q.x, q.h * .4, q.z + q.r * .62, .24, .34, .22, '#6a4030'); U.kutu(q.x + .05, q.h * .4 - .6, q.z + q.r * .82, .3, .4, .2, '#6a4030'); } }
        U.silindir(hed.x, .03, hed.z, 2.8, .08, '#ff5a6a', { isik: .3 }); U.silindir(hed.x, .06, hed.z, 1.9, .08, '#fff', { isik: .3 }); U.silindir(hed.x, .09, hed.z, 1, .08, '#ff5a6a', { isik: .3 }); if (hed.z < b.z + 5) U.silindir(hed.x, 8, hed.z, 3, 16, '#fff0f2', { saydam: .22, isik: 1 });
        for (let k = 0; k < 4; k++) { const v = ruz[k].v, y = 1.7 + (k + .5) * 2.4; for (let i = 0; i < 5; i++) { const o = ((g.t * 2.4 + i * 4) % 20) - 10, s = (i * 37 % 13) - 6, x = b.x + v[0] * o + v[1] * s, z = b.z - 2 + v[1] * o + v[0] * s; U.elips(x, y + Math.sin(g.t + i) * .2, z, v[0] ? .75 : .05, .05, v[1] ? .75 : .05, ruz[k].c, { isik: 1, saydam: kat(b.y) === k ? .9 : .4 }); } }
        for (let i = 0; i < 4; i++) { const x = b.x + ((i * 23 - b.x * .3) % 46 + 46) % 46 - 23, y = 7 + i * 1.6, z = b.z - 26 - i * 4; U.elips(x, y, z, 1, 1.15, 1, REN[i], { parlak: .3 }); U.kutu(x, y - 1.7, z, .4, .3, .4, '#8a5a3c'); }
        if (!(bag > 0 && g.t * 12 % 2 < 1)) U.grup([b.x, b.y, b.z], { r: [b.vz * -.03, g.t * .1, b.vx * .03] }, () => { U.yumusak(0, -.55, 0, .85, .62, .85, '#a9713f'); U.yumusak(0, -.26, 0, .95, .12, .95, '#7a4a2c'); for (const s of [-1, 1]) for (const t of [-1, 1]) U.cubuk([s * .38, -.25, t * .38], [s * .55, .85, t * .55], .025, '#5a3a2a'); U.kure(0, -.05, 0, .2, '#f3c6a0'); U.kure(0, .06, 0, .19, '#4a2a6a');
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, col = ['#e8433f', '#fff1dc', '#f2a531'][i % 3]; U.elips(Math.cos(a) * .72, 2.15, Math.sin(a) * .72, .62, 1.32, .62, col, { parlak: .3, isik: alev * .22 }); } U.silindir(0, .88, 0, .6, .16, '#7a2f3a'); U.kure(0, 3.38, 0, .3, '#e8433f'); if (alev > .05) { U.koni(0, .5, 0, .16, .7 * alev, '#ffb030', { isik: 1 }); U.koni(0, .42, 0, .09, .45 * alev, '#fff3c0', { isik: 1 }); U.isik(0, .8, 0, '#ff9a40', 4.5 * alev); } });
        if (b.y > 1.5) U.halka(b.x, .05, b.z, .7, '#5a3a2a', { saydam: .6 });
        const a = Math.atan2(hed.x - b.x, -(hed.z - b.z)), m = Math.hypot(hed.x - b.x, hed.z - b.z); if (m > 3) U.grup([b.x + Math.sin(a) * 1.7, b.y - .5, b.z - Math.cos(a) * 1.7], { r: [0, -a, 0] }, () => { U.koni(0, 0, -.25, .28, .5, '#ff5a6a', { r: [-TAU / 4, 0, 0], isik: .8 }); U.kutu(0, 0, .2, .16, .12, .5, '#ff5a6a', { isik: .8 }); });
        U.bitir(c);
      },
      ust(c) { const X = 540, Y = 470, h = 92; rect(c, X - 40, Y - 4 * h - 10, 88, 4 * h + 58, '#3a2a4ad0', 24); for (let i = 0; i < 4; i++) { const y = Y - (i + .5) * h, v = ruz[i].v, s = kat(b.y) === i; rect(c, X - 32, y - 42, 72, 84, s ? '#ffffff38' : '#ffffff10', 16); c.save(); c.translate(X + 4, y); c.rotate(Math.atan2(v[1], v[0])); line(c, [[-22, 0], [16, 0]], ruz[i].c, 8); poly(c, [[28, 0], [8, -15], [8, 15]], ruz[i].c); c.restore(); } const by = Y - (b.y - 1.7) / 2.4 * h; disc(c, X - 40, clamp(by, 95, 505), 13, '#fff'); disc(c, X - 40, clamp(by, 95, 505), 8, '#e8433f'); text(c, 'Yer', X + 4, Y + 24, 20, '#fff'); }
    };
  }
});
