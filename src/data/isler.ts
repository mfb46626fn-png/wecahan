/**
 * Sitedeki iş listesi. Yeni bir iş açılınca buraya bir kayıt ekleyin,
 * geliştirilen iş yayına girince `durum` alanını 'yayinda' yapın.
 */
export type Durum = 'yayinda' | 'gelistiriliyor'

export type Is = {
  ad: string
  durum: Durum
  metin: { tr: string; en: string }
  adres: string
}

export const ISLER: Is[] = [
  {
    ad: 'We CaHan Auto',
    durum: 'yayinda',
    metin: {
      tr: 'Üreticilere katalog sitesi ve teklif takip paneli kurar.',
      en: 'Builds catalogue sites and quote-tracking panels for manufacturers.',
    },
    adres: 'https://auto.wecahan.com',
  },
  {
    ad: 'Prificient',
    durum: 'gelistiriliyor',
    metin: {
      tr: 'E-ticaret satıcısına iade, kargo ve komisyondan sonra ne kaldığını gösterecek.',
      en: 'Will show online sellers what is left after returns, shipping and fees.',
    },
    adres: 'https://prificient.com',
  },
  {
    ad: 'Prificient Tools',
    durum: 'yayinda',
    metin: {
      tr: 'Satıcılar için ücretsiz kâr, komisyon ve reklam hesaplayıcıları.',
      en: 'Free profit, commission and ad-spend calculators for sellers.',
    },
    adres: 'https://tools.prificient.com',
  },
]
