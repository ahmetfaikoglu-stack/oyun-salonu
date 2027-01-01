OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'esneme', ad: 'Esneme Bulaşıcıdır', uc: true, is: 'Biri esnedi, bütün mahalle uyuyacak', can: 3,
  hikaye: 'Bu gece mahallede havai fişek şenliği var ama biri esnedi. Esneme komşudan komşuya geçiyor. Demli bir çay, uykuyu açar!',
  nasil: ['Her turda bir eve çay gönder. Çay içen esnemez, esnemeyi de bulaştırmaz.', 'Sonra esneme, sokakla bağlı bütün komşulara geçer ve onlar uykuya dalar.', 'Yayılma durduğunda yeterince ev uyanıksa şenlik başlar. Süre yok, düşün.'],
  dokun: 'Çay göndereceğin eve dokun', tus: 'Fare: eve tıkla · Klavye: ok tuşlarıyla seç, boşlukla gönder', demoSure: 1.6,
  demo(g, t) { const k = Math.round(t * 60); if (k === 12 || k === 60) { const e = g.oyun.oner(); if (e) { g.ptr.x = e.x; g.ptr.y = e.y; g.hit = true; } } },
  kur(g) {
    let ev, bag, bol = 0, hedef, bekle = 0, bitis = null, ilk;
    const komsu = i => bag[i], temiz = d => d.filter(v => v !== 1).length;
    const yay = d => { const y = d.slice(); let n = 0; d.forEach((v, i) => { if (v === 1) for (const k of komsu(i)) if (d[k] === 0 && y[k] !== 1) { y[k] = 1; n++; } }); return [y, n]; };
    const tehlike = d => d.map((v, i) => i).filter(i => d[i] === 0 && komsu(i).some(k => d[k] === 1));
    const dene = (d, ac = .8) => { let s = d.slice(), ilkH = -1; for (let t = 0; t < 40; t++) { const h = tehlike(s); if (!h.length) break; let e; if (Math.random() < ac) { e = pick(h); for (let q = 0; q < 2; q++) { const a = pick(h); if (komsu(a).filter(k => s[k] === 0).length > komsu(e).filter(k => s[k] === 0).length) e = a; } } else e = pick(s.map((v, i) => i).filter(i => s[i] === 0)); if (ilkH < 0) ilkH = e; s[e] = 2; s = yay(s)[0]; } return [temiz(s), ilkH]; };
    const enIyi = (d, n) => { let b = [-1, -1]; for (let i = 0; i < n; i++) { const r = dene(d); if (r[0] > b[0]) b = r; } return b; };
    const kur = () => {
      bol++; const N = bol < 3 ? 4 : bol < 8 ? 5 : 6, a = 470 / (N - 1);
      do {
        ev = []; bag = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { ev.push({ x: 65 + x * a + rnd(-1, 1) * a * .13, y: 105 + y * a * .97 + rnd(-1, 1) * a * .1, r: Math.random() * 4 | 0 }); bag.push([]); }
        const ekle = (p, q) => { if (Math.random() < .8) { bag[p].push(q); bag[q].push(p); } };
        ev.forEach((_, i) => { if (i % N < N - 1) ekle(i, i + 1); if (i < N * (N - 1)) ekle(i, i + N); });
        ilk = ev.map(() => 0); ilk[Math.random() * ilk.length | 0] = 1; if (bol > 12) ilk[Math.random() * ilk.length | 0] = 1;
        hedef = enIyi(ilk, 160)[0];
      } while (hedef < N * N * .35 || hedef > N * N * .82);
      hedef = Math.max(3, hedef - Math.max(1, 4 - (bol >> 2))); ev.forEach((e, i) => { e.d = ilk[i]; e.t = 9; });
    }; kur();
    const durum = () => ev.map(e => e.d);
    return {
      oner: () => ev[enIyi(durum(), 120)[1]], bos: () => !bekle && !bitis,
      adim(dt) {
        for (const e of ev) e.t += dt;
        if (bitis) { if ((bitis.t += dt) > 1.3) { const ok = bitis.ok; bitis = null; if (!ok) bol--; kur(); } return; }
        if (bekle) { if ((bekle -= dt) <= 0) { bekle = 0; const [y, n] = yay(durum()); ev.forEach((e, i) => { if (e.d !== y[i]) { e.d = y[i]; e.t = 0; } }); if (n) g.ses(240, .2, 'sawtooth', 340, .05); if (!tehlike(y).length) { const s = temiz(y), ok = s >= hedef; bitis = { t: 0, ok }; if (ok) { g.puan(1, 300, 300); for (let i = 0; i < 5; i++) g.toz(rnd(80, 520), rnd(90, 420), ['#ffd23f', '#ff6f8f', '#7fe0d0', '#fff', '#ffb13d'][i], 22, 330); g.soyle(`${s} ev uyanık, şenlik başlasın!`); } else { g.soyle(`${s} ev uyanık, ${hedef} gerekiyordu`); g.yara('Bütün mahalle horluyor. Havai fişekler yarına kaldı.'); } } } return; }
        const e = g.sec(ev, 60); if (e && e.d === 0) { e.d = 2; e.t = 0; bekle = .38; g.ses(900, .12, 'sine', 1400); }
      },
      ciz(c) {
        const Z = Tepe({ gok: ['#2a3578', '#4a4f98'], yer: '#3a4a80', gunes: [-.5, .8, .45], gunesRenk: '#c8d4ff', guc: .7, ortam: .62 }, .8), X = KX, k = Math.min(1.12, 4.6 / Math.sqrt(ev.length)), yz = [];
        U.kutu(0, -.3, 0, 16, .3, 20, '#3f5f7a', { parlak: .05 }); for (let i = 0; i < 40; i++) U.elips((kesr(i) - .5) * 11, -.15, (kesr(i + 50) - .5) * 14, .5 + kesr(i + 9) * .5, .03, .4, i % 2 ? '#456a80' : '#3a5872', { parlak: 0 });
        bag.forEach((b, i) => b.forEach(j => { if (j <= i) return; const A = ev[i], B = ev[j], ax = X(A.x), az = Z(A.y + 20 * k), bx = X(B.x), bz = Z(B.y + 20 * k), u = Math.hypot(bx - ax, bz - az); U.grup([(ax + bx) / 2, -.13, (az + bz) / 2], { r: [0, -Math.atan2(bz - az, bx - ax), 0] }, () => { U.kutu(0, 0, 0, u, .06, .36, '#a8aed8', { parlak: .05 }); for (let n = 0; n < u / .3; n++) U.yumusak(-u / 2 + .15 + n * .3, .03, (n % 2 - .5) * .16, .25, .04, .15, '#c0c6ea', { parlak: .05 }); });
          if ((A.d === 1) !== (B.d === 1) && A.d !== 2 && B.d !== 2) { const [P, R] = A.d === 1 ? [[ax, az], [bx, bz]] : [[bx, bz], [ax, az]]; for (let n = 0; n < 5; n++) { const q = (n / 5 + g.t * .3) % 1; U.kure(P[0] + (R[0] - P[0]) * q, .05, P[1] + (R[1] - P[1]) * q, .075, '#ffffff', { isik: 1 }); } } }));
        let oo = 0; for (let i = 0; i < 30; i++) { const x = kesr(i * 5) * 600, y = 70 + kesr(i * 5 + 2) * 520; if (ev.every(e => Math.hypot(e.x - x, e.y + 15 - y) > 62 * k) && oo++ < 12) Sus.agac(X(x), -.15, Z(y), .5, i % 2 ? '#3f7a68' : '#356a6a'); }
        ev.forEach((e, i) => { const uyur = e.d === 1, cay = e.d === 2, z = k * (1 + Math.max(0, .25 - e.t) * .8), x = X(e.x), zz = Z(e.y + 20 * k), D = uyur ? '#5f68a8' : ['#fff1dc', '#cfeee4', '#ffd9c4', '#e8dcf8'][e.r], Ç = uyur ? '#3a4288' : ['#e0563c', '#e8883c', '#c8485a', '#3f8fa8'][e.r]; if (g.imlec === e) U.halka(x, -.02, zz, .85 * k, '#ffffff', { isik: 1 });
          U.grup([x, -.14, zz], { s: z * 1.02 }, () => { U.yumusak(0, .05, 0, 1.06, .12, .9, '#8a90b8'); U.yumusak(0, .42, 0, .92, .74, .7, D); for (const q of [-1, 1]) for (let r = 0; r < 3; r++) U.yumusak(0, .84 + r * .1, q * (.34 - r * .12), 1.1 - r * .04, .1, .26, r % 2 ? karma(Ç, '#000000', .12) : Ç, { r: [q * .7, 0, 0] }); U.yumusak(0, 1.12, 0, 1.06, .1, .14, karma(Ç, '#ffffff', .25)); U.yumusak(.3, 1.16, -.1, .15, .34, .15, '#a8705a');
            U.yumusak(0, .42, .35, .6, .58, .04, uyur ? '#2a3068' : '#ffdf90', { isik: uyur ? 0 : .75 }); U.yumusak(0, .1, .42, .7, .08, .16, '#8a5a3a'); const ten = '#f6c8a2', n = Math.sin(g.t * 3 + i) * .015; U.kure(0, .4 + n, .42, .23, ten); U.elips(0, .52 + n, .37, .245, .17, .22, e.r % 2 ? '#5a3320' : '#c9502f');
            if (uyur) { for (const q of [-1, 1]) U.elips(q * .09, .42 + n, .63, .05, .012, .02, '#3a1a1a'); U.elips(0, .29 + n, .62, .06, .035 + Math.abs(Math.sin(g.t * 2 + i)) * .045, .03, '#6a1420'); } else { for (const q of [-1, 1]) { U.kure(q * .085, .42 + n, .625, .042, '#ffffff'); U.kure(q * .085, .42 + n, .655, .026, '#2a1010'); } U.elips(0, .3 + n, .63, .05, .018, .02, '#a8403a'); }
            if (cay) { U.silindir(.3, .04, .68, .2, .03, '#ffffff', { parlak: 1 }); U.silindir(.3, .2, .68, .1, .28, '#d8481a', { isik: .35, parlak: 1 }); U.halka(.3, .35, .68, .11, '#ffffff', { parlak: 1 }); for (let q = 0; q < 2; q++) { const f = (g.t * .6 + q / 2 + i * .3) % 1; U.kure(.3 + Math.sin(g.t * 3 + q) * .04, .45 + f * .5, .68, .04 + f * .05, '#ffffff', { saydam: .6 * (1 - f), isik: .6 }); } } if (!uyur) { const f = (g.t * .3 + i * .17) % 1; U.kure(.3 + f * .15, 1.4 + f * .5, -.1, .05 + f * .08, '#dfe4ff', { saydam: .5 * (1 - f) }); } }); if (uyur) yz.push([x + .42 * k, .95 * k, zz, i]); });
        U.bitir(c); c.save(); c.globalCompositeOperation = 'lighter'; for (const e of ev) if (e.d !== 1) isikla(c, e.x, e.y + 8, 62 * k, e.d === 2 ? '#ffb060' : '#ffd070', e.d === 2 ? .38 : .2); c.restore(); for (const [x, y, z, i] of yz) { const q = ekr(x, y, z); for (let n = 0; n < 2; n++) { const f = (g.t * .5 + n / 2 + i * .13) % 1; c.globalAlpha = Math.min(1, 2.2 * (1 - f)); yaz3(c, 'z', q[0] + f * 16, q[1] - f * 26, (17 + f * 15) * k, '#fff'); } } c.globalAlpha = 1;
      },
      ust(c) { const s = ev.filter(e => e.d !== 1).length; rect(c, 14, 10, 572, 42, '#232a55e8', 21); text(c, `Uyanık: ${s}`, 34, 32, 24, '#fff', 'left'); text(c, `En az ${hedef} ev uyanık kalmalı`, 566, 32, 24, '#ffd98a', 'right'); }
    };
  }
});
