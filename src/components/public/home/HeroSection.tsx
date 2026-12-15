import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { LogoMark } from '../LogoMark'
import type { AssociationSetting, HomepageContent as HomepageContentType } from '../../../../payload-types'

export function HeroSection({
  association,
  homepage,
}: {
  association: AssociationSetting
  homepage: HomepageContentType
}) {
  const heading = homepage.heroHeading || association.associationName
  const heroImageUrl =
    typeof homepage.heroImage === 'object' && homepage.heroImage?.url ? homepage.heroImage.url : null
  const logo = association.logo
  const logoUrl = typeof logo === 'object' && logo?.url ? logo.url : null
  const highlights = homepage.heroHighlights ?? []

  return (
    <header className="relative grid min-h-[90vh] items-center gap-10 px-[6vw] pb-28 pt-36 md:grid-cols-[1.15fr_0.85fr]">
      {heroImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={heroImageUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
        />
      )}

      <div className="relative z-10">
        <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-gold)]">
          {association.stateName}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.04] text-[var(--color-paper)] sm:text-6xl md:text-7xl">
          <span className="block">{heading}</span>
          {homepage.heroHeadingAccent && <span className="text-gradient block">{homepage.heroHeadingAccent}</span>}
        </h1>
        {homepage.heroSubheading && (
          <p className="mt-6 max-w-2xl text-lg text-[var(--color-mute)]">{homepage.heroSubheading}</p>
        )}
        <div className="mt-9 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="/membership/apply">Apply for Membership</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/events">View Events &amp; CME</Link>
          </Button>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-sm">
        <div className="relative mx-auto aspect-square w-full">
          <LogoMark logoUrl={logoUrl} name={association.associationName} size={320} />
          {highlights.map((item, i) => {
            const positions = [
              { top: '2%', left: '-12%' },
              { top: '42%', right: '-14%' },
              { bottom: '4%', left: '-6%' },
            ]
            return (
              <span
                key={item.id ?? i}
                className="animate-bob absolute z-20 rounded-full border border-[var(--color-line)] bg-[var(--color-navy)]/85 px-4 py-2 text-xs font-extrabold text-[var(--color-paper)] backdrop-blur"
                style={{ ...positions[i % 3], animationDelay: `-${i * 1.5}s` }}
              >
                {item.icon ? `${item.icon} ` : ''}
                {item.label}
              </span>
            )
          })}
        </div>
      </div>
    </header>
  )
}
