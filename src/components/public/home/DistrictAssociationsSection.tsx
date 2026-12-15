import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { DistrictAssociation } from '../../../../payload-types'

export function DistrictAssociationsSection({ districts }: { districts: DistrictAssociation[] }) {
  if (districts.length === 0) return null

  return (
    <Section tone="navy">
      <SectionHeading eyebrow="Our Network" title="Affiliated District Associations" />
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {districts.map((district, i) => (
          <ScrollReveal key={district.id} delay={i * 0.05}>
            <div className="rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6 transition-colors hover:border-[var(--color-saffron)]">
              <p className="font-bold text-[var(--color-paper)]">{district.name}</p>
              <p className="text-sm text-[var(--color-mute)]">{district.district}</p>
              {district.contactPerson && (
                <p className="mt-2 text-sm text-[var(--color-paper)]">{district.contactPerson}</p>
              )}
              {district.phone && <p className="text-sm text-[var(--color-mute)]">{district.phone}</p>}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}
