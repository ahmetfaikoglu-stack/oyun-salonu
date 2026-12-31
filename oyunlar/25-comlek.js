OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'comlek', ad: 'Çamur Çarkı', is: 'Çark dönüyor, şekli parmağın veriyor', can: 3, uc: true, dugme: ['Fırına ver'],
  hikaye: 'Çark dönüyor, çamur yumuşak. Ustan yalnızca bir çizim bıraktı: "Bunu yap, gerisini fırın bilir."',
  nasil: ['Çamurun kenarına dokunup içeri it ya da dışarı çek. Kenar, parmağını izler.', 'Çamuru kesikli çizgiye olabildiğince yaklaştır.', 'Hazır olunca fırına ver. Yüzde 78 ve üstü geçer, yüzde 95 ve üstü 3 puandır.'],
  dokun: 'Çamurun kenarından tut, içeri it ya da dışarı çek', tus: 'Fare: basılı tutup kenarı sürükle · Klavye: yukarı ve aşağı ile yer seç, sol ve sağ ile şekil ver', demoSure: 7.6,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const n = 30, Hh = 4; let r, h, bol = 0, firin = 0, son = 0, sec_ = 15, don = 0, renk; const RENK = [['#2f8fa8', '#f4e3c3'], ['#d8574a', '#ffe0b0'], ['#5a6fc0', '#f7d0dc'], ['#3a9a6a', '#fff0c0'], ['#e0a030', '#7a2f3a']];
    const kur = () => { bol++; firin = 0; renk = pick(RENK); const a = rnd(.75, 1.05); r = Array(n).fill(0).map((_, i) => a + Math.sin(i / n * 3) * .1); const k = Math.min(3, 1 + bol * .25); let d; do { const f = [1, 2, 3].map((q, i) => [q * Math.PI, rnd(0, TAU), i < k ? rnd(.18, .42) / (i * .4 + 1) : 0]); h = r.map((_, i) => clamp(1.05 + f.reduce((s, [w, p, m]) => s + Math.sin(i / (n - 1) * w + p) * m, 0), .42, 1.75)); d = h.reduce((s, v, i) => s + Math.abs(v - r[i]), 0) / n; } while (d < .2); }; kur();
    const puan = () => clamp(100 - h.reduce((s, v, i) => s + Math.abs(v - r[i]), 0) / n * 160, 0, 100) | 0, Y = i => -1.7 + i / (n - 1) * Hh;
    const it = (i0, hr, dt, guc = 1) => { for (let i = 0; i < n; i++) { const w = Math.exp(-(((i - i0) / 1.7) ** 2)), d = clamp(hr - r[i], -2.4 * dt, 2.4 * dt) * guc; r[i] = clamp(r[i] + d * w, .32, 1.95); } don += dt; };
    return {
      oto() { if (firin) return; let e = 0, k = 0; h.forEach((v, i) => { if (Math.abs(v - r[i]) > e) { e = Math.abs(v - r[i]); k = i; } }); if (puan() > 95) { if (!g.sessiz) this.dugme(); } else it(k, h[k], 1 / 60); },
      dugme() { if (firin) return; firin = .01; son = puan(); g.ses(160, .8, 'sawtooth', 320, .06); },
      adim(dt) {
        if (firin) { const e = firin; firin += dt; if (e < 1.1 && firin >= 1.1) { if (son >= 78) { const p = son >= 95 ? 3 : son >= 87 ? 2 : 1; g.puan(p, 300, 200); g.soyle(`Yüzde ${son}, ${p === 3 ? 'usta işi!' : p === 2 ? 'çok güzel' : 'fena değil'}`); g.toz(300, 300, '#ffd23f', 26); } else { g.soyle(`Yüzde ${son}, 78 gerekiyordu`); g.yara('Ustan güldü: "Kül tablası da lazımdı."'); } } if (firin > 3) kur(); return; }
        if (g.mode === 'key') { sec_ = clamp(sec_ - g.ay * 14 * dt, 0, n - 1); if (g.ax) it(sec_, r[Math.round(sec_)] + g.ax * .5, dt, .6); }
        else if (g.ptr.down && U.K) { const K = U.K, [, y0] = U.ekran(0, Y(0), 0), [, y1] = U.ekran(0, Y(n - 1), 0), i = (g.ptr.y - y0) / (y1 - y0) * (n - 1); if (i > -2 && i < n + 1) { sec_ = clamp(i, 0, n - 1); const x1 = U.ekran(1, Y(sec_), 0)[0] - 300; it(sec_, clamp(Math.abs(g.ptr.x - 300) / x1, .32, 1.95), dt); } }
      },
      ciz(c) {
        const pis = firin > 1.1, at = firin && !pis ? firin / 1.1 : 0;
        U.sahne({ goz: [0, 1.6, 9.4], hedef: [0, .05, 0], aci: 38, gok: ['#7a4a3a', '#d9a27a'], yer: '#6a3a2a', gunes: [-.6, .8, .65], gunesRenk: '#ffe8c8', alan: 6, sis: [30, 90], ortam: .7 });
        U.kutu(0, -2.75, -2, 40, .4, 22, '#8a5a3c', { parlak: .3 }); U.kutu(0, 4, -5, 40, 18, .3, '#c98a62', { parlak: .02 }); for (let k = 0; k < 2; k++) { U.kutu(k ? 4.5 : -4.5, .9 + k * .7, -4.4, 3.4, .16, 1, '#7a4a2c'); for (let i = 0; i < 3; i++) { const x = (k ? 4.5 : -4.5) + (i - 1) * 1.05, y = .98 + k * .7, q = RENK[(i + k * 2) % 5]; U.elips(x, y + .4, -4.3, .3, .4, .3, q[0], { parlak: .8 }); U.silindir(x, y + .82, -4.3, .14, .3, q[1], { parlak: .8 }); } }
        U.silindir(0, -2.2, 0, 2.5, .3, '#5a3a2c', { parlak: .4 }); U.silindir(0, -1.92, 0, 2.3, .3, '#9aa0a8', { parlak: .8 }); U.grup([0, -1.75, 0], { r: [0, -g.t * (firin ? 1 : 7), 0] }, () => { for (let i = 0; i < 3; i++) U.elips(Math.cos(i * 2.1) * 1.9, 0, Math.sin(i * 2.1) * 1.9, .2, .03, .12, '#b5714a'); });
        const pr = [[.02, Y(0)]]; r.forEach((v, i) => pr.push([v + (firin ? 0 : Math.sin(i * 2.6 + g.t * 9) * .008), Y(i)])); const t = r[n - 1]; pr.push([t - .06, Y(n - 1) + .06], [t - .14, Y(n - 1) + .01], [Math.max(.05, r[n - 2] - .17), Y(n - 2) - .1], [Math.max(.03, r[n - 6] - .2), Y(n - 6)], [.02, Y(n - 8)]);
        U.torna(pr, 0, 0, 0, pis ? renk[0] : '#c07a50', { parlak: pis ? 1 : .55, isik: at * .4 }); if (pis) for (const i of [6, 7, 14, 21, 22]) U.halka(0, Y(i), 0, (r[i] + .012) / .98, renk[1], { parlak: .9 }); if (at) U.isik(0, 0, 3, '#ff7a30', 7 * at);
        if (!firin) { const el = r[Math.round(sec_)]; for (const s of [-1, 1]) if (g.ptr.down || g.mode === 'key') U.grup([s * (el + .2), Y(sec_), .1], { r: [0, 0, s * .2] }, () => { U.elips(s * .2, 0, 0, .26, .17, .2, '#f0b48a'); for (let k = -1; k < 3; k++) U.elips(-s * .02, k * .1 - .03, .05, .17, .055, .07, '#f0b48a'); }); }
        U.bitir(c);
        if (!pis) { c.setLineDash([11, 8]); for (const s of [-1, 1]) for (const [w, col] of [[7, '#2a0a1080'], [4, '#fff']]) line(c, h.map((v, i) => U.ekran(s * v, Y(i), 0)), col, w); c.setLineDash([]); }
        if (at) { c.globalAlpha = Math.sin(at * Math.PI) * .55; rect(c, -20, -20, 640, 640, '#ff8a30'); c.globalAlpha = 1; }
      },
      ust(c) { const p = firin ? son : puan(); bar(c, `Benzerlik %${p}`, p / 100, p >= 95 ? '#7fe08a' : p >= 78 ? '#ffd23f' : '#ff8a6a'); }
    };
  }
});
