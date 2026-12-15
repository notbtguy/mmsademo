import type { Metadata } from 'next'
import { Manrope, Plus_Jakarta_Sans } from 'next/font/google'
import React from 'react'
import { AnnouncementBar } from '@/components/public/AnnouncementBar'
import { Footer } from '@/components/public/Footer'
import { GlowOrbs } from '@/components/public/GlowOrbs'
import { Header } from '@/components/public/Header'
import { getPayloadClient } from '@/lib/payload'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

// All content under this route group is admin-editable through the CMS
// (office bearers, news, settings, nav, etc.) and must reflect immediately
// without a rebuild/redeploy — so every public page renders fresh per
// request against the live database rather than being cached at build time.
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const association = await payload.findGlobal({ slug: 'association-settings' })
  const name = association.associationName || '[ASSOCIATION_NAME]'
  const state = association.stateName || '[STATE_NAME]'

  return {
    title: {
      default: name,
      template: `%s | ${name}`,
    },
    description: `Official website of ${name}, ${state}.`,
  }
}

const THEME_INIT_SCRIPT = `
(function () {
  try {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}
})();
`

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${manrope.variable}`}>
      <body className="relative flex min-h-screen flex-col overflow-x-clip bg-[var(--color-ink)]">
        {/* Runs before paint so the saved theme preference applies with
            no flash of the default (light) theme on reload. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <GlowOrbs />
        <AnnouncementBar />
        <Header />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
