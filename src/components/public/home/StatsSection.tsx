import { AnimatedCounter } from '../AnimatedCounter'
import { ScrollReveal } from '../ScrollReveal'

type Stat = { value: number; label: string; suffix?: string }

export function StatsSection({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null

  return (
    <section className="px-[6vw] pb-10 pt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 text-left md:grid-cols-4">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 0.1}>
            <div className="font-[var(--font-heading)] text-5xl font-extrabold leading-none text-[var(--color-paper)] md:text-6xl">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 font-semibold text-[var(--color-mute)]">{stat.label}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
