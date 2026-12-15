import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EventRegistrationForm } from '@/components/forms/EventRegistrationForm'
import { PageHero } from '@/components/public/PageHero'
import { RichTextRenderer } from '@/components/public/RichTextRenderer'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

async function getEvent(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  return docs[0] ?? null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const event = await getEvent(slug)
  return { title: event?.title ?? 'Event' }
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getEvent(slug)

  if (!event) notFound()

  const bannerUrl = typeof event.bannerImage === 'object' && event.bannerImage?.url ? event.bannerImage.url : null
  const brochureUrl = typeof event.brochure === 'object' && event.brochure?.url ? event.brochure.url : null
  const speakers = (event.speakers ?? []).filter((s) => typeof s === 'object')

  const now = new Date()
  const deadlinePassed = event.registrationDeadline ? now > new Date(event.registrationDeadline) : false
  const canRegister = event.status === 'published' && event.isRegistrationOpen && !deadlinePassed

  return (
    <>
      <PageHero
        title={event.title}
        description={new Date(event.startDateTime).toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}
      />
      <Section>
        <div className="grid gap-12 md:grid-cols-3">
          <div className="md:col-span-2">
            {bannerUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={bannerUrl} alt="" className="mb-8 max-h-96 w-full rounded-[26px] object-cover" />
            )}

            <RichTextRenderer data={event.description} />

            {(event.schedule ?? []).length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold text-[var(--color-paper)]">Schedule</h2>
                <div className="mt-4 space-y-4">
                  {event.schedule?.map((item, i) => (
                    <div key={i} className="flex gap-4 border-l-2 border-[var(--color-saffron)] pl-4">
                      {item.time && <span className="text-sm font-semibold text-[var(--color-mute)]">{item.time}</span>}
                      <div>
                        <p className="font-semibold text-[var(--color-paper)]">{item.title}</p>
                        {item.description && <p className="text-sm text-[var(--color-mute)]">{item.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {speakers.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold text-[var(--color-paper)]">Speakers</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {speakers.map((speaker) =>
                    typeof speaker === 'object' ? (
                      <div key={speaker.id} className="rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-5">
                        <p className="font-semibold text-[var(--color-paper)]">{speaker.name}</p>
                        {speaker.designation && <p className="text-sm text-[var(--color-mute)]">{speaker.designation}</p>}
                        {speaker.organization && <p className="text-sm text-[var(--color-mute)]">{speaker.organization}</p>}
                      </div>
                    ) : null,
                  )}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6">
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-bold text-[var(--color-gold)]">Venue</dt>
                  <dd className="text-[var(--color-mute)]">{event.isVirtual ? 'Virtual Event' : event.venue || 'TBA'}</dd>
                </div>
                {event.cmeCreditPoints && (
                  <div>
                    <dt className="font-bold text-[var(--color-gold)]">CME Credits</dt>
                    <dd className="text-[var(--color-mute)]">{event.cmeCreditPoints}</dd>
                  </div>
                )}
                {event.registrationDeadline && (
                  <div>
                    <dt className="font-bold text-[var(--color-gold)]">Registration Deadline</dt>
                    <dd className="text-[var(--color-mute)]">
                      {new Date(event.registrationDeadline).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                    </dd>
                  </div>
                )}
              </dl>
              {brochureUrl && (
                <a href={brochureUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-[var(--color-saffron)] hover:underline">
                  Download Brochure →
                </a>
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold text-[var(--color-paper)]">Register</h2>
              {canRegister ? (
                <div className="mt-4">
                  <EventRegistrationForm eventId={String(event.id)} />
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--color-mute)]">
                  Registration for this event is currently closed.
                </p>
              )}
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
