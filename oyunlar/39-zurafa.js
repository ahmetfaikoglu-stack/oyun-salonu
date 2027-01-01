OYUNLAR.push({
  eklendi: '2027-01-01T03:03:38+03:00',
  id: 'zurafa', ad: 'Zürafa Köprüsü', is: 'Boynunu uzat, karşıya geç', can: 3, uc: true,
  hikaye: 'Zürafa Züzü nehri geçmek istiyor ama yüzme bilmiyor. Neyse ki boynu, karşı kıyıya kadar uzayacak kadar sabırlı.',
  nasil: ['Basılı tut: boyun uzar. Bırak: boyun karşıya doğru eğilir.', 'Başı karşı adaya değerse Züzü kendini çekip geçer. Kısa da uzun da olursa suya düşer.', 'Tam ortadaki çiçeğe denk gelirse 3 puan. İlerledikçe adalar küçülür ve kımıldar.'],
  dokun: 'Basılı tut: uzat · Bırak: eğil', tus: 'Fare: basılı tut ve bırak · Klavye: boşluk', demoSure: 1.15,
  demo(g) { g.ptr.down = g.oyun.uzat(); },
  kur(g) {
    let ada = [{ x: 0, r: 1 }], evre = 'dur', boy = 0, t = 0, kam = 0, gx = 0, seri = 0, sapma = rnd(-.25, .25), dus = 0; const yeni = () => { const a = ada[ada.length - 1], n = g.skor, r = Math.max(.42, .95 - n * .011) * rnd(.85, 1.1); ada.push({ x: a.x + a.r + rnd(1.5, Math.min(4.3, 2.8 + n * .05)) + r, r, s: n > 14 && Math.random() < .5 ? rnd(.7, 1.3) : 0, c: Math.random() * 3 | 0 }); }; for (let i = 0; i < 4; i++) yeni(); let k = 0; const X = a => a.x + (a.s ? Math.sin(g.t * a.s) * .45 : 0), bas = () => gx + .45;
    return {
      uzat() { return evre === 'dur' ? true : evre === 'uza' && boy < X(ada[k + 1]) - bas() + sapma * .6; },
      adim(dt) {
        t += dt; const h = g.hold; kam += (gx + 1.7 - kam) * (1 - Math.exp(-5 * dt)); const a = ada[k + 1];
        if (evre === 'dur') { boy = 0; if (h && t > .15) { evre = 'uza'; t = 0; } } else if (evre === 'uza') { boy += (2.5 + Math.min(2, g.skor * .03)) * dt; if (Math.random() < dt * 14) g.ses(200 + boy * 90, .06, 'sine', 240 + boy * 90, .05); if (!h || boy > 7.5) { evre = 'egil'; t = 0; } }
        else if (evre === 'egil') { if (t > .42) { const f = bas() + boy - X(a), e = U.K ? U.ekran(bas() + boy, .6, 0) : [400, 300]; t = 0; if (Math.abs(f) < a.r) { const tam = Math.abs(f) < Math.max(.13, a.r * .2); evre = 'cek'; seri = tam ? seri + 1 : 0; g.puan(tam ? 3 : 1, ...e, tam ? '#ffd23f' : '#fff'); if (tam) { g.soyle(seri > 1 ? `Tam çiçeğe! ${seri} kez üst üste` : 'Tam çiçeğe!'); g.toz(...e, '#ff8ab0', 20); } a.s = a.s ? 0 : a.s; a.x = X(a); this.bx = gx; } else { evre = 'islan'; dus = 0; g.ses(260, .4, 'sine', 80); g.soyle(f < 0 ? 'Azıcık kısa kaldı' : 'Azıcık uzun oldu'); } } }
        else if (evre === 'cek') { const u = Math.min(1, t / .55), e = u * u * (3 - 2 * u); gx = this.bx + (a.x - this.bx) * e; if (u >= 1) { k++; yeni(); evre = 'dur'; t = 0; sapma = rnd(-.25, .25); } }
        else if (evre === 'islan') { dus += dt; if (dus > .3 && !this.su) { this.su = true; if (U.K) g.toz(...U.ekran(bas() + boy, -.8, 0), '#dff6ff', 26); } if (dus > 1) { this.su = false; evre = 'dur'; t = 0; g.yara('Züzü kafasını sudan çıkardı ve küçük bir balıkla arkadaş oldu.'); } }
      },
      ciz(c) {
        U.sahne({ goz: [kam - 1.4, 4.3, 10.4], hedef: [kam + .2, 1.1, 0], aci: 44, gok: ['#4fa8e8', '#fde6b8'], yer: '#5a9a80', gunes: [-.45, .8, .6], alan: 8.5, sis: [22, 60], merkez: [kam, 0, 0] });
        U.kutu(kam, -1.5, 0, 90, .5, 90, '#2f9ab8', { parlak: .8 }); const k0 = Math.floor(kam / 2); for (let i = k0 - 8; i < k0 + 10; i++) { const f = Math.abs(Math.sin(i * 12.9)); U.elips(i * 2 + Math.sin(g.t + i) * .2, -1.24, f * 6 - 2, .6, .02, .08, '#c8f0f8', { isik: .5 }); U.elips(i * 2, -1, -9 - f * 4, 2.2, 1 + f, 1.5, f > .5 ? '#6bb070' : '#7fc07a', { parlak: .02 }); if (f > .35) { U.silindir(i * 2 + .5, .6, -9 - f * 3, .12, 2, '#8a5a3c'); U.elips(i * 2 + .5, 1.9, -9 - f * 3, 1.3, .35, 1, '#5a9a50', { parlak: .02 }); } }
        for (let i = Math.max(0, k - 2); i < ada.length; i++) { const a = ada[i], x = X(a); U.silindir(x, -.85, 0, a.r * .82, 1.5, '#b87f54', { parlak: .05 }); U.silindir(x, -.1, 0, a.r, .2, ['#8fcc5c', '#9ad06a', '#84c460'][a.c || 0], { parlak: .05 }); if (i > k) { for (let q = 0; q < 5; q++) { const e = q * TAU / 5; U.kure(x + Math.cos(e) * .13, .06, Math.sin(e) * .13, .08, '#ff7fae', { isik: .3 }); } U.kure(x, .1, 0, .08, '#ffe27a', { isik: .5 }); } U.kure(x - a.r * .6, .02, -a.r * .5, .16, '#5a9a50', { parlak: .05 }); }
        const aci = evre === 'egil' ? Math.min(1, t / .4) ** 2 * TAU / 4 : evre === 'cek' ? TAU / 4 : evre === 'islan' ? TAU / 4 + Math.min(.55, dus * 1.4) : 0, L = evre === 'cek' ? Math.max(0, ada[k + 1].x - gx - .45) : boy, S = '#f4c04f', P = '#b8702f';
        U.grup([gx, 0, 0], {}, () => { for (const x of [-.32, .28]) for (const z of [-.16, .16]) { U.cubuk([x, .7, z], [x + (evre === 'cek' ? Math.sin(g.t * 20 + x * 9 + z * 9) * .15 : 0), .05, z], .075, S); U.silindir(x, .05, z, .09, .1, '#6a3f22'); } U.elips(0, .85, 0, .56, .33, .3, S, { parlak: .3 }); for (let i = 0; i < 5; i++) U.elips(-.35 + i * .17, .92 + Math.sin(i * 2) * .1, .27 - Math.abs(i - 2) * .025, .07, .07, .03, P); U.cubuk([-.52, .95, 0], [-.72, .6 + Math.sin(g.t * 4) * .06, 0], .025, S); U.kure(-.73, .56 + Math.sin(g.t * 4) * .06, 0, .06, P);
          U.grup([.45, .95, 0], { r: [0, 0, -aci] }, () => { const B = L + .35; U.cubuk([0, -.1, 0], [0, B, 0], .135, S, { parlak: .3 }); for (let i = 0; i < B / .34 - .5; i++) U.elips(Math.sin(i * 2.3) * .06, i * .34 + .15, .115, .06, .075, .03, P); U.grup([0, B, 0], { r: [0, 0, aci * .85] }, () => { U.elips(.13, .1, 0, .3, .19, .18, S, { parlak: .3 }); U.elips(.36, .04, 0, .14, .12, .14, '#fbe3a8'); for (const s of [-1, 1]) { U.cubuk([-.02, .22, s * .08], [-.05, .44, s * .1], .025, S); U.kure(-.05, .46, s * .1, .05, P); U.elips(-.12, .2, s * .2, .06, .04, .11, S); U.kure(.16, .17, s * .155, .045, '#1a1424', { parlak: 1 }); } }); }); });
        U.bitir(c);
      }
    };
  }
});
