import type { Metadata } from 'next'
import { METIN, SITE, type Dil } from './metin'

export function ustBilgi(dil: Dil): Metadata {
  const { title, description } = METIN[dil]
  const adres = dil === 'tr' ? '/' : '/en'
  return {
    metadataBase: new URL(SITE),
    title: { default: title, template: '%s | We CaHan' },
    description,
    alternates: { canonical: adres, languages: { tr: '/', en: '/en', 'x-default': '/' } },
    openGraph: { title, description, url: adres, siteName: 'We CaHan', locale: dil === 'tr' ? 'tr_TR' : 'en_US', type: 'website', images: [{ url: '/onizleme.jpg', width: 1200, height: 630, alt: 'We CaHan' }] },
    twitter: { card: 'summary_large_image' },
  }
}
