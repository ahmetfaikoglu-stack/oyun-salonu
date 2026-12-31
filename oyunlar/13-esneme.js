OYUNLAR.push({
  eklendi: '2027-01-01T01:46:57+03:00',
  id: 'esneme', ad: 'Esneme Bulaşıcıdır', is: 'Biri esnedi, bütün mahalle uyuyacak', can: 3,
  hikaye: 'Bu gece mahallede havai fişek şenliği var ama biri esnedi. Esneme komşudan komşuya geçiyor. Demli bir çay, uykuyu açar!',
  nasil: ['Her turda bir eve çay gönder. Çay içen esnemez, esnemeyi de bulaştırmaz.', 'Sonra esneme, sokakla bağlı bütün komşulara geçer ve onlar uykuya dalar.', 'Yayılma durduğunda yeterince ev uyanıksa şenlik başlar. Süre yok, düşün.'],
  dokun: 'Çay göndereceğin eve dokun', tus: 'Fare: eve tıkla · Klavye: ok tuşlarıyla seç, boşlukla gönder', demoSure: 1.6,
  demo(g, t) { const k = Math.round(t * 60); if (k === 12 || k === 60) { const e = g.oyun.oner(); if (e) { g.ptr.x = e.x; g.ptr.y = e.y; g.hit = true; } } },
  kur(g) {
    let ev, bag, bol = 0, hedef, bekle = 0, bitis = null, ilk;
    const komsu = i => bag[i], temiz = d => d.filter(v => v !== 1).length;
    const yay = d => { const y = d.slice(); let n = 0; d.forEach((v, i) => { if (v === 1) for (const k of komsu(i)) if (d[k] === 0 && y[k] !== 1) { y[k] = 1; n++; } }); return [y, n]; };
    const tehlike = d => d.map((v, i) => i).filter(i => d[i] === 0 && komsu(i).some(k => d[k] === 1));
    const dene = (d, ac = .8) => { let s = d.slice(), ilkH = -1; for (let t = 0; t < 40; t++) { const h = tehlike(s); if (!h.length) break; let e; if (Math.random() < ac) { e = pick(h); for (let q = 0; q < 2; q++) { const a = pick(h); if (komsu(a).filter(k => s[k] === 0).length > komsu(e).filter(k => s[k] === 0).length) e = a; } } else e = pick(s.map((v, i) => i).filter(i => s[i] === 0)); if (ilkH < 0) ilkH = e; s[e] = 2; s = yay(s)[0]; } return [temiz(s), ilkH]; };
    const enIyi = (d, n) => { let b = [-1, -1]; for (let i = 0; i < n; i++) { const r = dene(d); if (r[0] > b[0]) b = r; } return b; };
    const kur = () => {
      bol++; const N = bol < 3 ? 4 : bol < 8 ? 5 : 6, a = 470 / (N - 1);
      do {
        ev = []; bag = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { ev.push({ x: 65 + x * a + rnd(-1, 1) * a * .13, y: 105 + y * a * .97 + rnd(-1, 1) * a * .1, r: Math.random() * 4 | 0 }); bag.push([]); }
        const ekle = (p, q) => { if (Math.random() < .8) { bag[p].push(q); bag[q].push(p); } };
        ev.forEach((_, i) => { if (i % N < N - 1) ekle(i, i + 1); if (i < N * (N - 1)) ekle(i, i + N); });
        ilk = ev.map(() => 0); ilk[Math.random() * ilk.length | 0] = 1; if (bol > 12) ilk[Math.random() * ilk.length | 0] = 1;
        hedef = enIyi(ilk, 160)[0];
      } while (hedef < N * N * .35 || hedef > N * N * .82);
      hedef = Math.max(3, hedef - Math.max(1, 4 - (bol >> 2))); ev.forEach((e, i) => { e.d = ilk[i]; e.t = 9; });
    }; kur();
    const durum = () => ev.map(e => e.d);
    return {
      oner: () => ev[enIyi(durum(), 120)[1]], bos: () => !bekle && !bitis,
      adim(dt) {
        for (const e of ev) e.t += dt;
        if (bitis) { if ((bitis.t += dt) > 1.3) { const ok = bitis.ok; bitis = null; if (!ok) bol--; kur(); } return; }
        if (bekle) { if ((bekle -= dt) <= 0) { bekle = 0; const [y, n] = yay(durum()); ev.forEach((e, i) => { if (e.d !== y[i]) { e.d = y[i]; e.t = 0; } }); if (n) g.ses(240, .2, 'sawtooth', 340, .05); if (!tehlike(y).length) { const s = temiz(y), ok = s >= hedef; bitis = { t: 0, ok }; if (ok) { g.puan(1, 300, 300); for (let i = 0; i < 5; i++) g.toz(rnd(80, 520), rnd(90, 420), ['#ffd23f', '#ff6f8f', '#7fe0d0', '#fff', '#ffb13d'][i], 22, 330); g.soyle(`${s} ev uyanık, şenlik başlasın!`); } else { g.soyle(`${s} ev uyanık, ${hedef} gerekiyordu`); g.yara('Bütün mahalle horluyor. Havai fişekler yarına kaldı.'); } } } return; }
        const e = g.sec(ev, 60); if (e && e.d === 0) { e.d = 2; e.t = 0; bekle = .38; g.ses(900, .12, 'sine', 1400); }
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#4a5590'); for (let i = 0; i < 26; i++) oval(c, (i * 167) % 600, (i * 101) % 600, 16, 6, '#434d85');
        const k = Math.min(1.12, 4.6 / Math.sqrt(ev.length));
        bag.forEach((b, i) => b.forEach(j => { if (j > i) line(c, [[ev[i].x, ev[i].y + 14], [ev[j].x, ev[j].y + 14]], '#8f97c9', 17); }));
        bag.forEach((b, i) => b.forEach(j => { if (j > i && (ev[i].d === 1) !== (ev[j].d === 1) && ev[i].d !== 2 && ev[j].d !== 2) { c.setLineDash([8, 9]); c.lineDashOffset = -g.t * 24; line(c, [[ev[i].x, ev[i].y + 14], [ev[j].x, ev[j].y + 14]], '#fff', 4); c.setLineDash([]); } }));
        ev.forEach((e, i) => {
          c.save(); c.translate(e.x, e.y); const z = k * (1 + Math.max(0, .25 - e.t) * .8); c.scale(z, z); if (g.imlec === e) { c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.roundRect(-36, -44, 72, 80, 12); c.stroke(); }
          oval(c, 4, 30, 34, 8, '#2a336688'); rect(c, -26, -10, 52, 40, e.d === 1 ? '#6f78b0' : ['#fff1dc', '#cfe8e2', '#f9d9c4', '#e4dcf2'][e.r], 3); rect(c, 12, -10, 14, 40, '#00000014', 3); poly(c, [[-34, -8], [34, -8], [16, -34], [-16, -34]], e.d === 1 ? '#39417a' : '#b04a33');
          disc(c, 0, 10, 13, '#f3c6a0'); c.fillStyle = e.r % 2 ? '#5a3320' : '#c9502f'; c.beginPath(); c.arc(0, 7, 13.5, Math.PI, 0); c.fill(); if (e.d === 1) { line(c, [[-8, 9], [-5, 11], [-2, 9]], '#2a1010', 2); line(c, [[2, 9], [5, 11], [8, 9]], '#2a1010', 2); } else { disc(c, -5, 10, 2, '#2a1010'); disc(c, 5, 10, 2, '#2a1010'); }
          if (e.d === 1) { oval(c, 0, 17, 5, 3 + Math.abs(Math.sin(g.t * 9 + i)) * 3, '#5a1018'); for (let q = 0; q < 2; q++) text(c, 'z', 20 + q * 13, -28 - q * 13 + Math.sin(g.t * 3 + q + i) * 3, 24 + q * 8, '#fff'); }
          else if (e.d === 2) { poly(c, [[-9, 14], [9, 14], [6, 30], [-6, 30]], '#b3401a'); rect(c, -9, 12, 18, 4, '#fff', 2); oval(c, 0, 31, 12, 3, '#fff'); line(c, [[0, 6], [3 * Math.sin(g.t * 4), -4]], '#fff', 3); }
          else line(c, [[-4, 16], [0, 18], [4, 16]], '#7a3020', 2);
          c.restore();
        });
      },
      ust(c) { const s = ev.filter(e => e.d !== 1).length; rect(c, 14, 10, 572, 42, '#232a55e8', 21); text(c, `Uyanık: ${s}`, 34, 32, 24, '#fff', 'left'); text(c, `En az ${hedef} ev uyanık kalmalı`, 566, 32, 24, '#ffd98a', 'right'); }
    };
  }
});
