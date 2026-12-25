import type { Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/sofia-sans/wght.css'
import '@/app/globals.css'
import { ustBilgi } from '@/data/ust'

export const metadata = ustBilgi('en')
export const viewport: Viewport = { themeColor: '#0c0d0e' }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
