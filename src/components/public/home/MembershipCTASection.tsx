import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '../ScrollReveal'

const steps = [
  { title: 'Fill out the application', description: 'Share your personal, professional and practice details in one form — no account needed.' },
  { title: 'Our team reviews it', description: 'A Membership Administrator verifies your details and submitted documents.' },
  { title: 'Get approved', description: 'Once approved, you receive your official membership number by email.' },
]

export function MembershipCTASection() {
  return (
    <section
      className="relative overflow-hidden px-[6vw] py-24"
      style={{ background: 'radial-gradient(ellipse at 20% 0, rgba(255,138,31,.14), transparent 55%), var(--color-navy)' }}
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="max-w-[18ch] text-4xl font-extrabold text-[var(--color-paper)] md:text-6xl">
            Ready to join the association?
          </h2>
          <p className="mt-4 max-w-[54ch] text-lg text-[var(--color-mute)]">
            Membership is open to all eligible registered medical practitioners. It only takes a few
            minutes to apply.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <ScrollReveal>
            <ol className="space-y-7">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-saffron)] font-[var(--font-heading)] text-xl font-extrabold text-[#1a0d00]">
                    {i + 1}
                  </span>
                  <div>
                    <b className="block font-[var(--font-heading)] text-xl font-extrabold text-[var(--color-paper)]">
                      {step.title}
                    </b>
                    <span className="text-[var(--color-mute)]">{step.description}</span>
                  </div>
                </li>
              ))}
            </ol>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="rounded-[28px] border border-[var(--color-line)] bg-[var(--color-ink)]/70 p-9 backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-[var(--color-paper)]">Start your application</h3>
              <p className="mt-2 text-[var(--color-mute)]">
                Complete the single membership form — personal, professional and practice details, plus
                document upload.
              </p>
              <Button asChild size="lg" className="mt-6 w-full">
                <Link href="/membership/apply">Apply for Membership</Link>
              </Button>
              <p className="mt-4 text-center text-sm text-[var(--color-mute)]">
                Already a member with a question?{' '}
                <Link href="/contact" className="font-extrabold text-[var(--color-gold)]">
                  Contact us
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
