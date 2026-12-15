import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { LogoMark } from '../LogoMark'
import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { OfficeBearer } from '../../../../payload-types'

export function LeadershipHighlightsSection({ officeBearers }: { officeBearers: OfficeBearer[] }) {
  if (officeBearers.length === 0) return null

  return (
    <Section>
      <SectionHeading eyebrow="Leadership" title="Meet the Office Bearers" />
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {officeBearers.map((person, i) => {
          const photoUrl = typeof person.photo === 'object' && person.photo?.url ? person.photo.url : null
          return (
            <ScrollReveal key={person.id} delay={i * 0.05}>
              <div className="rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-7 text-center transition-colors hover:border-[var(--color-saffron)]">
                <div className="mx-auto">
                  <LogoMark logoUrl={photoUrl} name={person.name} size={88} />
                </div>
                <p className="mt-4 text-xl font-bold text-[var(--color-paper)]">{person.name}</p>
                <p className="font-semibold text-[var(--color-gold)]">{person.designation}</p>
              </div>
            </ScrollReveal>
          )
        })}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/leadership">View Full Leadership</Link>
        </Button>
      </div>
    </Section>
  )
}
