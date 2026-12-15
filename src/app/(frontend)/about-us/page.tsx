import type { Metadata } from 'next'
import { PageHero } from '@/components/public/PageHero'
import { RichTextRenderer } from '@/components/public/RichTextRenderer'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'About Us' }

export default async function AboutUsPage() {
  const payload = await getPayloadClient()
  const about = await payload.findGlobal({ slug: 'about-page-content' })

  const blocks: Array<{ heading: string; data: typeof about.history }> = [
    { heading: 'History', data: about.history },
    { heading: 'Vision & Mission', data: about.visionAndMission },
    { heading: 'Objectives', data: about.objectives },
    { heading: 'Constitution & Bylaws', data: about.constitutionAndBylaws },
  ]

  const hasAnyContent = blocks.some((b) => b.data)

  return (
    <>
      <PageHero title="About Us" />
      <Section>
        {hasAnyContent ? (
          <div className="space-y-14">
            {blocks
              .filter((b) => b.data)
              .map((block) => (
                <div key={block.heading}>
                  <h2 className="text-2xl font-extrabold text-[var(--color-paper)] md:text-3xl">
                    {block.heading}
                  </h2>
                  <div className="mt-4">
                    <RichTextRenderer data={block.data} />
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-[var(--color-mute)]">
            This page has not been configured yet. Add content from the admin dashboard under About Us Page
            Content.
          </p>
        )}
      </Section>
    </>
  )
}
