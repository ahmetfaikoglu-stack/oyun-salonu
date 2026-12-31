OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'karinca', ad: 'Karınca Yolu', is: 'Sen çizersin, koloni sorgulamadan yürür', can: 3,
  hikaye: 'Karıncalar yalnızca kokuyu izler. Koku da senin parmağının ucunda, şeker sofranın öbür ucunda.',
  nasil: ['Yuvadan başlayıp şekere kadar tek seferde bir yol çiz. Koku sınırlı, uzun yol yetmez.', 'Reçel lekesine giren karınca yapışır, devriye gezen örümcek yakaladığını kapar.', 'Altı karıncadan en az dördü şekere varmalı. Altısı da varırsa 2 puan.'],
  dokun: 'Yuvadan şekere parmağınla yol çiz', tus: 'Fare: basılı tutup çiz · Klavye: ok tuşlarıyla çiz, boşlukla sil', demoSure: 4.6,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const Y = { x: 60, y: 540 }, H = { x: 530, y: 80 }; let bol = 0, leke, orum, yol = [], kal, top_, kar = null, say = 0, ciz_ = false, kisa = [], bekle = 0;
    const uzun = p => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
    const ara = () => { // en kısa güvenli yol (20 birimlik ızgara)
      const G = 30, id = (x, y) => y * G + x, uy = Array(G * G).fill(1e9), on = Array(G * G).fill(-1), gir = i => { const p = { x: i % G * 20 + 10, y: (i / G | 0) * 20 + 10 }; return p.x > 20 && p.x < 580 && p.y > 40 && p.y < 580 && leke.every(l => dist(l, p) > l.r + 15); }; const b = id(2, 26), h = id(26, 3), acik = [b]; uy[b] = 0;
      while (acik.length) { let m = 0; for (let i = 1; i < acik.length; i++) if (uy[acik[i]] < uy[acik[m]]) m = i; const k = acik.splice(m, 1)[0]; if (k === h) break; for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) { const x = k % G + dx, y = (k / G | 0) + dy, n = id(x, y); if (!dx && !dy || x < 0 || y < 0 || x >= G || y >= G || !gir(n)) continue; const u = uy[k] + 20 * Math.hypot(dx, dy); if (u < uy[n] - .01) { uy[n] = u; on[n] = k; if (!acik.includes(n)) acik.push(n); } } }
      if (uy[h] > 1e8) return null; const p = [[H.x, H.y]]; for (let k = h; k !== -1; k = on[k]) p.push([k % G * 20 + 10, (k / G | 0) * 20 + 10]); p.push([Y.x, Y.y]); return p.reverse(); };
    const kur = () => {
      bol++; do { leke = []; const n = Math.min(13, 4 + bol); for (let d = 0; d < 300 && leke.length < n; d++) { const l = { x: rnd(60, 540), y: rnd(80, 540), r: rnd(32, 58) }; if (dist(l, Y) > l.r + 60 && dist(l, H) > l.r + 60 && leke.every(k => dist(k, l) > k.r + l.r + 30)) leke.push(l); } kisa = ara(); } while (!kisa || bol > 1 && uzun(kisa) < 690);
      orum = Array.from({ length: Math.min(3, Math.max(0, bol - 2) / 2 | 0) }, (_, i) => { const m = kisa[Math.floor(kisa.length * (.35 + i * .18))], a = rnd(0, TAU); return { mx: m[0], my: m[1], a, f: rnd(0, 6), w: rnd(.8, 1.3), x: 0, y: 0 }; });
      top_ = uzun(kisa) * Math.max(1.16, 1.5 - bol * .035); sil();
    };
    const sil = () => { yol = []; kal = top_; kar = null; ciz_ = false; }; kur();
    const uzat = (x, y) => { const s = yol[yol.length - 1], d = Math.hypot(x - s[0], y - s[1]); if (d < 5 || kal <= 0) return; const k = Math.min(1, kal / d); yol.push([s[0] + (x - s[0]) * k, s[1] + (y - s[1]) * k]); kal -= d * k; if (kal <= 0) { kal = 0; g.soyle('Koku bitti'); } if (Math.hypot(yol[yol.length - 1][0] - H.x, yol[yol.length - 1][1] - H.y) < 34) yola(); };
    const yola = () => { yol.push([H.x, H.y]); ciz_ = false; say = 0; kar = Array.from({ length: 6 }, (_, i) => ({ u: -i * 34, x: Y.x, y: Y.y, d: 0 })); g.ses(600, .2, 'triangle', 1000); };
    const nokta = u => { for (let i = 1; i < yol.length; i++) { const d = Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]); if (u <= d) { const k = d ? u / d : 0; return [yol[i - 1][0] + (yol[i][0] - yol[i - 1][0]) * k, yol[i - 1][1] + (yol[i][1] - yol[i - 1][1]) * k, Math.atan2(yol[i][1] - yol[i - 1][1], yol[i][0] - yol[i - 1][0])]; } u -= d; } return null; };
    return {
      oto() { if (!kar && !bekle) { yol = [[Y.x, Y.y]]; kal = top_; for (const [x, y] of kisa.slice(1)) if (!kar) uzat(x, y); } },
      adim(dt) {
        for (const o of orum) { o.f += dt * o.w; const q = Math.sin(o.f) * 85; o.x = o.mx + Math.cos(o.a) * q; o.y = o.my + Math.sin(o.a) * q; }
        if (bekle) { if ((bekle -= dt) <= 0) { bekle = 0; if (say >= 4) kur(); else sil(); } return; }
        if (kar) {
          for (const k of kar) { if (k.d) continue; k.u += 150 * dt; if (k.u < 0) continue; const p = nokta(k.u); if (!p) { k.d = 2; say++; g.ses(700 + say * 80, .1, 'sine'); continue; } [k.x, k.y, k.a] = p; if (leke.some(l => dist(l, k) < l.r + 2) || orum.some(o => dist(o, k) < 25)) { k.d = 1; g.toz(k.x, k.y, '#3a1c22', 8); g.ses(200, .12, 'square', 90, .06); } }
          if (kar.every(k => k.d)) { bekle = 1; if (say >= 4) { g.puan(say === 6 ? 2 : 1, H.x - 20, H.y + 40); g.soyle(say === 6 ? 'Koloni eksiksiz vardı' : say + ' karınca vardı'); } else { g.soyle(`Yalnızca ${say} karınca vardı`); g.yara('Kraliçe bu haritayı hiç beğenmedi.'); } } return;
        }
        if (g.mode === 'key') { if (g.hit) sil(); if (g.ax || g.ay) { if (!yol.length) yol = [[Y.x, Y.y]]; const s = yol[yol.length - 1], k = this.kx = this.kx && Math.hypot(this.kx[0] - s[0], this.kx[1] - s[1]) < 12 ? this.kx : [...s]; const m = Math.hypot(g.ax, g.ay); k[0] = clamp(k[0] + g.ax / m * 190 * dt, 12, 588); k[1] = clamp(k[1] + g.ay / m * 190 * dt, 12, 588); uzat(k[0], k[1]); } return; }
        if (g.ptr.down) { if (!ciz_ && g.hit) { const s = yol[yol.length - 1]; if (Math.hypot(g.ptr.x - Y.x, g.ptr.y - Y.y) < 75) { sil(); yol = [[Y.x, Y.y]]; ciz_ = true; } else if (s && Math.hypot(g.ptr.x - s[0], g.ptr.y - s[1]) < 60) ciz_ = true; else g.soyle('Yuvadan başla'); } if (ciz_) uzat(clamp(g.ptr.x, 8, 592), clamp(g.ptr.y, 8, 592)); } else ciz_ = false;
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#fff'); for (let i = 0; i < 16; i++) { rect(c, i * 80 - 20, -20, 40, 640, '#e6404f38'); rect(c, -20, i * 80 - 20, 640, 40, '#e6404f38'); }
        for (const l of leke) { const r = l.r; c.fillStyle = '#8a1f4a'; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, q = r * (1 + Math.sin(a * 5 + l.x) * .07 + Math.sin(a * 3 + l.y) * .05); c.lineTo(l.x + Math.cos(a) * q, l.y + Math.sin(a) * q); } c.fill(); oval(c, l.x - r * .3, l.y - r * .35, r * .3, r * .14, '#ffffff70', -.5); disc(c, l.x + r * .3, l.y + r * .25, r * .12, '#6b1238'); }
        if (yol.length > 1) { line(c, yol, '#f2b53a', 13); c.setLineDash([2, 13]); line(c, yol, '#fff', 5); c.setLineDash([]); }
        oval(c, Y.x, Y.y + 10, 46, 26, '#a9713f'); oval(c, Y.x, Y.y + 2, 34, 18, '#c98d55'); oval(c, Y.x, Y.y, 14, 8, '#3a1c12');
        poly(c, [[H.x - 26, H.y - 8], [H.x, H.y - 22], [H.x + 26, H.y - 8], [H.x, H.y + 6]], '#fff'); poly(c, [[H.x - 26, H.y - 8], [H.x, H.y + 6], [H.x, H.y + 34], [H.x - 26, H.y + 20]], '#dfe9f2'); poly(c, [[H.x + 26, H.y - 8], [H.x, H.y + 6], [H.x, H.y + 34], [H.x + 26, H.y + 20]], '#b9cbdc'); line(c, [[H.x - 26, H.y - 8], [H.x, H.y - 22], [H.x + 26, H.y - 8], [H.x + 26, H.y + 20], [H.x, H.y + 34], [H.x - 26, H.y + 20], [H.x - 26, H.y - 8]], '#7f97ad', 3);
        for (const o of orum) { c.globalAlpha = .3; line(c, [[o.mx - Math.cos(o.a) * 85, o.my - Math.sin(o.a) * 85], [o.mx + Math.cos(o.a) * 85, o.my + Math.sin(o.a) * 85]], '#2b2433', 3); c.globalAlpha = 1; for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, k = i % 4, w = Math.sin(g.t * 12 + i * 2) * 3; line(c, [[o.x, o.y], [o.x + s * 19, o.y - 16 + k * 9 + w], [o.x + s * 28, o.y - 8 + k * 11 + w]], '#2b2433', 3); } disc(c, o.x, o.y, 14, '#2b2433'); disc(c, o.x - 5, o.y - 4, 4, '#fff'); disc(c, o.x + 5, o.y - 4, 4, '#fff'); disc(c, o.x - 5, o.y - 3, 2, '#d8243c'); disc(c, o.x + 5, o.y - 3, 2, '#d8243c'); }
        if (kar) for (const k of kar) if (!k.d && k.u >= 0) { c.save(); c.translate(k.x, k.y); c.rotate(k.a || 0); for (const x of [-5, 1, 7]) { const w = Math.sin(g.t * 26 + x) * 4; line(c, [[x + w, -11], [x, 0], [x - w, 11]], '#3a1c22', 2.4); } oval(c, -9, 0, 9, 6.5, '#5a2630'); disc(c, 2, 0, 5, '#3a1c22'); disc(c, 11, 0, 6, '#5a2630'); line(c, [[14, -3], [21, -8]], '#3a1c22', 2); line(c, [[14, 3], [21, 8]], '#3a1c22', 2); c.restore(); }
      },
      ust(c) { bar(c, 'Koku', kal / top_, kal / top_ < .2 ? '#ff5a4f' : '#f2b53a'); }
    };
  }
});
