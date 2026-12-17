import type { Metadata } from 'next'
import { MembershipApplicationForm } from '@/components/forms/MembershipApplicationForm'
import { PageHero } from '@/components/public/PageHero'
import { Section } from '@/components/public/Section'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Membership Application' }

export default async function MembershipApplyPage() {
  const payload = await getPayloadClient()

  const [{ docs: categories }, siteSettings] = await Promise.all([
    payload.find({
      collection: 'membership-categories',
      where: { isActive: { equals: true }, code: { equals: 'LIFE' } },
      sort: 'displayOrder',
      limit: 50,
    }),
    payload.findGlobal({ slug: 'site-settings' }),
  ])

  if (!siteSettings.membershipApplicationsOpen) {
    return (
      <>
        <PageHero title="Membership Application" />
        <Section>
          <p className="text-[var(--color-mute)]">
            Membership applications are temporarily closed. Please check back later or contact the
            association for more information.
          </p>
        </Section>
      </>
    )
  }

  return (
    <>
      <PageHero
        title="Membership Application"
        description="Complete this single form to apply for membership. You do not need to create an account."
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <MembershipApplicationForm categories={categories.map((c) => ({ id: String(c.id), name: c.name }))} />
        </div>
      </Section>
    </>
  )
}
