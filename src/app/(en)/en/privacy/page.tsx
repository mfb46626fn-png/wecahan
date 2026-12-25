import type { Metadata } from 'next'
import { Alt } from '@/components/Alt'
import { MAIL } from '@/data/metin'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What the We CaHan site collects and how to have it deleted.',
  alternates: { canonical: '/en/privacy', languages: { tr: '/gizlilik', en: '/en/privacy' } },
}

export default function Privacy() {
  return (
    <>
      <main className="kap duz">
        <h1>Privacy</h1>
        <p>This site sets no cookies, does not measure visitors and has no forms. Our hosting provider may keep technical records such as IP addresses for a short time, for security and troubleshooting.</p>
        <p>If you email us, we use your address and message only to reply to you. We do not sell them or share them for advertising.</p>
        <p>You can ask what we hold about you, and have it corrected or deleted. Write to <a href={`mailto:${MAIL}`}>{MAIL}</a> and we will answer within 30 days.</p>
        <p>The sites we link to have their own privacy notices.</p>
        <p className="tarih">Last updated: 25 December 2026</p>
      </main>
      <Alt dil="en" />
    </>
  )
}
