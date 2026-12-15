import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/public/PageHero'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Health Initiatives' }

export default async function HealthInitiativesPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'health-campaigns',
    sort: '-startDate',
    limit: 100,
  })

  return (
    <>
      <PageHero title="Health Initiatives" description="Community health campaigns, awareness programmes and outreach activities." />
      <Section>
        {docs.length === 0 ? (
          <p className="text-[var(--color-mute)]">No health initiatives have been published yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {docs.map((campaign) => {
              const coverUrl =
                typeof campaign.coverImage === 'object' && campaign.coverImage?.url ? campaign.coverImage.url : null
              return (
                <article key={campaign.id} className="overflow-hidden rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm transition-colors hover:border-[var(--color-saffron)]">
                  {coverUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={coverUrl} alt="" className="h-40 w-full object-cover" />
                  )}
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
                      {campaign.status}
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-[var(--color-paper)]">
                      <Link href={`/health-initiatives/${campaign.slug}`} className="hover:underline">
                        {campaign.title}
                      </Link>
                    </h2>
                    {campaign.location && <p className="mt-1 text-sm text-[var(--color-mute)]">{campaign.location}</p>}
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
