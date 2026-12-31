OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'kure', ad: 'Kar Küresi', is: 'Pengueni değil, dünyasını çevir', can: 3,
  hikaye: 'Rafta duran bir kar küresinin içinde aç bir penguen yaşıyor. Dışarıdaki dev el, senin elin.',
  nasil: ['Küreyi çevir. Penguen buz raflarından kayar ve hep aşağı düşer.', 'Balıkları toplat. Hepsi bitince küre yeni bir kışa döner.', 'Kızgın sobalara değdirme. İlerledikçe raflar ve sobalar çoğalır.'],
  dokun: 'Parmağını sola ve sağa kaydırarak küreyi çevir', tus: 'Fare: basılı tutup sürükle · Klavye: sol ve sağ ok', demoSure: 4,
  demo(g, t) { g.mode = 'key'; g.keys = { r: g.oyun.yone() > 0, l: g.oyun.yone() < 0 }; },
  kur(g) {
    const R = 244, p = { x: 0, y: 0, vx: 0, vy: 0, a: 0 }; let a = 0, av = 0, raf, bal, soba, bol = 0, onc = null, bag = 0; const kar = Array.from({ length: 60 }, () => ({ x: rnd(-240, 240), y: rnd(-240, 240) }));
    const parca = (q, s) => { const dx = s.x2 - s.x1, dy = s.y2 - s.y1, k = clamp(((q.x - s.x1) * dx + (q.y - s.y1) * dy) / (dx * dx + dy * dy), 0, 1); return { x: s.x1 + dx * k, y: s.y1 + dy * k }; };
    const kutup = (r, b) => ({ x: Math.cos(b) * r, y: Math.sin(b) * r });
    const kur = () => {
      bol++; raf = []; soba = []; bal = []; p.x = p.y = p.vx = p.vy = 0;
      for (let d = 0; d < 300 && raf.length < Math.min(6, 2 + (bol >> 1)); d++) { const m = kutup(rnd(70, 165), rnd(0, TAU)), b = rnd(0, TAU), u = rnd(42, 74), s = { x1: m.x - Math.cos(b) * u, y1: m.y - Math.sin(b) * u, x2: m.x + Math.cos(b) * u, y2: m.y + Math.sin(b) * u }; if (Math.hypot(s.x1, s.y1) > 190 || Math.hypot(s.x2, s.y2) > 190 || dist(parca({ x: 0, y: 0 }, s), { x: 0, y: 0 }) < 38) continue; if (raf.every(q => { for (let i = 0; i <= 6; i++) { const t = { x: s.x1 + (s.x2 - s.x1) * i / 6, y: s.y1 + (s.y2 - s.y1) * i / 6 }; if (dist(parca(t, q), t) < 52) return false; } return true; })) raf.push(s); }
      const bos = (q, u) => raf.every(s => dist(parca(q, s), q) > u);
      for (let d = 0; d < 400 && soba.length < Math.min(4, bol - 1 >> 1); d++) { const q = kutup(rnd(90, 205), rnd(0, TAU)); if (bos(q, 30) && soba.every(s => dist(s, q) > 140)) soba.push(q); }
      for (let d = 0; d < 800 && bal.length < Math.min(6, 2 + bol); d++) { let q = kutup(rnd(200, 220), rnd(0, TAU)); if (raf.length && Math.random() < .35) { const s = pick(raf), k = rnd(.25, .75), u = Math.hypot(s.x2 - s.x1, s.y2 - s.y1), y = pick([-1, 1]) * 27; q = { x: s.x1 + (s.x2 - s.x1) * k - (s.y2 - s.y1) / u * y, y: s.y1 + (s.y2 - s.y1) * k + (s.x2 - s.x1) / u * y }; } if (bos(q, 26) && soba.every(s => dist(s, q) > 62) && bal.every(s => dist(s, q) > 80)) bal.push(q); }
    }; kur();
    return {
      yone() { const h = bal.find(b => Math.hypot(b.x, b.y) > 193); if (!h) return g.t % 7 < 5 ? 1 : -1; const as = Math.atan2(Math.cos(a), Math.sin(a)); const f = angDiff(Math.atan2(h.y, h.x), as); return f > .1 ? -1 : f < -.1 ? 1 : 0; },
      adim(dt) {
        bag -= dt; if (g.mode === 'key') av += (g.ax * 1.9 - av) * Math.min(1, 9 * dt); else { if (g.ptr.down) { if (onc != null) av = clamp((g.ptr.x - onc) * .0085 / dt, -7, 7); onc = g.ptr.x; } else { onc = null; av *= 1 - 7 * dt; } } a += av * dt;
        const gx = Math.sin(a) * 640, gy = Math.cos(a) * 640, r = 17;
        for (let n = 0; n < 3; n++) { const h = dt / 3; p.vx += gx * h; p.vy += gy * h; p.vx *= 1 - .25 * h; p.vy *= 1 - .25 * h; const v = Math.hypot(p.vx, p.vy); if (v > 520) { p.vx *= 520 / v; p.vy *= 520 / v; } p.x += p.vx * h; p.y += p.vy * h;
          const carp = (nx, ny) => { const k = p.vx * nx + p.vy * ny; if (k < 0) { if (k < -140) g.ses(300, .06, 'sine', 200, .05); const e = k < -90 ? 1.32 : 1; p.vx -= nx * k * e; p.vy -= ny * k * e; } };
          const d = Math.hypot(p.x, p.y); if (d > R - r) { const nx = -p.x / d, ny = -p.y / d; p.x = -nx * (R - r); p.y = -ny * (R - r); carp(nx, ny); }
          for (const s of raf) { const q = parca(p, s), m = dist(q, p); if (m < r + 7) { const nx = (p.x - q.x) / (m || 1), ny = (p.y - q.y) / (m || 1); p.x = q.x + nx * (r + 7); p.y = q.y + ny * (r + 7); carp(nx, ny); } } }
        const ek = q => ({ x: 300 + q.x * Math.cos(a) - q.y * Math.sin(a), y: 285 + q.x * Math.sin(a) + q.y * Math.cos(a) });
        for (let i = bal.length; i--;) if (dist(bal[i], p) < 34) { const e = ek(bal[i]); g.puan(1, e.x, e.y); g.toz(e.x, e.y, '#ffb13d'); bal.splice(i, 1); }
        if (!bal.length) { g.soyle((bol + 1) + '. kış'); kur(); return; }
        if (bag < 0) for (const s of soba) if (dist(s, p) < 34) { bag = 1.5; const e = ek(p); g.toz(e.x, e.y, '#ff7a3a', 20); const m = dist(s, p) || 1; p.vx = (p.x - s.x) / m * 260; p.vy = (p.y - s.y) / m * 260; g.yara('Penguen terledi ve küreden taşındı.'); break; }
        for (const k of kar) { k.x += (gx * .06 + Math.sin(g.t + k.y) * 8 - av * k.y * .5) * dt; k.y += (gy * .06 + av * k.x * .5) * dt; if (Math.hypot(k.x, k.y) > 238) { const b = Math.atan2(-gy, -gx) + rnd(-1.4, 1.4); k.x = Math.cos(b) * 234; k.y = Math.sin(b) * 234; } }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#b5533c'); for (let i = 0; i < 8; i++) rect(c, i * 80 - 10, -20, 38, 560, '#bf5f46'); rect(c, -20, 556, 640, 70, '#6d3422'); rect(c, -20, 556, 640, 9, '#8a4a30');
        poly(c, [[150, 566], [450, 566], [412, 490], [188, 490]], '#7a2436'); poly(c, [[150, 566], [450, 566], [444, 548], [156, 548]], '#5a1626'); rect(c, 240, 520, 120, 26, '#ffd98a', 6); text(c, bol + '. kış', 300, 534, 19, '#5a1626');
        disc(c, 300, 285, R + 10, '#e4f6fb'); c.save(); c.beginPath(); c.arc(300, 285, R, 0, TAU); c.clip(); const f = c.createLinearGradient(0, 40, 0, 530); f.addColorStop(0, '#3f7fb8'); f.addColorStop(1, '#a5dcec'); c.fillStyle = f; c.fillRect(40, 30, 520, 520);
        c.translate(300, 285); c.rotate(a);
        c.fillStyle = '#ffffff'; for (let i = 0; i < 26; i++) { const b = i / 26 * TAU; c.beginPath(); c.arc(Math.cos(b) * 262, Math.sin(b) * 262, 34, 0, TAU); c.fill(); }
        for (const k of kar) disc(c, k.x, k.y, 2.6, '#ffffffd0');
        for (const s of raf) { line(c, [[s.x1, s.y1], [s.x2, s.y2]], '#5fa9cc', 19); line(c, [[s.x1, s.y1], [s.x2, s.y2]], '#e9fbff', 12); }
        for (const s of soba) { c.save(); c.translate(s.x, s.y); c.rotate(-a); disc(c, 0, 0, 27 + Math.sin(g.t * 6) * 2, '#ff7a3a40'); rect(c, -14, -13, 28, 28, '#3a2430', 5); rect(c, -9, -6, 18, 14, '#ff7a3a', 3); poly(c, [[-5, 7], [0, -5 + Math.sin(g.t * 12) * 2], [5, 7]], '#ffd23f'); rect(c, -4, -25, 8, 13, '#3a2430'); c.restore(); }
        for (const b of bal) { c.save(); c.translate(b.x, b.y); c.rotate(-a + Math.sin(g.t * 4 + b.x) * .2); poly(c, [[-10, 0], [-22, -9], [-22, 9]], '#e8862a'); oval(c, 0, 0, 14, 9, '#ffb13d'); disc(c, 7, -2, 2.4, '#3a1c10'); c.restore(); }
        c.translate(p.x, p.y); c.rotate(-a + clamp(p.vx * Math.cos(a) - p.vy * Math.sin(a), -260, 260) / 520); if (!(bag > 0 && g.t * 12 % 2 < 1)) { oval(c, -7, 17, 8, 4, '#f0902c'); oval(c, 7, 17, 8, 4, '#f0902c'); oval(c, -16, 2, 5, 12, '#1d2c44', .4); oval(c, 16, 2, 5, 12, '#1d2c44', -.4); oval(c, 0, 0, 17, 19, '#27395a'); oval(c, 0, 5, 11, 13, '#fff'); disc(c, -5, -7, 4, '#fff'); disc(c, 5, -7, 4, '#fff'); disc(c, -5, -7, 2, '#111'); disc(c, 5, -7, 2, '#111'); poly(c, [[-4, -3], [4, -3], [0, 3]], '#f0902c'); rect(c, -12, 5, 24, 5, '#d8243c', 2); }
        c.restore(); c.strokeStyle = '#ffffff90'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.arc(300, 285, R - 24, 3.5, 4.3); c.stroke();
      }
    };
  }
});
