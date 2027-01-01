# Oyun salonu

Tarayıcıda oynanan küçük, özgün Türkçe oyunlar. Kurulum gerekmez: `index.html` dosyasını aç.

## Yeni oyun eklemek

1. `oyunlar/` klasörüne yeni bir dosya koy (örnek: `11-ad.js`).
2. `node ekle.mjs` çalıştır. Oyun salona bağlanır, eklenme tarihi ve saati yazılır.
3. Var olan bir dosyayı değiştirince de `node ekle.mjs` çalıştır; tarayıcılar eski dosyayı kullanmasın diye adresler yenilenir.
4. `sh hepsi.sh` ile bütün oyunları dene (tek oyun: `node test.mjs id`).
5. `node afis.mjs id id` seçilen oyunların posterlerini `kontrol.html` içinde yan yana gösterir.

`tur` alanı salondaki süzgeci belirler: Bulmaca, Beceri, Strateji ya da Sakin.

## 3D oyunlar
`uc: true` olan oyunlar `uc.js` motorunu kullanır (WebGL2, dış bağımlılık yok): `U.sahne({...})`, şekiller (`U.kutu`, `U.kure`, `U.grup`...), sonra `U.bitir(c)`. `kit.js` içinde ortak parçalar var: dönen kamera, sonsuz bölümler, geri çekip bırakma, ağaç ve çiçek gibi süsler.

`tam: true` olan oyunlar (Paslı Çarşı) tüm ekranı kaplar; kendi tuvalini, göstergelerini ve girdilerini `bagla(kap, api)` ile kurar, `kaldir()` ile söker. `avlu-motor.js` bu oyunun çizim motorudur (gölge, seken ışık, doku üretimi), `avlu-harita.js` haritası, çarpışması ve yol bulmasıdır.
