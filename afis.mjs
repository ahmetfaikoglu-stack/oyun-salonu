// node afis.mjs id id...: secilen oyunlarin karelerini tek sayfada (kontrol.html) yan yana cizer
import fs from 'fs';
const ids = process.argv.slice(2), f = fs.readdirSync('oyunlar').sort().filter(f => ids.includes(f.slice(3, -3)));
const js = ['motor.js', 'uc.js', 'kit.js', ...f.map(x => 'oyunlar/' + x)].map(x => `<script>${fs.readFileSync(x, 'utf8')}</script>`).join('\n');
fs.writeFileSync('kontrol.html', `<!DOCTYPE html><meta charset=utf-8><body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(${ids.length > 4 ? 3 : 2},1fr);gap:4px">${js}<script>
for (const o of OYUNLAR) { const k = document.createElement('canvas'); k.width = k.height = 600; k.style.width = '100%'; document.body.append(k); try { const g = new Tur(o); for (let i = 0; i < (o.demoSure || 4) * 60; i++) { o.demo?.(g, g.t); g.adim(1 / 60); } g.banner = null; g.ciz(k.getContext('2d'), 1, true); g.ciz(k.getContext('2d'), 1, true); } catch (e) { console.error(o.id, e); document.title = 'HATA ' + o.id; } }
</script>`);
