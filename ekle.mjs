// node ekle.mjs: oyunlar/ klasöründeki her oyunu salona bağlar.
// Oyun ya da motor dosyası değişince de çalıştır (sürüm adresleri yenilenir).
// "eklendi" alanı olmayan oyuna o anki tarih ve saati yazar; var olan tarihe dokunmaz.
import fs from 'fs';
import { createHash } from 'crypto';
const simdi = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 19) + '+03:00'; // Türkiye saati
const dosyalar = fs.readdirSync('oyunlar').filter(f => f.endsWith('.js')).sort();
for (const f of dosyalar) {
  const yol = 'oyunlar/' + f, s = fs.readFileSync(yol, 'utf8');
  if (/^\s*eklendi:/m.test(s)) continue;
  const y = s.replace('OYUNLAR.push({', `OYUNLAR.push({\n  eklendi: '${simdi}',`);
  if (y === s) throw Error(yol + ': OYUNLAR.push({ bulunamadı');
  fs.writeFileSync(yol, y); console.log('Yeni oyun:', f, simdi);
}
// Her betiğin adresine içeriğinin özeti eklenir; dosya değişince tarayıcı yenisini indirir
const surum = f => f + '?v=' + createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
let h = fs.readFileSync('index.html', 'utf8');
h = h.replace(/(<!-- oyunlar: ekle\.mjs yazar -->\n)[\s\S]*?(<!-- \/oyunlar -->)/, (_, a, b) => a + dosyalar.map(f => `<script src="oyunlar/${f}"></script>\n`).join('') + b);
h = h.replace(/<script src="([^"?]+)(\?v=\w+)?">/g, (_, f) => `<script src="${surum(f)}">`);
fs.writeFileSync('index.html', h);
console.log(dosyalar.length + ' oyun bağlı');
