import type { MetadataRoute } from 'next'
import { SITE } from '@/data/metin'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/en', '/gizlilik', '/en/privacy'].map((y) => ({ url: `${SITE}${y}` }))
}
