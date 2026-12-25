import type { NextConfig } from 'next'

// Eski sitenin sayfaları. Adresleri paylaşılmış olabilir, bu yüzden yönlendiriyoruz.
const nextConfig: NextConfig = {
  async redirects() {
    const kalici = { statusCode: 301 as const }
    return [
      { source: '/tr/privacy-policy', destination: '/gizlilik', ...kalici },
      { source: '/tr/terms-of-service', destination: '/gizlilik', ...kalici },
      { source: '/tr/contact', destination: '/#yazin', ...kalici },
      { source: '/tr/:yol*', destination: '/', ...kalici },
      { source: '/en/privacy-policy', destination: '/en/privacy', ...kalici },
      { source: '/en/terms-of-service', destination: '/en/privacy', ...kalici },
      { source: '/en/contact', destination: '/en#yazin', ...kalici },
      { source: '/en/about', destination: '/en', ...kalici },
      { source: '/en/projects/:yol*', destination: '/en', ...kalici },
    ]
  },
}

export default nextConfig
