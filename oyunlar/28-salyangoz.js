OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'salyangoz', ad: 'Küpteki Salyangoz', is: 'Altı yüzlü bir dünyayı boydan boya boya', uc: true, kalici: true, kaydir: true, dugme: ['Etrafına bak', 'İpucu', 'Geri al', 'Baştan al'],
  hikaye: 'Bu salyangoz geçtiği yeri boyar ve boyadığı yere bir daha basmaz. Dünyası da bir küp, yani yolun kenarı yok.',
  nasil: ['Bütün boş kareleri tek seferde boya. Boyanan kareye dönemezsin.', 'Kenardan yürüyünce küp döner ve yan yüze geçersin. Yolu altı yüzde birden düşün.', '"Etrafına bak" küpü elinde çevirtir, arkasını görürsün. Sıkışırsan "İpucu" seni doğru yola sokar. Her bölümün mutlaka bir çözümü var.'],
  dokun: 'Yürümek için parmağını o yöne kaydır', tus: 'Klavye: ok tuşları · Fare: gideceğin yöne tıkla', demoSure: 2.6,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(22); if (k % 7 === 0) g.oyun.coz(); },
  kur(g) {
    let N, B, acik, s, gec, cz, q = Q.bir, bek = 0, yer = null, bak = false, gor = Q.bir, ip = null; const an = (p, n) => p.join() + '|' + n.join();
    const adimla = (p, n, t) => { const y = V.ekle(p, t); if (y.every(v => v >= 0 && v < N)) return { p: y, n, t }; return { p: p.slice(), n: t, t: V.carp(n, -1) }; };
    const kom = (p, n) => { const i = n.findIndex(v => v), r = []; for (const e of [0, 1, 2]) if (e !== i) for (const m of [-1, 1]) { const t = [0, 0, 0]; t[e] = m; r.push(adimla(p, n, t)); } return r; };
    const kur = b => { B = b; N = b < 6 ? 2 : b < 30 ? 3 : 4; const L = Math.min(Math.floor(N * N * 6 * .92), b < 6 ? 4 + b * 2 : b < 30 ? 10 + b : 20 + b); let en = [];
      for (let d = 0; d < 300 && en.length < L; d++) { const n = [0, 0, 0]; n[Math.random() * 3 | 0] = pick([-1, 1]); const p = n.map(v => v ? (v > 0 ? N - 1 : 0) : Math.random() * N | 0), y = [{ p, n }], G = new Set([an(p, n)]); while (y.length < L) { const c = y[y.length - 1], k = kom(c.p, c.n).filter(o => !G.has(an(o.p, o.n))); if (!k.length) break; const say = o => kom(o.p, o.n).filter(z => !G.has(an(z.p, z.n))).length; k.sort((a, c) => say(a) - say(c) + rnd(-1.2, 1.2)); y.push(k[0]); G.add(an(k[0].p, k[0].n)); } if (y.length > en.length) en = y; }
      cz = en; acik = new Set(en.map(o => an(o.p, o.n))); bas(); q = hedefQ(); };
    const bas = () => { const { p, n } = cz[0], i = n.findIndex(v => v), F = [0, 0, 0]; F[(i + 1) % 3] = 1; s = { p, n, F, R: V.vek(F, n) }; gec = [{ ...s }]; bek = 0; yer = null; ip = null; bak = false; };
    const hedefQ = () => Q.taban(s.R, s.F, s.n), dolu = () => new Set(gec.map(o => an(o.p, o.n)));
    const yuru = k => { if (bek) return false; const t = { u: s.F, d: V.carp(s.F, -1), r: s.R, l: V.carp(s.R, -1) }[k], y = adimla(s.p, s.n, t), a = an(y.p, y.n); if (!acik.has(a) || dolu().has(a)) { g.ses(140, .08, 'square', 110, .05); return false; } let F = s.F, R = s.R; if (y.n !== s.n) { const e = V.carp(s.n, -1); if (k === 'u') F = e; if (k === 'd') F = s.n; if (k === 'r') R = e; if (k === 'l') R = s.n; } ip = null; s = { p: y.p, n: y.n, F, R, k }; gec.push({ ...s }); g.ses(300 + gec.length * 12, .08, 'sine', 380 + gec.length * 12); if (gec.length === acik.size) { bek = .01; g.soyle('Bütün küp boyandı!'); g.ses(520, .5, 'triangle', 1040); } return true; };
    g.skor = g.seviye(); kur(g.skor + 1);
    return {
      kur, bakis: () => bak, cevir(dx, dy) { gor = Q.carp(Q.carp(Q.eksen([0, 1, 0], dx * .011), Q.eksen([1, 0, 0], dy * .011)), gor); },
      dugme(i) {
        if (bek) return; if (i === 0) { bak = !bak; g.soyle(bak ? 'Küpü çevirmek için sürükle' : 'Yürümeye devam'); return; } bak = false;
        if (i === 1) { let n = 0; while (n < gec.length && an(gec[n].p, gec[n].n) === an(cz[n].p, cz[n].n)) n++; const geri = gec.length - n; gec.length = n; s = { ...gec[n - 1] }; const h = cz[n]; ip = an(h.p, h.n); for (const [k, t, ad] of [['u', s.F, 'yukarı'], ['d', V.carp(s.F, -1), 'aşağı'], ['r', s.R, 'sağa'], ['l', V.carp(s.R, -1), 'sola']]) { const y = adimla(s.p, s.n, t); if (an(y.p, y.n) === ip) g.soyle((geri ? 'Yanlış adımlar silindi, ' : 'Şimdi ') + ad); } return; }
        ip = null; if (i === 3) bas(); else if (gec.length > 1) { gec.pop(); s = { ...gec[gec.length - 1] }; } },
      coz() { const h = cz[gec.length]; if (!h || bek) return; for (const k of 'udrl') { const t = { u: s.F, d: V.carp(s.F, -1), r: s.R, l: V.carp(s.R, -1) }[k], y = adimla(s.p, s.n, t); if (an(y.p, y.n) === an(h.p, h.n)) return yuru(k); } },
      adim(dt) {
        q = Q.ara(q, hedefQ(), 1 - Math.exp(-9 * dt)); if (!bak) gor = Q.ara(gor, Q.bir, 1 - Math.exp(-7 * dt)); if (bak && g.yon && g.mode === 'key') bak = false; if (bak) return; if (bek && (bek += dt) > 1.6) { g.puan(1, 300, 280); kur(g.skor + 1); return; }
        if (g.yon) { yuru(g.yon); g.yon = null; } else if (g.hit && g.mode === 'ptr' && U.K && yer) { const e = U.ekran(...yer), dx = g.ptr.x - e[0], dy = g.ptr.y - e[1]; if (Math.hypot(dx, dy) > 24) yuru(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'r' : 'l' : dy > 0 ? 'd' : 'u'); }
      },
      ciz(c) {
        const S = 4 / N, K = (p, n, h) => V.ekle(V.carp(V.ekle(p, [(1 - N) / 2, (1 - N) / 2, (1 - N) / 2]), S), n, S / 2 + h); U.sahne({ goz: [3.1, 3.6, 9.6], hedef: [0, 0, 0], aci: 42, gok: ['#f08a9a', '#ffe2c4'], yer: '#d07a8a', gunes: [.35, .7, .75], gunesRenk: '#fff4e0', alan: 6, sis: [50, 120] });
        for (let i = 0; i < 9; i++) U.elips(((i * 7) % 19) - 9, ((i * 5) % 13) - 6 + Math.sin(g.t * .5 + i) * .3, -9 - i % 3 * 3, 1.5, .55, .8, '#fff6ec', { parlak: 0, isik: .5 });
        const G = dolu(), D = bek ? Q.eksen(V.birim([.4, 1, .1]), bek * bek * 1.3) : Q.bir; U.grup([0, 0, 0], { q: Q.carp(D, Q.carp(gor, q)) }, () => {
          U.yumusak(0, 0, 0, 4, 4, 4, '#7a4a5a', { parlak: .2 });
          for (let e = 0; e < 3; e++) for (const m of [-1, 1]) for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const n = [0, 0, 0], p = [0, 0, 0]; n[e] = m; p[e] = m > 0 ? N - 1 : 0; p[(e + 1) % 3] = a; p[(e + 2) % 3] = b; const k = an(p, n), o = K(p, n, .03), w = [S * .9, S * .9, S * .9]; w[e] = .14; const d = G.has(k); if (acik.has(k)) U.yumusak(...o, ...w, d ? '#4fc0b0' : k === ip ? '#ffd23f' : '#fff1dc', { parlak: d ? .9 : .15, isik: bek ? .3 : k === ip ? .5 + Math.sin(g.t * 7) * .4 : 0 }); else { U.yumusak(...o, ...w, '#8a5a6a', { parlak: .1 }); const u = V.carp(n, 1); U.cubuk(K(p, n, .05), K(p, n, .05 + S * .28), S * .1, '#f6e3c8'); U.elips(...K(p, n, .05 + S * .32), ...[0, 1, 2].map(i => i === e ? S * .15 : S * .27), '#e8504a', { parlak: .6 }); U.kure(...V.ekle(K(p, n, .05 + S * .43), [n[1], n[2], n[0]], S * .1), S * .05, '#fff'); } }
          const pt = gec.map(o => K(o.p, o.n, .12)); for (let i = 1; i < pt.length; i++) { const a = gec[i - 1], b = gec[i]; if (a.n.join() === b.n.join()) U.cubuk(pt[i - 1], pt[i], S * .07, '#d8fff4', { parlak: 1 }); else { const m = V.ekle(V.ekle(K(b.p, a.n, .12), b.n, S / 2 + .12), [0, 0, 0]); U.cubuk(pt[i - 1], m, S * .07, '#d8fff4', { parlak: 1 }); U.cubuk(m, pt[i], S * .07, '#d8fff4', { parlak: 1 }); } }
          const k = s.k || 'r', yon = { u: s.F, d: V.carp(s.F, -1), r: s.R, l: V.carp(s.R, -1) }[k] || s.R, il = gec.length > 1 && s.k && Math.abs(V.nok(yon, s.n)) < .5 ? yon : s.R, x = V.vek(s.n, il), qq = Q.taban(x, s.n, il), y0 = K(s.p, s.n, .1); yer = Q.don(q, y0);
          U.grup(y0, { q: [-qq[0], -qq[1], -qq[2], qq[3]], s: S * .8 }, () => { const w = Math.sin(g.t * 6) * .03; U.elips(0, .08, .05, .17, .1, .46 + w, '#ffe0a0', { parlak: .7 }); U.elips(0, .2, .4, .13, .2, .14, '#ffe0a0', { parlak: .7 }); for (const e of [-1, 1]) { U.cubuk([e * .06, .32, .42], [e * .12, .55, .5 + w], .025, '#ffe0a0'); U.kure(e * .12, .57, .5 + w, .055, '#2a1a2a', { parlak: 1 }); } U.elips(0, .34, -.06, .2, .29, .3, '#e8704a', { parlak: .8 }); for (const e of [-1, 1]) { U.halka(e * .13, .34, -.06, .2, '#ffc46a', { r: [0, 0, TAU / 4], parlak: .8 }); U.halka(e * .18, .34, -.06, .1, '#ffc46a', { r: [0, 0, TAU / 4], parlak: .8 }); } });
        });
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#5a2a3ae0', 21); text(c, 'Bölüm ' + B, 34, 32, 24, '#fff', 'left'); text(c, `Kalan kare: ${acik.size - gec.length}`, 566, 32, 24, '#ffe2a0', 'right'); }
    };
  }
});
