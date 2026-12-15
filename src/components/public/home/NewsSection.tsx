import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '../ScrollReveal'
import { Section, SectionHeading } from '../Section'
import type { News as NewsType } from '../../../../payload-types'

const typeLabels: Record<string, string> = {
  news: 'News',
  announcement: 'Announcement',
  circular: 'Circular',
  press_release: 'Press Release',
  official_statement: 'Official Statement',
}

export function NewsSection({ items }: { items: NewsType[] }) {
  if (items.length === 0) return null

  return (
    <Section tone="navy">
      <SectionHeading eyebrow="Stay Informed" title="News & Announcements" />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <ScrollReveal key={item.id} delay={i * 0.08}>
            <article className="h-full rounded-[26px] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-7 transition-colors hover:border-[var(--color-saffron)]">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
                {typeLabels[item.type] ?? item.type}
              </p>
              <h3 className="mt-2 text-lg font-bold text-[var(--color-paper)]">
                <Link href={`/news/${item.slug}`} className="hover:underline">
                  {item.title}
                </Link>
              </h3>
              {item.summary && <p className="mt-2 text-sm text-[var(--color-mute)]">{item.summary}</p>}
              <p className="mt-3 text-xs text-[var(--color-mute)]">
                {new Date(item.publishedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/news">View All News & Updates</Link>
        </Button>
      </div>
    </Section>
  )
}
