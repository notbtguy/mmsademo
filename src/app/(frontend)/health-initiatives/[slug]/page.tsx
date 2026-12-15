import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/public/PageHero'
import { RichTextRenderer } from '@/components/public/RichTextRenderer'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

async function getCampaign(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'health-campaigns',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  return docs[0] ?? null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const campaign = await getCampaign(slug)
  return { title: campaign?.title ?? 'Health Initiative' }
}

export default async function HealthCampaignDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const campaign = await getCampaign(slug)

  if (!campaign) notFound()

  const coverUrl = typeof campaign.coverImage === 'object' && campaign.coverImage?.url ? campaign.coverImage.url : null
  const gallery = (campaign.gallery ?? [])
    .map((g) => (typeof g.image === 'object' ? g.image?.url : null))
    .filter(Boolean) as string[]

  return (
    <>
      <PageHero title={campaign.title} description={campaign.location ?? undefined} />
      <Section>
        {coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverUrl} alt="" className="mb-8 max-h-96 w-full rounded-lg object-cover" />
        )}
        <RichTextRenderer data={campaign.description} />

        {gallery.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((url, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={url} alt="" className="h-32 w-full rounded-md object-cover" />
            ))}
          </div>
        )}
      </Section>
    </>
  )
}
