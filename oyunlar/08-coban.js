OYUNLAR.push({
  id: 'coban', ad: 'Yıldız Çobanı', is: "Sürün yıldızlar, köpeğin bir kuyrukluyıldız",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Yıldızlar gökyüzüne dağılmış, ay sürüsünü bekliyor. Şafaktan önce hepsini eve getir.",
  nasil: [
    "Yıldızlar senden kaçar. Arkalarına geç ve onları hilale doğru sür.",
    "Hilale giren yıldız güvendedir ve 1 puan getirir. Sürü tamamlanınca süre kazanırsın.",
    "Gezinen kara delik, yakınından geçen yıldızı yutar."
  ],
  dokun: "Ekranın herhangi bir yerinde parmağını kaydır, kuyrukluyıldız o yöne gider", surukle: true,
  tus: "Fare ya da parmak: kuyrukluyıldız peşinden gelir · Klavye: ok tuşları", demoSure: 1.6,
  demo(g, t) { g.ptr.x = 300 + Math.cos(t * 2) * 190; g.ptr.y = 330 + Math.sin(t * 2) * 170; },
  kur(g) {
    const p = { x: 90, y: 510 }, kuyruk = [], ay = { x: 300, y: 300 }, R = 74; let y_ = [], dalga = 0, sure = 35; const del = { x: 520, y: 100, vx: -26, vy: 34 };
    const yeni = () => { dalga++; y_ = []; ay.x = rnd(140, 460); ay.y = rnd(170, 440); while (y_.length < 4 + Math.min(8, dalga)) { const q = { x: rnd(50, 550), y: rnd(80, 550), vx: 0, vy: 0, f: rnd(0, 9), c: pick(['#ffe27a', '#ffb38a', '#fff']) }; if (dist(q, ay) > R + 50 && dist(q, del) > 90) y_.push(q); } };
    yeni();
    return {
      p, ay, del, get y_() { return y_; },
      adim(dt) {
        sure -= dt; g.takip(p, 300, dt); kuyruk.unshift([p.x, p.y]); kuyruk.length = Math.min(kuyruk.length, 22);
        const dv = 1 + dalga * .12; del.x += del.vx * dv * dt; del.y += del.vy * dv * dt; if (del.x < 50 || del.x > 550) del.vx = Math.abs(del.vx) * (del.x < 300 ? 1 : -1); if (del.y < 80 || del.y > 550) del.vy = Math.abs(del.vy) * (del.y < 300 ? 1 : -1);
        for (const s of y_) {
          if (s.ev) { s.x += (s.hx - s.x) * 5 * dt; s.y += (s.hy - s.y) * 5 * dt; continue; }
          let ax = Math.sin(g.t + s.f) * 14, ay_ = Math.cos(g.t * .8 + s.f) * 14; const d = dist(s, p);
          if (d < 125) { const q = (1 - d / 125) * 950 / (d || 1); ax += (s.x - p.x) * q; ay_ += (s.y - p.y) * q; }
          for (const o of y_) if (o !== s && !o.ev) { const m = dist(o, s) || 1; if (m < 30) { ax += (s.x - o.x) / m * 90; ay_ += (s.y - o.y) / m * 90; } else if (m < 130) { ax += (o.x - s.x) / m * 14; ay_ += (o.y - s.y) / m * 14; } }
          const k = dist(s, del); if (k < 105) { ax += (del.x - s.x) / k * 150; ay_ += (del.y - s.y) / k * 150; } if (k < 22) { s.yok = true; g.toz(s.x, s.y, s.c); g.ses(300, .4, 'sine', 50); g.soyle('Kara delik bir yıldız yuttu'); }
          if (s.x < 60) ax += (60 - s.x) * 9; if (s.x > 540) ax -= (s.x - 540) * 9; if (s.y < 80) ay_ += (80 - s.y) * 9; if (s.y > 540) ay_ -= (s.y - 540) * 9;
          s.vx = (s.vx + ax * dt) * (1 - 2 * dt); s.vy = (s.vy + ay_ * dt) * (1 - 2 * dt); s.x = clamp(s.x + s.vx * dt, 14, 586); s.y = clamp(s.y + s.vy * dt, 14, 586);
          if (dist(s, ay) < R - 14) { s.ev = true; const a = rnd(0, TAU), q = rnd(0, 34); s.hx = ay.x + Math.cos(a) * q; s.hy = ay.y + Math.sin(a) * q; g.puan(1, s.x, s.y, '#ffe27a'); }
        }
        y_ = y_.filter(s => !s.yok);
        if (y_.every(s => s.ev)) { sure = Math.min(50, sure + 14); yeni(); g.soyle(dalga + '. sürü'); }
        if (sure <= 0) g.bit('Şafak söktü. Bu gece aya ' + g.skor + ' yıldız getirdin.');
      },
      ciz(c) {
        const f = c.createLinearGradient(0, 0, 0, 600); f.addColorStop(0, '#0d3a4f'); f.addColorStop(1, '#1f7a80'); c.fillStyle = f; c.fillRect(-20, -20, 640, 640);
        for (let i = 0; i < 60; i++) disc(c, (i * 149) % 600, (i * 97) % 470, i % 3 ? 1.2 : 2, '#ffffff66');
        c.fillStyle = '#0f4c55'; c.beginPath(); c.moveTo(-20, 560); c.quadraticCurveTo(120, 480, 280, 552); c.quadraticCurveTo(430, 500, 620, 560); c.lineTo(620, 620); c.lineTo(-20, 620); c.fill();
        disc(c, ay.x, ay.y, R, '#fff3c42e'); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(ay.x, ay.y, R + 8, TAU * .1, TAU * .62); c.quadraticCurveTo(ay.x - 44, ay.y + 40, ay.x + (R + 8) * Math.cos(TAU * .1), ay.y + (R + 8) * Math.sin(TAU * .1)); c.fill();
        for (let i = 4; i--;) { c.strokeStyle = ['#ff9d7a', '#e0587a', '#8f3a78', '#4a2a66'][i]; c.lineWidth = 6; c.beginPath(); c.ellipse(del.x, del.y, 24 + i * 7, (24 + i * 7) * .8, g.t * (1.5 - i * .2), 0, TAU * .8); c.stroke(); } disc(c, del.x, del.y, 21, '#08080f');
        for (const s of y_) { star(c, s.x, s.y + 3, 17, '#00000030', Math.sin(g.t * 2 + s.f) * .3); star(c, s.x, s.y, 17, s.c, Math.sin(g.t * 2 + s.f) * .3); disc(c, s.x - 4, s.y, 2, '#4a2a20'); disc(c, s.x + 4, s.y, 2, '#4a2a20'); if (dist(s, p) < 110 && !s.ev) oval(c, s.x, s.y + 6, 2.5, 3, '#4a2a20'); }
        kuyruk.forEach(([x, y], i) => { c.globalAlpha = (1 - i / 22) * .6; disc(c, x, y, 15 * (1 - i / 24), i < 8 ? '#fff' : '#8fe8ff'); }); c.globalAlpha = 1;
        const s = (p.vx || 0) < 0 ? -1 : 1; disc(c, p.x, p.y, 18, '#eafcff'); oval(c, p.x - s * 9, p.y - 8, 7, 14, '#5fc6e0', s * .5); oval(c, p.x + s * 14, p.y + 4, 10, 7, '#fff'); disc(c, p.x + s * 22, p.y + 1, 4, '#123'); disc(c, p.x + s * 6, p.y - 5, 3, '#123');
      },
      ust(c) { bar(c, Math.ceil(Math.max(0, sure)) + ' sn', sure / 35, sure < 10 ? '#ff5a4f' : '#ffe27a'); }
    };
  }
});
