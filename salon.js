{
const $ = i => document.getElementById(i), c = $('cv').getContext('2d');
const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const oku = id => { try { return +localStorage.getItem('salon.' + id) || 0; } catch { return 0; } };
const yaz = (id, v) => { try { localStorage.setItem('salon.' + id, v); } catch { } };
let def = null, tur = null, durum = 'yok', son = 0, birik = 0;

// Eklenme zamanı her yerde Türkiye saatiyle gösterilir
const tarih = s => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(s)).replace(/ (\d\d:\d\d)$/, ', $1').replace(',,', ',');
const sirali = OYUNLAR.map((o, i) => [o, i]).sort((a, b) => new Date(b[0].eklendi) - new Date(a[0].eklendi) || a[1] - b[1]).map(x => x[0]);
$('ozet').textContent = `${OYUNLAR.length} oyun · Son ekleme: ${tarih(sirali[0].eklendi)}`;
// Posterler: her oyun birkaç saniye kendi kendine oynatılır ve o anki sahnesi çizilir
for (const o of sirali) {
  const a = document.createElement('a'); a.href = '#' + o.id;
  a.innerHTML = `<canvas width="600" height="600" aria-hidden="true"></canvas><div><b>${o.ad}</b><span>${o.is}</span><time datetime="${o.eklendi}">Eklendi: ${tarih(o.eklendi)}</time></div>${Date.now() - new Date(o.eklendi) < 7 * 864e5 ? '<i>Yeni</i>' : ''}`;
  $('hall').append(a);
  const g = new Tur(o, true);
  for (let i = 0; i < (o.demoSure || 4) * 60; i++) { o.demo?.(g, g.t); g.adim(1 / 60); }
  g.parca = []; g.ciz(a.querySelector('canvas').getContext('2d'), 1, true);
}

const ortu = (t, p, b, l = []) => { $('ol').replaceChildren(...l.map(x => { const e = document.createElement('li'); e.textContent = x; return e; })); $('ol').hidden = !l.length; $('ot').textContent = t; $('op').textContent = p; $('go').textContent = b; $('ov').hidden = false; };
const bilgi = () => { $('sc').textContent = 'Skor ' + tur.skor + (def.can ? ' · Can ' + Math.max(0, tur.can) : ''); $('hs').textContent = 'Rekor ' + oku(def.id); };
function ac() {
  def = OYUNLAR.find(o => '#' + o.id === location.hash) || null;
  $('hall').hidden = !!def; $('play').hidden = !def; tur = null; durum = 'yok';
  if (!def) return;
  $('name').textContent = def.ad; $('how').textContent = def.tus;
  tur = new Tur(def); durum = 'bekle'; bilgi(); tur.ciz(c, 2, sakin);
  ortu(def.ad, def.hikaye, 'Başla', def.nasil); $('go').focus({ preventScroll: true });
}
function basla() {
  Ses.wake();
  if (durum !== 'dur') tur = new Tur(def);
  durum = 'oyna'; birik = 0; $('ov').hidden = true; $('cv').focus({ preventScroll: true });
}
function dur() {
  if (durum === 'oyna') { durum = 'dur'; tur.keys = {}; tur.ptr.down = false; ortu('Mola', 'Oyun seni bekliyor.', 'Devam et', def.nasil); }
  else if (durum === 'dur') basla();
}
function kare(ts) {
  requestAnimationFrame(kare);
  const dt = Math.min(.1, (ts - son) / 1000); son = ts;
  if (durum !== 'oyna') return;
  birik += dt;
  while (birik >= 1 / 60 && !tur.bitti) { tur.adim(1 / 60); birik -= 1 / 60; }
  tur.ciz(c, 2, sakin); bilgi();
  if (tur.bitti) {
    durum = 'son'; const eski = oku(def.id), rekor = tur.skor > eski;
    if (rekor) yaz(def.id, tur.skor);
    bilgi(); ortu(rekor ? 'Yeni rekor: ' + tur.skor : 'Skor: ' + tur.skor, tur.bitti, 'Bir daha');
    $('go').disabled = true; setTimeout(() => { $('go').disabled = false; if (durum === 'son') $('go').focus({ preventScroll: true }); }, 600);
  }
}
$('go').onclick = basla; $('pause').onclick = dur;
$('back').onclick = () => { location.hash = ''; };
$('snd').onclick = () => { Ses.on = !Ses.on; $('snd').textContent = Ses.on ? 'Ses açık' : 'Ses kapalı'; if (durum === 'oyna') $('cv').focus(); };

const TUS = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 'act' };
addEventListener('keydown', e => {
  if (!def) return;
  if (e.code === 'Escape' || e.code === 'KeyP') return dur();
  const k = TUS[e.code]; if (!k || durum !== 'oyna') return;
  if (e.target.closest?.('button') && k === 'act') return;
  e.preventDefault(); if (e.repeat) return;
  tur.keys[k] = true; if (k === 'act') tur.hit = true; else { tur.mode = 'key'; tur.yon = k; }
});
addEventListener('keyup', e => { const k = TUS[e.code]; if (k && tur) tur.keys[k] = false; });
const konum = e => { const r = $('cv').getBoundingClientRect(); tur.ptr.x = (e.clientX - r.left) / r.width * 600; tur.ptr.y = (e.clientY - r.top) / r.height * 600; tur.mode = 'ptr'; };
$('cv').addEventListener('pointerdown', e => { if (durum !== 'oyna') return; $('cv').setPointerCapture(e.pointerId); konum(e); tur.ptr.down = true; tur.hit = true; });
$('cv').addEventListener('pointermove', e => { if (durum === 'oyna') konum(e); });
for (const n of ['pointerup', 'pointercancel']) $('cv').addEventListener(n, () => { if (tur) tur.ptr.down = false; });
addEventListener('blur', () => { if (durum === 'oyna') dur(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && durum === 'oyna') dur(); });
addEventListener('hashchange', ac);
ac(); requestAnimationFrame(kare);
}
