OYUNLAR.push({
  eklendi: '2027-01-01T02:17:51+03:00',
  id: 'mimar', ad: 'Gölge Mimarı', is: 'Tek bina, iki duvarda iki ayrı gölge', uc: true, kalici: true, cevir: true, dugme: ['Geri al', 'Baştan al'],
  hikaye: 'Belediye tuhaf bir proje istedi: bina önden başka, yandan başka görünecek. Elindeki küp sayısı da belli.',
  nasil: ['Bir kareye dokundukça oradaki kule bir küp yükselir, en tepeden sonra sıfırlanır.', 'İki duvardaki açık renkli deseni gölgelerle tam doldur. Kırmızı, taşan yerdir.', 'Binanın arkasını görmek için parmağını sürükle, her şey döner. Elindeki küplerin hepsini kullan: ne eksik ne fazla.'],
  dokun: 'Dokun: küp ekle · Sürükle: etrafında dön', tus: 'Fare: kareye tıkla, sürükleyerek döndür · Klavye: ok tuşlarıyla seç, boşlukla yükselt', demoSure: 1.5,
  demo(g, t) { const k = Math.round(t * 60); if (k === 1) g.oyun.kur(9); if (k > 5 && k < 60) g.oyun.coz(k % 4 === 0); },
  kur(g) {
    let N, H, h, cz, on, yan, K, bek = 0, kare = [], B, iz = [], ya = .7, yu = .52; const tepe = (a, f) => Array.from({ length: N }, (_, i) => Math.max(...Array.from({ length: N }, (_, j) => a[f(i, j)])));
    const onden = a => tepe(a, (i, j) => j * N + i), yandan = a => tepe(a, (i, j) => i * N + j), top_ = a => a.reduce((x, y) => x + y, 0);
    const kur = b => { B = b; N = b < 4 ? 3 : b < 14 ? 4 : 5; H = N; do { cz = Array.from({ length: N * N }, () => Math.random() < .42 ? 0 : 1 + (Math.random() * H | 0)); if (b < 3) cz = cz.map(x => Math.random() < .4 ? 0 : x); on = onden(cz); yan = yandan(cz); K = top_(cz); } while (K < N + 1 || Math.max(...on) < 2 || new Set([...on, ...yan]).size < 2); h = cz.map(() => 0); iz = []; kare = cz.map((_, i) => ({ i, x: 0, y: 0 })); bek = 0; };
    g.skor = g.seviye(); kur(g.skor + 1); const S = () => 4.4 / N, X = i => (i - (N - 1) / 2) * S();
    const bitti = () => top_(h) === K && onden(h).every((v, i) => v === on[i]) && yandan(h).every((v, i) => v === yan[i]);
    const boya = i => { iz.push(i); h[i] = (h[i] + 1) % (H + 1); g.ses(h[i] ? 300 + h[i] * 90 : 180, .1, 'triangle'); if (bitti()) { bek = .01; g.soyle('İki gölge de tamam!'); g.ses(520, .4, 'triangle', 1040); } };
    return {
      kur, dugme(i) { if (bek) return; if (i) { h.fill(0); iz = []; } else if (iz.length) { const k = iz.pop(); h[k] = (h[k] + H) % (H + 1); g.ses(240, .1, 'triangle', 180); } }, cevir(dx, dy) { ya -= dx * .009; yu = clamp(yu + dy * .006, .12, 1.45); }, coz(v = true) { if (!v || bek) return; const i = cz.findIndex((x, i) => x !== h[i]); if (i >= 0) boya(i); },
      adim(dt) { if (bek) { if ((bek += dt) > 1.3) { g.puan(1, 300, 300); kur(g.skor + 1); } return; } if (U.K) for (const k of kare) [k.x, k.y] = U.ekran(X(k.i % N), h[k.i] * S() * .8, X(k.i / N | 0)); const k = g.sec(kare, 62); if (k) boya(k.i); },
      ciz(c) {
        const s = S(), sy = s * .8, D = 3.1; U.sahne({ goz: U.yor(ya, yu, 11.6, [-.3, .95, -.3]), hedef: [-.3, .95, -.3], aci: 44, gok: ['#f0b48a', '#f7e2c8'], yer: '#c08a6a', gunes: [.75, .85, .55], gunesRenk: '#fff0d8', alan: 7, sis: [50, 120] });
        U.kutu(0, -.3, 0, 40, .3, 40, '#e8c4a0', { parlak: .05 }); U.yumusak(0, -.12, 0, 5.4, .3, 5.4, '#c9785a'); const ax_ = U.K.e[2] < -D, ay_ = U.K.e[0] < -D; U.kutu(0, 2, -D - .1, 5.4, 4.6, .16, '#7a3b4e', { parlak: .1, saydam: ax_ ? .16 : 1 }); U.kutu(-D - .1, 2, 0, .16, 4.6, 5.4, '#6a3145', { parlak: .1, saydam: ay_ ? .16 : 1 }); // duvarın arkasına geçince duvar saydamlaşır
        const a = onden(h), b = yandan(h), par = bek ? .5 + Math.sin(bek * 14) * .3 : 0;
        for (let i = 0; i < N; i++) for (let j = 0; j < H; j++) { const f = (v, d) => v && d ? ['#ffd23f', .55 + par] : v ? ['#ff4f45', .7] : d ? ['#f6dcc6', .25] : null; let r = f(j < a[i], j < on[i]); const y = .12 + (j + .5) * sy; if (r) U.yumusak(X(i), y, -D + .03, s * .9, sy * .9, .1, r[0], { isik: r[1], saydam: ax_ ? .3 : 1 }); r = f(j < b[i], j < yan[i]); if (r) U.yumusak(-D + .03, y, X(i), .1, sy * .9, s * .9, r[0], { isik: r[1], saydam: ay_ ? .3 : 1 }); }
        for (let i = 0; i < N * N; i++) { const x = X(i % N), z = X(i / N | 0), se = g.imlec === kare[i] && g.mode === 'key'; U.yumusak(x, .06, z, s * .92, .12, s * .92, se ? '#ffd23f' : (i % N + (i / N | 0)) % 2 ? '#f4dcc0' : '#ecccaa', { isik: se ? .4 : 0 }); for (let j = 0; j < h[i]; j++) { U.yumusak(x, .12 + (j + .5) * sy, z, s * .86, sy * .96, s * .86, ['#3f9aa0', '#4fb0a8', '#6cc4b0', '#93d6bc', '#bde8cc'][j], { parlak: .45, isik: par * .4 }); for (const m of [-1, 1]) { U.kutu(x + m * s * .18, .12 + (j + .5) * sy, z + s * .431, s * .17, sy * .4, .03, '#ffe9a8', { isik: .5 }); U.kutu(x + s * .431, .12 + (j + .5) * sy, z + m * s * .18, .03, sy * .4, s * .17, '#ffe9a8', { isik: .5 }); } } }
        U.bitir(c);
      },
      ust(c) { rect(c, 14, 10, 572, 42, '#4a1c2ee0', 21); text(c, 'Bölüm ' + B, 34, 32, 24, '#fff', 'left'); const n = K - top_(h); text(c, n < 0 ? `${-n} küp fazla` : `Kalan küp: ${n}`, 566, 32, 24, n < 0 ? '#ff9a90' : '#ffd98a', 'right'); }
    };
  }
});
