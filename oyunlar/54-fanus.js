OYUNLAR.push({
  eklendi: '2027-01-01T07:31:20+03:00',
  id: 'fanus', ad: 'Fanus Gecesi', is: 'Fanusları eşle, göğü ışıkla doldur', tur: 'Bulmaca', uc: true, dugme: ['Fanusu değiştir', 'Havai fişek'],
  hikaye: 'Dilek gecesinde köyün bütün fanusları çınarın dallarına takıldı, evler karanlıkta kaldı. Aynı renkleri buluştur: kurtulan her fanus göğe yükselir, aşağıda bir pencere daha aydınlanır.',
  nasil: ['Nişan al ve bırak. Aynı renkten üçü buluşunca uçar; parlayanlar o atışla kurtulur.', 'Üst üste üç isabet gökkuşağı fanusu, yirmi beş fanus havai fişek kazandırır.', 'Bütün evler aydınlanınca yeni gece başlar. Boş atışlar dalı alçaltır, fanuslar ışıklı ipi geçmesin.'],
  dokun: 'Basılı tutup nişan al, bırak', tus: 'Fare: basılı tutup nişan al, bırak · Klavye: sağ, sol, boşluk', demoSure: 6,
  demo(g) { g.oyun.oto(); },
  kur(g) {
    const W = 9, DY = .87, TOP = 4.6, ALT = 9, DIP = -4.35, KEN = 4.25, GOK = 6, FIS = 7, EV = 10;
    const REN = ['#ff3f66', '#ffb31f', '#2fc978', '#3d94ff', '#a763ff', '#ff7a2a', '#ffffff', '#ffe9a0'];
    const GECE = [['#0b1440', '#7a4a9c'], ['#071c3c', '#2f7a92'], ['#1a0f3e', '#b0507c'], ['#0a1838', '#5868b8'], ['#140c34', '#c06a4a']];
    const FENER = [[0, -.46], [.19, -.46], [.25, -.4], [.36, -.2], [.43, .04], [.43, .18], [.36, .33], [.22, .42], [0, .45]];
    let sat = [], kay = 0, uc = null, el, son, aci = TAU / 4, bos = 0, giden = [], uzak = [], kiv = [], halka = [], iz = [], tut = false, ot = 0, zin = 0, atil = 0, in_ = 5, gece = 1, isik = 0, yanan = 0, top = 0, fis = 1, kutla = 0, sev = 0, kalp = 0, bek = 0, yol_ = null;
    const say = () => Math.min(6, 3 + gece), hak = () => Math.max(3, 5 - (gece / 3 | 0)), gerek = () => 40 + gece * 10;
    const PX = (r, x) => x - (W - 1) / 2 + ((r + kay) % 2 ? .25 : -.25), PY = r => TOP - r * DY + in_;
    const hucre = k => ({ k, kul: gece > 1 && Math.random() < Math.min(.16, gece * .035), x: 0, y: 0, vx: 0, vy: 0, p: 0 });
    const satir = () => { let o = 0; return Array.from({ length: W }, (_, i) => hucre(o = i && Math.random() < .45 ? o : Math.random() * say() | 0)); };
    const doldur = () => { sat = []; kay = 0; for (let i = 0; i < 5; i++) sat.push(satir()); in_ = 5; };
    const her = f => { for (let r = 0; r < sat.length; r++) for (let x = 0; x < W; x++) if (sat[r][x]) f(sat[r][x], r, x); };
    const kom = (r, x) => { const s = (r + kay) % 2 ? 0 : -1; return [[r, x - 1], [r, x + 1], [r - 1, x + s], [r - 1, x + s + 1], [r + 1, x + s], [r + 1, x + s + 1]].filter(([a, b]) => b >= 0 && b < W && sat[a]?.[b]); };
    const renk = () => { const v = []; her(q => { if (!q.kul && !v.includes(q.k)) v.push(q.k); }); return v.length ? pick(v) : Math.random() * say() | 0; };
    doldur(); el = renk(); son = renk();
    const kaplan = (r, x, f) => { const L = [[r, x]], D = new Set([r * W + x]); for (let i = 0; i < L.length; i++) for (const [a, b] of kom(...L[i])) if (!D.has(a * W + b) && f(sat[a][b])) { D.add(a * W + b); L.push([a, b]); } return L; };
    // Gökkuşağı fanusu, değdiği yerde en kalabalık grubun rengini alır
    const renkSec = (r, x, k) => { if (k !== GOK) return k; let e = 0, b = null; for (const [a, c] of kom(r, x)) { const q = sat[a][c]; if (q.kul) continue; const n = kaplan(r, x, h => !h.kul && h.k === q.k).length; if (n > e) { e = n; b = q.k; } } return b ?? renk(); };
    const kume = (r, x, k) => { if (k === FIS) { const L = []; her((q, a, b) => { if (Math.hypot(PX(a, b) - PX(r, x), PY(a) - PY(r)) < 1.95) L.push([a, b]); }); return L; } const c = renkSec(r, x, k), L = kaplan(r, x, q => !q.kul && q.k === c); return L.length > 2 ? L : []; };
    const deg = (x, y) => { for (let r = 0; r < sat.length; r++) if (Math.abs(PY(r) - y) < .9) for (let i = 0; i < W; i++) if (sat[r][i] && Math.hypot(PX(r, i) - x, PY(r) - y) < .84) return true; return false; };
    const yol = a => { let x = 0, y = DIP, vx = Math.cos(a), vy = Math.sin(a), t = 0; const L = []; for (let i = 0; i < 420; i++) { x += vx * .08; y += vy * .08; t += .08; if (Math.abs(x) > KEN) { x = Math.sign(x) * KEN; vx *= -1; } if (i % 6 === 0) L.push([x, y]); if (y > TOP + in_ || deg(x, y)) break; } return { x, y, L }; };
    const yer = (x, y) => { let e = 1e9, k = null; for (let r = 0; r <= sat.length; r++) for (let i = 0; i < W; i++) if (!sat[r]?.[i] && (r === 0 || kom(r, i).length)) { const d = Math.hypot(PX(r, i) - x, PY(r) - y); if (d < e) { e = d; k = [r, i]; } } return k; };
    const can = (i, v = .1) => { g.ses(nota(i), .7, 'sine', nota(i), v); g.ses(nota(i) * 2.01, .35, 'sine', nota(i) * 2, v * .35); };
    const kivil = (x, y, k, n, v) => { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), q = rnd(.25, 1) * v; kiv.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, t: 0, o: rnd(.45, 1), k, r: rnd(.5, 1) }); } if (kiv.length > 260) kiv.splice(0, kiv.length - 260); };
    const fisek = (x, y, k) => { kivil(x, y, k, 34, rnd(4, 6.5)); halka.push({ x, y, t: 0, k, r: 2.6 }); g.ses(110, .4, 'triangle', 45, .12); };
    const ucur = (r, x, t) => { const q = sat[r][x]; giden.push({ x: PX(r, x) + q.x, y: PY(r) + q.y, k: q.k, vx: rnd(-.5, .5), vy: 0, t: -t, f: rnd(0, 6) }); sat[r][x] = null; };
    const kirp = () => { while (sat.length && sat[sat.length - 1].every(v => !v)) sat.pop(); };
    const iner = () => { kay++; sat.unshift(satir()); in_ += DY; };
    const aydin = n => { isik += n; top += n; if (top >= 25) { top -= 25; if (fis < 5) fis++; g.soyle('Havai fişek kazandın!'); } };
    const sonGece = () => { kutla = .001; sev = 4; let n = 0; her((q, r, x) => ucur(r, x, .3 + (n++) * .045)); sat = []; g.puan(20 + gece * 5, 300, 250, '#ffe27a'); g.soyle(`${gece}. gece: Köy ışıl ışıl!`); [0, 2, 4, 5, 7].forEach(i => can(i + 2, .07)); };
    const kon = () => {
      const k = yer(uc.x, uc.y), q = uc; uc = null; if (!k) return;
      const [r, x] = k; while (sat.length <= r) sat.push(Array(W).fill(null));
      const L = kume(r, x, q.k), c = q.k === FIS ? 1 : renkSec(r, x, q.k), h = hucre(c); h.kul = false; h.x = q.x - PX(r, x); h.y = q.y - PY(r); sat[r][x] = h;
      const X = PX(r, x), Y = PY(r), guc = q.k === FIS ? 9 : 3.2; her((o, a, b) => { const dx = PX(a, b) - X, dy = PY(a) - Y, d = Math.hypot(dx, dy); if (d > .1 && d < 3) { o.vx += dx / d * guc / d; o.vy += dy / d * guc / d; } });
      if (L.length) {
        zin++; bos = 0; sev = 1.4; if (q.k === FIS) { if (!L.some(([a, b]) => a === r && b === x)) L.push([r, x]); fisek(X, Y, 1); fisek(X, Y, 0); g.shake = .3; }
        for (const [a, b] of L) for (const [m, n] of kom(a, b)) sat[m][n].kul = false;
        L.sort((a, b) => Math.hypot(PX(...a) - X, PY(a[0]) - Y) - Math.hypot(PX(...b) - X, PY(b[0]) - Y)); L.forEach(([a, b], i) => ucur(a, b, .06 + i * .055));
        const S = new Set(); for (let i = 0; i < W; i++) if (sat[0][i] && !S.has(i)) for (const [a, b] of kaplan(0, i, () => true)) S.add(a * W + b);
        let n = 0; her((o, a, b) => { if (!S.has(a * W + b)) { ucur(a, b, .25 + L.length * .055 + n * .05); n++; } });
        halka.push({ x: X, y: Y, t: 0, k: c, r: 1 + L.length * .22 }); const p = ekr(X, Y, 0); g.puan(L.length + n * 2 + (zin > 1 ? zin : 0), p[0], clamp(p[1], 90, 480), REN[c]); aydin(L.length + n);
        if (q.k !== FIS && zin % 3 === 0) { el = GOK; g.soyle('Üç isabet! Gökkuşağı fanusu'); } else if (n > 3) g.soyle(`${n} fanus birden kurtuldu!`);
      } else { zin = 0; g.ses(170, .1, 'triangle', 120, .1); if (++bos >= hak()) { bos = 0; iner(); g.ses(120, .35, 'sine', 80, .12); } }
      kirp(); if (isik >= gerek()) return sonGece(); while (sat.length < 4) iner();
      const v = []; her(o => v.push(o.k)); for (const ad of [0, 1]) { const k = ad ? son : el; if (k < GOK && !v.includes(k)) { if (ad) son = renk(); else el = renk(); } }
      if (sat.length > ALT) g.bit(`Işıklı ip dalgalandı, gece bitti. ${g.skor} puanla ${gece}. geceye kadar geldin.`);
    };
    const at = () => { if (uc || g.bitti || kutla || in_ > 1.5) return; uc = { x: 0, y: DIP, vx: Math.cos(aci), vy: Math.sin(aci), k: el, d: 0 }; if (el === FIS) fis--; el = son; son = renk(); atil = .25; g.ses(260, .22, 'sine', 620, .09); };
    // Işık lekeleri: toplamalı karışımla basılan küçük ön çizimler
    const leke = {}, parla = (c, x, y, z, r, k, a = 1) => { if (typeof document === 'undefined' || a <= .01) return; const s = leke[k] ??= (() => { const e = document.createElement('canvas'); e.width = e.height = 64; const b = e.getContext('2d'), d = b.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, k); d.addColorStop(.35, k + '77'); d.addColorStop(1, k + '00'); b.fillStyle = d; b.fillRect(0, 0, 64, 64); return e; })(); const p = ekr(x, y, z), b = r * 760 / (14.6 - z); c.globalAlpha = Math.min(1, a); c.drawImage(s, p[0] - b, p[1] - b, b * 2, b * 2); };
    const renkli = k => k === GOK ? `hsl(${g.t * 160 % 360 | 0} 95% 62%)` : REN[k], onalti = k => { if (k !== GOK) return REN[k]; const h = g.t * .45 % 1; return '#' + [0, 2 / 3, 1 / 3].map(o => Math.round((.55 + .45 * Math.cos(TAU * (h + o))) * 255).toString(16).padStart(2, '0')).join(''); };
    const evler = Array.from({ length: EV }, (_, i) => ({ x: -6.6 + i * 1.47, y: -4.3 + kesr(i + 20) * .3, z: -6 - kesr(i + 40) * 1.4, s: .85 + kesr(i) * .25 }));
    return {
      dugme(i) { if (uc || kutla) return; if (i) { if (el === FIS) { el = renk(); return; } if (!fis) { g.soyle('Havai fişek kalmadı'); return; } el = FIS; g.ses(500, .15, 'triangle', 800, .07); } else if (el === FIS) el = renk(); else { [el, son] = [son, el]; g.ses(420, .08, 'sine', 560, .07); } },
      oto() { if (uc || kutla || in_ > .3 || (ot += 1 / 60) < .5) return; let e = -1e9, b = aci; for (let a = .22; a < Math.PI - .22; a += .045) { const y = yol(a), k = yer(y.x, y.y); if (!k) continue; const n = kume(k[0], k[1], el).length * 3 - k[0] * .4; if (n > e) { e = n; b = a; } } aci = b; ot = 0; at(); },
      adim(dt) {
        atil -= dt; sev = Math.max(0, sev - dt); in_ = Math.max(0, in_ - Math.max(1.2, in_ * 5) * dt); yanan = yak(yanan, Math.min(1, isik / gerek()) * EV, 2, dt); const o = ekr(0, DIP, 0);
        if (g.mode === 'key') { aci = clamp(aci - g.ax * 1.2 * dt, .16, Math.PI - .16); if (g.hit) at(); }
        else if (g.ptr.down) { const dx = g.ptr.x - o[0], dy = o[1] - g.ptr.y; bek = Math.hypot(dx, dy); if (bek > 26) { const s = dy < -6 ? -1 : 1, h = clamp(Math.atan2(dy * s, dx * s), .16, Math.PI - .16); aci = yak(aci, h, 30, dt); } tut = true; } else if (tut) { tut = false; if (bek > 26) at(); }
        if (uc) { iz.push({ x: uc.x, y: uc.y, k: uc.k, t: 0 }); for (let i = 0; i < 5 && uc; i++) { uc.x += uc.vx * 19 * dt / 5; uc.y += uc.vy * 19 * dt / 5; if (Math.abs(uc.x) > KEN) { uc.x = Math.sign(uc.x) * KEN; uc.vx *= -1; kivil(uc.x, uc.y, uc.k, 7, 2.4); g.ses(340, .05, 'sine', 280, .05); } if (uc.y > TOP + in_ || deg(uc.x, uc.y)) kon(); } }
        for (const q of iz) q.t += dt; iz = iz.filter(q => q.t < .35);
        her(q => { q.vx += (-210 * q.x - 13 * q.vx) * dt; q.vy += (-210 * q.y - 13 * q.vy) * dt; q.x = clamp(q.x + q.vx * dt, -1, 1); q.y = clamp(q.y + q.vy * dt, -1, 1); });
        for (const q of giden) { const e = q.t; q.t += dt; if (e <= 0 && q.t > 0) { kivil(q.x, q.y, q.k, 7, 3); can(3 + (giden.indexOf(q) % 12), .07); uzak.push({ x: q.x * 1.9 + rnd(-1, 1), y: rnd(-1.5, 5), k: q.k, z: -11 - rnd(0, 3), f: rnd(0, 6), v: rnd(.1, .26) }); if (uzak.length > 80) uzak.shift(); } if (q.t > 0) { q.vy += 7 * dt; q.x += (q.vx + Math.sin(q.t * 5 + q.f) * .7) * dt; q.y += q.vy * dt; } } giden = giden.filter(q => q.t < 1.9);
        for (const q of uzak) { q.y += q.v * dt; if (q.y > 9) q.y = -1; }
        for (const q of kiv) { q.t += dt; q.vy -= 3.4 * dt; q.vx *= 1 - 1.6 * dt; q.vy *= 1 - 1.6 * dt; q.x += q.vx * dt; q.y += q.vy * dt; } kiv = kiv.filter(q => q.t < q.o); for (const q of halka) q.t += dt; halka = halka.filter(q => q.t < .6);
        if (kutla) { const e = kutla; kutla += dt; if (Math.floor(e * 2.5) !== Math.floor(kutla * 2.5) && kutla < 3.4) fisek(rnd(-3.5, 3.5), rnd(-.5, 3.8), Math.random() * 6 | 0); if (kutla > 4.2) { kutla = 0; gece++; isik = 0; bos = 0; doldur(); el = renk(); son = renk(); g.soyle(gece === 2 ? 'Küllü fanus yanındakiyle açılır' : `${gece}. gece başlıyor`); } }
        if (sat.length > ALT - 1 && (kalp += dt) > .9) { kalp = 0; g.ses(80, .16, 'sine', 55, .14); }
        yol_ = null;
      },
      ciz(c) {
        const [g0, g1] = GECE[(gece - 1) % GECE.length], tehlike = sat.length > ALT - 2, ty = TOP + .78 + in_, ly = TOP - (ALT - .45) * DY;
        U.sahne({ goz: [0, -1.4, 14.6], hedef: [0, -.5, 0], aci: 43, gok: [g0, g1], yildiz: .9, yer: '#3a3470', gunes: [-.3, .6, .9], gunesRenk: '#d8d4ff', guc: .6, ortam: .55, alan: 8, sis: [30, 75] }); U.profil = FENER;
        // Gök, dağlar, köy ve göl
        U.kure(5.2, 5.4, -14, 1.35, '#fff3cf', { isik: 1 }); U.kure(4.75, 5.65, -12.9, .3, '#efdcb0', { isik: 1 });
        for (let i = 0; i < 8; i++) U.koni(-11 + i * 3.1, -3.4, -16 - kesr(i) * 3, 3.2 + kesr(i + 2), 2.6 + kesr(i + 6) * 2.4, i % 2 ? '#2b2c66' : '#343574', { parlak: 0 }); for (let i = 0; i < 11; i++) U.elips(-10 + i * 2, -5.1, -8.4 - kesr(i + 3) * 2, 1.9, .95 + kesr(i + 8) * .5, 1.2, i % 2 ? '#25305c' : '#2c3a68', { parlak: 0 });
        evler.forEach((e, i) => { const a = clamp(yanan - i, 0, 1); U.grup([e.x, e.y - .35, e.z], { s: e.s }, () => { U.yumusak(0, .4, 0, 1, .85, .9, a ? '#f0cfa8' : '#59548a', { isik: a * .25 }); U.grup([0, .82, 0], { r: [0, TAU / 8, 0] }, () => U.koni(0, .28, 0, .8, .6, a ? '#c8503f' : '#4a3c6c')); for (const s of [-1, 1]) U.kutu(s * .25, .45, .46, .22, .26, .04, a ? '#ffdf7a' : '#2a2850', { isik: a }); }); });
        U.kutu(0, -6.3, -2, 60, .1, 11.5, '#1f2f66', { parlak: 1 }); for (const q of [[-5.9, -4], [6, -3.6], [-7.2, -5], [7.4, -5.2]]) Sus.cam(q[0], -4.6, q[1], 1.5, '#1f4a50');
        // Çınarın dalı ve ışıklı ip
        U.cubuk([-6, ty + .2, -.35], [6, ty, -.35], .24, '#6a4536', { parlak: .05 }); for (let i = 0; i < 30; i++) U.elips(-5.6 + i * .39, ty + .1 + kesr(i) * .45, -.5 + kesr(i + 5) * .6, .42, .2, .3, ['#2f6b50', '#3f8058', '#26584a'][i % 3], { parlak: .05, r: [0, 0, kesr(i + 9) - .5 + Math.sin(g.t + i) * .06] }); for (const s of [-1, 1]) { U.cubuk([s * 4.98, -6.3, -.4], [s * 4.98, 7.5, -.4], .13, '#54394a', { parlak: .2 }); for (let i = 0; i < 4; i++) U.halka(s * 4.98, -4 + i * 2.6, -.4, .17, '#8a6a5a'); }
        for (let i = 0; i < 25; i++) { const x = -4.9 + i * .408; U.kure(x, ly - Math.sin(i / 24 * Math.PI) * .18, 0, .085, tehlike ? '#ff4a5a' : i % 2 ? '#ffe27a' : '#ff9ac0', { isik: 1 }); }
        // Fanus: kâğıt gövde, çember, her renge ayrı süs ve alev
        const isi = [], fan = (x, y, k, o = {}) => {
          const { s = 1, z = 0, a = 1, kul = false, p = 0, e = 0 } = o, q = { isik: clamp(.38 + p * .4, 0, 1), parlak: .35, saydam: a }, rn = kul ? '#77738c' : onalti(k);
          U.grup([x, y, z], { s, r: [0, 0, e] }, () => {
            if (k === FIS && !kul) { U.silindir(0, 0, 0, .25, .62, '#e8344a', { saydam: a, parlak: .8 }); U.koni(0, .46, 0, .31, .34, '#ffd23f', { saydam: a, parlak: .8 }); for (const m of [-.15, .1]) U.silindir(0, m, 0, .262, .09, '#fff4d8', { saydam: a }); U.cubuk([.1, -.3, -.1], [.1, -.75, -.1], .035, '#c89a5a', { saydam: a }); return; }
            U.koy('torna', 0, 0, 0, 1, 1, 1, rn, kul ? { parlak: .1, saydam: a } : q); U.silindir(0, -.45, 0, .2, .05, '#7a4a34', { saydam: a }); if (kul) { U.elips(.12, .1, .36, .1, .06, .04, '#9c98b0', { saydam: a }); U.elips(-.15, -.08, .36, .08, .05, .04, '#9c98b0', { saydam: a }); return; }
            const b = { isik: .75, saydam: a }, w = '#fff6e0';
            if (k === 0) for (const m of [-.13, .23]) U.halka(0, m, 0, m > 0 ? .43 : .41, w, b); else if (k === 1) for (const m of [-.2, 0, .2]) U.kure(m, .08, .41 - Math.abs(m) * .35, .065, w, b); else if (k === 2) for (const m of [-.5, 0, .5]) U.elips(Math.sin(m) * .41, .08, Math.cos(m) * .41, .035, .25, .04, w, b); else if (k === 3) U.elips(0, .1, .42, .15, .15, .03, w, b); else if (k === 4) U.kutu(0, .1, .42, .2, .2, .04, w, { ...b, r: [0, 0, TAU / 8] }); else if (k === 5) for (const m of [-.14, .14]) U.kutu(m, .1, .4, .07, .27, .04, w, { ...b, r: [0, 0, m * 4] });
            U.koni(0, -.36, 0, .09, .2 + Math.sin(g.t * 13 + x * 9) * .03, '#fff0a0', { isik: 1, saydam: a });
          }); if (!kul) isi.push([x, y, z, s, rn, a, p]);
        };
        let hed = null, kur_ = null; if (!uc && !kutla && !g.sessiz && in_ < .5) { yol_ ??= yol(aci); hed = yer(yol_.x, yol_.y); if (hed) kur_ = new Set(kume(hed[0], hed[1], el).map(([a, b]) => a * W + b)); }
        her((q, r, x) => { const p = kur_?.has(r * W + x) ? .5 + Math.sin(g.t * 9) * .5 : 0; fan(PX(r, x) + q.x, PY(r) + q.y, q.k, { kul: q.kul, p, e: Math.sin(g.t * 1.4 + x * 1.7 + r) * .05 + q.vx * .05, s: 1 + p * .05 }); });
        for (const q of giden) { const u = Math.max(0, q.t); fan(q.x, q.y, q.k, { z: u ? .5 + u * .8 : 0, s: q.t < 0 ? 1 + clamp(.3 + q.t, 0, .3) * .5 : 1.1, p: 1, e: Math.sin(u * 5 + q.f) * .14 }); }
        if (uc) { fan(uc.x, uc.y, uc.k, { z: .1, e: uc.k === FIS ? Math.atan2(uc.vy, uc.vx) - TAU / 4 : -uc.vx * .2, p: .6 }); U.isik(uc.x, uc.y, 1, onalti(uc.k), 4); } else if (hed) U.halka(PX(hed[1] * 0 + hed[0], hed[1]), PY(hed[0]), 0, .46, onalti(el), { r: [TAU / 4, 0, 0], isik: .9 });
        // Kayık, sapan ve çocuk
        const sal = Math.sin(g.t * 1.3) * .05; U.grup([0, -5.35 + sal, 0], { r: [0, 0, sal * .5] }, () => { U.elips(0, -.2, 0, 2.5, .42, .85, '#8a4f34', { parlak: .5 }); U.elips(0, .02, .02, 2.25, .24, .72, '#5a3226'); for (const s of [-1, 1]) { U.cubuk([s * 2.1, -.1, 0], [s * 2.62, .42, 0], .1, '#a5623f'); U.kure(s * 2.62, .46, 0, .13, '#ffcf6a', { isik: .9 }); } });
        U.grup([0, DIP - .15 + sal, 0], { r: [0, 0, aci - TAU / 4] }, () => { const k = Math.max(0, atil) * 1.2; U.cubuk([0, -.95, -.15], [0, -.4, -.15], .1, '#c8844a'); for (const s of [-1, 1]) { U.cubuk([0, -.42, -.1], [s * .56, .15, 0], .075, '#d99a5a'); U.cubuk([s * .56, .1, 0], [s * .56, .5, 0], .065, '#d99a5a'); U.cubuk([s * .56, .42, 0], [0, -.38 + k, .1], .025, '#fff0d0'); } });
        if (!uc && !kutla) { fan(0, DIP + sal, el, { z: .15, s: 1 - clamp(atil, 0, 1) * 2.4, p: .3 }); U.isik(0, DIP, 1.2, onalti(el), 3); } if (!kutla) fan(1.45, -4.92 + sal, son, { s: .62, z: .2 });
        const zip = sev ? Math.abs(Math.sin(g.t * 9)) * .28 : 0; U.grup([-1.45, -5.1 + sal + zip, .1], { s: .95, r: [0, .25, 0] }, () => { U.elips(0, 0, 0, .33, .42, .28, '#e8574a'); U.elips(0, .33, .03, .27, .1, .25, '#ffd23f'); U.kure(0, .68, 0, .33, '#f4c9a0'); U.kure(0, .79, -.07, .34, '#4a2c28'); for (const s of [-1, 1]) { U.kure(s * .34, .68, -.02, .09, '#f4c9a0'); const y = sev ? .75 : .05; U.cubuk([s * .28, .2, .05], [s * .55, y, .2], .075, '#c8443a'); U.kure(s * .56, y, .2, .09, '#f4c9a0'); U.kure(s * .18, .58, .27, .055, '#ff9a8a'); } Sus.goz(0, .7, .28, .055, .115, Math.cos(aci), 1); U.elips(0, .54, .31, .07, sev ? .05 : .018, .03, '#8a2f30'); }); U.bitir(c);
        // Işıklar
        c.save(); c.globalCompositeOperation = 'lighter'; parla(c, 5.2, 5.4, -14, 2.6, '#ffe9b0', .4);
        uzak.forEach((q, i) => { const x = q.x + Math.sin(g.t * .4 + q.f) * .5; parla(c, x, q.y, q.z, .5, REN[q.k], .5 + Math.sin(g.t * 2 + i) * .1); parla(c, x, q.y, q.z, .2, '#fff0b0', .9); });
        evler.forEach((e, i) => { const a = clamp(yanan - i, 0, 1); if (a) { parla(c, e.x, e.y + .1, e.z, 1.15, '#ffb850', a * .5); for (let n = 0; n < 4; n++) parla(c, e.x + Math.sin(g.t * 2 + i + n * 2) * .06, -5 - n * .28, -2, .34, '#ffb040', a * (.34 - n * .06)); } });
        for (const [x, y, z, s, k, a, p] of isi) { parla(c, x, y, z, .95 * s, k, a * (.3 + p * .35)); parla(c, x, y - .2 * s, z, .42 * s, '#ffd98a', a * (.5 + Math.sin(g.t * 7 + x * 5 + y) * .07)); }
        for (const q of iz) parla(c, q.x, q.y, 0, .6 * (1 - q.t / .35) + .1, onalti(q.k), .55 * (1 - q.t / .35)); for (const q of kiv) { const f = 1 - q.t / q.o; parla(c, q.x, q.y, .3, .26 * q.r, REN[q.k], f); parla(c, q.x, q.y, .3, .11 * q.r, '#ffffff', f); }
        if (yol_ && !kutla && !uc && !g.sessiz) { const L = yol_.L, n = L.length; for (let i = 1; i < n; i++) { const f = (g.t * 3) % 1, a = L[i], b = L[Math.min(n - 1, i + 1)], at = Math.abs(a[0] - b[0]) > 2 ? 0 : f; parla(c, a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at, 0, .2, '#ffffff', .95 - i / n * .45); } }
        for (const q of halka) { const u = q.t / .6, p = ekr(q.x, q.y, 0); c.globalAlpha = (1 - u) * .8; c.strokeStyle = REN[q.k]; c.lineWidth = 9 * (1 - u) + 1; c.beginPath(); c.arc(p[0], p[1], q.r * 52 * (1 - (1 - u) ** 3) + 1, 0, TAU); c.stroke(); }
        for (let i = 0; i < 25; i += 2) parla(c, -4.9 + i * .408, ly - Math.sin(i / 24 * Math.PI) * .18, 0, .36, tehlike ? '#ff4a5a' : '#ffcf7a', tehlike ? .5 + Math.sin(g.t * 9) * .4 : .4); c.restore();
      },
      ust(c) {
        text(c, `${gece}. gece`, 22, 520, 25, '#fff', 'left'); rect(c, 22, 540, 150, 16, '#0008', 8); rect(c, 24, 542, Math.max(12, 146 * yanan / EV), 12, '#ffc94a', 6); for (let i = 0; i < hak(); i++) disc(c, 32 + i * 24, 577, 7, i < hak() - bos ? '#8fe0ff' : '#fff3');
        const e = ekr(1.45, -5.5, 0); if (!kutla) text(c, 'sıradaki', e[0], Math.min(584, e[1] + 6), 19, '#fff'); text(c, `Fişek ${fis}`, 578, 528, 25, '#ffd98a', 'right'); if (zin > 1) text(c, `${zin} isabet`, 578, 558, 22, '#fff', 'right');
      }
    };
  }
});
