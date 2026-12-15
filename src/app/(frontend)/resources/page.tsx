import type { Metadata } from 'next'
import { FileText } from 'lucide-react'
import { PageHero } from '@/components/public/PageHero'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Resources' }

const typeLabels: Record<string, string> = {
  publication: 'Publication',
  annual_report: 'Annual Report',
  guideline: 'Guideline',
  document: 'Downloadable Document',
  link: 'Useful Link',
}

export default async function ResourcesPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'resources',
    where: { isActive: { equals: true } },
    sort: '-publishedDate',
    limit: 100,
  })

  return (
    <>
      <PageHero title="Resources" description="Publications, annual reports, guidelines, downloadable documents and useful links." />
      <Section>
        {docs.length === 0 ? (
          <p className="text-[var(--color-mute)]">No resources have been published yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {docs.map((resource) => {
              const href =
                resource.externalUrl ||
                (typeof resource.file === 'object' && resource.file?.url ? resource.file.url : '#')
              return (
                <a
                  key={resource.id}
                  href={href}
                  target={resource.type === 'link' ? '_blank' : undefined}
                  rel={resource.type === 'link' ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-3 rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-5 transition-colors hover:border-[var(--color-saffron)]"
                >
                  <FileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--color-gold)]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
                      {typeLabels[resource.type] ?? resource.type}
                    </p>
                    <p className="mt-0.5 font-semibold text-[var(--color-paper)]">{resource.title}</p>
                    {resource.description && (
                      <p className="mt-1 text-sm text-[var(--color-mute)]">{resource.description}</p>
                    )}
                  </div>
                </a>
              )
            })}
          </div>
        )}
      </Section>
    </>
  )
}
