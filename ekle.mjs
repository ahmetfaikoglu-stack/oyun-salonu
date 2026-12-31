// node ekle.mjs: oyunlar/ klasöründeki her oyunu salona bağlar.
// "eklendi" alanı olmayan oyuna o anki tarih ve saati yazar; var olan tarihe dokunmaz.
import fs from 'fs';
const simdi = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 19) + '+03:00'; // Türkiye saati
const dosyalar = fs.readdirSync('oyunlar').filter(f => f.endsWith('.js')).sort();
for (const f of dosyalar) {
  const yol = 'oyunlar/' + f, s = fs.readFileSync(yol, 'utf8');
  if (/^\s*eklendi:/m.test(s)) continue;
  const y = s.replace('OYUNLAR.push({', `OYUNLAR.push({\n  eklendi: '${simdi}',`);
  if (y === s) throw Error(yol + ': OYUNLAR.push({ bulunamadı');
  fs.writeFileSync(yol, y); console.log('Yeni oyun:', f, simdi);
}
const h = fs.readFileSync('index.html', 'utf8');
fs.writeFileSync('index.html', h.replace(/(<!-- oyunlar: ekle\.mjs yazar -->\n)[\s\S]*?(<!-- \/oyunlar -->)/, (_, a, b) => a + dosyalar.map(f => `<script src="oyunlar/${f}"></script>\n`).join('') + b));
console.log(dosyalar.length + ' oyun bağlı');
