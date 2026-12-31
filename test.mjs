// node test.mjs: her oyunu sahte tuvalde çalıştırır (demo pilotu, rastgele girdi, hareketsiz)
import fs from 'fs'; import vm from 'vm';
const grad = { addColorStop() { } };
const c = new Proxy({}, { get: (t, k) => k in t ? t[k] : (...a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) throw Error('NaN ' + String(k)); return grad; }, set: (t, k, v) => (t[k] = v, true) });
const src = ['motor.js', ...fs.readdirSync('oyunlar').sort().map(f => 'oyunlar/' + f)].map(f => fs.readFileSync(f, 'utf8')).join('\n');
const { OYUNLAR, Tur } = vm.runInNewContext(src + ';({OYUNLAR,Tur})', { Math, console });
for (const o of OYUNLAR) for (const mod of ['demo', 'rastgele', 'bos']) {
  const s = [], t = [];
  for (let n = 0; n < 15; n++) {
    const g = new Tur(o); let i = 0;
    for (; i < 60 * 180 && !g.bitti; i++) {
      if (mod === 'demo') o.demo(g, g.t);
      if (mod === 'rastgele' && i % 20 === 0) { if (Math.random() < .5) { g.ptr.x = Math.random() * 600; g.ptr.y = Math.random() * 600; g.ptr.down = Math.random() < .5; g.mode = 'ptr'; g.hit = Math.random() < .5; } else { const k = 'lrud'[Math.random() * 4 | 0]; g.keys = { [k]: true }; g.yon = k; g.mode = 'key'; } }
      g.adim(1 / 60); if (i % 10 === 0) g.ciz(c, 2);
    }
    s.push(g.skor); t.push(Math.round(i / 60));
  }
  const m = a => a.slice().sort((x, y) => x - y)[7];
  console.log(o.id.padEnd(8), mod.padEnd(9), 'skor', m(s), 'sure', m(t));
}
