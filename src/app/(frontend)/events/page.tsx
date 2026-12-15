import type { Metadata } from 'next'
import Link from 'next/link'
import type { Where } from 'payload'
import { PageHero } from '@/components/public/PageHero'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Events & CME' }

type SearchParams = Promise<{ filter?: string; category?: string }>

export default async function EventsPage({ searchParams }: { searchParams: SearchParams }) {
  const { filter = 'upcoming', category } = await searchParams
  const payload = await getPayloadClient()

  const now = new Date().toISOString()
  const dateCondition = filter === 'past' ? { startDateTime: { less_than: now } } : { startDateTime: { greater_than_equal: now } }

  const andConditions: Where[] = [{ status: { equals: 'published' } }, dateCondition]
  if (category) andConditions.push({ category: { equals: category } })

  const [{ docs: events }, { docs: categories }] = await Promise.all([
    payload.find({
      collection: 'events',
      where: { and: andConditions },
      sort: filter === 'past' ? '-startDateTime' : 'startDateTime',
      limit: 50,
      depth: 1,
    }),
    payload.find({ collection: 'event-categories', limit: 50 }),
  ])

  return (
    <>
      <PageHero title="Events & CME" description="Conferences, workshops and continuing medical education programmes." />
      <Section>
        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            href="/events?filter=upcoming"
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm font-semibold',
              filter === 'upcoming' ? 'border-[var(--color-saffron)] bg-[var(--color-saffron)] text-[#1a0d00]' : 'border-[var(--color-line)] text-[var(--color-mute)]',
            )}
          >
            Upcoming
          </Link>
          <Link
            href="/events?filter=past"
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm font-semibold',
              filter === 'past' ? 'border-[var(--color-saffron)] bg-[var(--color-saffron)] text-[#1a0d00]' : 'border-[var(--color-line)] text-[var(--color-mute)]',
            )}
          >
            Past Events
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/events?filter=${filter}&category=${c.id}`}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-semibold',
                category === String(c.id) ? 'border-[var(--color-saffron)] bg-[var(--color-saffron)] text-[#1a0d00]' : 'border-[var(--color-line)] text-[var(--color-mute)]',
              )}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {events.length === 0 ? (
          <p className="text-[var(--color-mute)]">No events found for this filter.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {events.map((event) => {
              const bannerUrl = typeof event.bannerImage === 'object' && event.bannerImage?.url ? event.bannerImage.url : null
              const categoryName = typeof event.category === 'object' ? event.category?.name : null
              return (
                <article key={event.id} className="overflow-hidden rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm transition-colors hover:border-[var(--color-saffron)]">
                  {bannerUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={bannerUrl} alt="" className="h-44 w-full object-cover" />
                  )}
                  <div className="p-6">
                    {categoryName && (
                      <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">{categoryName}</p>
                    )}
                    <h2 className="mt-1 text-lg font-bold text-[var(--color-paper)]">
                      <Link href={`/events/${event.slug}`} className="hover:underline">
                        {event.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm text-[var(--color-mute)]">
                      {new Date(event.startDateTime).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-mute)]">
                      {event.isVirtual ? 'Virtual Event' : event.venue}
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                      {event.isRegistrationOpen ? (
                        <span className="text-[var(--color-saffron)]">Registration Open</span>
                      ) : (
                        <span className="text-[var(--color-mute)]">Registration Closed</span>
                      )}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </Section>
    </>
  )
}
