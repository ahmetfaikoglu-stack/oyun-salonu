{
const $ = i => document.getElementById(i), c = $('cv').getContext('2d');
const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const oku = id => { try { return +localStorage.getItem('salon.' + id) || 0; } catch { return 0; } };
const yaz = (id, v) => { try { localStorage.setItem('salon.' + id, v); } catch { } };
const parmakli = matchMedia('(pointer:coarse)').matches;
// Salondaki türler; eski oyunlarınki burada, yenilerinki kendi dosyasında
for (const [t, l] of Object.entries({
  Bulmaca: 'golge yanki kok terzi kartopu dunku bukalemun nilufer kazi karinca mimar domino salyangoz ev bavul su penguen ikiz aci',
  Beceri: 'fener ruzgar cayci dev coban koyun kure gezegen kaplumbaga balon mantar tren yumak ahtapot zurafa kuyruk', Sakin: 'karagoz esneme ay balina comlek' })) for (const o of OYUNLAR) if (!o.tur && l.split(' ').includes(o.id)) o.tur = t;
let def = null, tur = null, durum = 'yok', son = 0, birik = 0, agir = .016, sayac = 0;

// Eklenme zamanı her yerde Türkiye saatiyle gösterilir
const tarih = s => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(s)).replace(/ (\d\d:\d\d)$/, ', $1').replace(',,', ',');
const sirali = OYUNLAR.map((o, i) => [o, i]).sort((a, b) => new Date(b[0].eklendi) - new Date(a[0].eklendi) || a[1] - b[1]).map(x => x[0]);
$('ozet').textContent = `${OYUNLAR.length} oyun · Son ekleme: ${tarih(sirali[0].eklendi)}`;
// Posterler: her oyun birkaç saniye kendi kendine oynatılır ve o anki sahnesi çizilir
const kuyruk = [], kartlar = []; let ciziyor = false; // posterler ekrana yaklaşınca, sırayla çizilir ki sayfa takılmasın
const siradaki = () => { const f = kuyruk.shift(); ciziyor = !!f; if (!f) return; try { f(); } catch (e) { console.error('Poster çizilemedi', e); } setTimeout(siradaki, 0); };
const goz = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { goz.unobserve(e.target); kuyruk.push(e.target.poster); } if (!ciziyor) siradaki(); }, { rootMargin: '500px' });
for (const o of sirali) {
  const a = document.createElement('a'); a.href = '#' + o.id;
  a.innerHTML = `<canvas width="480" height="480" aria-hidden="true"></canvas><div><b>${o.ad}</b><span>${o.is}</span><time datetime="${o.eklendi}">${o.tur} · Eklendi: ${tarih(o.eklendi)}</time></div>${Date.now() - new Date(o.eklendi) < 7 * 864e5 || o.uc ? `<i>${[Date.now() - new Date(o.eklendi) < 7 * 864e5 && 'Yeni', o.uc && '3D'].filter(Boolean).join(' · ')}</i>` : ''}`;
  $('hall').append(a); kartlar.push({ o, a });
  if (o.kalici) o.oku = () => oku(o.id + '.seviye');
  a.poster = () => {
  const g = new Tur(o, true);
  for (let i = 0; i < (o.demoSure || 4) * 60; i++) { o.demo?.(g, g.t); g.adim(1 / 60); }
  g.parca = []; g.ciz(a.querySelector('canvas').getContext('2d'), .8, true);
  };
  goz.observe(a);
}
// Arama ve tür seçimi
let turu = 'Hepsi'; const duz = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
const suz = () => { const q = duz($('ara').value.trim()); let n = 0; for (const { o, a } of kartlar) { a.hidden = !((turu === 'Hepsi' || turu === o.tur || turu === '3D' && o.uc) && duz([o.ad, o.is, o.tur, o.hikaye].join(' ')).includes(q)); if (!a.hidden) n++; } $('bos').hidden = n > 0; };
$('turler').append(...['Hepsi', 'Bulmaca', 'Beceri', 'Strateji', 'Sakin', 'Aksiyon', '3D'].map(t => { const b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-pressed', t === turu); b.onclick = () => { turu = t; for (const k of $('turler').children) k.setAttribute('aria-pressed', k === b); suz(); }; return b; }));
$('ara').oninput = suz;
$('rast').onclick = () => { location.hash = pick(OYUNLAR).id; };

function boyut() {
  const w = $('frame').clientWidth; if (!w) return;
  const n = Math.round(clamp(w * Math.min(devicePixelRatio || 1, 2.5), 600, 1200)); if ($('cv').width !== n) $('cv').width = $('cv').height = n;
  HUD = clamp(520 / w, 1, 1.5); if (tur && durum !== 'oyna') tur.ciz(c, n / 600, true);
}

const ortu = (t, p, b, l = []) => { $('ol').replaceChildren(...l.map(x => { const e = document.createElement('li'); e.textContent = x; return e; })); $('ol').hidden = !l.length; $('ot').textContent = t; $('op').textContent = p; $('go').textContent = b; $('ov').hidden = false; };
const bilgi = () => { $('sc').textContent = 'Skor ' + tur.skor + (def.can ? ' · Can ' + Math.max(0, tur.can) : ''); $('hs').textContent = 'Rekor ' + oku(def.id); };
// Tam ekran oyunlar kendi tuvalini, göstergesini ve girdisini kurar
const tam = () => { if (def.tam) tur.oyun.bagla($('frame'), { dur, oynuyor: () => durum === 'oyna' }); };
function ac() {
  def = OYUNLAR.find(o => '#' + o.id === location.hash) || null;
  tur?.oyun.kaldir?.(); $('play').classList.remove('tam', 'oyna');
  $('hall').hidden = !!def; $('play').hidden = !def; tur = null; durum = 'yok';
  if (!def) return;
  $('name').textContent = def.ad; $('how').textContent = parmakli ? def.dokun : def.tus; $('ek').hidden = !def.dugme; $('ek').replaceChildren(...(def.dugme || []).map((ad, i) => { const b = document.createElement('button'); b.className = 'b y'; b.textContent = ad; b.onclick = () => { if (durum === 'oyna') { tur.oyun.dugme(i); $('cv').focus({ preventScroll: true }); } }; return b; }));
  if (def.tam) $('play').classList.add('tam');
  tur = new Tur(def); durum = 'bekle'; bilgi(); tam(); boyut(); tur.ciz(c, $('cv').width / 600, sakin);
  ortu(def.ad, def.hikaye, 'Başla', def.nasil); $('go').focus({ preventScroll: true });
}
function basla() {
  Ses.wake();
  if (durum === 'son' || durum === 'bekle' && !def.tam) { tur.oyun.kaldir?.(); tur = new Tur(def); tam(); }
  parmak = null; boyut();
  durum = 'oyna'; if (def.tam) { $('play').classList.add('oyna'); tur.oyun.devam(); } birik = 0; $('ov').hidden = true; $('cv').focus({ preventScroll: true });
}
function dur() {
  if (durum === 'oyna') { durum = 'dur'; $('play').classList.remove('oyna'); tur.oyun.birak?.(); tur.keys = {}; tur.ptr.down = false; if (tur.dok) tur.dok = {}; ortu('Mola', 'Oyun seni bekliyor.', 'Devam et', def.nasil); }
  else if (durum === 'dur') basla();
}
function kare(ts) {
  requestAnimationFrame(kare);
  const dt = Math.min(.1, (ts - son) / 1000); son = ts;
  if (durum !== 'oyna') return;
  birik += dt; if (def.uc && !def.tam) { agir = agir * .97 + dt * .03; if (++sayac > 90 && agir > .03 && U.kalite) { U.kalite--; sayac = 0; agir = .016; } } // yavaş cihazda efekt azalır
  while (birik >= 1 / 60 && !tur.bitti) { tur.adim(1 / 60); birik -= 1 / 60; }
  if (def.tam) tur.oyun.ciz(c, birik * 60); else tur.ciz(c, $('cv').width / 600, sakin);
  if (def.kalici && tur.skor > oku(def.id + '.seviye')) { yaz(def.id + '.seviye', tur.skor); if (tur.skor > oku(def.id)) yaz(def.id, tur.skor); }
  bilgi();
  if (tur.bitti) {
    durum = 'son'; $('play').classList.remove('oyna'); if (document.pointerLockElement) document.exitPointerLock(); const eski = oku(def.id), rekor = tur.skor > eski;
    if (rekor) yaz(def.id, tur.skor);
    bilgi(); ortu(rekor ? 'Yeni rekor: ' + tur.skor : 'Skor: ' + tur.skor, tur.bitti, 'Bir daha');
    $('go').disabled = true; setTimeout(() => { $('go').disabled = false; if (durum === 'son') $('go').focus({ preventScroll: true }); }, 600);
  }
}
new ResizeObserver(boyut).observe($('frame'));
$('go').onclick = basla; $('pause').onclick = dur;
$('back').onclick = () => { location.hash = ''; };
$('snd').onclick = () => { Ses.on = !Ses.on; $('snd').textContent = Ses.on ? 'Ses açık' : 'Ses kapalı'; if (durum === 'oyna') $('cv').focus(); };

const TUS = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 'act' };
addEventListener('keydown', e => {
  if (!def) return;
  if (e.code === 'Escape' || e.code === 'KeyP') return dur();
  const k = TUS[e.code]; if (!k || durum !== 'oyna' || def.tam) return;
  if (e.target.closest?.('button') && k === 'act') return;
  e.preventDefault(); if (e.repeat) return;
  tur.keys[k] = true; if (k === 'act') tur.hit = true; else { tur.mode = 'key'; tur.yon = k; }
});
addEventListener('keyup', e => { const k = TUS[e.code]; if (k && tur) tur.keys[k] = false; });
const konum = e => { const r = $('cv').getBoundingClientRect(); tur.ptr.x = (e.clientX - r.left) / r.width * 600; tur.ptr.y = (e.clientY - r.top) / r.height * 600; tur.mode = 'ptr'; };
// Oyun ekranının tamamı dokunma alanıdır: parmak, oyun karesinin altında da çalışır
let parmak = null; const P = $('play'), cevirir = () => def.cevir || tur.oyun.bakis?.();
const birak = e => {
  if (tur?.dok) delete tur.dok[e.pointerId];
  if (!parmak || e.pointerId !== parmak.id) return;
  if (tur) {
    tur.ptr.down = false; if (def.direksiyon && parmak.dokunma) tur.ptr.x = tur.ptr.y = 300;
    // Kısa dokunuş: sürüklenen oyunlarda eylem, kaydırmalı oyunlarda yön seçimi
    if (e.type === 'pointerup' && durum === 'oyna' && (parmak.dokunma || cevirir()) && !parmak.kaydi && e.timeStamp - parmak.t < (cevirir() ? 600 : 300) && (def.surukle || def.kaydir || def.cevir)) { if (!def.surukle) konum(e); tur.hit = true; }
  }
  parmak = null;
};
P.addEventListener('pointerdown', e => {
  if (durum !== 'oyna' || def.tam || e.target.closest('button,#ov')) return;
  const dokunma = e.pointerType !== 'mouse' || !!def.fareKaydir;
  if (e.pointerType === 'mouse' && e.target !== $('cv')) return;
  // Çok parmaklı oyunlarda her parmak ayrı sayılır
  if (def.coklu) { P.setPointerCapture(e.pointerId); const r = $('cv').getBoundingClientRect(); (tur.dok ??= {})[e.pointerId] = (e.clientX - r.left) / r.width * 600; }
  if (parmak) { if (def.coklu) konum(e); if (def.surukle || def.coklu) tur.hit = true; return; } // ikinci parmak: eylem
  P.setPointerCapture(e.pointerId);
  parmak = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp, dokunma, kaydi: false };
  if (cevirir() || dokunma && (def.surukle || def.kaydir)) return;
  konum(e); tur.ptr.down = true; tur.hit = true;
});
P.addEventListener('pointermove', e => {
  if (durum !== 'oyna' || def.tam) return;
  if (parmak && e.pointerId === parmak.id && cevirir()) { if (Math.hypot(e.clientX - parmak.x0, e.clientY - parmak.y0) > 9) parmak.kaydi = true; if (parmak.kaydi) { const k = 600 / $('cv').clientWidth; tur.oyun.cevir((e.clientX - parmak.x) * k, (e.clientY - parmak.y) * k); parmak.x = e.clientX; parmak.y = e.clientY; } return; }
  if (e.pointerType === 'mouse' && !def.fareKaydir) { if (parmak || e.target === $('cv')) konum(e); return; }
  if (!parmak || e.pointerId !== parmak.id) return;
  if (Math.hypot(e.clientX - parmak.x0, e.clientY - parmak.y0) > 12) parmak.kaydi = true;
  const dx = e.clientX - parmak.x, dy = e.clientY - parmak.y;
  if (def.kaydir) { // ilk adım 24 pikselde; parmak kalkmadan sonraki adımlar 60 pikselde bir
    if (Math.max(Math.abs(dx), Math.abs(dy)) < (parmak.adim ? 60 : 24)) return;
    parmak.adim = true;
    tur.yon = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'r' : 'l' : dy > 0 ? 'd' : 'u';
  } else if (def.surukle) { const k = 600 / $('cv').clientWidth; tur.surukle(dx * k, dy * k); }
  else konum(e);
  parmak.x = e.clientX; parmak.y = e.clientY;
});
for (const n of ['pointerup', 'pointercancel']) P.addEventListener(n, birak);
P.addEventListener('contextmenu', e => e.preventDefault()); // uzun basınca menü açılmasın
addEventListener('blur', () => { if (durum === 'oyna' && !def.molasiz) dur(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && durum === 'oyna' && !def.molasiz) dur(); });
addEventListener('hashchange', ac);
ac(); requestAnimationFrame(kare);
}
