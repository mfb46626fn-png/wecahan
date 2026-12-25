export type Dil = 'tr' | 'en'
export const SITE = 'https://www.wecahan.com'
export const MAIL = 'info@wecahan.com'

export const METIN = {
  tr: {
    title: 'We CaHan | Otomasyon, finans araçları ve oyunlar',
    description: 'We CaHan otomasyon, finans aracı ve oyun geliştiren bir yazılım girişimidir. Adımızın her harfi bir iş, işler yayına girdikçe harfler doluyor.',
    atla: 'İçeriğe geç',
    logo: 'We CaHan',
    menu: { yazin: 'Bize yazın', diger: 'English', digerAdres: '/en' },
    h1: ['Adımızın her harfi bir iş.', 'İşler yayına girdikçe harfler doluyor.'],
    giris: 'We CaHan otomasyon, finans aracı ve oyun geliştiren bir yazılım girişimi.',
    isler: 'İşlerimiz',
    durum: { yayinda: 'Yayında', gelistiriliyor: 'Geliştiriliyor', sirada: 'Boş' },
    vizyon: [
      'Uzun ömürlü bir yazılım grubu kuruyoruz. Tek ürüne bağlı kalmayan, her işi kendi gelirini kazanan, birinin öğrendiğini ötekinin kullandığı bir grup.',
      'Kalabalık bir ekip hayal etmiyoruz. Tekrar eden işi yapay zekâya bırakıyor, kararı kendimiz veriyoruz. Küçük bir ekibin kaç harf doldurabileceğini zaman gösterecek.',
    ],
    nasil: 'Bir harf nasıl dolar',
    adimlar: [
      ['Bir sorun seçeriz', 'Çözeceğimiz şeyi tek cümleyle söyleyemiyorsak o işe başlamayız.'],
      ['Küçük bir sürüm yaparız', 'Gerçek kullanıcıların önüne koyar, işe yaramayanı atarız. Bu sırada harf yarımdır ve bunu saklamayız.'],
      ['İş kendi adıyla açılır', 'Kendi adresi, kendi kullanıcısı olur. Harf ancak o zaman dolar.'],
    ],
    nBaslik: 'n harfi boş duruyor',
    nMetin: 'Matematikte n, sayısı henüz belli olmayanı gösterir. Bizde sıradaki işi gösteriyor. Çözülmesini istediğiniz bir sorun varsa yazın, belki o harf sizin işinizle dolar.',
    kurucular: 'We CaHan’ı 2025’te Can ve Hakan kurdu. Can sistemleri ve ürünü, Hakan markayı ve iş geliştirmeyi yürütüyor. Yazdığınızda ikisinden biri cevap verir.',
    gizlilik: 'Gizlilik',
    gizlilikAdres: '/gizlilik',
  },
  en: {
    title: 'We CaHan | Automation, finance tools and games',
    description: 'We CaHan is a software venture building automation, finance tools and games. Every letter in our name is a venture, and the letters fill in as they go live.',
    atla: 'Skip to content',
    logo: 'We CaHan',
    menu: { yazin: 'Write to us', diger: 'Türkçe', digerAdres: '/' },
    h1: ['Every letter in our name is a venture.', 'The letters fill in as they go live.'],
    giris: 'We CaHan is a software venture from Türkiye building automation, finance tools and games.',
    isler: 'Our ventures',
    durum: { yayinda: 'Live', gelistiriliyor: 'In development', sirada: 'Empty' },
    vizyon: [
      'We are building a software group meant to last. One that does not depend on a single product, where each venture earns its own keep and what one learns, the others use.',
      'We do not picture a large team. We leave the repetitive work to AI and make the decisions ourselves. Time will tell how many letters a small team can fill.',
    ],
    nasil: 'How a letter fills in',
    adimlar: [
      ['We pick a problem', 'If we cannot say what we are solving in one sentence, we do not start.'],
      ['We make a small version', 'We put it in front of real users and drop what does not help. The letter is half full at this point, and we say so.'],
      ['It opens under its own name', 'It gets its own address and its own users. Only then does the letter fill.'],
    ],
    nBaslik: 'The letter n is still empty',
    nMetin: 'In maths, n stands for a number nobody has settled yet. For us it stands for the next venture. If there is a problem you want solved, write to us. It may be the one that fills it.',
    kurucular: 'We CaHan was founded in 2025 by Can and Hakan. Can is in charge of systems and product; Hakan, of brand and business development. One of them will answer when you write.',
    gizlilik: 'Privacy',
    gizlilikAdres: '/en/privacy',
  },
} as const
