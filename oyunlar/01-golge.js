OYUNLAR.push({
  id: 'golge', ad: 'Gölgeye Kaç', is: "Külahından firar etmiş bir dondurma, öğle güneşinde",
  eklendi: '2027-01-01T00:45:00+03:00',
  hikaye: "Öğle vakti, kızgın bir meydan ve külahından firar etmiş bir dondurma. Tek dostun, tepeden geçen bulutlar.",
  nasil: [
    "Güneşte erir, bulut gölgesinde yeniden serinlersin.",
    "Her kiraz 1 puan. Uzaktaki kiraz için güneşe çıkmaya değer mi, sen karar ver.",
    "Bulutlar zamanla küçülür ve hızlanır."
  ],
  dokun: "Ekranın herhangi bir yerinde parmağını kaydır, dondurma o yöne gider", surukle: true,
  tus: "Fare ya da parmak: dondurma peşinden gelir · Klavye: ok tuşları",
  demo(g, t) { const b = g.oyun.bulut[0]; g.ptr.x = b.x; g.ptr.y = b.y; },
  kur(g) {
    const p = { x: 300, y: 300 }; let erime = 0;
    const yeni = x => ({ x, y: rnd(60, 540), v: rnd(26, 52), s: rnd(1.05, 1.4), top: [[-44, 8, 40], [0, -10, 54], [46, 8, 42], [4, 22, 44]] });
    const bulut = [300, 60, 520, -80].map(yeni); bulut[0].y = 300;
    const kiraz = [];
    const olcek = b => b.s * Math.max(.62, 1 - g.t / 200);
    const golgede = (x, y) => bulut.some(b => b.top.some(q => Math.hypot(x - b.x - q[0] * olcek(b), y - b.y - q[1] * olcek(b)) < q[2] * olcek(b)));
    return {
      bulut, p, kiraz, get erime() { return erime; },
      adim(dt) {
        for (const b of bulut) { b.x += b.v * dt * (1 + g.t / 90); if (b.x > 720) Object.assign(b, yeni(-120)); }
        g.takip(p, 250, dt);
        while (kiraz.length < 3) kiraz.push({ x: rnd(50, 550), y: rnd(70, 550) });
        for (let i = 3; i--;) if (dist(kiraz[i], p) < 42) { g.puan(1, p.x, p.y - 30, '#b3122e'); g.toz(kiraz[i].x, kiraz[i].y, '#d91e3f'); kiraz.splice(i, 1); }
        erime = clamp(erime + (golgede(p.x, p.y) ? -.34 : .15 + g.t / 900) * dt, 0, 1);
        if (erime >= 1) g.bit('Meydanda pembe bir su birikintisi kaldı. Bir de mutlu bir kedi.');
      },
      ciz(c) {
        rect(c, -20, -20, 640, 640, '#ffc95c');
        for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) rect(c, x * 80 - (y % 2) * 40 + 2, y * 76 + 2, 76, 72, (x * 7 + y * 5) % 4 ? '#ffd479' : '#ffdd92', 6);
        c.fillStyle = '#2b4a86a6'; c.beginPath();
        for (const b of bulut) for (const q of b.top) { const s = olcek(b), x = b.x + q[0] * s, y = b.y + q[1] * s; c.moveTo(x + q[2] * s, y); c.arc(x, y, q[2] * s, 0, TAU); }
        c.fill();
        for (const k of kiraz) { line(c, [[k.x - 8, k.y + 4], [k.x + 3, k.y - 17], [k.x + 9, k.y + 6]], '#3c7a2c', 3); disc(c, k.x - 8, k.y + 5, 9, '#d91e3f'); disc(c, k.x + 9, k.y + 7, 9, '#b3122e'); disc(c, k.x - 11, k.y + 2, 2.5, '#fff'); }
        c.save(); c.translate(p.x, p.y); c.scale(1.3, 1.3); c.translate(-p.x, -p.y);
        const r = 22 - erime * 10, y = p.y + Math.sin(g.t * 12) * 1.5;
        oval(c, p.x + 6, p.y + 40, 20 + erime * 16, 7, '#ffb3cc');
        poly(c, [[p.x - 17, y + 4], [p.x + 17, y + 4], [p.x, y + 44]], '#d98a3d'); poly(c, [[p.x + 4, y + 4], [p.x + 17, y + 4], [p.x, y + 44]], '#b86d28');
        disc(c, p.x, y - 4, r, '#ff8fb5'); disc(c, p.x - 7, y - 11, r * .3, '#ffd3e2');
        for (let i = -1; i < 2; i++) oval(c, p.x + i * 13, y + 7 + erime * 12, 5, 6 + erime * 10, '#ff8fb5');
        disc(c, p.x - 6, y - 3, 3, '#3a1020'); disc(c, p.x + 7, y - 3, 3, '#3a1020');
        if (erime > .5) oval(c, p.x, y + 5, 4, 5, '#3a1020'); else line(c, [[p.x - 4, y + 4], [p.x, y + 7], [p.x + 5, y + 4]], '#3a1020', 2.5);
        c.restore();
      },
      ust(c) { bar(c, 'Serinlik', 1 - erime, erime > .6 ? '#ff5a4f' : '#6fd3ff'); }
    };
  }
});
