#!/bin/sh
# sh hepsi.sh [id...]: oyunlari ayni anda dort surecte dener
cd "$(dirname "$0")"; L="$*"
[ -z "$L" ] && L=$(grep -ho "id: '[a-z]*', ad" oyunlar/*.js | cut -d"'" -f2)
echo "$L" | tr ' ' '\n' | xargs -P 4 -I{} sh -c 'node test.mjs {} || echo "HATA: {}"' 2>&1 | grep -v "^ *at "
