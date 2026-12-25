/**
 * Adın her harfi bir iştir: C, a, H, a, n (bu sırayla).
 *
 * Bir iş ilerlediğinde yalnızca `durum` alanını değiştirin; harf kendiliğinden dolar.
 *   'sirada'         harf boş
 *   'gelistiriliyor' harfin yarısı dolu
 *   'yayinda'        harf dolu
 */
export type Durum = 'yayinda' | 'gelistiriliyor' | 'sirada'

export type Is = {
  ad: { tr: string; en: string }
  durum: Durum
  metin: { tr: string; en: string }
  adres?: string
}

export const ISLER: Is[] = [
  {
    ad: { tr: 'We CaHan Auto', en: 'We CaHan Auto' },
    durum: 'yayinda',
    metin: {
      tr: 'Üreticilere katalog sitesi ve teklif takip paneli kurar.',
      en: 'Builds catalogue sites and quote-tracking panels for manufacturers.',
    },
    adres: 'https://auto.wecahan.com',
  },
  {
    ad: { tr: 'Prificient', en: 'Prificient' },
    durum: 'gelistiriliyor',
    metin: {
      tr: 'E-ticaret satıcısına iade, kargo ve komisyondan sonra ne kaldığını gösterecek.',
      en: 'Will show online sellers what is left after returns, shipping and fees.',
    },
    adres: 'https://prificient.com',
  },
  {
    ad: { tr: 'Prificient Tools', en: 'Prificient Tools' },
    durum: 'yayinda',
    metin: {
      tr: 'Satıcılar için ücretsiz kâr, komisyon ve reklam hesaplayıcıları.',
      en: 'Free profit, commission and ad-spend calculators for sellers.',
    },
    adres: 'https://tools.prificient.com',
  },
  {
    ad: { tr: 'Oyunlar', en: 'Games' },
    durum: 'gelistiriliyor',
    metin: {
      tr: 'Roblox ve PC için ilk oyunlarımız hazırlanıyor.',
      en: 'Our first games for Roblox and PC are in the making.',
    },
  },
  {
    ad: { tr: 'Sıradaki', en: 'The next one' },
    durum: 'sirada',
    metin: { tr: 'Adı henüz yok, harfi hazır.', en: 'No name yet, but it has its letter.' },
  },
]
