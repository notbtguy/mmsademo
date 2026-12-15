import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { getPayloadClient } from '@/lib/payload'
import { LogoMark } from './LogoMark'
import { MobileNavToggle } from './MobileNavToggle'
import { ThemeToggle } from './ThemeToggle'

export async function Header() {
  const payload = await getPayloadClient()
  const [association, navigation] = await Promise.all([
    payload.findGlobal({ slug: 'association-settings' }),
    payload.findGlobal({ slug: 'navigation-settings' }),
  ])

  const navItems = (navigation.mainNav ?? [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

  const logo = association.logo
  const logoUrl = typeof logo === 'object' && logo?.url ? logo.url : null

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-ink)]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <Link href="/" className="mr-auto flex items-center gap-3">
          <LogoMark logoUrl={logoUrl} name={association.associationName} />
          <span className="font-[var(--font-heading)] text-lg font-extrabold text-[var(--color-paper)]">
            {association.associationName}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.id ?? item.url}
              href={item.url}
              className="text-sm font-semibold text-[var(--color-mute)] transition-colors hover:text-[var(--color-gold)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ThemeToggle className="hidden lg:flex" />

        <Button asChild size="sm" className="hidden lg:inline-flex">
          <Link href="/membership/apply">Apply for Membership</Link>
        </Button>

        <ThemeToggle className="lg:hidden" />

        <MobileNavToggle>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.id ?? item.url}
                href={item.url}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--color-paper)] hover:bg-[var(--color-surface)] hover:shadow-sm"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/membership/apply"
              className="mt-2 rounded-md bg-[var(--color-saffron)] px-3 py-2 text-center text-sm font-extrabold text-[#1a0d00]"
            >
              Apply for Membership
            </Link>
          </nav>
        </MobileNavToggle>
      </div>
    </header>
  )
}
