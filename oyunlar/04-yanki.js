OYUNLAR.push({
  id: 'yanki', ad: 'Yankı', is: "Zifiri karanlıkta sesinle gören bir yarasa", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Mağara zifiri karanlık ama sen bir yarasasın: bağır, yankıyı dinle, yolunu bul. Yalnız unutma, seni duyan başkaları da var.",
  nasil: [
    "Ses yolladığında kayalar ve pervaneler kısa süreliğine belirir.",
    "Her pervane 1 puan. Hepsini yiyince yeni mağaraya geçersin.",
    "Baykuş son bağırdığın yere uçar. Seslen ve hemen uzaklaş."
  ],
  dokun: "Kaydırarak uç. Seslenmek için kısaca dokun ya da ikinci parmağını kullan", surukle: true,
  tus: "Fare ya da parmak: uç, tıklayınca seslen · Klavye: ok tuşları ve boşluk", demoSure: 4,
  demo(g, t) { g.ptr.x = 300; g.ptr.y = 320; if (Math.abs(t - 3.1) < .009) g.hit = true; },
  kur(g) {
    const p = { x: 300, y: 300 }; let kaya, perv, dalga = [], bag = 0, soguk = 0, yenen = 0; const bay = { x: 560, y: 40, hx: 560, hy: 40 };
    const bos = (r, uz) => { for (let i = 0; i < 300; i++) { const q = { x: rnd(40, 560), y: rnd(60, 560) }; if (dist(q, p) > uz && kaya.every(k => dist(k, q) > k.r + r)) return q; } return { x: 300, y: 60 }; };
    const magara = () => {
      kaya = []; const n = 7 + Math.min(6, yenen / 4);
      for (let i = 0; i < n; i++) { const r = rnd(24, 44), q = bos(r + 38, 110); kaya.push({ ...q, r, g: 0, s: Array.from({ length: 9 }, () => rnd(.82, 1.1)) }); }
      perv = Array.from({ length: 4 }, () => ({ ...bos(16, 90), g: 0, f: rnd(0, 9) }));
    };
    const sesle = () => { dalga.push({ x: p.x, y: p.y, r: 10 }); soguk = .55; bay.hx = p.x; bay.hy = p.y; g.ses(1500, .3, 'sine', 500, .1); };
    magara(); sesle(); bay.hx = 560; bay.hy = 40;
    return {
      p, bay, get kaya() { return kaya; }, get perv() { return perv; },
      adim(dt) {
        g.takip(p, 175, dt); soguk -= dt; bag -= dt;
        if (g.hit && soguk < 0) sesle();
        for (const d of dalga) { const e = d.r; d.r += 430 * dt; for (const q of [...kaya, ...perv, bay]) { const m = Math.hypot(q.x - d.x, q.y - d.y); if (m >= e && m < d.r) q.g = 1; } }
        dalga = dalga.filter(d => d.r < 420);
        for (const q of [...kaya, ...perv, bay]) q.g = Math.max(0, (q.g || 0) - dt * .3);
        const m = Math.hypot(bay.hx - bay.x, bay.hy - bay.y), v = 82 + Math.min(70, g.skor * 2.5);
        if (m > 4) { bay.x += (bay.hx - bay.x) / m * v * dt; bay.y += (bay.hy - bay.y) / m * v * dt; }
        for (const k of kaya) { const d = dist(k, p); if (d < k.r + 11) { const nx = (p.x - k.x) / (d || 1), ny = (p.y - k.y) / (d || 1); p.x = k.x + nx * (k.r + 12); p.y = k.y + ny * (k.r + 12); k.g = 1; if (bag < 0) { bag = 1.3; p.vx = nx * 260; p.vy = ny * 260; g.yara('Kayalar sandığından daha yakındı.'); } } }
        if (bag < 0 && dist(bay, p) < 34) { bag = 1.8; g.toz(p.x, p.y, '#e9c9a0'); g.yara('Baykuş sesini çok beğendi. Fazla beğendi.'); }
        for (const q of perv) { q.x += Math.sin(g.t * 2 + q.f) * 12 * dt; q.y += Math.cos(g.t * 1.6 + q.f) * 12 * dt; }
        for (let i = perv.length; i--;) if (dist(perv[i], p) < 26) { g.toz(perv[i].x, perv[i].y, '#ffe9b0'); perv.splice(i, 1); yenen++; g.puan(1, p.x, p.y); }
        if (!perv.length) { magara(); bay.x = p.x < 300 ? 560 : 40; bay.y = 40; bay.hx = bay.x; bay.hy = 40; g.soyle('Yeni mağara'); sesle(); bay.hx = bay.x; bay.hy = 40; }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#120d14');
        for (const d of dalga) { c.globalAlpha = 1 - d.r / 420; c.strokeStyle = '#ff9d7a'; c.lineWidth = 4; c.beginPath(); c.arc(d.x, d.y, d.r, 0, TAU); c.stroke(); }
        for (const k of kaya) if (k.g > 0) {
          const pts = k.s.map((s, i) => [k.x + Math.cos(i / 9 * TAU) * k.r * s, k.y + Math.sin(i / 9 * TAU) * k.r * s]);
          c.globalAlpha = k.g; poly(c, pts, '#5b3346'); poly(c, pts.map(([x, y]) => [k.x + (x - k.x) * .7 - k.r * .12, k.y + (y - k.y) * .7 - k.r * .14]), '#8a4d5c'); line(c, [...pts, pts[0]], '#ff9d7a', 2.5);
        }
        for (const q of perv) if (q.g > 0) { c.globalAlpha = q.g; const w = 7 + Math.sin(g.t * 24 + q.f) * 3; oval(c, q.x - 7, q.y, w, 9, '#ffe9b0', .4); oval(c, q.x + 7, q.y, w, 9, '#ffe9b0', -.4); oval(c, q.x, q.y, 2.5, 8, '#8a5a30'); }
        c.globalAlpha = Math.max(.12, bay.g); oval(c, bay.x, bay.y, 26, 30, '#7a5534'); poly(c, [[bay.x - 24, bay.y - 32], [bay.x - 6, bay.y - 24], [bay.x - 22, bay.y - 12]], '#7a5534'); poly(c, [[bay.x + 24, bay.y - 32], [bay.x + 6, bay.y - 24], [bay.x + 22, bay.y - 12]], '#7a5534'); oval(c, bay.x, bay.y + 10, 15, 16, '#c79a68');
        c.globalAlpha = 1; for (const s of [-10, 10]) { disc(c, bay.x + s, bay.y - 8, 8, '#ffd23f'); disc(c, bay.x + s, bay.y - 8, 3.5, '#120d14'); }
        poly(c, [[bay.x - 4, bay.y - 2], [bay.x + 4, bay.y - 2], [bay.x, bay.y + 7]], '#e8823a');
        if (bag > 0 && g.t * 12 % 2 < 1) return;
        const k = Math.sin(g.t * 16) * 9;
        for (const s of [-1, 1]) poly(c, [[p.x, p.y - 4], [p.x + s * 18, p.y - 14 - k], [p.x + s * 34, p.y - 3 - k], [p.x + s * 24, p.y + 3], [p.x + s * 14, p.y + 9], [p.x, p.y + 8]], '#a77bb0');
        poly(c, [[p.x - 9, p.y - 4], [p.x - 8, p.y - 18], [p.x - 1, p.y - 8]], '#c79bcf'); poly(c, [[p.x + 9, p.y - 4], [p.x + 8, p.y - 18], [p.x + 1, p.y - 8]], '#c79bcf');
        disc(c, p.x, p.y, 11, '#c79bcf'); disc(c, p.x - 4, p.y - 2, 2.2, '#120d14'); disc(c, p.x + 4, p.y - 2, 2.2, '#120d14');
      }
    };
  }
});
