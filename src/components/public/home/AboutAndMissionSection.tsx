import { RichTextRenderer } from '../RichTextRenderer'
import { ScrollReveal } from '../ScrollReveal'
import { Section } from '../Section'
import { CME_DETAILS, NETWORK_DETAILS, type DetailBlock } from './pillarDetails'
import type { AssociationSetting, HomepageContent as HomepageContentType } from '../../../../payload-types'

// Long-form detail for the Advocacy & Welfare pillar, revealed by its "See more" control.
// Wording is the association's own and is kept exactly as supplied.
const ADVOCACY_DETAILS: { heading: string; body: string }[] = [
  {
    heading: 'Student Advocacy & Representation',
    body: "We raise students' voices before colleges, universities and concerned authorities to ensure their rights, concerns and demands receive attention. We work for fair policies, transparent administration and meaningful student representation.",
  },
  {
    heading: '2. Hostel & Accommodation',
    body: 'We advocate for accessible, safe, hygienic and adequate hostel facilities for every eligible student. Our focus includes hostel availability, accommodation standards, female student safety, infrastructure and basic amenities.',
  },
  {
    heading: '3. Mess & Food Facilities',
    body: 'We work towards affordable, hygienic and nutritious food facilities in medical colleges and hostels. Students deserve quality meals, transparent mess management and a voice in decisions affecting their daily lives.',
  },
  {
    heading: '4. Academic Support & Study Environment',
    body: 'We strive for a better academic environment through proper libraries, study spaces, reading facilities and student-friendly academic administration. We raise concerns related to examinations, attendance, schedules and academic difficulties.',
  },
  {
    heading: '5. Better Campus Facilities',
    body: 'We advocate for improved infrastructure and essential facilities, including clean drinking water, sanitation, common rooms, sports facilities and safe campus environments. Our aim is to make every institution a better place to learn and live.',
  },
  {
    heading: '6. Student Events & Cultural Activities',
    body: 'We organise inter-college events, cultural programmes, competitions and student gatherings to build unity beyond classrooms. We encourage talent, creativity, teamwork and a sense of belonging among students.',
  },
  {
    heading: '7. Sports, Fitness & Student Wellness',
    body: 'We promote sports, trekking, fitness activities and wellness initiatives to encourage a healthy and balanced student life. Because a healthy student community builds a stronger medical fraternity.',
  },
  {
    heading: '8. Community Health & Social Outreach',
    body: 'We encourage students to participate in health camps, awareness campaigns and community service initiatives. Our aim is to connect medical education with social responsibility and public health needs.',
  },
  {
    heading: '9. Academic Development, CME & Research',
    body: 'We create opportunities for academic interaction, continuing medical education, research awareness and knowledge-sharing. We aim to support students in developing clinical knowledge, scientific thinking and professional skills.',
  },
  {
    heading: '10. Networking & Mentorship',
    body: 'We connect students across Maharashtra, colleges and medical disciplines to build a supportive network. Through peer interaction and mentorship, we encourage guidance, collaboration and leadership development.',
  },
  {
    heading: 'Medical Administration & Finance',
    body: 'We facilitate discussions on medical college administration, healthcare financing, institutional management, medical education policies and regulatory frameworks. Our aim is to help students understand the administrative and financial systems that shape medical education and healthcare delivery.',
  },
  {
    heading: '12. Future of Medical Practice & Corporate Healthcare',
    body: 'We encourage discussions on the evolving healthcare industry, corporate hospital models, healthcare entrepreneurship and the future of medical practice. We aim to prepare students for emerging opportunities, leadership roles and the changing landscape of modern healthcare.',
  },
]

// A leading "1. " / "A. " typed into the heading is lifted into its own layout
// column at render time, so the marker can never sit on top of the first letter
// of the heading and the sequence can never skip or repeat a number.
const LEADING_MARKER = /^\s*(?:\d+|[A-Z])\.\s+/

function stripMarker(text: string) {
  return text.replace(LEADING_MARKER, '')
}

function detailsForPillar(title: string): 'advocacy' | 'network' | 'cme' | null {
  const t = title.toLowerCase()
  if (t.includes('advocacy')) return 'advocacy'
  if (t.includes('network') || t.includes('mentor')) return 'network'
  if (t.includes('cme') || t.includes('research')) return 'cme'
  return null
}

