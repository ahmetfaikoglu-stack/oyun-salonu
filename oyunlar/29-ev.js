OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'ev', ad: 'Yuvarlanan Ev', is: 'Kedi yürümez, ev döner', uc: true, kalici: true, kaydir: true, dugme: ['Geri al', 'Baştan al'],
  hikaye: 'Kedi o kadar tembel ki minderine yürümüyor. Sen de evi çeviriyorsun. En mantıklı çözüm bu.',
  nasil: ['Sola ya da sağa kaydır: ev o yana devrilir, içindeki her şey aşağı düşer.', 'Kediyi minderine düşür. Koliler de düşer, bazen yolu kapar, bazen basamak olur.', 'Süre yok. Üstte, bölümün en az kaç hamlede çözüldüğü yazar.'],
  dokun: 'Evi devirmek için sola ya da sağa kaydır', tus: 'Fare: sol ya da sağ yarıya tıkla · Klavye: sol ve sağ ok', demoSure: 1.6,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(9); if (k === 82) g.oyun.coz(); },
  kur(g) {
    const Y = [[0, 1], [-1, 0], [0, -1], [1, 0]]; // eve göre aşağı yönü; k her sola devrilişte 1 artar
    let N, B, duv, hed, d, gec, cz, bas_, an_ = null, ham = 0, bek = 0, kuy = [];
    const dus = (o, k) => { const [gx, gy] = Y[k], e = o.map(p => p.slice()), s = e.map((_, i) => i).sort((a, b) => (e[b][0] * gx + e[b][1] * gy) - (e[a][0] * gx + e[a][1] * gy)); let kaz = false; for (const i of s) for (; ;) { const x = e[i][0] + gx, y = e[i][1] + gy; if (x < 0 || y < 0 || x >= N || y >= N || duv.has(y * N + x) || e.some((p, j) => j !== i && p[0] === x && p[1] === y)) break; e[i] = [x, y]; if (!i && x === hed[0] && y === hed[1]) { kaz = true; break; } } return [e, kaz]; };
    const ara = (o, sin) => { const G = new Map(), ks = (o, k) => k + ':' + o[0] + ':' + o.slice(1).map(String).sort().join('/'), s = [{ o, k: 0, y: '' }]; G.set(ks(o, 0), 1); for (let i = 0; i < s.length && s.length < sin; i++) for (const [h, m] of [['l', 1], ['r', 3]]) { const c = s[i], k = (c.k + m) % 4, [e, z] = dus(c.o, k), y = c.y + h; if (z) return y; const a = ks(e, k); if (!G.has(a)) { G.set(a, 1); s.push({ o: e, k, y }); } } return null; };
    const kur = b => { B = b; N = b < 5 ? 5 : b < 16 ? 6 : 7; const ist = Math.min(13, 2 + Math.ceil(b * .45)), ks = b < 4 ? 0 : b < 12 ? 1 : 2; let en = null;
      for (let dn = 0; dn < 260 && (!en || en.y.length < ist); dn++) { duv = new Set(); const n = N * N * rnd(.14, .26) | 0; while (duv.size < n) duv.add(Math.random() * N * N | 0); const bo = () => { let x, y; do { x = Math.random() * N | 0; y = Math.random() * N | 0; } while (duv.has(y * N + x)); return [x, y]; }; const o = []; while (o.length < ks + 1) { const p = bo(); if (!o.some(q => q[0] === p[0] && q[1] === p[1])) o.push(p); } hed = [-1, -1]; const [e] = dus(o, 0); do hed = bo(); while (e.some(p => p[0] === hed[0] && p[1] === hed[1])); const y = ara(e, 2600); if (y && (!en || Math.abs(y.length - ist) < Math.abs(en.y.length - ist))) en = { duv, hed, e, y }; }
      ({ duv, hed } = en); bas_ = en.e; cz = en.y; geriBas(); };
    const geriBas = () => { d = { o: bas_.map(p => p.slice()), k: 0, a: 0 }; gec = []; ham = 0; an_ = null; bek = 0; kuy = []; };
    const devir = h => { if (h !== 'l' && h !== 'r' || bek) return; if (an_) { if (kuy.length < 2) kuy.push(h); return; } gec.push({ o: d.o, k: d.k, a: d.a }); const k = (d.k + (h === 'l' ? 1 : 3)) % 4, [e, z] = dus(d.o, k), a = d.a + (h === 'l' ? 1 : -1); an_ = { t: 0, e0: d.o, e, a0: d.a, a, k, z }; ham++; g.ses(120, .25, 'sine', 80); };
    g.skor = g.seviye(); kur(g.skor + 1);
    return {
      kur, bos: () => !an_ && !bek, dugme(i) { if (an_ || bek) return; if (i) geriBas(); else if (gec.length) { d = gec.pop(); ham--; } }, coz() { const h = cz[ham]; if (h && !an_ && !bek) devir(h); },
      adim(dt) {
        if (bek) { if ((bek += dt) > 1.4) { g.puan(1, 300, 280); kur(g.skor + 1); } return; }
        if (an_) { an_.t += dt; if (an_.t > .62) { d = { o: an_.e, k: an_.k, a: an_.a }; const z = an_.z; an_ = null; g.ses(z ? 660 : 200, z ? .4 : .08, 'triangle', z ? 990 : 120); if (z) { bek = .01; kuy = []; g.soyle(ham <= cz.length ? 'Kusursuz! En az hamle' : 'Mırrr... Minderde'); } else if (kuy.length) devir(kuy.shift()); } }
        if (g.yon) { devir(g.yon); g.yon = null; } else if (g.hit && g.mode === 'ptr') devir(g.ptr.x < 300 ? 'l' : 'r');
      },
      ciz(c) {
        const S = 5 / N, u = an_ ? Math.min(1, an_.t / .34) : 1, e = u * u * (3 - 2 * u), a = an_ ? an_.a0 + (an_.a - an_.a0) * e : d.a, f = an_ ? clamp((an_.t - .34) / .26, 0, 1) ** 2 : 1, P = i => { const p = an_ ? [0, 1].map(j => an_.e0[i][j] + (an_.e[i][j] - an_.e0[i][j]) * f) : d.o[i]; return [(p[0] - (N - 1) / 2) * S, ((N - 1) / 2 - p[1]) * S]; };
        U.sahne({ goz: [1.6, 1.5, 11], hedef: [0, -.1, 0], aci: 42, gok: ['#6fa8d8', '#fbe3c0'], yer: '#a08a6a', gunes: [.45, .7, .8], gunesRenk: '#fff0d4', alan: 7, sis: [40, 110] });
        U.kutu(0, -4.35, 0, 80, .5, 60, '#9cc46a', { parlak: .02 }); for (let i = 0; i < 8; i++) { const x = (i - 3.5) * 4.4; U.silindir(x, -3.4, -9 - i % 3, .2, 1.8, '#8a5a3c'); U.kure(x, -1.7, -9 - i % 3, 1.3, i % 2 ? '#5a9a4a' : '#79b45a', { parlak: .05 }); }
        const RB = [Math.abs(Math.sin(a * Math.PI)) * 0, Math.abs(Math.sin(a * Math.PI)) ** 1 * .9];
        U.grup([0, RB[1] * .5, 0], { r: [0, 0, a * TAU / 4] }, () => {
          U.kutu(0, 0, -S / 2 - .1, 5.3, 5.3, .2, '#f7d9b0', { parlak: .05 }); for (let i = 0; i < 5; i++) U.kutu(-2 + i, 0, -S / 2 + .005, .42, 5, .02, '#f2c998', { parlak: .02 }); for (const m of [-1, 1]) { U.yumusak(0, m * 2.68, 0, 5.75, .38, S + .5, '#c0524a', { parlak: .3 }); U.yumusak(m * 2.68, 0, 0, .38, 5.75, S + .5, '#c0524a', { parlak: .3 }); } for (const m of [-1, 1]) for (const n of [-1, 1]) U.kure(m * 2.68, n * 2.68, .2, .38, '#ffd98a', { parlak: .6 });
          for (const i of duv) { const x = (i % N - (N - 1) / 2) * S, y = ((N - 1) / 2 - (i / N | 0)) * S; U.yumusak(x, y, 0, S * .97, S * .97, S * .95, i % 3 ? '#4f8fa8' : '#5fa0b4', { parlak: .25 }); U.kutu(x, y, S * .48, S * .5, S * .08, .03, '#d9f0f4', { r: [0, 0, i % 2 ? 0 : TAU / 4] }); }
          const h = [(hed[0] - (N - 1) / 2) * S, ((N - 1) / 2 - hed[1]) * S]; U.grup([h[0], h[1], 0], { r: [0, 0, -Math.round(a) * TAU / 4] }, () => { U.elips(0, -S * .3, 0, S * .44, S * .17, S * .4, '#e8508a', { parlak: .3, isik: .2 }); U.elips(0, -S * .22, 0, S * .32, S * .12, S * .3, '#ff9ac0', { isik: .25 }); }); U.halka(h[0], h[1], S * .2, S * .46 + Math.sin(g.t * 4) * .03, '#ff9ac0', { r: [TAU / 4, 0, 0], isik: 1, saydam: .6 });
          for (let i = 1; i < d.o.length; i++) { const [x, y] = P(i); U.yumusak(x, y, 0, S * .88, S * .88, S * .85, '#d9a05a', { parlak: .1 }); U.kutu(x, y, S * .43, S * .16, S * .86, .02, '#f2e0b8'); U.kutu(x, y, S * .43, S * .86, S * .16, .02, '#f2e0b8'); }
          const [x, y] = P(0); U.grup([x, y, .05], { r: [0, 0, -a * TAU / 4 + (an_ && f > 0 && f < 1 ? Math.sin(f * 9) * .3 : 0)], s: S }, () => { const m = bek ? 1 : 0; U.elips(0, -.16, 0, .36, .27, .28, '#4a4458', { parlak: .3 }); U.kure(-.1, .12, .1, .24, '#4a4458', { parlak: .3 }); for (const e of [-1, 1]) { U.koni(-.1 + e * .14, .36, .08, .09, .2, '#4a4458'); if (m) U.elips(-.1 + e * .09, .13, .33, .05, .012, .02, '#ffe27a', { isik: .6 }); else { U.kure(-.1 + e * .09, .14, .3, .06, '#ffe27a', { isik: .5 }); U.elips(-.1 + e * .09, .14, .355, .016, .045, .015, '#1a1424'); } } U.kure(-.1, .05, .34, .028, '#ff9ab0'); U.elips(-.05, -.2, .2, .17, .15, .12, '#f4ecf4'); U.cubuk([.3, -.25, 0], [.42, .05 + Math.sin(g.t * 3) * .06, .05], .05, '#4a4458'); for (const e of [-1, 1]) U.kure(-.05 + e * .14, -.36, .18, .08, '#f4ecf4'); });
        });
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#5a2a24e0', 21); text(c, 'Bölüm ' + B, 34, 32, 24, '#fff', 'left'); text(c, `Hamle: ${ham} · En az: ${cz.length}`, 566, 32, 24, '#ffe2a0', 'right'); }
    };
  }
});
