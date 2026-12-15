import { RichTextRenderer } from '../RichTextRenderer'
import { ScrollReveal } from '../ScrollReveal'
import { Section } from '../Section'
import type { AssociationSetting, HomepageContent as HomepageContentType } from '../../../../payload-types'

export function AboutAndMissionSection({
  homepage,
  association,
}: {
  homepage: HomepageContentType
  association: AssociationSetting
}) {
  const pillars = homepage.pillars ?? []
  if (!homepage.aboutSummary && pillars.length === 0) return null

  return (
    <Section>
      <div className="grid gap-16 md:grid-cols-2">
        <ScrollReveal>
          {homepage.aboutSummary && (
            <>
              <h2 className="max-w-[15ch] text-3xl font-extrabold text-[var(--color-paper)] md:text-5xl">
                About {association.associationName}
              </h2>
              <div className="mt-4 text-lg">
                <RichTextRenderer data={homepage.aboutSummary} />
              </div>
            </>
          )}
          {association.establishedYear && (
            <span className="mt-6 inline-block rounded-full border border-[var(--color-gold)] px-5 py-2 text-sm font-semibold text-[var(--color-gold)]">
              Established {association.establishedYear}
            </span>
          )}
        </ScrollReveal>

        {pillars.length > 0 && (
          <ScrollReveal delay={0.15}>
            <ul className="border-t border-[var(--color-line)]">
              {pillars.map((pillar, i) => (
                <li
                  key={pillar.id ?? i}
                  className="border-b border-[var(--color-line)] py-6 transition-all hover:border-[var(--color-saffron)] hover:pl-4"
                >
                  <b className="block text-2xl font-extrabold text-[var(--color-paper)]">
                    {pillar.icon ? `${pillar.icon} ` : ''}
                    {pillar.title}
                  </b>
                  <span className="text-[var(--color-mute)]">{pillar.description}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        )}
      </div>
    </Section>
  )
}
