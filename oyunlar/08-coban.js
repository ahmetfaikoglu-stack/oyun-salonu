OYUNLAR.push({
  id: 'coban', ad: 'Yıldız Çobanı', uc: true, is: "Sürün yıldızlar, köpeğin bir kuyrukluyıldız", can: 3,
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Yıldızlar gökyüzüne dağılmış, ay sürüsünü bekliyor. Acele yok, yeter ki kimse kara deliğe kapılmasın.",
  nasil: [
    "Yıldızlar senden kaçar. Arkalarına geç ve onları hilale doğru sür.",
    "Hilale giren yıldız güvendedir ve 1 puan getirir. Sürü tamamlanınca daha kalabalığı gelir.",
    "Gezinen kara delik, yakınından geçen yıldızı yutar. Üç yıldız kaybolursa gece biter."
  ],
  dokun: "Ekranın herhangi bir yerinde parmağını kaydır, kuyrukluyıldız o yöne gider", surukle: true,
  tus: "Fare ya da parmak: kuyrukluyıldız peşinden gelir · Klavye: ok tuşları", demoSure: 1.6,
  demo(g, t) { g.ptr.x = 300 + Math.cos(t * 2) * 190; g.ptr.y = 330 + Math.sin(t * 2) * 170; },
  kur(g) {
    const p = { x: 90, y: 510 }, kuyruk = [], ay = { x: 300, y: 300 }, R = 74; let y_ = [], dalga = 0; const del = { x: 520, y: 100, vx: -26, vy: 34 };
    const yeni = () => { dalga++; y_ = []; ay.x = rnd(140, 460); ay.y = rnd(170, 440); while (y_.length < 4 + Math.min(8, dalga)) { const q = { x: rnd(50, 550), y: rnd(80, 550), vx: 0, vy: 0, f: rnd(0, 9), c: pick(['#ffe27a', '#ffb38a', '#fff']) }; if (dist(q, ay) > R + 50 && dist(q, del) > 90) y_.push(q); } };
    yeni();
    return {
      p, ay, del, get y_() { return y_; },
      adim(dt) {
        g.takip(p, 300, dt); kuyruk.unshift([p.x, p.y]); kuyruk.length = Math.min(kuyruk.length, 22);
        const dv = 1 + dalga * .12; del.x += del.vx * dv * dt; del.y += del.vy * dv * dt; if (del.x < 50 || del.x > 550) del.vx = Math.abs(del.vx) * (del.x < 300 ? 1 : -1); if (del.y < 80 || del.y > 550) del.vy = Math.abs(del.vy) * (del.y < 300 ? 1 : -1);
        for (const s of y_) {
          if (s.ev) { s.x += (s.hx - s.x) * 5 * dt; s.y += (s.hy - s.y) * 5 * dt; continue; }
          let ax = Math.sin(g.t + s.f) * 14, ay_ = Math.cos(g.t * .8 + s.f) * 14; const d = dist(s, p);
          if (d < 125) { const q = (1 - d / 125) * 950 / (d || 1); ax += (s.x - p.x) * q; ay_ += (s.y - p.y) * q; }
          for (const o of y_) if (o !== s && !o.ev) { const m = dist(o, s) || 1; if (m < 30) { ax += (s.x - o.x) / m * 90; ay_ += (s.y - o.y) / m * 90; } else if (m < 130) { ax += (o.x - s.x) / m * 14; ay_ += (o.y - s.y) / m * 14; } }
          const k = dist(s, del); if (k < 105) { ax += (del.x - s.x) / k * 150; ay_ += (del.y - s.y) / k * 150; } if (k < 22) { s.yok = true; g.toz(s.x, s.y, s.c); g.ses(300, .4, 'sine', 50); g.soyle('Kara delik bir yıldız yuttu'); g.yara('Kara delik doydu. Bu gece aya ' + g.skor + ' yıldız getirdin.'); }
          if (s.x < 60) ax += (60 - s.x) * 9; if (s.x > 540) ax -= (s.x - 540) * 9; if (s.y < 80) ay_ += (80 - s.y) * 9; if (s.y > 540) ay_ -= (s.y - 540) * 9;
          s.vx = (s.vx + ax * dt) * (1 - 2 * dt); s.vy = (s.vy + ay_ * dt) * (1 - 2 * dt); s.x = clamp(s.x + s.vx * dt, 14, 586); s.y = clamp(s.y + s.vy * dt, 14, 586);
          if (dist(s, ay) < R - 14) { s.ev = true; const a = rnd(0, TAU), q = rnd(0, 34); s.hx = ay.x + Math.cos(a) * q; s.hy = ay.y + Math.sin(a) * q; g.puan(1, s.x, s.y, '#ffe27a'); }
        }
        y_ = y_.filter(s => !s.yok);
        if (y_.every(s => s.ev)) { yeni(); g.soyle(dalga + '. sürü'); }
      },
      ciz(c) {
        const Y = On({ gok: ['#0c1c4a', '#2f6a8a'], yildiz: .9, yer: '#2a3a6a', gunesRenk: '#e0e8ff', guc: .75, ortam: .7 }), X = KX;
        for (let i = 0; i < 7; i++) U.elips(-6 + i * 2, Y(625), -4, 1.6, 1 + kesr(i) * .5, .6, i % 2 ? '#12364c' : '#184458', { parlak: 0 }); for (let i = 0; i < 9; i++) Sus.cam(-5 + i * 1.25, Y(590) - kesr(i) * .3, -3.2, .5 + kesr(i + 3) * .3, '#123a44'); for (let i = 0; i < 3; i++) Sus.bulut(X((i * 260 + g.t * 6) % 760 - 80), Y(150 + i * 140), -5, .8, '#41608e');
        for (let i = 0; i <= 30; i++) { const u = i / 30, q = TAU * (.1 + .52 * u), r = (R - 12) / 60, k = Math.sin(u * Math.PI); U.kure(X(ay.x) + Math.cos(q) * r, Y(ay.y) - Math.sin(q) * r, -.5, .06 + k * .33, '#ffeeb0', { isik: .55 }); } U.grup([X(ay.x) - .42, Y(ay.y) - .95, -.15], { r: [0, 0, .3] }, () => { Sus.goz(0, 0, .1, .06, .13, 1, 1); U.elips(0, -.17, .1, .09, .03, .03, '#a86a3a'); for (const s of [-1, 1]) U.elips(s * .24, -.1, .08, .07, .04, .03, '#ffb0a0'); });
        for (let i = 0; i < 34; i++) { const u = (i / 34 + g.t * .12) % 1, q = i * 2.4 + g.t * (2.2 - u), r = .32 + u * .75; U.kure(X(del.x) + Math.cos(q) * r, Y(del.y) + Math.sin(q) * r * .78, -.3, .035 + u * .05, ['#ffb07a', '#f0588a', '#a04ac0'][i % 3], { isik: 1, saydam: 1 - u * .8 }); } for (const [r, k] of [[.5, '#ff9d6a'], [.64, '#d0407a'], [.78, '#7a3aa0']]) U.halka(X(del.x), Y(del.y), -.3, r, k, { r: [TAU / 4 - .25, 0, 0], isik: .8 }); U.kure(X(del.x), Y(del.y), -.2, .4, '#050510', { parlak: 1 });
        const yil = (s, o) => { U.grup([X(s.x), Y(s.y), 0], { s: 1.1, r: [0, Math.sin(g.t * 1.6 + s.f) * .5, Math.sin(g.t * 2 + s.f) * .3] }, () => { for (let i = 0; i < 5; i++) { const q = i * TAU / 5 + TAU / 4; U.grup([Math.cos(q) * .16, Math.sin(q) * .16, 0], { r: [0, 0, q - TAU / 4] }, () => U.koni(0, .04, 0, .13, .28, s.c, o)); } U.elips(0, 0, 0, .18, .18, .13, s.c, o); for (const k of [-1, 1]) U.kure(k * .065, .03, .12, .032, '#4a2a20'); U.elips(0, -.06, .12, .035, dist(s, p) < 110 && !s.ev ? .04 : .015, .02, '#8a3a30'); }); }; for (const s of y_) yil(s, { isik: .55, parlak: .5 });
        kuyruk.forEach(([x, y], i) => { if (i % 2) U.kure(X(x), Y(y), -.1, .24 * (1 - i / 24), i < 8 ? '#eafcff' : '#7fdcff', { isik: 1, saydam: (1 - i / 22) * .55 }); }); const yn = (p.vx || 0) < 0 ? -1 : 1;
        U.grup([X(p.x), Y(p.y), .3], { s: 1.15, r: [0, yn * .75, clamp((p.vy || 0) / -900, -.3, .3) * yn] }, () => { const o = { isik: .2, parlak: .5 }; U.elips(0, -.12, -.2, .2, .2, .32, '#dff6ff', o); U.kure(0, .1, .1, .27, '#eafcff', o); U.elips(0, .02, .34, .13, .1, .13, '#ffffff', o); U.kure(0, .06, .47, .05, '#1a2a44'); for (const s of [-1, 1]) { U.elips(s * .24, .1, .05, .07, .2, .12, '#5fc6e8', { r: [0, 0, s * .35], ...o }); U.elips(s * .12, -.3, 0, .06, .12, .08, '#dff6ff', o); } Sus.goz(0, .17, .31, .05, .1); U.halka(0, -.06, .02, .2, '#ffcf3a', { r: [.4, 0, 0], isik: .5 }); U.kure(0, -.14, .2, .06, '#ffcf3a', { isik: .8 }); U.koni(0, .02, -.55, .12, .4, '#8fe8ff', { r: [-1.9 + Math.sin(g.t * 12) * .2, 0, 0], isik: .8 }); }); U.bitir(c);
        c.save(); c.globalCompositeOperation = 'lighter'; isikla(c, ay.x, ay.y, 150, '#ffe9a0', .32); for (const s of y_) isikla(c, s.x, s.y, 44, s.c === '#fff' ? '#ffffff' : s.c, .35); isikla(c, p.x, p.y, 70, '#8fe8ff', .4); c.restore();
      },
      ust(c) { bar(c, dalga + '. sürü', y_.filter(s => s.ev).length / (y_.length || 1), '#ffe27a'); }
    };
  }
});
