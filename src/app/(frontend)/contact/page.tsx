import type { Metadata } from 'next'
import { ContactForm } from '@/components/forms/ContactForm'
import { PageHero } from '@/components/public/PageHero'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Contact Us' }

export default async function ContactPage() {
  const payload = await getPayloadClient()
  const association = await payload.findGlobal({ slug: 'association-settings' })

  return (
    <>
      <PageHero title="Contact Us" description="Get in touch with the association." />
      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[var(--color-paper)]">
              Send a Message
            </h2>
            <div className="mt-4">
              <ContactForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY} />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[var(--color-paper)]">
              Office Address
            </h2>
            <div className="mt-4 space-y-1 text-[var(--color-paper)]">
              {(association.addressLines ?? []).map((line, i) => (
                <p key={i}>{line.line}</p>
              ))}
            </div>
            <div className="mt-4 space-y-1 text-[var(--color-mute)]">
              {association.phone && <p>Phone: {association.phone}</p>}
              {association.email && <p>Email: {association.email}</p>}
            </div>

            {(association.socialLinks ?? []).length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--color-gold)]">
                  Follow Us
                </h3>
                <ul className="mt-2 flex flex-wrap gap-4">
                  {association.socialLinks?.map((link, i) => (
                    <li key={i}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-[var(--color-saffron)] hover:underline">
                        {link.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {association.mapEmbedUrl && (
              <div className="mt-8 overflow-hidden rounded-[20px] border border-[var(--color-line)]">
                <iframe
                  src={association.mapEmbedUrl}
                  title="Office location map"
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}
