# wecahan.com

Next.js, Vercel'de yayınlanır (`main` dalına gönderilen her değişiklik canlıya çıkar).

**Fikir:** CaHan beş harf, her harf bir iş. Yayındaki işin harfi dolu, geliştirilenin yarısı dolu, sıradakinin boştur. Bütün harfler dolunca ad tamamlanır.

## Bir iş ilerlediğinde
`src/data/isler.ts` dosyasında o işin `durum` alanını değiştirin, adını ve adresini yazın. Harf, liste ve yazılar kendiliğinden güncellenir. Ardından `public/onizleme.jpg` paylaşım görselini de yenileyin.

## Diğer dosyalar
- Türkçe ve İngilizce metinler: `src/data/metin.ts`
- Renk ve ölçüler: `src/app/globals.css`. Vurgu rengi yok, dolu harf tek vurgudur.
- Logonun vektör hali: `src/data/logo.ts`
- Eski sayfaların yönlendirmeleri: `next.config.ts`

Türkçe `/`, İngilizce `/en`. Çalıştırma: `npm install`, `npm run dev`.
