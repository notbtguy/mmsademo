import { cn } from '@/lib/utils'

export function Section({
  children,
  className,
  tone = 'default',
}: {
  children: React.ReactNode
  className?: string
  tone?: 'default' | 'navy'
}) {
  return (
    <section
      className={cn(
        'relative px-[6vw] py-20 md:py-28',
        tone === 'navy' && 'bg-gradient-to-b from-[var(--color-ink)] via-[var(--color-navy)] to-[var(--color-ink)]',
        className,
      )}
    >
      <div className="relative z-10 mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-gold)]">{eyebrow}</p>
      )}
      <h2 className="mt-2 max-w-[15ch] text-3xl font-extrabold text-[var(--color-paper)] md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 max-w-[54ch] text-lg text-[var(--color-mute)]">{description}</p>}
    </div>
  )
}
