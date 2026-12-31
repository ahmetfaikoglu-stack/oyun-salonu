// node birlestir.mjs hedef.html: bütün betikleri tek HTML dosyasına gömer
import fs from 'fs';
fs.writeFileSync(process.argv[2], fs.readFileSync('index.html', 'utf8').replace(/<script src="([^"?]+)[^"]*"><\/script>/g, (_, f) => '<script>\n' + fs.readFileSync(f, 'utf8') + '</script>'));
