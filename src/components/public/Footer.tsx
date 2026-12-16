import Link from 'next/link'
import { Instagram } from 'lucide-react'
import { getPayloadClient } from '@/lib/payload'
import { LogoMark } from './LogoMark'

export async function Footer() {
  const payload = await getPayloadClient()
  const [association, navigation] = await Promise.all([
    payload.findGlobal({ slug: 'association-settings' }),
    payload.findGlobal({ slug: 'navigation-settings' }),
  ])

  const logo = association.logo
  const logoUrl = typeof logo === 'object' && logo?.url ? logo.url : null

  return (
    <footer className="relative z-10 border-t border-[var(--color-line)] bg-[var(--color-navy)]">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <LogoMark logoUrl={logoUrl} name={association.associationName} size={56} ring={false} />
            <h2 className="mt-3 font-[var(--font-heading)] text-xl font-extrabold text-[var(--color-paper)]">
              {association.associationName}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-mute)]">{association.stateName}</p>
            {(association.addressLines ?? []).map((item, i) => (
              <p key={i} className="mt-2 text-sm text-[var(--color-mute)]">
                {item.line}
              </p>
            ))}
            {association.phone && <p className="mt-2 text-sm text-[var(--color-mute)]">{association.phone}</p>}
            {association.email && <p className="text-sm text-[var(--color-mute)]">{association.email}</p>}
          </div>

          <div>
            <h3 className="font-[var(--font-heading)] text-base font-bold text-[var(--color-gold)]">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {(navigation.footerNav ?? []).map((item) => (
                <li key={item.id ?? item.url}>
                  <Link href={item.url} className="text-sm text-[var(--color-mute)] hover:text-[var(--color-saffron)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-[var(--font-heading)] text-base font-bold text-[var(--color-gold)]">Follow &amp; Connect</h3>
            <ul className="mt-4 space-y-2">
              {(association.socialLinks ?? []).map((link, i) => (
                <li key={i}>
                  <a href={link.url} className="text-sm text-[var(--color-mute)] hover:text-[var(--color-saffron)]" target="_blank" rel="noopener noreferrer">
                    {link.platform}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/membership/apply" className="text-sm font-semibold text-[var(--color-saffron)] hover:text-[var(--color-gold)]">
                  Apply for Membership →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-mute)] md:flex-row">
          <p>{association.footerText || `© ${new Date().getFullYear()} ${association.associationName}. All rights reserved.`}</p>
          <Link href="/admin" className="text-[var(--color-mute)]/60 hover:text-[var(--color-mute)]">
            Administrator Login
          </Link>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 border-t border-[var(--color-line)] pt-6 sm:flex-row">
          <a
            href="https://notbtguy.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[var(--font-heading)] text-base font-bold text-[var(--color-paper)] transition-colors hover:text-[var(--color-saffron)]"
          >
            a bt production
          </a>
          <a
            href="https://www.instagram.com/thatbtmedico"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="text-[var(--color-mute)] transition-colors hover:text-[var(--color-saffron)]"
          >
            <Instagram aria-hidden="true" strokeWidth={1.75} className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
