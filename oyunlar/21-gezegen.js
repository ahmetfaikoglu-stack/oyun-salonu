OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'gezegen', ad: 'Cep Gezegeni', is: 'Dünya o kadar küçük ki, ufuk iki adım ötede', can: 3, uc: true, direksiyon: true,
  hikaye: 'Bu gezegende altı ev, bir postacı ve bir sürü yuvarlanan kar topu var. Durmak yok, gezegen ayağının altında dönüyor.',
  nasil: ['Postacı hep yürür, sen yönünü seçersin.', 'Paketi, üstünden ışık yükselen eve götür. Başının üstündeki ok yolu gösterir.', 'Yuvarlanan kar toplarına çarpma. Her birkaç teslimatta bir yenisi katılır.'],
  dokun: 'Dönmek için parmağını sola ya da sağa bas', tus: 'Fare: sola ve sağa · Klavye: sol ve sağ ok', demoSure: 5,
  demo(g) { g.mode = 'ptr'; g.ptr.x = 300 + clamp(g.oyun.sapma() * 260, -280, 280); },
  kur(g) {
    const R = 5; let P = [0, 1, 0], H = [0, 0, -1], hedef, bag = 1, top_ = [], adim = 0; const ren = ['#e8433f', '#2f8fd8', '#f2a531', '#9a5fd0', '#3aa86a', '#ee7fae'];
    const ev = [[1, .3, .2], [-1, .1, .3], [.2, -.3, 1], [-.2, .3, -1], [.3, -1, -.3], [-.75, .85, .5]].map((v, i) => ({ n: V.birim(V.ekle(v, [rnd(-.2, .2), rnd(-.2, .2), rnd(-.2, .2)])), c: ren[i] }));
    const agac = []; for (let i = 0; i < 500 && agac.length < 46; i++) { const n = V.birim([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]); if (ev.every(e => V.nok(e.n, n) < .93) && agac.every(a => V.nok(a.n, n) < .985)) agac.push({ n, t: Math.random() < .55 ? 0 : Math.random() < .6 ? 1 : 2, s: rnd(.7, 1.15) }); }
    const topKoy = () => { const e = V.birim([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]); let b = V.birim(V.vek(e, [.3, .5, .8])); if (V.nok(b, P) > .5) b = V.carp(b, -1); top_.push({ e, b, a: 0, v: rnd(.32, .5) * pick([-1, 1]) }); };
    const sus = Array.from({ length: 130 }, (_, i) => ({ n: V.birim([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]), t: i < 70 ? 0 : i < 110 ? 1 : 2, c: pick(['#ffffff', '#ffd23f', '#ff9ac0', '#a8d0ff']), s: rnd(.8, 1.3) })), bul = Array.from({ length: 7 }, () => { const e = V.birim([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]); return { e, b: V.birim(V.vek(e, [.2, .9, .4])), a: rnd(0, 6), v: rnd(.05, .12) }; }); const sec = () => { let y; do y = pick(ev); while (y === hedef || V.nok(y.n, P) > .75); hedef = y; }; sec(); topKoy();
    const dik = n => { const t = Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x = V.birim(V.vek(t, n)), z = V.vek(x, n); const q = Q.taban(x, n, z); return [-q[0], -q[1], -q[2], q[3]]; };
    const yer = t => Q.don(Q.eksen(t.e, t.a), t.b), sag = () => V.vek(H, P);
    return {
      sapma() { let h = hedef.n; for (const t of top_) { const y = yer(t); if (V.nok(y, P) > .9) return V.nok(y, sag()) > 0 ? -1 : 1; } for (const e of ev) if (e !== hedef && V.nok(e.n, P) > .9 && V.nok(e.n, H) > 0) return V.nok(e.n, sag()) > 0 ? -1 : 1; return Math.atan2(V.nok(h, sag()), V.nok(h, H)); },
      adim(dt) {
        bag -= dt; adim += dt; const d = g.mode === 'key' ? g.ax : clamp((g.ptr.x - 300) / 190, -1, 1), a = -d * 2.5 * dt; H = V.birim(Q.don(Q.eksen(P, a), H));
        const w = (.5 + Math.min(.22, g.skor * .012)) * dt, e = sag(), q = Q.eksen(V.carp(e, -1), w), q2 = Q.eksen(e, w); let y = Q.don(q, P), k = q; if (V.nok(y, H) < 0) { k = q2; y = Q.don(q2, P); } P = V.birim(y); H = V.birim(Q.don(k, H));
        for (const v of ev) { const c = V.nok(v.n, P); if (c > .977) { if (v === hedef) { const s = U.K ? [300, 260] : [300, 260]; g.puan(1, ...s); g.toz(300, 280, v.c, 24); if (g.skor % 3 === 0 && top_.length < 7) { topKoy(); g.soyle('Yeni bir kar topu yuvarlandı'); } sec(); } else { const t = V.birim(V.cik(P, V.carp(v.n, c))); P = V.birim(V.ekle(V.carp(v.n, .976), t, Math.sqrt(1 - .976 ** 2))); H = V.birim(V.cik(H, V.carp(P, V.nok(H, P)))); } } }
        for (const t of top_) { t.a += t.v * dt; if (bag < 0 && V.nok(yer(t), P) > .9905) { bag = 1.8; g.toz(300, 290, '#fff', 26); g.yara('Postacı kardan adama döndü. Paketler bahara kaldı.'); } }
      },
      ciz(c) {
        U.sahne({ goz: [0, 4.6, 6.4], hedef: [0, .1, -1.5], aci: 50, gok: ['#140f3c', '#7a4aa8'], gunes: [-.6, .75, .5], gunesRenk: '#ffe3c0', yer: '#5a5a8a', sis: [60, 200], yildiz: 1, alan: 8 });
        U.kure(-9, 5.5, -22, 2.6, '#ffb070', { isik: .25 }); U.halka(-9, 5.5, -22, 4.6, '#ffe0a8', { r: [.5, 0, .35], isik: .4 }); U.kure(9.5, 8.2, -24, 1.3, '#a8e8ff', { isik: .35 }); U.kure(9.9, 8.5, -22.9, .3, '#7cc0e0', { isik: .3 });
        const e = sag(), q = Q.taban(e, P, V.carp(H, -1));
        U.grup([0, -R, 0], { q }, () => {
          U.kure(0, 0, 0, R, '#7cc46a', { parlak: .05 }); U.elips(...V.carp(V.birim([.4, .8, -.5]), .25), R * 1.002, R * .99, R * .99, '#74bd66', { parlak: .05 });
          const on = n => V.nok(n, P) > .2; for (const s of sus) if (on(s.n)) U.grup(V.carp(s.n, R - .01), { q: dik(s.n), s: s.s }, () => { if (s.t === 0) { for (let i = 0; i < 3; i++) U.koni((i - 1) * .07, .09, (i % 2) * .06, .03, .2, '#4f9a48'); } else if (s.t === 1) Sus.cicek(0, -.04, 0, 1.1, s.c); else U.elips(0, -.02, 0, .8, .05, .7, '#8fd478', { parlak: .02 }); }); for (const e of ev) for (let i = 0; i < 9; i++) { const q = i * TAU / 9, n = V.birim(V.ekle(e.n, Q.don(dik(e.n), [Math.cos(q), 0, Math.sin(q)]), .17)); if (on(n)) U.elips(...V.carp(n, R + .005), .13, .07, .13, '#f0dcb0', { parlak: .05, q: dik(n) }); } for (const b of bul) { b.n = Q.don(Q.eksen(b.e, b.a + g.t * b.v), b.b); if (on(b.n)) U.grup(V.carp(b.n, R + 2.5), { q: dik(b.n) }, () => Sus.bulut(0, 0, 0, .5)); }
          for (const a of agac) if (on(a.n)) U.grup(V.carp(a.n, R - .04), { q: dik(a.n), s: a.s }, () => { if (a.t === 0) { U.silindir(0, .15, 0, .07, .35, '#7a4a2c'); U.koni(0, .55, 0, .34, .6, '#2f8a5a'); U.koni(0, .88, 0, .25, .5, '#3a9d68'); } else if (a.t === 1) { U.silindir(0, .2, 0, .06, .45, '#8a5a3c'); U.kure(0, .62, 0, .32, '#f2a0b8', { parlak: .1 }); U.kure(.2, .5, .1, .2, '#f7b8ca', { parlak: .1 }); } else { U.yumusak(0, .1, 0, .4, .3, .34, '#9a93a8'); U.yumusak(.2, .05, .15, .22, .2, .2, '#857e95'); } });
          for (const v of ev) U.grup(V.carp(v.n, R - .05), { q: dik(v.n) }, () => { U.kutu(0, .4, 0, .85, .8, .75, '#fff4e0'); U.koni(0, 1.1, 0, .78, .7, v.c, { parlak: .4 }); U.kutu(0, .28, .39, .22, .46, .05, '#7a4a2c'); for (const s of [-.27, .27]) U.kutu(s, .5, .39, .17, .17, .04, '#ffe27a', { isik: .9 }); U.silindir(.3, 1.15, -.1, .07, .5, '#b0685a'); if (v === hedef) { U.silindir(0, 5, 0, .42, 9, v.c, { saydam: .28, isik: 1 }); U.halka(0, .06, 0, 1 + Math.sin(g.t * 5) * .08, v.c, { isik: 1 }); } });
          for (const t of top_) { const n = yer(t); U.kure(...V.carp(n, R + .38), .42, '#f4fbff', { parlak: .5 }); U.kure(...V.ekle(V.carp(n, R + .5), V.vek(t.e, n), .26), .1, '#b8d8ea'); }
        });
        const b = Math.sin(adim * 11); if (!(bag > 0 && g.t * 12 % 2 < 1)) U.grup([0, .02 + Math.abs(b) * .06, 0], { r: [0, 0, b * .05] }, () => { for (const s of [-1, 1]) U.yumusak(s * .1, .1, -b * s * .13, .13, .2, .2, '#3a2a4a'); U.yumusak(0, .4, 0, .4, .46, .3, '#2f5fc0'); U.kure(0, .78, 0, .21, '#f3c6a0'); U.silindir(0, .95, 0, .21, .12, '#2f5fc0'); U.kutu(0, .92, -.2, .34, .04, .2, '#1f3f8a'); U.yumusak(0, .45, .28, .4, .36, .28, hedef.c, { parlak: .3 }); U.kutu(0, .45, .28, .42, .06, .3, '#fff'); for (const s of [-1, 1]) U.yumusak(s * .25, .42, b * s * .1, .11, .32, .12, '#2f5fc0'); });
        const a = Math.atan2(V.nok(hedef.n, e), V.nok(hedef.n, H)), y = 1.5 + Math.sin(g.t * 4) * .06; U.grup([0, y, 0], { r: [0, -a, 0] }, () => { U.koni(0, 0, -.34, .2, .36, hedef.c, { isik: .7, r: [-TAU / 4, 0, 0] }); U.kutu(0, 0, 0, .12, .1, .4, hedef.c, { isik: .7 }); });
        U.bitir(c);
      }
    };
  }
});
