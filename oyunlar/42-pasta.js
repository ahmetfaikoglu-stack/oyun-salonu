OYUNLAR.push({
  eklendi: '2027-01-01T07:31:20+03:00',
  id: 'pasta', ad: 'Kat Kat Pasta', is: 'Katları üst üste denk getir', tur: 'Beceri', uc: true,
  hikaye: 'Mahalledeki herkesin doğum günü aynı güne denk geldi. Tek çare, göğe kadar uzanan tek bir pasta.',
  nasil: ['Pasta katı ileri geri kayar. Tam üstüne gelince dokun.', 'Taşan kenar kesilip düşer, sonraki kat o kadar küçülür.', 'Tam denk getirirsen kat küçülmez. Üst üste üç tam isabet, pastayı yeniden genişletir.'],
  dokun: 'Dokun: katı bırak', tus: 'Fare: tıkla · Klavye: boşluk', demoSure: 7.2,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const KREM = ['#ff9fbd', '#fff0d2', '#8ed8c0', '#b98a64', '#ffd872', '#c3a2ee', '#8fc8f4', '#ff8f76']; const kat = [{ x: 0, z: 0, w: 3.2, d: 3.2, c: 1 }]; let h, yon = 1, t = 0, seri = 0, kam = 0, parca = [], hal = [], tol = rnd(-.1, .1), son = 0;
    const H = .52, yeni = () => { const u = kat[kat.length - 1], n = kat.length; yon = -yon; t = 0; h = { x: u.x, z: u.z, w: u.w, d: u.d, c: n % KREM.length, hz: Math.min(5.2, 2.3 + n * .05), ek: yon > 0 ? 'x' : 'z', yan: n % 4 < 2 ? 1 : -1 }; tol = rnd(-.13, .13); }; yeni();
    const birak = () => { const u = kat[kat.length - 1], e = h.ek, b = e === 'x' ? 'w' : 'd', f = h[e] - u[e], y = kat.length * H, p = ekr(h.x, y, h.z);
      if (Math.abs(f) >= u[b]) { parca.push({ ...h, y, vy: 0, vx: 0, r: 0 }); son = .01; h = null; g.ses(300, .5, 'sine', 90); return; }
      if (Math.abs(f) < .11) { h[e] = u[e]; seri++; if (seri > 2) { h.w = Math.min(3.2, h.w + .22); h.d = Math.min(3.2, h.d + .22); } hal.push({ y, x: h.x, z: h.z, w: Math.max(h.w, h.d), t: 0 }); g.ses(nota(seri + 3), .3, 'triangle', nota(seri + 3)); g.puan(seri > 2 ? 2 : 1, ...p, '#ffd23f'); if (seri === 3) g.soyle('Usta eli! Pasta büyüyor'); g.toz(...p, '#fff6cf', 16); }
      else { seri = 0; const k = Math.sign(f), kes = Math.abs(f), yeniB = u[b] - kes, q = { ...h, y, vy: 0, r: 0, vx: k * 1.2 }; q[b] = kes; q[e] = u[e] + k * (u[b] / 2 + kes / 2); parca.push(q); h[b] = yeniB; h[e] = u[e] + f / 2; g.puan(1, ...p); g.ses(210, .12, 'square', 120, .06); g.toz(...p, KREM[h.c], 10); }
      kat.push(h); yeni(); };
    return {
      oto() { if (h && t > .5 && Math.abs(h[h.ek] - kat[kat.length - 1][h.ek] - tol) < .09) birak(); },
      adim(dt) { t += dt; if (h) { const u = kat[kat.length - 1]; h[h.ek] = u[h.ek] + Math.cos(t * h.hz / 1.9) * 3.9 * h.yan; if (g.hit && t > .1) birak(); } else if ((son += dt) > 1.2) g.bit(`${g.skor} puanlık pasta bitti. Mahalle ikinci dilimi istiyor.`); kam = yak(kam, kat.length * H, 4, dt); for (const p of parca) { p.vy -= 13 * dt; p.y += p.vy * dt; p[p.ek] += p.vx * dt; p.r += dt * 2.4 * Math.sign(p.vx || 1); } parca = parca.filter(p => p.y > kam - 9); for (const q of hal) q.t += dt; hal = hal.filter(q => q.t < .6); },
      ciz(c) {
        const n = kat.length, gun = Math.min(1, n / 70), y0 = kam; U.sahne({ goz: U.yor(.78, .5, 11.5, [0, y0 + .3, 0]), hedef: [0, y0 - .1, 0], merkez: [0, y0, 0], aci: 42, gok: n > 45 ? ['#1b1f5e', '#8a6ad0'] : n > 22 ? ['#e07a8a', '#ffdca8'] : ['#5fb6ea', '#ffe9ee'], yildiz: Math.max(0, gun - .5) * 2, yer: '#d8a0a8', gunes: [.3, .9, .55], alan: 7, sis: [30, 80] });
        U.silindir(0, -.9, 0, 60, .2, '#f4d3c2', { parlak: .05 }); U.silindir(0, -.42, 0, 2.7, .12, '#ffffff', { parlak: .9 }); U.silindir(0, -.62, 0, .7, .4, '#ffffff', { parlak: .9 }); U.halka(0, -.36, 0, 2.72, '#f4c65a', { parlak: 1 });
        for (let i = 0; i < 9; i++) { const f = kesr(i), a = i * 2.4 + g.t * .03; Sus.bulut(Math.cos(a) * 9, Math.floor(y0 / 14) * 14 + f * 14 - 2, Math.sin(a) * 9, .9 + f, n > 45 ? '#8d7fd6' : '#ffffff'); }
        const ciz = (k, y, i, r = 0) => U.grup([k.x, y, k.z], { r: [0, 0, r] }, () => { U.yumusak(0, 0, 0, k.w, H * .96, k.d, k.c === 3 ? '#8f5d3e' : '#f0bd7c', { parlak: .08 }); U.yumusak(0, H * .34, 0, k.w + .09, H * .42, k.d + .09, KREM[k.c], { parlak: .5 }); U.kutu(0, -.06, 0, k.w + .012, .05, k.d + .012, KREM[(k.c + 4) % 8]); if (i < 14) { const m = Math.max(1, Math.round(k.w / .42)), q = Math.max(1, Math.round(k.d / .42)); for (let j = 0; j < m; j++) { const l = .1 + kesr(j + k.c * 9) * .16; U.elips(-k.w / 2 + (j + .5) * k.w / m, H * .17, k.d / 2 + .04, .09, l, .05, KREM[k.c], { parlak: .5 }); } for (let j = 0; j < q; j++) { const l = .1 + kesr(j + k.c * 5 + 4) * .16; U.elips(k.w / 2 + .04, H * .17, -k.d / 2 + (j + .5) * k.d / q, .05, l, .09, KREM[k.c], { parlak: .5 }); } } });
        for (let i = Math.max(0, n - 16); i < n; i++) ciz(kat[i], i * H, n - i); const u = kat[n - 1], uy = (n - 1) * H + H / 2; if (!h) for (let i = 0; i < 3; i++) { U.silindir(u.x + (i - 1) * .2, uy + .25, u.z, .035, .5, ['#ff7fae', '#7fd0f6', '#ffd23f'][i]); U.elips(u.x + (i - 1) * .2, uy + .58, u.z, .05, .09, .05, '#ffcf4a', { isik: 1 }); }
        if (h) { ciz(h, n * H + .02, 0); U.kutu(h.x, n * H - .02, h.z, h.w, .01, h.d, '#000000', { saydam: .12 }); } for (const p of parca) ciz(p, p.y, 20, p.r); for (const q of hal) { const s = q.t / .6; U.halka(q.x, q.y - .2, q.z, q.w * (.75 + s * .7), '#fff6c0', { isik: 1, saydam: 1 - s }); }
        U.bitir(c);
      },
      ust(c) { pano(c, `${kat.length - 1}. kat`, seri > 1 ? `${seri} tam isabet` : 'Tam üstüne!', '#8a3a56e0'); }
    };
  }
});
