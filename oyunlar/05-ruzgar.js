OYUNLAR.push({
  id: 'ruzgar', ad: 'Rüzgâr Postası', uc: true, is: "Mektuba dokunamazsın ama rüzgâr senin elinde", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Postacı izinli, mektuplar rüzgâra emanet. Rüzgâr da sana.",
  nasil: [
    "Gökyüzüne çizdiğin her çizgi bir esintidir ve yakınındaki mektubu sürükler.",
    "Mektubu kırmızı posta kutusuna ulaştır; kutu her teslimattan sonra yer değiştirir.",
    "Yere düşen ya da kargaya kapılan mektup bir can götürür."
  ],
  dokun: "Mektubun yakınında parmağını sürükleyerek rüzgâr çiz",
  tus: "Fare ya da parmak: basılı tutup sürükle · Klavye: ok tuşlarıyla üfle", demoSure: 2.2,
  demo(g, t) { g.ptr.down = t > .8; g.ptr.x = 60 + (t - .8) * 230; g.ptr.y = 330 - Math.sin((t - .8) * 1.9) * 120; },
  kur(g) {
    let m, es = [], onceki = null, karga = [], bek = 6; const kutu = { x: 470, y: 210 };
    const yeni = () => { m = { x: 150, y: 110, vx: 20, vy: 0, a: 0 }; };
    yeni();
    const ev = [[0, 130, 470, '#d9674a'], [120, 110, 510, '#e8a04c'], [225, 130, 480, '#c9506a'], [350, 100, 515, '#e8a04c'], [445, 160, 485, '#d9674a']];
    return {
      kutu, get m() { return m; }, get karga() { return karga; },
      adim(dt) {
        const p = g.ptr;
        if (p.down) {
          if (onceki) { const dx = p.x - onceki.x, dy = p.y - onceki.y, d = Math.hypot(dx, dy); if (d > 7) { const v = Math.min(1, d / 22); es.push({ x: p.x, y: p.y, dx: dx / d * v, dy: dy / d * v, t: 0 }); onceki = { x: p.x, y: p.y }; if (es.length % 5 === 0) g.ses(300, .18, 'sine', 420, .03); } }
          else onceki = { x: p.x, y: p.y };
        } else onceki = null;
        for (const e of es) e.t += dt; es = es.filter(e => e.t < .9);
        let fx = 0, fy = 0; for (const e of es) { const d = dist(e, m); if (d < 125) { const q = (1 - d / 125) * (1 - e.t / .9); fx += e.dx * q; fy += e.dy * q; } }
        const F = Math.hypot(fx, fy), k = F > 1.6 ? 1.6 / F : 1;
        m.vx += (fx * k * 620 + g.ax * 330 - m.vx * 1.1) * dt; m.vy += (fy * k * 620 + g.ay * 330 + 72 - m.vy * 1.1) * dt;
        m.x += m.vx * dt; m.y += m.vy * dt; m.a = clamp(m.vx / 300, -.7, .7) + Math.sin(g.t * 3) * .12;
        if (m.x < 24) { m.x = 24; m.vx = Math.abs(m.vx) * .5; } if (m.x > 576) { m.x = 576; m.vx = -Math.abs(m.vx) * .5; } if (m.y < 24) { m.y = 24; m.vy = Math.abs(m.vy) * .4; }
        const dus = n => { g.toz(m.x, m.y, '#fff', 14); yeni(); es = []; g.yara(n); };
        if (m.y > 470) dus('Mektuplar çamura karıştı, aşklar yarım kaldı.');
        if (dist(m, kutu) < 40) {
          g.puan(1, kutu.x, kutu.y - 20); g.toz(kutu.x, kutu.y, '#ffd23f', 18);
          const ex = { ...kutu }; do { kutu.x = rnd(60, 540); kutu.y = rnd(110, 400); } while (dist(ex, kutu) < 220);
        }
        if ((bek -= dt) < 0) { bek = Math.max(1.7, 5 - g.skor * .2); const s = pick([-1, 1]); karga.push({ x: 300 - s * 350, y: rnd(60, 390), s, v: rnd(80, 120) + g.skor * 3 }); }
        for (const q of karga) { q.x += q.s * q.v * dt; q.yy = q.y + Math.sin(q.x / 50) * 18; if (Math.hypot(q.x - m.x, q.yy - m.y) < 32) { q.x = 9999; g.ses(500, .2, 'square', 300, .06); dus('Artık mahallenin bütün sırları kargalarda.'); } }
        karga = karga.filter(q => Math.abs(q.x - 300) < 370);
      },
      ciz(c) {
        const Y = On({ gok: ['#5cbcea', '#d4f2f6'], yer: '#d8c098', gunesRenk: '#fff0cc', guc: 1 }), X = KX;
        U.kure(X(480), Y(90), -6, .72, '#fff0a8', { isik: 1 }); for (let i = 0; i < 5; i++) { const x = (i * 190 + g.t * 10) % 820 - 110; Sus.bulut(X(x), Y(70 + i * 62), -4 - i * .3, .7 + kesr(i) * .35); } for (let i = 0; i < 7; i++) U.elips(-6 + i * 2, Y(480), -4, 1.7, 1.1 + kesr(i + 3) * 1, .8, i % 2 ? '#6fb890' : '#82c89a', { parlak: 0 });
        for (let i = 0; i < 6; i++) Sus.agac(-5 + i * 2.1, Y(505), -2, 1.1 + kesr(i) * .3, i % 2 ? '#4f9a58' : '#ffa0b8'); ev.forEach(([x, w, y, col], n) => { const W = w / 60, cx = X(x + w / 2), ty = Y(y); U.yumusak(cx, ty - 1.3, -.3, W - .05, 2.6, 1.4, ['#fff3de', '#ffe6cc', '#f4f0e0', '#fbe8d4', '#fff0e4'][n], { parlak: .05 }); for (const q of [-1, 1]) for (let r = 0; r < 3; r++) U.yumusak(cx, ty + .14 + r * .19, -.3 + q * (.78 - r * .27), W + .34 - r * .1, .13, .44, r % 2 ? karma(col, '#000000', .12) : col, { r: [q * .62, 0, 0] }); U.yumusak(cx, ty + .68, -.3, W + .1, .14, .22, karma(col, '#ffffff', .25)); U.yumusak(cx + W * .28, ty + .75, -.5, .26, .62, .26, '#a8604a'); for (let i = 0; i < 3; i++) { const f = (g.t * .35 + i / 3 + n * .2) % 1; U.kure(cx + W * .28 + f * .35, ty + 1.1 + f * .9, -.5, .07 + f * .13, '#ffffff', { saydam: .6 * (1 - f), isik: .5 }); }
          for (const q of [-1, 1]) { const wx = cx + q * W * .25; U.yumusak(wx, ty - .68, .42, .46, .6, .06, '#ffffff'); U.yumusak(wx, ty - .68, .46, .36, .5, .04, n % 2 ? '#ffe08a' : '#6ab4d0', { parlak: 1, isik: n % 2 ? .6 : 0 }); U.kutu(wx, ty - .68, .49, .03, .5, .02, '#ffffff'); for (const r of [-1, 1]) U.yumusak(wx + r * .31, ty - .68, .44, .13, .58, .05, karma(col, '#2a5a4a', .6)); U.yumusak(wx, ty - 1.05, .54, .52, .14, .2, '#9a5a3a'); for (let i = 0; i < 4; i++) U.kure(wx - .18 + i * .12, ty - .94, .58, .075, ['#ff6a8a', '#ffd23f', '#ffffff', '#ff8ab0'][i]); } });
        U.kutu(0, Y(606), 1.4, 12, .6, 1, '#c8b8a0'); const k = kutu, sal = Math.sin(g.t * 2) * .05; U.grup([X(k.x), Y(k.y) + sal, .4], {}, () => { for (const [a, b, r] of [[0, -.72, .36], [.36, -.76, .26], [-.36, -.76, .26]]) U.kure(a, b, -.1, r, '#ffffff', { isik: .35 }); U.silindir(0, -.35, 0, .07, .5, '#7a4a34'); U.grup([0, .05, 0], { r: [0, -.35, 0] }, () => { U.yumusak(0, 0, 0, .62, .48, .85, '#e02a40', { parlak: .7 }); U.silindir(0, .23, 0, .31, .85, '#e02a40', { r: [TAU / 4, 0, 0], parlak: .7 }); U.yumusak(0, .2, .44, .44, .09, .03, '#4a0a14'); U.yumusak(0, -.06, .44, .3, .16, .03, '#ffffff'); U.cubuk([.35, .1, .1], [.35, .6, .1], .03, '#ffd23f'); U.yumusak(.35, .54, .22, .04, .2, .3, '#ffd23f'); }); });
        for (const e of es) { const u = 1 - e.t / .9; U.cubuk([X(e.x - e.dx * 28), Y(e.y - e.dy * 28), .6], [X(e.x + e.dx * 16), Y(e.y + e.dy * 16), .6], .012 + u * .055, '#ffffff', { isik: .8, saydam: u * .75 }); if (e.t < .5) U.kure(X(e.x + e.dy * 14 * Math.sin(e.t * 20)), Y(e.y - e.dx * 14 * Math.sin(e.t * 20)), .7, .05 * u, '#ffffff', { isik: 1, saydam: u }); }
        for (const q of karga) U.grup([X(q.x), Y(q.yy), .5], { s: 1.1, r: [0, q.s > 0 ? -.35 : Math.PI + .35, 0] }, () => { const f = Math.sin(g.t * 11 + q.y) * .7; U.elips(0, 0, 0, .34, .17, .17, '#2c2640'); U.elips(-.38, .03, 0, .17, .05, .1, '#221c34'); U.kure(.3, .12, 0, .15, '#2c2640'); U.koni(.5, .1, 0, .06, .22, '#ffa63a', { r: [0, 0, -TAU / 4] }); for (const s of [-1, 1]) { U.kure(.36, .17, s * .1, .05, '#ffffff'); U.kure(.39, .17, s * .125, .025, '#111111'); U.elips(-.03, .1 + Math.max(0, f) * .16, s * .3, .17, .03, .3, '#443a60', { r: [s * -f, 0, 0] }); } });
        U.grup([X(m.x), Y(m.y), .9], { s: 1.15, r: [.1, Math.sin(g.t * 2) * .3, -m.a] }, () => { U.yumusak(0, 0, 0, .8, .54, .07, '#fffdf4', { isik: .12 }); for (const s of [-1, 1]) U.cubuk([s * .38, .24, .045], [0, -.04, .05], .016, '#d8b88a'); U.silindir(0, -.02, .05, .1, .05, '#e02a40', { r: [TAU / 4, 0, 0], parlak: 1 }); U.yumusak(.28, .16, .04, .14, .16, .02, '#6ab4d0'); for (const s of [-1, 1]) { const f = Math.sin(g.t * 9) * .4; U.elips(s * .52, .12, -.05, .18, .09, .03, '#ffffff', { r: [0, 0, s * (.4 + f)], isik: .25 }); } }); U.bitir(c);
      }
    };
  }
});
