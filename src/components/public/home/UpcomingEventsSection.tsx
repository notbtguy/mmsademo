import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { Event } from '../../../../payload-types'

export function UpcomingEventsSection({ events }: { events: Event[] }) {
  if (events.length === 0) return null

  return (
    <Section>
      <SectionHeading eyebrow="What's Next" title="Upcoming Events & CME Programmes" />
      <div className="grid gap-6 md:grid-cols-3">
        {events.map((event, i) => {
          const bannerUrl = typeof event.bannerImage === 'object' && event.bannerImage?.url ? event.bannerImage.url : null
          return (
            <ScrollReveal key={event.id} delay={i * 0.08}>
              <article className="overflow-hidden rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm transition-colors hover:border-[var(--color-saffron)]">
                {bannerUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={bannerUrl} alt="" className="h-40 w-full object-cover" />
                )}
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
                    {new Date(event.startDateTime).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[var(--color-paper)]">
                    <Link href={`/events/${event.slug}`} className="hover:underline">
                      {event.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-mute)]">
                    {event.isVirtual ? 'Virtual Event' : event.venue}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          )
        })}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/events">View All Events & CME</Link>
        </Button>
      </div>
    </Section>
  )
}
