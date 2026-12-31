OYUNLAR.push({
  id: 'kok', ad: 'Kök Sal', is: "Yukarıda bir fidan, aşağıda susuz bir kök",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Yukarıda minicik bir fidan suyunu bekliyor. Aşağısı karanlık, taşlı ve derin.",
  nasil: [
    "Kök hiç durmadan uzar, sen yalnızca yönünü seçersin.",
    "Su sürekli azalır. Damlalara uğramayı ihmal etme.",
    "Taşa çarparsan ya da susuz kalırsan oyun biter. Skorun, indiğin derinliktir."
  ],
  dokun: "Parmağını sola ya da sağa götür, kök o yana kıvrılsın",
  tus: "Fare ya da parmak: kök o yöne kıvrılır · Klavye: sol ve sağ ok", demoSure: 5,
  demo(g) { g.oyun.pilot(); },
  kur(g) {
    const iz = [[300, 60]]; const u = { x: 300, y: 70 }; let a = TAU / 4, su = 1, cam = 0, uretilen = 260; const tas = [], damla = [];
    const uret = () => { while (uretilen < u.y + 900) {
      const z = Math.min(1, uretilen / 5000), n = Math.random() < .3 + z * .5 ? 2 : 1, x0 = rnd(50, 550);
      for (let i = 0; i < n; i++) tas.push({ x: (x0 + i * rnd(230, 320) - 30) % 540 + 30, y: uretilen + rnd(-20, 20), r: rnd(24, 40 + z * 16), s: Array.from({ length: 8 }, () => rnd(.86, 1.06)) });
      if (Math.random() < .62 - z * .15) for (let k = 0; k < 20; k++) { const d = { x: rnd(50, 550), y: uretilen + rnd(30, 70) }; if (tas.every(t => dist(t, d) > t.r + 24)) { damla.push(d); break; } }
      uretilen += 118 - z * 22; } };
    uret();
    return {
      pilot() { let en = -1e9, x = 300; for (let i = 30; i < 580; i += 25) { let s = -Math.abs(i - u.x) * .3; for (const t of tas) if (t.y > u.y - 20 && t.y < u.y + 170 && Math.abs(t.x - i) < t.r + 34) s -= 300; for (const d of damla) if (d.y > u.y && d.y < u.y + 220) s += Math.max(0, 60 - Math.abs(d.x - i)); if (s > en) { en = s; x = i; } } g.mode = 'ptr'; g.ptr.x = x; g.ptr.y = u.y - cam + 90; },
      adim(dt) {
        const hiz = 100 + Math.min(110, u.y / 60);
        if (g.mode === 'key') a = clamp(a - g.ax * 3 * dt, .25, Math.PI - .25);
        else a += clamp(angDiff(clamp(Math.atan2(Math.max(20, g.ptr.y + cam - u.y), g.ptr.x - u.x), .25, Math.PI - .25), a), -3.4 * dt, 3.4 * dt);
        u.x += Math.cos(a) * hiz * dt; u.y += Math.sin(a) * hiz * dt; u.x = clamp(u.x, 14, 586);
        const s = iz[iz.length - 1]; if (Math.hypot(u.x - s[0], u.y - s[1]) > 9) iz.push([u.x, u.y]);
        cam += (Math.max(0, u.y - 210) - cam) * Math.min(1, 6 * dt); uret();
        su -= dt * (.075 + Math.min(.05, u.y / 120000)); g.skor = Math.floor((u.y - 70) / 20);
        for (let i = damla.length; i--;) { const d = damla[i]; if (dist(d, u) < 30) { su = Math.min(1, su + .28); g.toz(d.x, d.y - cam, '#7fdcff'); g.ses(700, .14, 'sine', 1200); damla.splice(i, 1); } else if (d.y < cam - 60) damla.splice(i, 1); }
        for (let i = tas.length; i--;) { const t = tas[i]; if (dist(t, u) < t.r * .95 + 6) { g.toz(u.x, u.y - cam, '#f2dcae', 20); g.bit('Taş inatçı çıktı. Fidan yine de ' + g.skor + ' cm derine tutundu.'); } if (t.y < cam - 80) tas.splice(i, 1); }
        if (su <= 0) g.bit('Kök ' + g.skor + ' cm derinde susuz kaldı.');
      },
      ciz(c) {
        c.translate(0, -cam); const ren = ['#6b3f26', '#7d3b22', '#6a2f2a', '#54283a'];
        for (let i = Math.floor(cam / 400); i * 400 < cam + 640; i++) { c.fillStyle = ren[i % 4]; c.beginPath(); c.moveTo(-20, i * 400 + 40); for (let x = 0; x <= 640; x += 80) c.lineTo(x, i * 400 + 40 + Math.sin(x / 70 + i * 2) * 14); c.lineTo(620, i * 400 + 480); c.lineTo(-20, i * 400 + 480); c.fill(); }
        for (let i = Math.floor(cam / 40); i < cam / 40 + 17; i++) oval(c, (i * 173) % 600, i * 40 + 90, 6, 3, '#ffffff1c', i);
        if (cam < 90) {
          rect(c, -20, -40, 640, 90, '#bfe9f2'); disc(c, 500, 12, 22, '#ffd23f'); c.fillStyle = '#5fa83a'; c.beginPath(); c.moveTo(-20, 62); for (let x = 0; x <= 620; x += 20) c.lineTo(x, x % 40 ? 40 : 52); c.lineTo(620, 62); c.fill();
          line(c, [[300, 56], [300, 22]], '#4b8a2c', 6); oval(c, 283, 20, 19, 9, '#7cc84a', .5); oval(c, 317, 16, 19, 9, '#5fa83a', -.5);
        }
        for (const d of damla) { const s = 1 + Math.sin(g.t * 5 + d.x) * .07; c.fillStyle = '#4cc3f5'; c.beginPath(); c.moveTo(d.x, d.y - 21 * s); c.bezierCurveTo(d.x + 5, d.y - 9, d.x + 15 * s, d.y - 2, d.x + 14 * s, d.y + 5); c.arc(d.x, d.y + 5, 14 * s, 0, Math.PI); c.bezierCurveTo(d.x - 15 * s, d.y - 2, d.x - 5, d.y - 9, d.x, d.y - 21 * s); c.fill(); oval(c, d.x - 5, d.y + 4, 3, 5, '#d5f4ff', .3); }
        for (const t of tas) { const q = t.s.map((s, i) => [t.x + Math.cos(i / 8 * TAU) * t.r * s, t.y + Math.sin(i / 8 * TAU) * t.r * s]); poly(c, q, '#8d8078'); poly(c, q.map(([x, y]) => [t.x + (x - t.x) * .72 - t.r * .14, t.y + (y - t.y) * .72 - t.r * .16]), '#b5a89c'); }
        const n = iz.length, gor = iz.slice(Math.max(0, n - 130)); gor.push([u.x, u.y]);
        for (let i = 6; i < gor.length - 3; i += 7) { const [x, y] = gor[i], s = i % 2 ? 1 : -1; line(c, [[x, y], [x + s * 15, y + 9], [x + s * 24, y + 22]], '#d9b98a', 2.5); }
        line(c, gor, '#d9b98a', 13); line(c, gor.map(([x, y]) => [x - 2, y]), '#f6e3bd', 6);
        disc(c, u.x, u.y, 10, '#f6e3bd'); disc(c, u.x - 4, u.y + 1, 2.3, '#3a1c10'); disc(c, u.x + 4, u.y + 1, 2.3, '#3a1c10');
      },
      ust(c) { bar(c, 'Su', su, su < .3 ? '#ff5a4f' : '#4cc3f5'); }
    };
  }
});
