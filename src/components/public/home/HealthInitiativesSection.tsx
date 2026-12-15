import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { HealthCampaign } from '../../../../payload-types'

const statusIcon: Record<string, string> = {
  upcoming: '📅',
  ongoing: '🩺',
  completed: '✅',
}

export function HealthInitiativesSection({ campaigns }: { campaigns: HealthCampaign[] }) {
  if (campaigns.length === 0) return null

  return (
    <Section tone="navy">
      <SectionHeading eyebrow="Community Impact" title="Health Initiatives" />
      <div className="mt-6 border-t border-[var(--color-line)]">
        {campaigns.map((campaign, i) => (
          <ScrollReveal key={campaign.id} delay={i * 0.04}>
            <Link
              href={`/health-initiatives/${campaign.slug}`}
              className="group relative grid grid-cols-[50px_1fr] items-center gap-5 overflow-hidden border-b border-[var(--color-line)] py-7 transition-all hover:pl-4 md:grid-cols-[70px_1.2fr_1.4fr]"
            >
              <span className="text-3xl transition-transform group-hover:scale-125 group-hover:-rotate-6">
                {statusIcon[campaign.status] ?? '🩺'}
              </span>
              <h3 className="text-xl font-bold text-[var(--color-paper)] md:text-2xl">{campaign.title}</h3>
              <p className="col-span-2 text-[var(--color-mute)] md:col-span-1">
                {campaign.location || `Status: ${campaign.status}`}
              </p>
            </Link>
          </ScrollReveal>
        ))}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/health-initiatives">View All Health Initiatives</Link>
        </Button>
      </div>
    </Section>
  )
}
