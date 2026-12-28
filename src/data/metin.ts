export type Dil = 'tr' | 'en'
export const SITE = 'https://www.wecahan.com'
export const MAIL = 'info@wecahan.com'
export const TELEFON = '+905422176903'
export const TELEFON_GORUNEN = { tr: '0542 217 69 03', en: '+90 542 217 69 03' }

export const METIN = {
  tr: {
    title: 'We CaHan | Can ve Hakan’ın yazılım girişimi',
    description: 'We CaHan, Can ve Hakan’ın birlikte kurduğu yazılım girişimidir. Otomasyon ve finans araçları geliştirir.',
    atla: 'İçeriğe geç',
    menu: { yazin: 'Bize yazın', diger: 'English', digerAdres: '/en' },
    h1: ['Adımız iki kişiden geliyor: Can ve Hakan.', 'Birlikte yazılım işleri kuruyoruz.'],
    giris: 'We CaHan otomasyon ve finans araçları geliştiren bir yazılım girişimi.',
    isler: 'İşlerimiz',
    durum: { yayinda: 'Yayında', gelistiriliyor: 'Geliştiriliyor' },
    vizyon: [
      ['Vizyonumuz', 'Birbiriyle anlamlı bağ kuran, güven veren ve büyüyebilen bir dijital ürün ekosistemi oluşturmak.'],
      ['Misyonumuz', 'Dijital süreçleri daha sade, daha görünür ve daha yönetilebilir hale getiren sistemler geliştirmek.'],
    ],
    yazin: 'Bize yazın',
    kurucular: 'We CaHan’ı 2025’te Can ve Hakan birlikte kurdu. Yazdığınızda ikimizden biri cevap verir.',
    gizlilik: 'Gizlilik',
    gizlilikAdres: '/gizlilik',
  },
  en: {
    title: 'We CaHan | A software venture by Can and Hakan',
    description: 'We CaHan is a software venture founded together by Can and Hakan. It builds automation and finance tools.',
    atla: 'Skip to content',
    menu: { yazin: 'Write to us', diger: 'Türkçe', digerAdres: '/' },
    h1: ['Our name comes from two people: Can and Hakan.', 'Together we build software ventures.'],
    giris: 'We CaHan is a software venture from Türkiye building automation and finance tools.',
    isler: 'Our ventures',
    durum: { yayinda: 'Live', gelistiriliyor: 'In development' },
    vizyon: [
      ['Our vision', 'To create a digital product ecosystem that connects meaningfully, builds trust and can grow.'],
      ['Our mission', 'To develop systems that make digital processes simpler, more visible and more manageable.'],
    ],
    yazin: 'Write to us',
    kurucular: 'Can and Hakan founded We CaHan together in 2025. One of us will answer when you write.',
    gizlilik: 'Privacy',
    gizlilikAdres: '/en/privacy',
  },
} as const
