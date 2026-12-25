# wecahan.com

Next.js, Vercel'de yayınlanır (`main` dalına gönderilen her değişiklik canlıya çıkar).

**Fikir:** CaHan, Can ve Hakan'ın adlarından gelir (**Ca**n + **Ha**ka**n**). Sayfa açılırken iki ad yazılır, fazla harfler çıkar, logo kalır.

- İş listesi: `src/data/isler.ts`. Yeni iş eklemek ya da durumunu değiştirmek için yalnızca bu dosya yeterli.
- Türkçe ve İngilizce metinler: `src/data/metin.ts`
- Logo ve açılış animasyonu: `src/components/Ad.tsx`, çizimler `src/data/logo.ts`
- Renk ve ölçüler: `src/app/globals.css`
- Eski sayfaların yönlendirmeleri: `next.config.ts`

Türkçe `/`, İngilizce `/en`. Çalıştırma: `npm install`, `npm run dev`.
