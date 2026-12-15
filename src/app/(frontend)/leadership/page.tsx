import type { Metadata } from 'next'
import { LogoMark } from '@/components/public/LogoMark'
import { PageHero } from '@/components/public/PageHero'
import { ScrollReveal } from '@/components/public/ScrollReveal'
import { Section, SectionHeading } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'
import type { OfficeBearer } from '../../../../payload-types'

export const metadata: Metadata = { title: 'Leadership' }

function PersonCard({ person }: { person: OfficeBearer }) {
  const photoUrl = typeof person.photo === 'object' && person.photo?.url ? person.photo.url : null
  return (
    <div className="rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-7 text-center transition-colors hover:border-[var(--color-saffron)]">
      <div className="mx-auto">
        <LogoMark logoUrl={photoUrl} name={person.name} size={88} />
      </div>
      <p className="mt-4 text-xl font-bold text-[var(--color-paper)]">{person.name}</p>
      <p className="font-semibold text-[var(--color-gold)]">{person.designation}</p>
    </div>
  )
}

export default async function LeadershipPage() {
  const payload = await getPayloadClient()

  const [current, executiveCommittee, pastPresidents, other, committees] = await Promise.all([
    payload.find({ collection: 'office-bearers', where: { displayGroup: { equals: 'current' }, isActive: { equals: true } }, sort: 'order', limit: 50 }),
    payload.find({ collection: 'office-bearers', where: { displayGroup: { equals: 'executive_committee' }, isActive: { equals: true } }, sort: 'order', limit: 50 }),
    payload.find({ collection: 'office-bearers', where: { displayGroup: { equals: 'past_president' }, isActive: { equals: true } }, sort: 'order', limit: 100 }),
    payload.find({ collection: 'office-bearers', where: { displayGroup: { equals: 'other' }, isActive: { equals: true } }, sort: 'order', limit: 50 }),
    payload.find({ collection: 'committees', sort: '-year', limit: 20 }),
  ])

  return (
    <>
      <PageHero title="Leadership" description="The office bearers and committees guiding the association." />

      {current.docs.length > 0 && (
        <Section>
          <SectionHeading title="Current Office Bearers" />
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {current.docs.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <PersonCard person={p} />
              </ScrollReveal>
            ))}
          </div>
        </Section>
      )}

      {executiveCommittee.docs.length > 0 && (
        <Section tone="navy">
          <SectionHeading title="Executive Committee" />
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {executiveCommittee.docs.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <PersonCard person={p} />
              </ScrollReveal>
            ))}
          </div>
        </Section>
      )}

      {committees.docs.length > 0 && (
        <Section>
          <SectionHeading title="Other Committees" />
          <div className="grid gap-6 md:grid-cols-2">
            {committees.docs.map((committee, i) => (
              <ScrollReveal key={committee.id} delay={i * 0.05}>
                <div className="rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-7 transition-colors hover:border-[var(--color-saffron)]">
                  <h3 className="text-lg font-bold text-[var(--color-paper)]">
                    {committee.name} {committee.year ? `(${committee.year})` : ''}
                  </h3>
                  {committee.description && (
                    <p className="mt-1 text-sm text-[var(--color-mute)]">{committee.description}</p>
                  )}
                  {(committee.members ?? []).length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm">
                      {committee.members?.map((m, j) => (
                        <li key={j} className="border-l-2 border-[var(--color-saffron)] pl-3 text-[var(--color-paper)]">
                          {m.name}
                          {m.designation ? <span className="text-[var(--color-mute)]"> — {m.designation}</span> : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Section>
      )}

      {other.docs.length > 0 && (
        <Section tone="navy">
          <SectionHeading title="Other Members" />
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {other.docs.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <PersonCard person={p} />
              </ScrollReveal>
            ))}
          </div>
        </Section>
      )}

      {pastPresidents.docs.length > 0 && (
        <Section>
          <SectionHeading title="Past Presidents" />
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {pastPresidents.docs.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <PersonCard person={p} />
              </ScrollReveal>
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
