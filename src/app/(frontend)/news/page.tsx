import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/public/PageHero'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'News & Updates' }

const typeLabels: Record<string, string> = {
  news: 'News',
  announcement: 'Announcement',
  circular: 'Circular',
  press_release: 'Press Release',
  official_statement: 'Official Statement',
}

export default async function NewsListPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'news',
    sort: '-publishedDate',
    limit: 50,
  })

  return (
    <>
      <PageHero title="News & Updates" description="Official news, announcements, circulars, press releases and statements." />
      <Section>
        {docs.length === 0 ? (
          <p className="text-[var(--color-mute)]">No news items have been published yet.</p>
        ) : (
          <div className="divide-y divide-[var(--color-line)]">
            {docs.map((item) => (
              <article key={item.id} className="py-7">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
                  {typeLabels[item.type] ?? item.type}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[var(--color-paper)]">
                  <Link href={`/news/${item.slug}`} className="hover:underline">
                    {item.title}
                  </Link>
                </h2>
                {item.summary && <p className="mt-2 text-[var(--color-mute)]">{item.summary}</p>}
                <p className="mt-2 text-xs text-[var(--color-mute)]">
                  {new Date(item.publishedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </article>
            ))}
          </div>
        )}
      </Section>
    </>
  )
}
