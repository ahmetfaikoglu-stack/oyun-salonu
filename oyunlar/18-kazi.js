OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'kazi', ad: 'Dinozor Kazısı', uc: true, is: 'Her çukur sana bir ipucu fısıldar', can: 3,
  hikaye: 'Çölün altında tek parça bir iskelet yatıyor. Kürek az, çöl büyük, müze telefonda.',
  nasil: ['Bir kareyi kaz. Boş çıkarsa sayı, en yakın kemiğin kaç adım ötede olduğunu söyler.', 'Adım, yatay ve dikey sayılır. Kemikler hep birbirine bitişiktir.', 'Kürekler bitmeden bütün iskeleti çıkar. Süre yok, aklın yeter.'],
  dokun: 'Kazmak istediğin kareye dokun', tus: 'Fare: kareye tıkla · Klavye: ok tuşlarıyla seç, boşlukla kaz', demoSure: 1.6,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(6); if (k % 8 === 4) { const h = g.oyun.oner(); if (h) { g.ptr.x = h.x; g.ptr.y = h.y; g.hit = true; } } },
  kur(g) {
    let N, S, kare, kem, kur_, bol = 0, bitis = null; const X0 = 48, Y0 = 82;
    const uz = (a, b) => Math.abs(a.i - b.i) + Math.abs(a.j - b.j);
    const kur = B => {
      bol = B; N = B < 5 ? 6 : B < 12 ? 7 : 8; S = 504 / N; const n = Math.min(12, 4 + (B >> 1)); kare = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) kare.push({ i, j, x: X0 + (i + .5) * S, y: Y0 + (j + .5) * S, ac: 0 });
      const at = (i, j) => i >= 0 && j >= 0 && i < N && j < N ? kare[j * N + i] : null, kom = k => [at(k.i + 1, k.j), at(k.i - 1, k.j), at(k.i, k.j + 1), at(k.i, k.j - 1)].filter(Boolean);
      do { kem = [pick(kare)]; for (let d = 0; d < 60 && kem.length < n; d++) { const y = kom(kem[kem.length - 1]).filter(k => !kem.includes(k) && kom(k).filter(q => kem.includes(q)).length === 1); if (!y.length) break; kem.push(pick(y)); } } while (kem.length < n);
      kare.forEach(k => { k.d = Math.min(...kem.map(q => uz(k, q))); k.kom = kom(k); }); kur_ = n + Math.max(4, 8 - (B >> 2)) + (N - 6);
    }; kur(1);
    return {
      kur, oner() { // ipuçlarıyla çelişmeyen, kemiğe en yakın görünen kare
        if (bitis) return null; const bos = kare.filter(k => k.ac && k.d), bul = kare.filter(k => k.ac && !k.d);
        let ad = kare.filter(k => !k.ac && bos.every(b => uz(b, k) >= b.d)); if (!ad.length) return null;
        const pu = k => (bul.length ? (k.kom.some(q => bul.includes(q)) ? 50 : 0) - (k.kom.filter(q => bul.includes(q)).length > 1 ? 40 : 0) : 0) + bos.filter(b => uz(b, k) === b.d).length * 6 + (bul.length && uz(k, bul[bul.length - 1]) === 1 ? 3 : 0) - Math.hypot(k.i - N / 2 + .5, k.j - N / 2 + .5) * .5;
        return ad.sort((a, b) => pu(b) - pu(a))[0]; },
      adim(dt) {
        for (const k of kare) if (k.ac) k.ac += dt;
        if (bitis) { if ((bitis.t += dt) > 1.7) { const ok = bitis.ok; bitis = null; kur(ok ? bol + 1 : bol); } return; }
        const k = g.sec(kare, S * .72); if (!k || k.ac) return; k.ac = .001; kur_--; g.toz(k.x, k.y, '#f0cf94', 8, 90);
        if (!k.d) { g.ses(500, .15, 'triangle', 900); if (kem.every(q => q.ac)) { bitis = { t: 0, ok: true }; g.puan(1 + (kur_ > 3), k.x, k.y); g.soyle(kur_ > 3 ? 'Usta işi! İskelet tamam' : 'İskelet tamam'); return; } } else g.ses(150, .1, 'square', 90, .06);
        if (kur_ < kem.filter(q => !q.ac).length) { bitis = { t: 0, ok: false }; g.soyle('Kalan kürek yetmiyor'); g.yara('Müze, vitrine boş bir kutu koydu.'); }
      },
      ciz(c) {
        const Z = Tepe({ gok: ['#f4c88a', '#e8a05a'], yer: '#b87a40', gunes: [-.55, .8, .3], gunesRenk: '#ffeac4', guc: 1, ortam: .55 }), X = KX, b = S / 60, d = b / Math.sin(1), k_ = S / 84, yz = [];
        U.kutu(0, -.7, 0, 16, .3, 19, '#d08a48', { parlak: 0 }); for (let i = 0; i < 26; i++) U.elips((kesr(i) - .5) * 11, -.56, (kesr(i + 30) - .5) * 13, .5, .05, .2, i % 2 ? '#dc9a56' : '#c47e3e', { parlak: 0 }); U.yumusak(0, -.5, Z(334), 8.95, .5, 10.6, '#6a3c20', { parlak: 0 });
        for (const q of [-1, 1]) { for (let i = 0; i < 9; i++) U.yumusak(q * 4.55, -.2, Z(95 + i * 60), .26, .34, 1.12, i % 2 ? '#a8693a' : '#96592e', { parlak: .15 }); U.yumusak(0, -.2, Z(q < 0 ? 66 : 602), 9.2, .34, .28, '#a8693a', { parlak: .15 }); }
        for (const k of kare) { const x = X(k.x), z = Z(k.y), q = kesr(k.i * 9 + k.j), gos = k.ac || bitis && !k.d; if (!gos) { U.yumusak(x, -.08, z, b - .04, .42, d - .04, ['#f4cf88', '#ecc278', '#f8d898', '#f0c880'][q * 4 | 0], { parlak: .04 }); for (let n = 0; n < 3; n++) U.elips(x + (kesr(k.i + n * 3) - .5) * b * .6, .13, z + (kesr(k.j + n * 5) - .5) * d * .6, .16 * k_, .025, .05, '#dcae64', { parlak: 0 }); if (q > .82) U.elips(x + .2 * k_, .15, z - .2, .1, .07, .09, '#c8a888'); if (q < .07) Sus.cicek(x, .1, z, .8, '#ff8a6a'); }
          else { U.yumusak(x, -.34, z, b - .02, .1, d - .02, k.i + k.j & 1 ? '#8a5230' : '#7c4828', { parlak: 0 }); if (k.ac && k.ac < .35) for (let n = 0; n < 6; n++) U.kure(x + Math.cos(n) * k.ac * 2, k.ac * 2 - k.ac * k.ac * 5, z + Math.sin(n) * k.ac * 2, .09, '#f0cf94');
            if (!k.d) { const n = kem.indexOf(k), R = k.ac ? '#fff6e0' : '#c8a080'; for (const e of [kem[n - 1], kem[n + 1]]) if (e && (e.ac || bitis)) U.cubuk([x, -.16, z], [x + (e.i - k.i) * b / 2, -.16, z + (e.j - k.j) * d / 2], .11 * k_, R, { parlak: .4 }); U.grup([x, -.2, z], { s: k_ }, () => { if (!n) { U.elips(0, .16, -.08, .42, .28, .4, R, { parlak: .4 }); U.elips(0, .1, .3, .28, .18, .26, R, { parlak: .4 }); for (const e of [-1, 1]) { U.kure(e * .17, .32, .14, .11, '#3a1c10'); U.kure(e * .08, .2, .52, .035, '#3a1c10'); } for (let e = -2; e < 3; e++) U.koni(e * .1, .0, .55, .04, .12, '#ffffff', { r: [Math.PI, 0, 0] }); } else { U.kure(0, .1, 0, .2, R, { parlak: .4 }); for (const e of [-1, 1]) for (const f of [-1, 1]) U.kure(e * .15, .1, f * .15, .12, R, { parlak: .4 }); U.koni(0, .3, 0, .09, .2, R); } }); } else yz.push([k.d, x, -.25, z]); } if (g.imlec === k) for (const e of [-1, 1]) { U.yumusak(x + e * (b / 2 - .04), .16, z, .07, .07, d, '#ffffff', { isik: 1 }); U.yumusak(x, .16, z + e * (d / 2 - .04), b, .07, .07, '#ffffff', { isik: 1 }); } }
        for (const [x, z] of [[-4.75, 40], [4.75, 45]]) { U.elips(x, -.3, Z(z), .55, .35, .5, '#b86a34'); U.silindir(x, .25, Z(z), .14, 1, '#5aa04e'); for (const e of [-1, 1]) { U.cubuk([x, .2, Z(z)], [x + e * .3, .28, Z(z)], .08, '#5aa04e'); U.cubuk([x + e * .3, .28, Z(z)], [x + e * .3, .6, Z(z)], .08, '#5aa04e'); } U.kure(x, .8, Z(z), .09, '#ff6a9a'); } U.bitir(c); for (const [n, x, y, z] of yz) { const q = ekr(x, y, z); yaz3(c, n, q[0], q[1], 44 * k_, ['', '#ffd23f', '#ffb060', '#f0b8a0'][n] || '#d8b098'); }
        rect(c, 24, 20, 552, 42, '#5a2f18d0', 21);
      },
      ust(c) { text(c, 'Kürek: ' + kur_, 40, 40, 30, '#fff', 'left'); text(c, `Kemik: ${kem.filter(k => k.ac).length} / ${kem.length}`, 560, 40, 30, '#fff', 'right'); }
    };
  }
});
