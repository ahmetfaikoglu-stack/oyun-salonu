OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'kazi', ad: 'Dinozor Kazısı', is: 'Her çukur sana bir ipucu fısıldar', can: 3,
  hikaye: 'Çölün altında tek parça bir iskelet yatıyor. Kürek az, çöl büyük, müze telefonda.',
  nasil: ['Bir kareyi kaz. Boş çıkarsa sayı, en yakın kemiğin kaç adım ötede olduğunu söyler.', 'Adım, yatay ve dikey sayılır. Kemikler hep birbirine bitişiktir.', 'Kürekler bitmeden bütün iskeleti çıkar. Süre yok, aklın yeter.'],
  dokun: 'Kazmak istediğin kareye dokun', tus: 'Fare: kareye tıkla · Klavye: ok tuşlarıyla seç, boşlukla kaz', demoSure: 1.6,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(6); if (k % 8 === 4) { const h = g.oyun.oner(); if (h) { g.ptr.x = h.x; g.ptr.y = h.y; g.hit = true; } } },
  kur(g) {
    let N, S, kare, kem, kur_, bol = 0, bitis = null; const X0 = 48, Y0 = 82;
    const uz = (a, b) => Math.abs(a.i - b.i) + Math.abs(a.j - b.j);
    const kur = B => {
      bol = B; N = B < 5 ? 6 : B < 12 ? 7 : 8; S = 504 / N; const n = Math.min(12, 4 + (B >> 1)); kare = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) kare.push({ i, j, x: X0 + (i + .5) * S, y: Y0 + (j + .5) * S, ac: 0 });
      const at = (i, j) => i >= 0 && j >= 0 && i < N && j < N ? kare[j * N + i] : null, kom = k => [at(k.i + 1, k.j), at(k.i - 1, k.j), at(k.i, k.j + 1), at(k.i, k.j - 1)].filter(Boolean);
      do { kem = [pick(kare)]; for (let d = 0; d < 60 && kem.length < n; d++) { const y = kom(kem[kem.length - 1]).filter(k => !kem.includes(k) && kom(k).filter(q => kem.includes(q)).length === 1); if (!y.length) break; kem.push(pick(y)); } } while (kem.length < n);
      kare.forEach(k => { k.d = Math.min(...kem.map(q => uz(k, q))); k.kom = kom(k); }); kur_ = n + Math.max(4, 8 - (B >> 2)) + (N - 6);
    }; kur(1);
    return {
      kur, oner() { // ipuçlarıyla çelişmeyen, kemiğe en yakın görünen kare
        if (bitis) return null; const bos = kare.filter(k => k.ac && k.d), bul = kare.filter(k => k.ac && !k.d);
        let ad = kare.filter(k => !k.ac && bos.every(b => uz(b, k) >= b.d)); if (!ad.length) return null;
        const pu = k => (bul.length ? (k.kom.some(q => bul.includes(q)) ? 50 : 0) - (k.kom.filter(q => bul.includes(q)).length > 1 ? 40 : 0) : 0) + bos.filter(b => uz(b, k) === b.d).length * 6 + (bul.length && uz(k, bul[bul.length - 1]) === 1 ? 3 : 0) - Math.hypot(k.i - N / 2 + .5, k.j - N / 2 + .5) * .5;
        return ad.sort((a, b) => pu(b) - pu(a))[0]; },
      adim(dt) {
        for (const k of kare) if (k.ac) k.ac += dt;
        if (bitis) { if ((bitis.t += dt) > 1.7) { const ok = bitis.ok; bitis = null; kur(ok ? bol + 1 : bol); } return; }
        const k = g.sec(kare, S * .72); if (!k || k.ac) return; k.ac = .001; kur_--; g.toz(k.x, k.y, '#f0cf94', 8, 90);
        if (!k.d) { g.ses(500, .15, 'triangle', 900); if (kem.every(q => q.ac)) { bitis = { t: 0, ok: true }; g.puan(1 + (kur_ > 3), k.x, k.y); g.soyle(kur_ > 3 ? 'Usta işi! İskelet tamam' : 'İskelet tamam'); return; } } else g.ses(150, .1, 'square', 90, .06);
        if (kur_ < kem.filter(q => !q.ac).length) { bitis = { t: 0, ok: false }; g.soyle('Kalan kürek yetmiyor'); g.yara('Müze, vitrine boş bir kutu koydu.'); }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#d98f4e'); rect(c, X0 - 10, Y0 - 10, 524, 528, '#a9622f', 16);
        for (const k of kare) {
          c.save(); c.translate(k.x, k.y); c.scale(S / 84, S / 84); const gos = k.ac || bitis && !k.d;
          if (!gos) { rect(c, -40, -40, 80, 80, (k.i + k.j) % 2 ? '#f2cf8f' : '#ecc47e', 10); line(c, [[-24, 14], [-8, 8], [8, 14]], '#d9a961', 3); disc(c, 18, -16, 3, '#d9a961'); }
          else { rect(c, -40, -40, 80, 80, '#7f4a2a', 10); rect(c, -40, -34, 80, 74, '#935a35', 10);
            if (!k.d) { c.globalAlpha = k.ac ? 1 : .45; const n = kem.indexOf(k); for (const q of [kem[n - 1], kem[n + 1]]) if (q && (q.ac || bitis)) { const dx = q.i - k.i, dy = q.j - k.j; line(c, [[0, 0], [dx * 44, dy * 44]], '#fff4d9', 15); } if (n === 0) { oval(c, 0, -2, 28, 23, '#fff4d9'); rect(c, -16, 10, 32, 17, '#fff4d9', 5); disc(c, -10, -5, 7, '#7f4a2a'); disc(c, 11, -5, 7, '#7f4a2a'); for (const x of [-9, 0, 9]) rect(c, x - 1.5, 17, 3, 10, '#7f4a2a'); } else { disc(c, 0, 0, 14, '#fff4d9'); for (const s of [-1, 1]) for (const h of [-1, 1]) disc(c, s * 9, h * 9, 8, '#fff4d9'); disc(c, 0, 0, 5, '#e0c79a'); } c.globalAlpha = 1; }
            else text(c, k.d, 0, 4, 42, ['', '#ffd23f', '#ffb870', '#e8b9a0'][k.d] || '#c9a48c'); }
          if (g.imlec === k) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.roundRect(-38, -38, 76, 76, 10); c.stroke(); } c.restore();
        }
      },
      ust(c) { text(c, 'Kürek: ' + kur_, 40, 40, 30, '#fff', 'left'); text(c, `Kemik: ${kem.filter(k => k.ac).length} / ${kem.length}`, 560, 40, 30, '#fff', 'right'); }
    };
  }
});
