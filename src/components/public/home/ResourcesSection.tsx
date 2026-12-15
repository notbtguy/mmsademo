import Link from 'next/link'
import { FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { Resource } from '../../../../payload-types'

export function ResourcesSection({ resources }: { resources: Resource[] }) {
  if (resources.length === 0) return null

  return (
    <Section>
      <SectionHeading eyebrow="Knowledge Center" title="Resources & Publications" />
      <div className="grid gap-4 md:grid-cols-2">
        {resources.map((resource, i) => {
          const href =
            resource.externalUrl ||
            (typeof resource.file === 'object' && resource.file?.url ? resource.file.url : '#')
          return (
            <ScrollReveal key={resource.id} delay={i * 0.05}>
              <a
                href={href}
                target={resource.type === 'link' ? '_blank' : undefined}
                rel={resource.type === 'link' ? 'noopener noreferrer' : undefined}
                className="flex items-start gap-3 rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-5 transition-colors hover:border-[var(--color-saffron)]"
              >
                <FileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--color-gold)]" />
                <div>
                  <p className="font-semibold text-[var(--color-paper)]">{resource.title}</p>
                  {resource.description && (
                    <p className="mt-1 text-sm text-[var(--color-mute)]">{resource.description}</p>
                  )}
                </div>
              </a>
            </ScrollReveal>
          )
        })}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/resources">View All Resources</Link>
        </Button>
      </div>
    </Section>
  )
}
