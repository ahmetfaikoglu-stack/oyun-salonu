OYUNLAR.push({
  id: 'ruzgar', ad: 'Rüzgâr Postası', is: "Mektuba dokunamazsın ama rüzgâr senin elinde", can: 3,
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
        rect(c, -20, -20, 640, 640, '#8ed6e8'); disc(c, 480, 90, 46, '#fff7d6');
        for (let i = 0; i < 4; i++) { const x = (i * 210 + g.t * 10) % 800 - 100, y = 70 + i * 74; c.fillStyle = '#ffffffb0'; c.beginPath(); c.arc(x, y, 24, 0, TAU); c.arc(x + 30, y - 10, 32, 0, TAU); c.arc(x + 64, y, 24, 0, TAU); c.fill(); }
        c.fillStyle = '#64b9c9'; c.beginPath(); c.moveTo(-20, 470); c.quadraticCurveTo(140, 360, 300, 450); c.quadraticCurveTo(450, 380, 620, 450); c.lineTo(620, 620); c.lineTo(-20, 620); c.fill();
        for (const [x, w, y, col] of ev) { rect(c, x, y, w, 140, '#fff1dc'); rect(c, x + w * .7, y, w * .3, 140, '#ecd3b4'); poly(c, [[x - 10, y + 4], [x + w + 10, y + 4], [x + w - 22, y - 34], [x + 22, y - 34]], col); rect(c, x + w * .62, y - 52, 16, 30, '#8b4a3a'); for (let i = 0; i < 2; i++) rect(c, x + 18 + i * w * .42, y + 26, 22, 30, '#3f7f94', 3); }
        for (const e of es) { c.globalAlpha = 1 - e.t / .9; line(c, [[e.x - e.dx * 26, e.y - e.dy * 26], [e.x + e.dx * 14 + e.dy * 5, e.y + e.dy * 14 - e.dx * 5]], '#fff', 6 - e.t * 5); } c.globalAlpha = 1;
        const k = kutu; oval(c, k.x, k.y + 34, 34, 11, '#ffffffd9'); rect(c, k.x - 4, k.y + 12, 8, 22, '#5a3a2c'); rect(c, k.x - 26, k.y - 24, 52, 38, '#d8243c', 14); rect(c, k.x + 8, k.y - 24, 18, 38, '#a81529', 12); rect(c, k.x - 18, k.y - 12, 28, 6, '#3a0a12', 3); line(c, [[k.x + 27, k.y - 2], [k.x + 27, k.y - 34], [k.x + 40, k.y - 28], [k.x + 27, k.y - 22]], '#ffd23f', 4);
        for (const q of karga) { const f = Math.sin(g.t * 11 + q.y) * 15; poly(c, [[q.x - 8, q.yy], [q.x + 8, q.yy], [q.x - q.s * 8, q.yy - 20 - f]], '#3b3550'); oval(c, q.x, q.yy, 19, 9, '#25203a'); disc(c, q.x + q.s * 17, q.yy - 5, 8, '#25203a'); poly(c, [[q.x + q.s * 23, q.yy - 8], [q.x + q.s * 35, q.yy - 3], [q.x + q.s * 23, q.yy]], '#f09a30'); disc(c, q.x + q.s * 19, q.yy - 7, 2, '#fff'); }
        c.save(); c.translate(m.x, m.y); c.rotate(m.a); rect(c, -23, -15, 46, 31, '#2a5a6a40', 3); rect(c, -23, -17, 46, 31, '#fff', 3); line(c, [[-22, -15], [0, 3], [22, -15]], '#d3b48f', 2.5); disc(c, 0, 3, 6, '#d8243c'); c.restore();
      }
    };
  }
});
