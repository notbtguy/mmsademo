import { RichTextRenderer } from '../RichTextRenderer'
import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { HomepageContent as HomepageContentType } from '../../../../payload-types'

export function PresidentsMessageSection({ homepage }: { homepage: HomepageContentType }) {
  if (!homepage.presidentsMessage) return null

  const photoUrl =
    typeof homepage.presidentPhoto === 'object' && homepage.presidentPhoto?.url
      ? homepage.presidentPhoto.url
      : null

  return (
    <Section tone="navy">
      <SectionHeading eyebrow="From the Leadership" title="President's Message" />
      <ScrollReveal>
        <div className="flex flex-col gap-8 rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-8 md:flex-row">
          {photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoUrl}
              alt={homepage.presidentName || 'President'}
              width={160}
              height={160}
              className="h-40 w-40 flex-shrink-0 rounded-full object-cover"
            />
          )}
          <div className="flex-1 text-lg">
            <RichTextRenderer data={homepage.presidentsMessage} />
            {homepage.presidentName && (
              <p className="mt-4 font-[var(--font-heading)] font-bold text-[var(--color-gold)]">
                — {homepage.presidentName}, President
              </p>
            )}
          </div>
        </div>
      </ScrollReveal>
    </Section>
  )
}
