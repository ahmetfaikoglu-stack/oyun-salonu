# Oyun salonu

Tarayıcıda oynanan küçük, özgün Türkçe oyunlar. Kurulum gerekmez: `index.html` dosyasını aç.

## Yeni oyun eklemek

1. `oyunlar/` klasörüne yeni bir dosya koy (örnek: `11-ad.js`).
2. `node ekle.mjs` çalıştır. Oyun salona bağlanır, eklenme tarihi ve saati yazılır.
3. Var olan bir dosyayı değiştirince de `node ekle.mjs` çalıştır; tarayıcılar eski dosyayı kullanmasın diye adresler yenilenir.
4. `node test.mjs` ile bütün oyunları dene.

## 3D oyunlar
`uc: true` olan oyunlar `uc.js` motorunu kullanır (WebGL2, dış bağımlılık yok): `U.sahne({...})`, şekiller (`U.kutu`, `U.kure`, `U.grup`...), sonra `U.bitir(c)`.
