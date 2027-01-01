OYUNLAR.push({
  eklendi: '2027-01-01T03:03:38+03:00',
  id: 'tren', ad: 'Oyuncak Tren Garı', is: 'Makaslar sende, trenler durmayı bilmiyor', can: 3, uc: true,
  hikaye: 'Halının üstünde minik bir gar kuruldu. Makinistler çok neşeli ama yol tabelası okumayı hiç öğrenmemişler.',
  nasil: ['Makasa dokununca ray yön değiştirir. Beyaz ok, trenin gideceği yolu gösterir.', 'Her treni kendi rengindeki gara yolla. Gökkuşağı treni her gara girer ve 3 puandır.', 'Arada iki gar yer değiştirir, gözünü tabelalardan ayırma.'],
  dokun: 'Yön değiştirmek için makasa dokun', tus: 'Fare: makasa tıkla · Klavye: ok tuşlarıyla seç, boşlukla çevir', demoSure: 9,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const R = ['#e8433f', '#2f8fd8', '#f2b52f', '#3aa86a'], sw = [1, 1, -1], A = -2.4, B = .9, S = 4.7; let gar = [0, 1, 2, 3], tr = [], bek = .4, say = 0, degis = false, buhar = [];
    const yum = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, Zz = (x, a, b) => a * 2.1 * yum((x - A) / 2.7) + b * 1.05 * yum((x - B) / 2.6), kare = [{ i: 0, p: [A, 0] }, { i: 1, p: [B, -2.1] }, { i: 2, p: [B, 2.1] }].map(k => ({ ...k, x: 0, y: 0 }));
    const cev = i => { sw[i] *= -1; g.ses(300, .08, 'square', 420, .06); }, hiz = () => 1.5 + Math.min(1.5, g.skor * .022), yolu = r => { const k = gar.indexOf(r); return [k < 2 ? -1 : 1, k % 2 ? 1 : -1]; };
    return {
      oto() { for (const t of tr) if (t.r < 4) { const [a, b] = yolu(t.r); if (!t.a && !tr.some(q => q !== t && !q.a && q.x > t.x)) sw[0] = a; if (t.a && !t.b && !tr.some(q => q !== t && q.a === t.a && !q.b && q.x > t.x)) sw[t.a < 0 ? 1 : 2] = b; } },
      adim(dt) {
        if (U.K) for (const k of kare) [k.x, k.y] = U.ekran(k.p[0], .2, k.p[1]); const k = g.sec(kare, 85); if (k) cev(k.i);
        if (degis && !tr.length) { degis = false; bek = 1; const i = Math.random() * 4 | 0, j = (i + 1 + Math.random() * 3 | 0) % 4;[gar[i], gar[j]] = [gar[j], gar[i]]; g.soyle('İki gar yer değiştirdi!'); }
        if ((bek -= dt) < 0 && !degis) { bek = Math.max(4.1, 6.6 - g.skor * .05) / hiz(); say++; tr.push({ x: -7.4, r: say % 9 === 0 ? 4 : Math.random() * 4 | 0, a: 0, b: 0 }); if (say % 14 === 13) degis = true; }
        for (const t of tr) { t.x += hiz() * dt; if (!t.a && t.x > A - .1) t.a = sw[0]; if (!t.b && t.x > B - .1) t.b = sw[t.a < 0 ? 1 : 2]; if (Math.random() < dt * 5) buhar.push({ p: [t.x + .2, .95, Zz(t.x, t.a, t.b)], t: 0 });
          if (t.x > S && !t.bit) { t.bit = true; const i = (t.a < 0 ? 0 : 2) + (t.b < 0 ? 0 : 1), e = U.K ? U.ekran(S, .8, Zz(S, t.a, t.b)) : [500, 300]; if (t.r === 4 || gar[i] === t.r) { g.puan(t.r === 4 ? 3 : 1, ...e); g.toz(...e, R[t.r] || '#ffd23f', 16); } else { g.soyle('Bu gar onun değildi'); g.yara('Yolcular yanlış garda indi ama hepsi yeni arkadaş edindi.'); } } }
        tr = tr.filter(t => t.x < 8.4); for (const b of buhar) b.t += dt; buhar = buhar.filter(b => b.t < 1);
      },
      ciz(c) {
        U.sahne({ goz: [1.5, 11.8, 8.8], hedef: [1.5, 0, .25], aci: 47, gok: ['#f2c48a', '#fbe8cc'], yer: '#b0805a', gunes: [-.5, .85, .45], alan: 8.5, sis: [50, 120] });
        U.kutu(0, -.35, 0, 50, .3, 50, '#c98f5f', { parlak: .2 }); for (let i = -12; i < 12; i++) U.kutu(0, -.195, i * 1.4, 50, .01, .05, '#a9713f'); U.yumusak(-.2, -.14, 0, 12, .16, 9.4, '#3f8f86', { parlak: 0 }); U.yumusak(-.2, -.1, 0, 11.3, .16, 8.7, '#57ab98', { parlak: 0 }); for (let i = 0; i < 16; i++) U.silindir(-5.1 + (i % 8) * 1.4, -.015, i < 8 ? -3.9 : 3.9, .13, .02, '#f7e2b0');
        const ray = (a, b, x0, x1) => { const n = Math.ceil((x1 - x0) / .32); for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (x1 - x0) / n, d = .16, z = Zz(x, a, b), t = Math.atan2(Zz(x + d, a, b) - Zz(x - d, a, b), 2 * d); U.grup([x, 0, z], { r: [0, -t, 0] }, () => { U.kutu(0, .01, 0, .13, .05, .62, '#8a5a3c'); for (const s of [-1, 1]) U.kutu(0, .06, s * .2, .37, .06, .06, '#dfe5ea', { parlak: .9 }); }); } };
        ray(0, 0, -7, A); for (const a of [-1, 1]) { ray(a, 0, A, B); for (const b of [-1, 1]) ray(a, b, B, S + .4); }
        for (const k of kare) { const a = k.i ? (k.i === 1 ? -1 : 1) : sw[0], b = k.i ? sw[k.i] : 0, se = g.imlec === k && g.mode === 'key'; U.silindir(k.p[0], .05, k.p[1], .62, .06, se ? '#ffd23f' : '#23485a', { isik: se ? .5 : .1 }); for (let i = 1; i < 6; i++) { const x = k.p[0] + i * .3; U.kure(x, .16, Zz(x, a, b), .1, '#fff', { isik: 1 }); } const x = k.p[0] + 1.85; U.koni(x, .16, Zz(x, a, b), .22, .42, '#fff', { r: [0, -(k.i ? b * .5 : a * .85), -TAU / 4], isik: 1 }); }
        for (let i = 0; i < 4; i++) { const z = Zz(9, i < 2 ? -1 : 1, i % 2 ? 1 : -1), r = R[gar[i]]; U.grup([S + .75, 0, z], {}, () => { U.yumusak(0, .35, -.02, .9, .7, .8, '#fff4e0'); U.koni(0, .98, 0, .78, .6, r, { parlak: .4 }); U.kutu(-.46, .3, 0, .04, .5, .42, '#4a2a2a'); U.silindir(.1, 1.4, 0, .03, .5, '#6a4a3a'); U.kutu(.1, 1.52, .17, .04, .22, .34, r, { isik: .4 }); }); }
        for (const t of tr) { const rn = i => t.r === 4 ? ['#e8433f', '#f2b52f', '#3aa86a', '#2f8fd8'][(i + (g.t * 4 | 0)) % 4] : R[t.r]; for (let i = 0; i < 3; i++) { const x = t.x - i * .74, d = .2, z = Zz(x, t.a, t.b), y = -Math.atan2(Zz(x + d, t.a, t.b) - Zz(x - d, t.a, t.b), 2 * d); if (x > S + .9) continue; U.grup([x, .1, z], { r: [0, y, 0] }, () => { for (const s of [-1, 1]) for (const q of [-.18, .18]) U.silindir(q, .1, s * .22, .1, .06, '#2a2433', { r: [TAU / 4, 0, 0] }); if (!i) { U.silindir(.08, .36, 0, .2, .5, rn(0), { r: [0, 0, TAU / 4], parlak: .7 }); U.yumusak(-.2, .43, 0, .28, .5, .46, rn(1), { parlak: .5 }); U.kutu(-.2, .7, 0, .36, .05, .54, '#2a2433'); U.silindir(.2, .62, 0, .07, .26, '#2a2433'); U.kure(.36, .36, 0, .09, '#fff3b0', { isik: 1 }); } else { U.yumusak(0, .3, 0, .62, .3, .46, rn(i), { parlak: .5 }); for (const q of [-.16, .14]) { U.kure(q, .54, 0, .13, '#f3c6a0'); U.kure(q, .61, 0, .12, i % 2 ? '#5a3a2a' : '#c0703a'); } } }); } }
        for (const b of buhar) U.kure(b.p[0] - b.t * .5, b.p[1] + b.t * .9, b.p[2], .1 + b.t * .18, '#fff', { saydam: .55 * (1 - b.t), isik: .5 }); U.bitir(c);
      }
    };
  }
});
