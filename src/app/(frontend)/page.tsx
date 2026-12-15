import { getPayloadClient } from '@/lib/payload'
import { AboutAndMissionSection } from '@/components/public/home/AboutAndMissionSection'
import { DistrictAssociationsSection } from '@/components/public/home/DistrictAssociationsSection'
import { HealthInitiativesSection } from '@/components/public/home/HealthInitiativesSection'
import { HeroSection } from '@/components/public/home/HeroSection'
import { LeadershipHighlightsSection } from '@/components/public/home/LeadershipHighlightsSection'
import { MembershipCTASection } from '@/components/public/home/MembershipCTASection'
import { NewsSection } from '@/components/public/home/NewsSection'
import { PresidentsMessageSection } from '@/components/public/home/PresidentsMessageSection'
import { ResourcesSection } from '@/components/public/home/ResourcesSection'
import { StatsSection } from '@/components/public/home/StatsSection'
import { UpcomingEventsSection } from '@/components/public/home/UpcomingEventsSection'
import { Marquee } from '@/components/public/Marquee'

// Minimums the association asked the homepage counters to show. A real count wins once it passes these.
const COUNTER_MINIMUMS = { members: 3000, districts: 36, yearsServing: 1 } as const

export default async function HomePage() {
  const payload = await getPayloadClient()

  const [
    association,
    homepage,
    officeBearers,
    news,
    upcomingEvents,
    campaigns,
    resources,
    districts,
    memberCount,
    districtCount,
    eventCount,
  ] = await Promise.all([
    payload.findGlobal({ slug: 'association-settings' }),
    payload.findGlobal({ slug: 'homepage-content' }),
    payload.find({
      collection: 'office-bearers',
      where: { displayGroup: { equals: 'current' }, isActive: { equals: true } },
      sort: 'order',
      limit: 4,
    }),
    payload.find({
      collection: 'news',
      where: { isFeaturedOnHomepage: { equals: true } },
      sort: '-publishedDate',
      limit: 3,
    }),
    payload.find({
      collection: 'events',
      where: { status: { equals: 'published' }, startDateTime: { greater_than_equal: new Date().toISOString() } },
      sort: 'startDateTime',
      limit: 3,
    }),
    payload.find({
      collection: 'health-campaigns',
      sort: '-startDate',
      limit: 3,
    }),
    payload.find({
      collection: 'resources',
      where: { isActive: { equals: true } },
      sort: '-publishedDate',
      limit: 4,
    }),
    payload.find({ collection: 'district-associations', where: { isActive: { equals: true } }, limit: 6 }),
    payload.count({ collection: 'members', where: { status: { equals: 'active' } } }),
    payload.count({ collection: 'district-associations', where: { isActive: { equals: true } } }),
    payload.count({ collection: 'events', where: { status: { in: ['published', 'completed'] } } }),
  ])

  const tickerPhrases = (homepage.tickerPhrases ?? []).map((p) => p.phrase)
  const yearsServing = association.establishedYear ? new Date().getFullYear() - association.establishedYear : null

  const stats = [
    { value: Math.max(memberCount.totalDocs, COUNTER_MINIMUMS.members), label: 'Active Members', suffix: '+' },
    { value: Math.max(districtCount.totalDocs, COUNTER_MINIMUMS.districts), label: 'Districts Represented' },
    { value: eventCount.totalDocs, label: 'Events & CME Conducted' },
    ...(yearsServing !== null
      ? [{ value: Math.max(yearsServing, COUNTER_MINIMUMS.yearsServing), label: 'Years Serving the Profession' }]
      : []),
  ]

  return (
    <>
      <HeroSection association={association} homepage={homepage} />
      <Marquee phrases={tickerPhrases} />
      <StatsSection stats={stats} />
      <AboutAndMissionSection homepage={homepage} association={association} />
      <PresidentsMessageSection homepage={homepage} />
      <LeadershipHighlightsSection officeBearers={officeBearers.docs} />
      <NewsSection items={news.docs} />
      <UpcomingEventsSection events={upcomingEvents.docs} />
      <HealthInitiativesSection campaigns={campaigns.docs} />
      <ResourcesSection resources={resources.docs} />
      <DistrictAssociationsSection
        districts={homepage.showAffiliatedDistricts ? districts.docs : []}
      />
      <MembershipCTASection />
    </>
  )
}
