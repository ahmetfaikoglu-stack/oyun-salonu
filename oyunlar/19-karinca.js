OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'karinca', ad: 'Karınca Yolu', uc: true, is: 'Sen çizersin, koloni sorgulamadan yürür', can: 3,
  hikaye: 'Karıncalar yalnızca kokuyu izler. Koku da senin parmağının ucunda, şeker sofranın öbür ucunda.',
  nasil: ['Yuvadan başlayıp şekere kadar tek seferde bir yol çiz. Koku sınırlı, uzun yol yetmez.', 'Reçel lekesine giren karınca yapışır, devriye gezen örümcek yakaladığını kapar.', 'Altı karıncadan en az dördü şekere varmalı. Altısı da varırsa 2 puan.'],
  dokun: 'Yuvadan şekere parmağınla yol çiz', tus: 'Fare: basılı tutup çiz · Klavye: ok tuşlarıyla çiz, boşlukla sil', demoSure: 4.6,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const Y = { x: 60, y: 540 }, H = { x: 530, y: 80 }; let bol = 0, leke, orum, yol = [], kal, top_, kar = null, say = 0, ciz_ = false, kisa = [], bekle = 0;
    const uzun = p => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
    const ara = () => { // en kısa güvenli yol (20 birimlik ızgara)
      const G = 30, id = (x, y) => y * G + x, uy = Array(G * G).fill(1e9), on = Array(G * G).fill(-1), gir = i => { const p = { x: i % G * 20 + 10, y: (i / G | 0) * 20 + 10 }; return p.x > 20 && p.x < 580 && p.y > 40 && p.y < 580 && leke.every(l => dist(l, p) > l.r + 15); }; const b = id(2, 26), h = id(26, 3), acik = [b]; uy[b] = 0;
      while (acik.length) { let m = 0; for (let i = 1; i < acik.length; i++) if (uy[acik[i]] < uy[acik[m]]) m = i; const k = acik.splice(m, 1)[0]; if (k === h) break; for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) { const x = k % G + dx, y = (k / G | 0) + dy, n = id(x, y); if (!dx && !dy || x < 0 || y < 0 || x >= G || y >= G || !gir(n)) continue; const u = uy[k] + 20 * Math.hypot(dx, dy); if (u < uy[n] - .01) { uy[n] = u; on[n] = k; if (!acik.includes(n)) acik.push(n); } } }
      if (uy[h] > 1e8) return null; const p = [[H.x, H.y]]; for (let k = h; k !== -1; k = on[k]) p.push([k % G * 20 + 10, (k / G | 0) * 20 + 10]); p.push([Y.x, Y.y]); return p.reverse(); };
    const kur = () => {
      bol++; do { leke = []; const n = Math.min(13, 4 + bol); for (let d = 0; d < 300 && leke.length < n; d++) { const l = { x: rnd(60, 540), y: rnd(80, 540), r: rnd(32, 58) }; if (dist(l, Y) > l.r + 60 && dist(l, H) > l.r + 60 && leke.every(k => dist(k, l) > k.r + l.r + 30)) leke.push(l); } kisa = ara(); } while (!kisa || bol > 1 && uzun(kisa) < 690);
      orum = Array.from({ length: Math.min(3, Math.max(0, bol - 2) / 2 | 0) }, (_, i) => { const m = kisa[Math.floor(kisa.length * (.35 + i * .18))], a = rnd(0, TAU); return { mx: m[0], my: m[1], a, f: rnd(0, 6), w: rnd(.8, 1.3), x: 0, y: 0 }; });
      top_ = uzun(kisa) * Math.max(1.16, 1.5 - bol * .035); sil();
    };
    const sil = () => { yol = []; kal = top_; kar = null; ciz_ = false; }; kur();
    const uzat = (x, y) => { const s = yol[yol.length - 1], d = Math.hypot(x - s[0], y - s[1]); if (d < 5 || kal <= 0) return; const k = Math.min(1, kal / d); yol.push([s[0] + (x - s[0]) * k, s[1] + (y - s[1]) * k]); kal -= d * k; if (kal <= 0) { kal = 0; g.soyle('Koku bitti'); } if (Math.hypot(yol[yol.length - 1][0] - H.x, yol[yol.length - 1][1] - H.y) < 34) yola(); };
    const yola = () => { yol.push([H.x, H.y]); ciz_ = false; say = 0; kar = Array.from({ length: 6 }, (_, i) => ({ u: -i * 34, x: Y.x, y: Y.y, d: 0 })); g.ses(600, .2, 'triangle', 1000); };
    const nokta = u => { for (let i = 1; i < yol.length; i++) { const d = Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]); if (u <= d) { const k = d ? u / d : 0; return [yol[i - 1][0] + (yol[i][0] - yol[i - 1][0]) * k, yol[i - 1][1] + (yol[i][1] - yol[i - 1][1]) * k, Math.atan2(yol[i][1] - yol[i - 1][1], yol[i][0] - yol[i - 1][0])]; } u -= d; } return null; };
    return {
      oto() { if (!kar && !bekle) { yol = [[Y.x, Y.y]]; kal = top_; for (const [x, y] of kisa.slice(1)) if (!kar) uzat(x, y); } },
      adim(dt) {
        for (const o of orum) { o.f += dt * o.w; const q = Math.sin(o.f) * 85; o.x = o.mx + Math.cos(o.a) * q; o.y = o.my + Math.sin(o.a) * q; }
        if (bekle) { if ((bekle -= dt) <= 0) { bekle = 0; if (say >= 4) kur(); else sil(); } return; }
        if (kar) {
          for (const k of kar) { if (k.d) continue; k.u += 150 * dt; if (k.u < 0) continue; const p = nokta(k.u); if (!p) { k.d = 2; say++; g.ses(700 + say * 80, .1, 'sine'); continue; } [k.x, k.y, k.a] = p; if (leke.some(l => dist(l, k) < l.r + 2) || orum.some(o => dist(o, k) < 25)) { k.d = 1; g.toz(k.x, k.y, '#3a1c22', 8); g.ses(200, .12, 'square', 90, .06); } }
          if (kar.every(k => k.d)) { bekle = 1; if (say >= 4) { g.puan(say === 6 ? 2 : 1, H.x - 20, H.y + 40); g.soyle(say === 6 ? 'Koloni eksiksiz vardı' : say + ' karınca vardı'); } else { g.soyle(`Yalnızca ${say} karınca vardı`); g.yara('Kraliçe bu haritayı hiç beğenmedi.'); } } return;
        }
        if (g.mode === 'key') { if (g.hit) sil(); if (g.ax || g.ay) { if (!yol.length) yol = [[Y.x, Y.y]]; const s = yol[yol.length - 1], k = this.kx = this.kx && Math.hypot(this.kx[0] - s[0], this.kx[1] - s[1]) < 12 ? this.kx : [...s]; const m = Math.hypot(g.ax, g.ay); k[0] = clamp(k[0] + g.ax / m * 190 * dt, 12, 588); k[1] = clamp(k[1] + g.ay / m * 190 * dt, 12, 588); uzat(k[0], k[1]); } return; }
        if (g.ptr.down) { if (!ciz_ && g.hit) { const s = yol[yol.length - 1]; if (Math.hypot(g.ptr.x - Y.x, g.ptr.y - Y.y) < 75) { sil(); yol = [[Y.x, Y.y]]; ciz_ = true; } else if (s && Math.hypot(g.ptr.x - s[0], g.ptr.y - s[1]) < 60) ciz_ = true; else g.soyle('Yuvadan başla'); } if (ciz_) uzat(clamp(g.ptr.x, 8, 592), clamp(g.ptr.y, 8, 592)); } else ciz_ = false;
      },
      ciz(c) {
        const Z = Tepe({ gok: ['#fff0e0', '#ffe0d0'], yer: '#c8a8a0', gunes: [-.5, .85, .3], gunesRenk: '#fff4e0', guc: .82, ortam: .55 }), X = KX;
        U.kutu(0, -.25, 0, 14, .2, 17, '#f0e2da', { parlak: 0 }); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const q = (i % 2) + (j % 2); U.yumusak(X(i * 75), -.13, Z(j * 75), 1.24, .12, 1.47, ['#fff6ee', '#f2a0a4', '#dc5a66'][q], { parlak: 0 }); }
        for (const l of leke) { const r = l.r / 60, o = { parlak: 1 }; U.elips(X(l.x), -.04, Z(l.y), r * .98, .12, r * 1.14, '#8a1440', o); for (let i = 0; i < 9; i++) { const e = i * TAU / 9 + l.x, w = .2 + kesr(i + l.y) * .14; U.elips(X(l.x) + Math.cos(e) * r * .76, -.03, Z(l.y) + Math.sin(e) * r * .9, r * w * 1.25, .12, r * w * 1.4, i % 2 ? '#981a48' : '#8a1440', o); } for (let i = 0; i < 3; i++) { const e = i * 2.2 + l.y; U.elips(X(l.x) + Math.cos(e) * r * .42, .06, Z(l.y) + Math.sin(e) * r * .45, r * .2, .12, r * .22, '#b8285a', o); } U.elips(X(l.x) - r * .3, .08, Z(l.y) - r * .45, r * .2, .02, r * .08, '#ffd0e0', { isik: .6, r: [0, .5, 0] }); }
        if (yol.length > 1) for (let i = 1; i < yol.length; i++) { const A = yol[i - 1], K = yol[i]; U.cubuk([X(A[0]), -.04, Z(A[1])], [X(K[0]), -.04, Z(K[1])], .1, '#ffb52e', { isik: .25 }); if (i % 3 === 0) U.kure(X(K[0]), .05, Z(K[1]), .05 + .025 * Math.sin(g.t * 6 - i * .5), '#fff4c0', { isik: .9 }); }
        const yx = X(Y.x), y_ = Z(Y.y); U.elips(yx, -.08, y_ + .1, .8, .34, .7, '#a8703c', { parlak: 0 }); for (let i = 0; i < 22; i++) { const e = i * 2.4, r = .45 + kesr(i) * .5; U.kure(yx + Math.cos(e) * r, .2 - r * .3, y_ + .1 + Math.sin(e) * r * .9, .07 + kesr(i + 7) * .07, ['#c98d55', '#b87a44', '#96602e'][i % 3], { parlak: 0 }); } U.elips(yx, .22, y_, .26, .07, .22, '#2a120a', { parlak: 0 });
        U.grup([X(H.x), 0, Z(H.y)], { r: [0, .6, 0] }, () => { const o = { parlak: .8, isik: .1 }; U.yumusak(0, .28, 0, .62, .6, .62, '#ffffff', o); U.grup([-.52, .18, .3], { r: [0, .5, 0] }, () => U.yumusak(0, 0, 0, .4, .38, .4, '#f2f8ff', o)); for (let i = 0; i < 12; i++) U.kutu((kesr(i) - .5) * 1.6, .0, .3 + (kesr(i + 5) - .3) * .9, .07, .07, .07, '#ffffff', o); });
        for (const o of orum) { for (let i = -6; i < 7; i++) U.elips(X(o.mx + Math.cos(o.a) * i * 14), -.055, Z(o.my + Math.sin(o.a) * i * 14), .045, .012, .045, '#5a4a6a'); U.grup([X(o.x), .28, Z(o.y)], { s: 1.05 }, () => { for (let i = 0; i < 8; i++) { const e = i < 4 ? -1 : 1, n = i % 4, w = Math.sin(g.t * 12 + i * 2) * .06, z = -.28 + n * .2; U.cubuk([e * .12, 0, z * .4], [e * .38, .22 + w, z], .035, '#3a3050'); U.cubuk([e * .38, .22 + w, z], [e * .56, -.28, z * 1.5 + w], .028, '#3a3050'); } U.elips(0, .06, -.2, .27, .24, .29, '#3a3050', { parlak: .5 }); for (let i = 0; i < 3; i++) U.kure((i - 1) * .1, .27, -.2 + (i % 2) * .1, .05, '#ff6a7a'); U.kure(0, .05, .14, .18, '#4a3e66', { parlak: .5 }); Sus.goz(0, .14, .26, .075, .08, 0, -.6); }); }
        if (kar) for (const k of kar) if (!k.d && k.u >= 0) U.grup([X(k.x), .12, Z(k.y)], { s: 1.1, r: [0, -(k.a || 0), 0] }, () => { const o = { parlak: .8 }; for (const x of [-.06, .02, .11]) for (const e of [-1, 1]) { const w = Math.sin(g.t * 26 + x * 60 + e) * .06; U.cubuk([x, 0, e * .04], [x + w, .03, e * .14], .016, '#4a1c22'); U.cubuk([x + w, .03, e * .14], [x + w * 1.6, -.13, e * .22], .014, '#4a1c22'); } U.elips(-.17, .03, 0, .15, .11, .11, '#8a3038', o); U.kure(.02, .01, 0, .08, '#6a2228', o); U.kure(.17, .05, 0, .1, '#8a3038', o); for (const e of [-1, 1]) { U.kure(.22, .1, e * .055, .035, '#ffffff'); U.kure(.25, .11, e * .06, .018, '#111111'); U.cubuk([.2, .12, e * .04], [.34, .26, e * .1], .012, '#4a1c22'); } }); U.bitir(c);
      },
      ust(c) { bar(c, 'Koku', kal / top_, kal / top_ < .2 ? '#ff5a4f' : '#f2b53a'); }
    };
  }
});
