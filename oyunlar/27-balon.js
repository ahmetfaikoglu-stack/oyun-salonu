OYUNLAR.push({
  eklendi: '2027-01-01T03:03:38+03:00',
  id: 'balon', ad: 'Kapadokya Balonu', is: 'Peribacalarının arasından süzül, yolcunu bul', eklendi: '2027-01-01T02:17:51+03:00', can: 3, uc: true, surukle: true,
  hikaye: 'Gün doğarken vadide yolcular bekliyor. Balon kendiliğinden ilerliyor, sen onu parmağınla nazikçe yönlendiriyorsun.',
  nasil: ['Parmağını sürükle: balon sağa, sola, yukarı ve aşağı gelir.', 'Yıldızlar 1 puan. İniş alanına yaklaşınca balon seni bekler: üstüne gel ve alçalıp kon, 3 puan.', 'Peribacalarına ve kuş sürülerine çarpma. Renkli rüzgâr çizgileri balonu hafifçe yana iter.'],
  dokun: 'Parmağını ekranın herhangi bir yerinde kaydır', tus: 'Fare: peşinden gelir · Klavye: ok tuşları', demoSure: 5,
  demo(g) { const [x, y] = g.oyun.hedef(); g.mode = 'ptr'; g.ptr.x = x; g.ptr.y = y; },
  kur(g) {
    const m = { x: 300, y: 420 }, REN = ['#e8433f', '#ffd23f', '#5fd0a0', '#6fa8ff', '#b58af0'], X = () => (m.x - 300) / 300 * 6.2, Y = () => .9 + (582 - m.y) / 564 * 8; let yol = 0, v = 0, ped, sey = [], son = 6, bag = 0, alev = 0, kon = 0, yolcu = 0, ruz = [];
    const yeniPed = () => { ped = { x: rnd(-4.2, 4.2), z: yol + 34 + Math.min(26, yolcu * 3) }; ruz = [0, 1, 2].map(() => Math.random() < .3 ? 0 : pick([-1, 1])); }; yeniPed();
    const uret = () => { while (son < yol + 62) { son += Math.max(3.4, 5.6 - yolcu * .12); if (Math.abs(son - ped.z) < 5) continue; const r = Math.random(); if (r < .5) { const n = Math.random() < .25 + yolcu * .03 ? 2 : 1; for (let i = 0; i < n; i++) sey.push({ t: 'baca', x: rnd(-6, 6), z: son + i, h: rnd(1.8, Math.min(6.4, 3.4 + yolcu * .25)), r: rnd(.75, 1.15), f: Math.random() }); } else if (r < .85) { const x = rnd(-4.4, 4.4), y = rnd(2, 7), a = rnd(-1, 1), b = rnd(-.7, .7); for (let i = 0; i < 4; i++) sey.push({ t: 'yildiz', x: clamp(x + a * i, -5.6, 5.6), y: clamp(y + b * i, 1.4, 8), z: son + i * 1.4 }); } else if (yolcu > 1) sey.push({ t: 'kus', y: rnd(3, 7), z: son, f: rnd(0, 6), v: rnd(.6, 1) }); } }; uret();
    const kx = s => Math.sin(g.t * s.v + s.f) * 5;
    return {
      hedef() {
        let hx = ped.x, hy = 5; const y = sey.find(s => s.t === 'yildiz' && !s.al && s.z > yol + 1 && s.z < yol + 14); if (y && ped.z - yol > 6) { hx = y.x; hy = y.y; } if (ped.z - yol < 3 && Math.abs(ped.x - X()) < 1.6) hy = .9;
        for (const s of sey) if (s.z > yol - 1 && s.z < yol + 9) { if (s.t === 'baca' && Math.abs(s.x - hx) < s.r + 1.7) hy = Math.max(hy, s.h + 2.4); if (s.t === 'kus' && Math.abs(kx(s) - hx) < 3 && Math.abs(s.y - hy) < 2.4) hy = s.y > 5 ? s.y - 2.6 : s.y + 2.6; }
        return [300 + hx / 6.2 * 300, clamp(582 - (hy - .9) / 8 * 564, 20, 582)];
      },
      adim(dt) {
        const y0 = m.y; m.x = clamp(m.x + ruz[clamp((Y() - 1.6) / 2.6 | 0, 0, 2)] * (Y() > 1.6 ? 38 : 0) * dt, 18, 582); g.takip(m, 330, dt); alev += ((m.y < y0 - .4 ? 1 : 0) - alev) * .15; bag -= dt;
        const d = ped.z - yol, x = X(), y = Y(); v += (Math.min(4.6 + Math.min(3, yolcu * .15), Math.max(0, d * 1.3)) - v) * 3 * dt; yol += v * dt; uret();
        if (d < 1.5 && Math.abs(x - ped.x) < 1.9 && y < 1.6) { if ((kon += dt) > .3) { kon = 0; yolcu++; g.puan(3, 300, 330, '#ffd23f'); g.toz(300, 360, '#ffd23f', 26); g.soyle(yolcu + '. yolcu bindi!'); yeniPed(); } } else kon = 0;
        for (const s of sey) { if (s.al || Math.abs(s.z - yol) > 1.3) continue;
          if (s.t === 'yildiz') { if (Math.hypot(s.x - x, s.y - y - .8) < 1.7) { s.al = true; g.puan(1, ...(U.K ? U.ekran(s.x, s.y, -s.z) : [300, 300]), '#ffe27a'); } }
          else if (bag < 0 && (s.t === 'baca' ? Math.hypot(s.x - x, s.z - yol) < s.r * clamp(1.2 - (y - .7) / (s.h + .8), .2, 1) + .4 && y - .7 < s.h : Math.abs(kx(s) - x) < 1.3 && s.y > y - .8 && s.y < y + 3.2)) { bag = 1.8; g.toz(300, 330, s.t === 'kus' ? '#fff' : '#e8c9a0', 22); g.yara('Balon yumuşacık bir tarlaya indi. Köylüler çay ikram etti.'); } }
        sey = sey.filter(s => !s.al && s.z > yol - 9);
      },
      ciz(c) {
        const x = X(), y = Y(), z = -yol; U.sahne({ goz: [x * .6, y * .55 + 5, z + 11], hedef: [x * .75, y * .62 + .9, z - 4], aci: 50, gok: ['#5a7fd0', '#ffd0a8'], yer: '#c08a68', gunes: [.7, .62, .3], gunesRenk: '#ffdcae', guc: 1.05, sis: [26, 60], alan: 14, merkez: [x * .7, 2, z - 4] });
        U.kutu(0, -.25, z - 20, 150, .5, 150, '#dba679', { parlak: .02 }); const k0 = Math.floor(yol / 5); for (let k = k0 - 2; k < k0 + 13; k++) for (const s of [-1, 1]) { const f = Math.abs(Math.sin(k * 12.9 + s * 4.1)), h = 3.4 + f * 4; U.koni(s * (9.4 + f * 3), h / 2, -k * 5, 1.6 + f, h, f > .5 ? '#e8bd92' : '#dcab80', { parlak: .02 }); U.koni(s * (9.4 + f * 3), h - .2, -k * 5, .9, .9, '#8f6a58'); U.elips(s * (6 + f * 2), 0, -k * 5 - 2, .5 + f * .4, .3, .5, '#a8b06a', { parlak: .02 }); }
        for (const q of sey) { const zz = -q.z; if (q.t === 'baca') { U.koni(q.x, q.h * .5 - .1, zz, q.r * 1.25, q.h + .2, q.f > .5 ? '#f0c69c' : '#e6b488', { parlak: .02 }); U.silindir(q.x, q.h * .36, zz, q.r * .55, q.h * .72, '#e2b48a', { parlak: .02 }); U.koni(q.x, q.h + .02, zz, q.r * .62, .7, '#8f6a58', { parlak: .1 }); if (q.f < .6) U.kutu(q.x, q.h * .4, zz + q.r * .62, .24, .34, .22, '#6a4030'); } else if (q.t === 'yildiz') U.grup([q.x, q.y, zz], { r: [0, g.t * 2.5, 0] }, () => { for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + TAU / 4; U.koni(Math.cos(a) * .24, Math.sin(a) * .24, 0, .15, .36, '#ffe03f', { r: [0, 0, a - TAU / 4], isik: .7 }); } U.kure(0, 0, 0, .2, '#ffe03f', { isik: .7 }); }); else for (let i = -2; i < 3; i++) { const bx = kx(q) + i * .6, w = Math.sin(g.t * 9 + i) * .5, by = q.y - Math.abs(i) * .25; U.elips(bx, by, zz + Math.abs(i) * .4, .14, .12, .3, '#fff'); for (const s of [-1, 1]) U.elips(bx + s * .25, by + .05 + Math.abs(w) * .1, zz + Math.abs(i) * .4, .28, .03, .12, '#e8eef4', { r: [0, 0, s * w] }); } }
        const pz = -ped.z; U.silindir(ped.x, .03, pz, 2.2, .08, '#ff5a6a', { isik: .3 }); U.silindir(ped.x, .06, pz, 1.5, .08, '#fff', { isik: .3 }); U.silindir(ped.x, .09, pz, .8, .08, '#ff5a6a', { isik: .3 }); if (ped.z - yol > 1.5) U.silindir(ped.x, 8, pz, .7, 16, '#fff0f2', { saydam: .3, isik: 1 }); U.grup([ped.x + 2.7, 0, pz], { r: [0, 0, Math.sin(g.t * 6) * .08] }, () => { U.elips(0, .5, 0, .24, .42, .2, REN[yolcu % 5]); U.kure(0, 1.05, 0, .22, '#f3c6a0'); U.cubuk([.2, .7, 0], [.45, 1.25 + Math.sin(g.t * 9) * .15, 0], .06, '#f3c6a0'); U.yumusak(.5, .2, .1, .3, .36, .2, '#8a5a3c'); });
        for (let k = 0; k < 3; k++) if (ruz[k]) for (let i = 0; i < 6; i++) { const o = ((g.t * 3 * ruz[k] + i * 3.1) % 16 + 16) % 16 - 8; U.elips(o, 2.9 + k * 2.6 + Math.sin(i * 3) * .5, z - 2 - i * 2.4, .8, .035, .05, REN[k + 1], { isik: 1, saydam: .55 }); }
        for (let i = 0; i < 4; i++) { const xx = -15 + i * 10, yy = 9 + i % 2 * 2 + Math.sin(g.t * .4 + i) * .4, zz = z - 34 - i * 3; U.elips(xx, yy, zz, 1.4, 1.6, 1.4, REN[i + 1], { parlak: .3 }); U.kutu(xx, yy - 2.3, zz, .5, .4, .5, '#8a5a3c'); }
        if (!(bag > 0 && g.t * 12 % 2 < 1)) U.grup([x, y, z], { r: [(m.vy || 0) / 2600, 0, (m.vx || 0) / -1500] }, () => { U.yumusak(0, -.55, 0, .85, .62, .85, '#a9713f'); U.yumusak(0, -.26, 0, .95, .12, .95, '#7a4a2c'); for (const s of [-1, 1]) for (const t of [-1, 1]) U.cubuk([s * .38, -.25, t * .38], [s * .55, .85, t * .55], .025, '#5a3a2a'); for (let i = 0; i < Math.min(4, yolcu + 1); i++) { const a = i * 1.57 + .5, q = i ? .22 : 0; U.kure(Math.cos(a) * q, -.05, Math.sin(a) * q, .17, '#f3c6a0'); U.kure(Math.cos(a) * q, .04, Math.sin(a) * q, .16, i ? REN[(i - 1) % 5] : '#4a2a6a'); }
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; U.elips(Math.cos(a) * .72, 2.15, Math.sin(a) * .72, .62, 1.32, .62, ['#e8433f', '#fff1dc', '#f2a531'][i % 3], { parlak: .3, isik: alev * .22 }); } U.silindir(0, .88, 0, .6, .16, '#7a2f3a'); U.kure(0, 3.38, 0, .3, '#e8433f'); if (alev > .05) { U.koni(0, .5, 0, .16, .7 * alev, '#ffb030', { isik: 1 }); U.koni(0, .42, 0, .09, .45 * alev, '#fff3c0', { isik: 1 }); U.isik(0, .8, 0, '#ff9a40', 4.5 * alev); } });
        if (y > 1.3) { U.halka(x, .12, z, .7, '#fff', { isik: .8, saydam: .7 }); U.silindir(x, (y - .8) / 2, z, .025, Math.max(.05, y - .9), '#fff', { isik: 1, saydam: .25 }); }
        U.bitir(c);
      },
      ust(c) { const d = Math.max(0, ped.z - yol); rect(c, 14, 10, 250 * HUD, 36 * HUD, '#4a2a3ac0', 18 * HUD); text(c, d < 3 ? (Math.abs(X() - ped.x) < 1.9 ? 'Şimdi alçal ve kon' : ped.x > X() ? 'Biraz sağa gel' : 'Biraz sola gel') : `Yolcuya ${Math.ceil(d) * 10} metre`, 14 + 125 * HUD, 10 + 19 * HUD, 18 * HUD, '#fff'); }
    };
  }
});