function DetailBlocks({ blocks }: { blocks: DetailBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'title':
            return (
              <p
                key={i}
                className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-gold)]"
              >
                {block.text}
              </p>
            )
          case 'org':
            return (
              <p key={i} className="text-sm font-semibold text-[var(--color-paper)]">
                {block.text}
              </p>
            )
          case 'text':
            return (
              <p key={i} className="text-sm leading-relaxed text-[var(--color-mute)]">
                {block.text}
              </p>
            )
          case 'section':
            return (
              <div
                key={i}
                className="grid grid-cols-[1.75rem_1fr] items-baseline gap-x-2 pt-1 sm:grid-cols-[2rem_1fr]"
              >
                <span className="text-base font-extrabold tabular-nums text-[var(--color-gold)]">
                  {block.label}
                </span>
                <h3 className="text-base font-bold leading-snug text-[var(--color-paper)]">
                  {block.title}
                </h3>
              </div>
            )
          case 'subsection':
            return (
              <div
                key={i}
                className="grid grid-cols-[1.75rem_1fr] items-baseline gap-x-2 sm:grid-cols-[2rem_1fr]"
              >
                <span className="text-sm font-bold tabular-nums text-[var(--color-saffron)]">
                  {block.label}
                </span>
                <h4 className="text-sm font-bold leading-snug text-[var(--color-paper)]">
                  {block.title}
                </h4>
              </div>
            )
          case 'list':
            return (
              <ul key={i} className="space-y-1">
                {block.items.map((item, j) => (
                  <li key={j} className="grid grid-cols-[0.75rem_1fr] gap-x-2">
                    <span aria-hidden="true" className="text-sm leading-relaxed text-[var(--color-saffron)]">
                      •
                    </span>
                    <span className="text-sm leading-relaxed text-[var(--color-mute)]">{item}</span>
                  </li>
                ))}
              </ul>
            )
          case 'vision':
            return (
              <div
                key={i}
                className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4"
              >
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  {block.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-mute)]">{block.text}</p>
              </div>
            )
          case 'tagline':
            return (
              <p key={i} className="text-sm font-extrabold text-[var(--color-paper)]">
                {block.text}
              </p>
            )
          default:
            return null
        }
      })}
    </div>
  )
}

function AdvocacyDetails() {
  return (
    <div className="space-y-5">
      {ADVOCACY_DETAILS.map((item, i) => (
        <div
          key={item.heading}
          className="grid grid-cols-[1.75rem_1fr] items-baseline gap-x-2 sm:grid-cols-[2rem_1fr]"
        >
          <span className="text-base font-extrabold tabular-nums text-[var(--color-gold)]">
            {i + 1}.
          </span>
          <div>
            <h3 className="text-base font-bold leading-snug text-[var(--color-paper)]">
              {stripMarker(item.heading)}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-mute)]">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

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
              {pillars.map((pillar, i) => {
                const details = detailsForPillar(pillar.title)
                return (
                  <li
                    key={pillar.id ?? i}
                    className="border-b border-[var(--color-line)] py-6 transition-all hover:border-[var(--color-saffron)] hover:pl-4"
                  >
                    <b className="block text-2xl font-extrabold text-[var(--color-paper)]">
                      {pillar.icon ? `${pillar.icon} ` : ''}
                      {pillar.title}
                    </b>
                    <span className="text-[var(--color-mute)]">{pillar.description}</span>
                    {details && (
                      <details className="group mt-4">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-[var(--color-gold)] px-4 py-2 text-sm font-semibold text-[var(--color-gold)] transition-colors hover:border-[var(--color-saffron)] hover:text-[var(--color-saffron)] [&::-webkit-details-marker]:hidden">
                          <span className="group-open:hidden">See more</span>
                          <span className="hidden group-open:inline">See less</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform group-open:rotate-180"
                          >
                            ▾
                          </span>
                        </summary>
                        <div className="mt-5 border-l-2 border-[var(--color-saffron)] pl-4 md:pl-6">
                          {details === 'advocacy' && <AdvocacyDetails />}
                          {details === 'network' && <DetailBlocks blocks={NETWORK_DETAILS} />}
                          {details === 'cme' && <DetailBlocks blocks={CME_DETAILS} />}
                        </div>
                      </details>
                    )}
                  </li>
                )
              })}
            </ul>
          </ScrollReveal>
        )}
      </div>
    </Section>
  )
}
