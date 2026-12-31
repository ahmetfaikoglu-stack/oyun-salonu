OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'domino', ad: 'Domino Bahçesi', is: 'Bir taşı it, gerisini bahçe halletsin', uc: true, kalici: true, dugme: ['İt!'],
  hikaye: 'Bahçıvan sabahları zili kendisi çalmaz. Bir domino iter, taşlar bahçeyi dolaşır, zili onlar çalar.',
  nasil: ['Bir kareye dokununca üstündeki domino yolu çeyrek tur döner.', 'Başlangıçtan zile kesintisiz bir yol kur. Yol bütün çiçeklerden geçmeli.', 'Hazır olunca "İt!" düğmesine bas. Yarıda kalırsa taşlar yeniden dikilir, istediğin kadar dene.'],
  dokun: 'Kareyi döndürmek için dokun, sonra "İt!" düğmesine bas', tus: 'Fare: kareye tıkla · Klavye: ok tuşları ve boşluk, sonra "İt!" düğmesi', demoSure: 2.7,
  demo(g, t) { if (Math.round(t * 60) === 1) { g.oyun.kur(8); g.oyun.coz(); g.oyun.dugme(); } },
  kur(g) {
    let N, kar, yol, B, akis = null, S; const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], X = i => (i - (N - 1) / 2) * S;
    const kollar = k => k.t ? [k.r % 4, (k.r + 1) % 4] : [k.r % 4, (k.r + 2) % 4];
    const kur = b => { B = b; N = b < 3 ? 3 : b < 9 ? 4 : b < 20 ? 5 : 6; S = 6.6 / N; const L = Math.min(N * N - 1, N + 1 + Math.floor(b * .7)); let d = 0;
      do { yol = [[0, Math.random() * N | 0]]; for (; ;) { const [x, y] = yol[yol.length - 1]; if (x === N - 1 && (yol.length >= L - (d >> 6) || Math.random() < .1 && yol.length > N)) break; const s = D.map(([a, c]) => [x + a, y + c]).filter(([a, c]) => a >= 0 && c >= 0 && a < N && c < N && !yol.some(p => p[0] === a && p[1] === c)); if (!s.length) break; yol.push(pick(s)); } d++; } while (yol[yol.length - 1][0] !== N - 1 || yol.length < Math.min(L - (d >> 6), N * N - 1));
      kar = Array.from({ length: N * N }, (_, i) => ({ i, t: Math.random() < .55 ? 1 : 0, r: Math.random() * 4 | 0, x: 0, y: 0, a: 0, dus: -1 }));
      const yon = (p, q) => D.findIndex(d => d[0] === q[0] - p[0] && d[1] === q[1] - p[1]); yol.forEach((p, i) => { const k = kar[p[1] * N + p[0]], a = i ? yon(p, yol[i - 1]) : 3, c = i < yol.length - 1 ? yon(p, yol[i + 1]) : 1; k.t = (a + 2) % 4 === c ? 0 : 1; k.c = k.t ? ((a + 1) % 4 === c ? a : c) : a; k.r = (k.c + 1 + Math.random() * 3 | 0) % 4; if (!k.t && Math.random() < .7) k.r = (k.c + 1) % 4; k.a = k.r; if (i && i < yol.length - 1 && i % 3 === 1 && b > 2) k.cicek = true; });
      for (const k of kar) k.a = k.r; akis = null; };
    g.skor = g.seviye(); kur(g.skor + 1);
    const it = () => { if (akis) return; const y = []; let x = 0, z = yol[0][1], g_ = 3, son = false; for (let n = 0; n < N * N * 2; n++) { const k = kar[z * N + x], o = kollar(k); if (!k || !o.includes(g_) || y.some(q => q.k === k)) break; const c = o[0] === g_ ? o[1] : o[0]; y.push({ k, g: g_, c }); if (x === N - 1 && z === yol[yol.length - 1][1] && c === 1) { son = true; break; } x += D[c][0]; z += D[c][1]; if (x < 0 || z < 0 || x >= N || z >= N) break; g_ = (c + 2) % 4; } akis = { y, t: 0, son, tam: son && kar.every(k => !k.cicek || y.some(q => q.k === k)), n: 0 }; };
    const nokta = (k, g_, c, u) => { const a = D[g_], b = D[c]; if ((g_ + 2) % 4 === c) return [a[0] * (.5 - u), a[1] * (.5 - u), Math.atan2(-a[0], -a[1])]; const f = u * TAU / 4, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], v = [m[0] - b[0] / 2 * Math.cos(f) - a[0] / 2 * Math.sin(f), m[1] - b[1] / 2 * Math.cos(f) - a[1] / 2 * Math.sin(f)], h = [b[0] * Math.sin(f) - a[0] * Math.cos(f), b[1] * Math.sin(f) - a[1] * Math.cos(f)]; return [v[0], v[1], Math.atan2(h[0], h[1])]; };
    const TS = .24;
    return {
      kur, dugme: it, coz() { yol.forEach(p => { const k = kar[p[1] * N + p[0]]; k.r = k.a = k.c; }); }, bos: () => !akis,
      adim(dt) {
        for (const k of kar) { k.a += (k.r - k.a) * (1 - Math.exp(-16 * dt)); if (U.K) [k.x, k.y] = U.ekran(X(k.i % N), .2, X(k.i / N | 0)); }
        if (akis) { akis.t += dt; const n = Math.min(akis.y.length * 4, akis.t / TS * 4 | 0); if (n > akis.n) { akis.n = n; g.ses(500 + (n % 8) * 60, .05, 'square', 400, .035); } const s = akis.y.length * TS; if (akis.t > s && !akis.bil) { akis.bil = true; if (akis.tam) { for (const f of [880, 1175, 1568]) g.ses(f, .9, 'sine'); g.soyle('Zil çaldı!'); } else g.soyle(akis.son ? 'Zil çaldı ama çiçek atlandı' : 'Yol burada kopuk'); } if (akis.t > s + 1.4) { if (akis.tam) { g.puan(1, 300, 260); kur(g.skor + 1); } else akis = null; } return; }
        const k = g.sec(kar, 300 / N * .8); if (k) { k.r++; g.ses(320, .08, 'triangle', 420); }
      },
      ciz(c) {
        U.sahne({ goz: [0, 9.2, 7], hedef: [0, 0, .25], aci: 45, gok: ['#8fd0e8', '#f3f7dc'], yer: '#7aa050', gunes: [-.55, .8, .35], gunesRenk: '#fff0cc', alan: 7, sis: [40, 100] });
        U.kutu(0, -.45, 0, 60, .4, 60, '#8cc25e', { parlak: .02 }); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = 5.4 + (i % 5) * .8, x = Math.cos(a) * r, z = Math.sin(a) * r; U.kure(x, .05, z, .4 + i % 3 * .15, i % 2 ? '#5a9a4a' : '#6bae54', { parlak: .05 }); if (i % 3 === 0) U.kure(x, .55, z, .12, '#ff9ab8'); } U.yumusak(0, -.2, 0, 7.4, .35, 7.4, '#a9713f');
        const tas = (x, z, y, a, q = 0) => U.grup([x, .06, z], { r: [0, y, 0] }, () => U.grup([0, 0, .035 * S], { r: [a, 0, 0] }, () => { const h = S * .36; U.yumusak(0, h / 2, 0, S * .2, h, S * .055, ['#e8433f', '#f2a531', '#fff4e0', '#2fa7a0'][q % 4], { parlak: .7 }); }));
        for (const k of kar) { const x = X(k.i % N), z = X(k.i / N | 0), a = akis?.y.findIndex(q => q.k === k) ?? -1, se = g.imlec === k && g.mode === 'key'; U.yumusak(x, -.04, z, S * .94, .16, S * .94, se ? '#ffe27a' : k.cicek ? '#d6e88a' : (k.i % N + (k.i / N | 0)) % 2 ? '#b6d97a' : '#c4e288', { parlak: .05 });
          if (a >= 0) { const f = akis.y[a]; for (let i = 0; i < 5; i++) { const u = (i + .5) / 5, [px, pz, y] = nokta(k, f.g, f.c, u), t = (akis.t / TS - a - u) * 5; tas(x + px * S * .94, z + pz * S * .94, y, clamp(t, 0, 1) ** 2 * 1.3, i + k.i); } }
          else U.grup([x, 0, z], { r: [0, -(k.a) * TAU / 4, 0] }, () => { for (let i = 0; i < 5; i++) { const u = (i + .5) / 5, [px, pz, y] = nokta(k, 0, k.t ? 1 : 2, u); tas(px * S * .94, pz * S * .94, y, 0, i + k.i); } });
          if (k.cicek) { const ok = a >= 0 && akis.t / TS > a + .5; for (const [m, n] of [[-.36, -.36], [.36, .36]]) { U.silindir(x + m * S, .15, z + n * S, .025, .3, '#4a8a3a'); for (let i = 0; i < 5; i++) U.kure(x + m * S + Math.cos(i * TAU / 5) * .1, .33, z + n * S + Math.sin(i * TAU / 5) * .1, .075, ok ? '#ffd23f' : '#ff7fae', { isik: ok ? .8 : .1 }); U.kure(x + m * S, .35, z + n * S, .06, '#fff3b0'); } } }
        const z0 = X(yol[0][1]), z1 = X(yol[yol.length - 1][1]), sx = 3.75, it_ = akis ? Math.min(1, akis.t * 6) : 0; U.grup([-sx - .25 + it_ * .3, .35, z0], {}, () => { U.elips(0, 0, 0, .3, .24, .2, '#f4d3b0'); U.cubuk([.1, .05, 0], [.5, .05, 0], .07, '#f4d3b0'); U.cubuk([-.2, 0, 0], [-1.6, .5, 0], .16, '#2f8fa8'); });
        const cal = akis?.bil && akis.son ? Math.sin(akis.t * 26) * .3 : 0; U.cubuk([sx + .2, 0, z1 - .5], [sx + .2, 1.5, z1 - .5], .07, '#7a4a2c'); U.cubuk([sx + .2, 0, z1 + .5], [sx + .2, 1.5, z1 + .5], .07, '#7a4a2c'); U.cubuk([sx + .2, 1.5, z1 - .6], [sx + .2, 1.5, z1 + .6], .08, '#7a4a2c'); U.grup([sx + .2, 1.42, z1], { r: [0, 0, cal] }, () => { U.elips(0, -.3, 0, .27, .3, .27, '#f2b92f', { parlak: 1 }); U.silindir(0, -.52, 0, .36, .14, '#f2b92f', { parlak: 1 }); U.kure(0, -.64, 0, .09, '#8a5a1a'); });
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#3a5a2ae0', 21); text(c, 'Bölüm ' + B, 34, 32, 24, '#fff', 'left'); const n = kar.filter(k => k.cicek).length; text(c, n ? `Uğranacak çiçekli kare: ${n}` : 'Taşları zile ulaştır', 566, 32, 23, '#ffe9a0', 'right'); }
    };
  }
});
