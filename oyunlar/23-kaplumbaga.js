OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'kaplumbaga', ad: 'Kaplumbağa Adası', is: 'Herkes binsin ama kimse denize düşmesin', can: 3, uc: true,
  hikaye: 'Yaşlı kaplumbağanın sırtı, denizin en huzurlu adası. Yalnız bir kusuru var: dengesi çabuk bozuluyor.',
  nasil: ['Sıradaki hayvanın ağırlığına bak, adada ona dengeli bir yer seç.', 'Ağır olanı ortaya, hafif olanı kenara koymak iyi bir fikirdir.', 'Bavullu hayvan bir sonraki turda iner ve denge değişir. Ada fazla yatarsa biri denize kayar.'],
  dokun: 'Hayvanı koymak istediğin yere dokun', tus: 'Fare: yere tıkla · Klavye: ok tuşlarıyla gez, boşlukla koy', demoSure: 3,
  demo(g, t) { if (Math.round(t * 60) % 20 === 5) { const p = g.oyun.oner(); if (p) g.oyun.koy(p); } },
  kur(g) {
    const R = 3.5, TIP = [{ a: 'Tavşan', w: 1, c: '#f4ece4' }, { a: 'Kedi', w: 2, c: '#f0a048' }, { a: 'Koyun', w: 3, c: '#ffffff' }, { a: 'Panda', w: 4, c: '#f4f4f4' }, { a: 'Fil', w: 6, c: '#8fa3b8' }];
    let hay = [], sira, eg = [0, 0], ev = [0, 0], dus = [], bek = 0; const im = { x: 0, z: 0 };
    const sec = () => { sira = TIP[Math.min(4, Math.random() * (2.2 + Math.min(3, g.skor * .16)) | 0)]; }; sec();
    const tork = l => [l.reduce((s, h) => s + h.t.w * h.x, 0), l.reduce((s, h) => s + h.t.w * h.z, 0)], sinir = () => Math.max(6, 10.5 - g.skor * .06), uygun = p => Math.hypot(p.x, p.z) < R - .35 && hay.every(h => h.gitti || Math.hypot(h.x - p.x, h.z - p.z) > .92);
    const kay = () => { let n = 0; for (; ;) { const l = hay.filter(h => !h.gitti), t = tork(l), m = Math.hypot(...t); if (m <= sinir() || !l.length) break; const d = l.sort((a, b) => b.t.w * (b.x * t[0] + b.z * t[1]) - a.t.w * (a.x * t[0] + a.z * t[1]))[0]; d.gitti = true; dus.push({ ...d, y: 0, vy: 2.5, vx: t[0] / m * 3.4, vz: t[1] / m * 3.4 }); n++; } hay = hay.filter(h => !h.gitti); if (n) { g.soyle(n > 1 ? n + ' hayvan denize kaydı' : 'Biri denize kaydı'); g.yara('Kaplumbağa iç çekti ve dalıp serinledi. Herkes yüzüyor.'); } };
    const koy = p => { if (bek || !uygun(p)) { g.ses(140, .1, 'square', 100, .05); return; } hay.push({ x: p.x, z: p.z, t: sira, y: 3, a: rnd(0, TAU), tur: 0 }); g.ses(420 - sira.w * 40, .15, 'sine', 200); g.skor++; bek = .5; };
    const hayvan = (t, k = 0) => { const b = (.42 + t.w * .055), c = t.c; const goz = (z, y, a, r = .05) => { for (const s of [-1, 1]) U.kure(s * a, y, z, r, '#1c1424', { parlak: .9 }); };
      if (t.w === 1) { U.elips(0, .28, 0, .25, .26, .3, c); U.kure(0, .58, .16, .2, c); for (const s of [-1, 1]) U.elips(s * .09, .92, .1, .06, .24, .05, '#f7cdd2', { r: [0, 0, -s * .15] }); goz(.33, .62, .08); U.kure(0, .55, .36, .035, '#f08a9a'); U.kure(0, .3, -.3, .1, '#fff'); }
      else if (t.w === 2) { U.elips(0, .34, 0, .26, .27, .36, c); U.kure(0, .7, .24, .25, c); for (const s of [-1, 1]) { U.koni(s * .15, .95, .22, .1, .2, '#d9842f'); U.silindir(s * .13, .1, .18, .06, .22, c); U.silindir(s * .13, .1, -.18, .06, .22, c); } goz(.45, .74, .1); U.kure(0, .66, .48, .04, '#f08a9a'); U.cubuk([0, .4, -.3], [.12, .85 + Math.sin(g.t * 3 + k) * .05, -.5], .05, '#d9842f'); }
      else if (t.w === 3) { for (const [x, y, z, r] of [[0, .5, 0, .38], [.22, .5, .12, .25], [-.22, .5, .1, .25], [.2, .5, -.2, .25], [-.2, .52, -.2, .25], [0, .72, -.05, .25]]) U.kure(x, y, z, r, c, { parlak: 0 }); for (const x of [-1, 1]) for (const z of [-1, 1]) U.silindir(x * .16, .1, z * .18, .06, .25, '#3a3142'); U.elips(0, .66, .42, .17, .2, .18, '#4a3d52'); goz(.57, .7, .08, .045); }
      else if (t.w === 4) { U.elips(0, .48, 0, .4, .44, .38, c); U.kure(0, 1.05, .1, .33, c); for (const s of [-1, 1]) { U.kure(s * .25, 1.33, .06, .12, '#2b2433'); U.elips(s * .13, 1.08, .38, .08, .1, .05, '#2b2433'); U.kure(s * .12, 1.1, .43, .035, '#fff'); U.elips(s * .38, .6, .12, .12, .25, .14, '#2b2433', { r: [0, 0, s * .4] }); U.kure(s * .23, .14, .2, .16, '#2b2433'); } U.kure(0, .98, .43, .05, '#2b2433'); }
      else { U.elips(0, .75, -.05, .5, .48, .6, c); for (const x of [-1, 1]) for (const z of [-1, 1]) U.silindir(x * .27, .22, z * .3, .14, .48, '#7f93a8'); U.kure(0, 1.02, .55, .36, c); for (const s of [-1, 1]) { U.elips(s * .42, 1.05, .42, .28, .32, .06, '#a9bccf', { r: [0, s * .4, 0] }); U.koni(s * .15, .72, .86, .04, .24, '#fff6e0', { r: [2.6, 0, 0] }); } let p = [0, .95, .86]; for (let i = 0; i < 5; i++) { const q = [Math.sin(g.t * 2 + k) * .02 * i, p[1] - .15, p[2] + .05 - i * .012]; U.cubuk(p, q, .095 - i * .01, c); p = q; } goz(.87, 1.12, .15); } };
    return {
      koy, oner() { if (bek) return null; const g_ = hay.find(h => h.bavul), l = hay.filter(h => h !== g_); let en = 1e9, s = null; for (let i = 0; i < 150; i++) { const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * (R - .4), p = { x: Math.cos(a) * r, z: Math.sin(a) * r }; if (!uygun(p)) continue; const y = { ...p, t: sira }, m = Math.hypot(...tork([...hay, y])), n = Math.hypot(...tork([...l, y])), k = Math.max(m, n); if (k < en) { en = k; s = p; } } return s; },
      adim(dt) {
        const t = tork(hay), h = [t[0] / sinir() * .3, t[1] / sinir() * .3]; for (const i of [0, 1]) { ev[i] += ((h[i] - eg[i]) * 26 - ev[i] * 4.2) * dt; eg[i] += ev[i] * dt; }
        for (const x of hay) { if (x.y > 0) { x.y = Math.max(0, x.y - 9 * dt); if (!x.y) { ev[0] += x.x * x.t.w * .012; ev[1] += x.z * x.t.w * .012; } } }
        for (const d of dus) { d.vy -= 12 * dt; d.y += d.vy * dt; d.x += d.vx * dt; d.z += d.vz * dt; d.a += 5 * dt; if (d.y < -2.2 && !d.su) { d.su = true; if (U.K) g.toz(...U.ekran(d.x, -.8, d.z), '#dff6ff', 26); g.ses(200, .4, 'sine', 60); } } dus = dus.filter(d => d.y > -4);
        if (bek) { if ((bek -= dt) <= 0) { bek = 0; const b = hay.find(x => x.bavul); if (b) { hay = hay.filter(x => x !== b); dus.push({ ...b, y: 0, vy: 6, vx: b.x > 0 ? 4 : -4, vz: 2, su: true }); } kay(); if (hay.length > 4) { const e = hay.filter(x => !x.bavul); pick(e.slice(0, -1)).bavul = true; } sec(); } return; }
        if (g.mode === 'key') { im.x = clamp(im.x + g.ax * 3.4 * dt, -R, R); im.z = clamp(im.z + g.ay * 3.4 * dt, -R, R); if (g.hit) koy({ ...im }); } else if (g.hit && U.K) { const p = U.isin(g.ptr.x, g.ptr.y, .15); if (p) koy({ x: p[0], z: p[2] }); }
      },
      ciz(c) {
        U.sahne({ goz: [0, 7.6, 8.6], hedef: [0, .1, .2], aci: 46, gok: ['#3f9fe0', '#cdeffa'], yer: '#2f8fa8', gunes: [.55, .9, .3], alan: 7.5, sis: [30, 90] });
        U.kutu(0, -1.6, 0, 160, .4, 160, '#1f8fb0', { parlak: .7 }); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 5.5 + (i % 7) * 1.7; U.elips(Math.cos(a) * r + Math.sin(g.t * .7 + i) * .3, -1.4, Math.sin(a) * r, .7, .03, .12, '#bfeaf4', { isik: .5 }); } U.halka(0, -1.42, 0, 4.6 + Math.sin(g.t * 2) * .12, '#d8f6fb', { isik: .4 });
        const q = Q.euler([eg[1], 0, -eg[0]]), y = Math.sin(g.t * 1.3) * .06;
        U.grup([0, y - .2, 0], { q }, () => {
          U.elips(0, -.55, 0, R + .35, .95, R + .35, '#4f8a4a', { parlak: .2 }); U.silindir(0, .1, 0, R, .16, '#e9cf98', { parlak: .05 }); U.silindir(0, .14, 0, R - .35, .14, '#8fc25a', { parlak: .05 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; U.elips(Math.cos(a) * (R + .05), -.25, Math.sin(a) * (R + .05), .55, .4, .55, i % 2 ? '#6fae5a' : '#3f7a40', { parlak: .4 }); }
          U.grup([0, -.75, R + .75], { r: [-.12 + Math.sin(g.t) * .05, 0, 0] }, () => { U.elips(0, .1, 0, .75, .62, .85, '#93c97a', { parlak: .35 }); for (const s of [-1, 1]) { U.kure(s * .42, .48, .38, .17, '#fff'); U.kure(s * .43, .5, .5, .09, '#1c1424', { parlak: .9 }); } });
          for (const x of [-1, 1]) for (const z of [-1, 1]) U.elips(x * (R + .1), -.95, z * 2.5, 1.1, .2, .6, '#93c97a', { r: [0, x * z * .5, x * Math.sin(g.t * 1.6 + z) * .2] });
          U.halka(0, .22, 0, .4, '#7ab04a');
          for (const h of hay) U.grup([h.x, .2 + h.y, h.z], { r: [0, Math.sin(h.a) * .7, 0] }, () => { hayvan(h.t, h.a); if (h.bavul) { U.yumusak(.5, .2, .2, .16, .34, .44, '#d8433a', { parlak: .5 }); U.halka(.5, .42, .2, .12, '#8a1f24', { r: [0, 0, TAU / 4] }); } });
          if (g.mode === 'key' && !bek) U.halka(im.x, .26, im.z, .45, uygun(im) ? '#ffd23f' : '#ff4f45', { isik: .8 });
        });
        for (const d of dus) U.grup([d.x, d.y, d.z], { r: [d.a * .6, d.a, 0] }, () => hayvan(d.t));
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#0f4a60e0', 21); text(c, `Sıradaki: ${sira.a}, ağırlık ${sira.w}`, 34, 32, 23, '#fff', 'left'); const m = Math.hypot(...tork(hay)) / sinir(); rect(c, 430, 20, 142, 22, '#0009', 11); rect(c, 433, 23, Math.max(16, 136 * Math.min(1, m)), 16, m > .75 ? '#ff5a4f' : m > .45 ? '#ffd23f' : '#7fe08a', 8); }
    };
  }
});
