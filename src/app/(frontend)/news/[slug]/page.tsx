import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/public/PageHero'
import { RichTextRenderer } from '@/components/public/RichTextRenderer'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

const typeLabels: Record<string, string> = {
  news: 'News',
  announcement: 'Announcement',
  circular: 'Circular',
  press_release: 'Press Release',
  official_statement: 'Official Statement',
}

async function getArticle(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'news',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  return docs[0] ?? null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  return { title: article?.title ?? 'News' }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) notFound()

  const coverUrl = typeof article.coverImage === 'object' && article.coverImage?.url ? article.coverImage.url : null

  return (
    <>
      <PageHero
        title={article.title}
        description={`${typeLabels[article.type] ?? article.type} · ${new Date(article.publishedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}`}
      />
      <Section>
        {coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverUrl} alt="" className="mb-8 max-h-96 w-full rounded-lg object-cover" />
        )}
        <RichTextRenderer data={article.body} />
      </Section>
    </>
  )
}
