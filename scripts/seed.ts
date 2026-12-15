import { promises as fs } from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { ROLES } from '../src/access/roles'

/**
 * Idempotent local-dev seed script. Creates the first Super Admin (from
 * FIRST_ADMIN_EMAIL/FIRST_ADMIN_PASSWORD) if no users exist yet, and
 * populates demo content across the public-site collections/globals if
 * they are still empty. Every demo value is prefixed [DEMO] so it can
 * never be mistaken for real association content. Safe to re-run —
 * every step checks for existing data first.
 *
 * Usage: npm run seed
 */

const lexical = (paragraphs: string[]) => ({
  root: {
    type: 'root',
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    version: 1,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
      children: [{ type: 'text', text, version: 1, format: 0, detail: 0, mode: 'normal' as const, style: '' }],
    })),
  },
})

async function seed() {
  const payload = await getPayload({ config })

  // ── First Super Admin ──────────────────────────────────────────
  const { totalDocs: userCount } = await payload.count({ collection: 'users' })

  if (userCount === 0) {
    const email = process.env.FIRST_ADMIN_EMAIL
    const password = process.env.FIRST_ADMIN_PASSWORD

    if (!email || !password) {
      throw new Error(
        'FIRST_ADMIN_EMAIL and FIRST_ADMIN_PASSWORD must be set in .env to seed the first Super Admin.',
      )
    }

    await payload.create({
      collection: 'users',
      data: { name: 'Super Admin', email, password, role: ROLES.SUPER_ADMIN, isActive: true },
    })

    payload.logger.info(`Created first Super Admin (${email}). Log in and change the password immediately.`)
  } else {
    payload.logger.info(`Skipped Super Admin creation — ${userCount} user(s) already exist.`)
  }

  // ── Demo association settings ───────────────────────────────────
  const settings = await payload.findGlobal({ slug: 'association-settings' })

  if (settings.associationName === '[ASSOCIATION_NAME]') {
    await payload.updateGlobal({
      slug: 'association-settings',
      data: {
        associationName: 'Maharashtra Medical Students Association (MMSA)',
        shortName: 'MMSA',
        stateName: 'Maharashtra',
        tagline: 'A unified platform for registered medical practitioners across Maharashtra.',
        registrationNumber: '[DEMO] REG-0000',
        addressLines: [
          { line: '[DEMO] Address line — configure in Association Settings' },
        ],
        phone: '[DEMO] +91 00000 00000',
        email: 'demo@example.org',
        footerText: '© MMSA. Demo content — replace before production.',
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded MMSA association settings (demo contact details clearly marked).')
  } else {
    payload.logger.info('Skipped association settings — already configured.')
  }

  // ── Association logo ────────────────────────────────────────────
  // Checked independently of the block above so it backfills onto a
  // DB that was already seeded before the logo asset existed.
  //
  // Docker gotcha: if this script is run on the HOST against a
  // Dockerized Postgres (e.g. via the exposed 55432 port), file writes
  // from LocalStorageAdapter land in the host's own ./storage
  // directory — NOT inside the app container's uploads_data volume —
  // because the two are separate filesystems. The DB row gets created
  // either way, but the app container then 404s/500s serving the file
  // until it's copied over, e.g.:
  //   docker cp storage/public/media/<file> msma-app-1:/app/storage/public/media/<file>
  // Running the full stack via `docker compose up` (no host-side seed)
  // avoids this entirely, since Payload then runs inside the container
  // and writes directly into the shared volume.
  const currentSettings = await payload.findGlobal({ slug: 'association-settings' })
  if (!currentSettings.logo) {
    const logoPath = path.resolve(import.meta.dirname, 'assets/mmsa-logo.svg')
    const logoBuffer = await fs.readFile(logoPath)

    const logoMedia = await payload.create({
      collection: 'media',
      data: { alt: `${currentSettings.associationName || 'Association'} logo` },
      file: { data: logoBuffer, mimetype: 'image/svg+xml', name: 'mmsa-logo.svg', size: logoBuffer.byteLength },
      overrideAccess: true,
    })

    await payload.updateGlobal({
      slug: 'association-settings',
      data: { logo: logoMedia.id },
      overrideAccess: true,
    })
    payload.logger.info('Uploaded and assigned the association logo.')
  } else {
    payload.logger.info('Skipped logo upload — already configured.')
  }

  // ── Demo homepage content ───────────────────────────────────────
  const homepage = await payload.findGlobal({ slug: 'homepage-content' })
  if (!homepage.aboutSummary) {
    await payload.updateGlobal({
      slug: 'homepage-content',
      data: {
        heroHeading: 'Your practice deserves a voice.',
        heroHeadingAccent: 'One state. One profession.',
        heroSubheading:
          'MMSA is a unified platform for registered medical practitioners across Maharashtra — advocacy, continuing education, research support and community health outreach, built by the profession, for the profession.',
        heroHighlights: [
          { icon: '🤝', label: 'Advocacy' },
          { icon: '🔬', label: 'Research' },
          { icon: '🏅', label: 'CME Credits' },
        ],
        tickerPhrases: [
          { phrase: 'INTEGRITY' },
          { phrase: 'EXCELLENCE' },
          { phrase: 'ADVOCACY' },
          { phrase: 'COMMUNITY' },
          { phrase: 'ONE VOICE FOR THE PROFESSION' },
        ],
        aboutSummary: lexical([
          'MMSA brings together registered medical practitioners across Maharashtra to advance professional standards, share knowledge and serve the community through health outreach programmes.',
        ]),
        pillars: [
          { icon: '🤝', title: 'Advocacy & Welfare', description: 'Representing members’ professional interests before policymakers, institutions and the public.' },
          { icon: '🔬', title: 'CME & Research', description: 'Continuing medical education, accredited CME programmes and research support for members.' },
          { icon: '🌐', title: 'Network & Mentorship', description: 'Connecting members across districts for collaboration, referrals and professional growth.' },
        ],
        presidentsMessage: lexical([
          '[DEMO] It is my privilege to serve this esteemed association. Together, we continue to uphold the highest standards of medical practice while expanding our reach into underserved communities.',
        ]),
        presidentName: '[DEMO] Office Bearer Name',
        showAffiliatedDistricts: true,
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo homepage content.')
  } else {
    payload.logger.info('Skipped homepage content — already configured.')
  }

  // ── Demo About Us content ───────────────────────────────────────
  const about = await payload.findGlobal({ slug: 'about-page-content' })
  if (!about.history) {
    await payload.updateGlobal({
      slug: 'about-page-content',
      data: {
        history: lexical([
          '[DEMO] Founded in 1985, the association was established to unite medical professionals across the state and provide a collective voice on matters of professional standards and public health policy.',
        ]),
        visionAndMission: lexical([
          '[DEMO] Vision: To be the foremost professional body advancing medical excellence and community health in the state.',
          '[DEMO] Mission: To support members through continuing education, advocacy and ethical practice while serving the broader community through outreach programmes.',
        ]),
        objectives: lexical([
          '[DEMO] Promote continuing medical education and professional development among members.',
          '[DEMO] Advocate for sound public health policy at the state level.',
          '[DEMO] Organize community health awareness and outreach campaigns.',
        ]),
        constitutionAndBylaws: lexical([
          '[DEMO] The association operates under a constitution ratified by its general body, governing membership eligibility, elections, and the conduct of office bearers. The full constitution document is available on request.',
        ]),
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo About Us content.')
  } else {
    payload.logger.info('Skipped About Us content — already configured.')
  }

  // ── Demo office bearers ──────────────────────────────────────────
  const { totalDocs: officeBearerCount } = await payload.count({ collection: 'office-bearers' })
  if (officeBearerCount === 0) {
    const bearers = [
      { name: '[DEMO] Dr. A. Sharma', designation: 'President', displayGroup: 'current', order: 1 },
      { name: '[DEMO] Dr. B. Verma', designation: 'Vice President', displayGroup: 'current', order: 2 },
      { name: '[DEMO] Dr. C. Iyer', designation: 'Secretary', displayGroup: 'current', order: 3 },
      { name: '[DEMO] Dr. D. Nair', designation: 'Treasurer', displayGroup: 'current', order: 4 },
      { name: '[DEMO] Dr. E. Rao', designation: 'Executive Committee Member', displayGroup: 'executive_committee', order: 1 },
      { name: '[DEMO] Dr. F. Gupta', designation: 'Executive Committee Member', displayGroup: 'executive_committee', order: 2 },
      { name: '[DEMO] Dr. G. Menon', designation: 'Past President (2020–2022)', displayGroup: 'past_president', order: 1 },
    ] as const
    for (const bearer of bearers) {
      await payload.create({ collection: 'office-bearers', data: { ...bearer, isActive: true }, overrideAccess: true })
    }
    payload.logger.info(`Seeded ${bearers.length} demo office bearers.`)
  } else {
    payload.logger.info('Skipped office bearers — already populated.')
  }

  // ── Demo committee ────────────────────────────────────────────────
  const { totalDocs: committeeCount } = await payload.count({ collection: 'committees' })
  if (committeeCount === 0) {
    await payload.create({
      collection: 'committees',
      data: {
        name: '[DEMO] CME Organizing Committee',
        description: '[DEMO] Oversees planning and accreditation of continuing medical education programmes.',
        year: 2026,
        members: [
          { name: '[DEMO] Dr. H. Pillai', designation: 'Chairperson' },
          { name: '[DEMO] Dr. I. Khan', designation: 'Member' },
        ],
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo committee.')
  } else {
    payload.logger.info('Skipped committees — already populated.')
  }

  // ── Demo district associations ───────────────────────────────────
  const { totalDocs: districtCount } = await payload.count({ collection: 'district-associations' })
  if (districtCount === 0) {
    const districts = [
      { name: '[DEMO] Central District Medical Association', district: 'Central District', contactPerson: '[DEMO] Dr. J. Kumar', phone: '+91 00000 00001' },
      { name: '[DEMO] Northern District Medical Association', district: 'Northern District', contactPerson: '[DEMO] Dr. K. Reddy', phone: '+91 00000 00002' },
    ]
    for (const d of districts) {
      await payload.create({ collection: 'district-associations', data: { ...d, isActive: true }, overrideAccess: true })
    }
    payload.logger.info(`Seeded ${districts.length} demo district associations.`)
  } else {
    payload.logger.info('Skipped district associations — already populated.')
  }

  // ── Demo resource categories + resources ─────────────────────────
  const { totalDocs: resourceCategoryCount } = await payload.count({ collection: 'resource-categories' })
  let publicationCategoryId: string | undefined
  if (resourceCategoryCount === 0) {
    const publications = await payload.create({
      collection: 'resource-categories',
      data: { name: '[DEMO] Publications', order: 1 },
      overrideAccess: true,
    })
    publicationCategoryId = String(publications.id)
    await payload.create({ collection: 'resource-categories', data: { name: '[DEMO] Guidelines', order: 2 }, overrideAccess: true })
    payload.logger.info('Seeded demo resource categories.')
  } else {
    payload.logger.info('Skipped resource categories — already populated.')
  }

  const { totalDocs: resourceCount } = await payload.count({ collection: 'resources' })
  if (resourceCount === 0) {
    await payload.create({
      collection: 'resources',
      data: {
        title: '[DEMO] Annual Report 2025',
        description: '[DEMO] Summary of the association\'s activities and achievements in 2025.',
        type: 'annual_report',
        category: publicationCategoryId,
        publishedDate: new Date('2025-12-31').toISOString(),
        isActive: true,
      },
      overrideAccess: true,
    })
    await payload.create({
      collection: 'resources',
      data: {
        title: '[DEMO] State Medical Council — Useful Link',
        description: '[DEMO] Official website of the state medical council.',
        type: 'link',
        externalUrl: 'https://example.org',
        isActive: true,
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo resources.')
  } else {
    payload.logger.info('Skipped resources — already populated.')
  }

  // ── Demo news/announcements ──────────────────────────────────────
  const { totalDocs: newsCount } = await payload.count({ collection: 'news' })
  if (newsCount === 0) {
    await payload.create({
      collection: 'news',
      data: {
        title: '[DEMO] Annual General Meeting Scheduled',
        slug: 'demo-annual-general-meeting',
        type: 'announcement',
        summary: '[DEMO] The annual general meeting will be held next month. All members are invited to attend.',
        body: lexical(['[DEMO] The annual general meeting will be held next month. All members are invited to attend and participate in the election of new office bearers.']),
        publishedDate: new Date().toISOString(),
        isFeaturedOnHomepage: true,
        _status: 'published',
      },
      overrideAccess: true,
    })
    await payload.create({
      collection: 'news',
      data: {
        title: '[DEMO] New CME Accreditation Guidelines Released',
        slug: 'demo-cme-accreditation-guidelines',
        type: 'circular',
        summary: '[DEMO] Updated guidelines for CME credit accreditation are now available.',
        body: lexical(['[DEMO] The association has released updated guidelines for continuing medical education credit accreditation, effective immediately.']),
        publishedDate: new Date().toISOString(),
        isFeaturedOnHomepage: true,
        _status: 'published',
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo news items.')
  } else {
    payload.logger.info('Skipped news — already populated.')
  }

  // ── Demo health campaign ──────────────────────────────────────────
  const { totalDocs: campaignCount } = await payload.count({ collection: 'health-campaigns' })
  if (campaignCount === 0) {
    await payload.create({
      collection: 'health-campaigns',
      data: {
        title: '[DEMO] Community Blood Donation Drive',
        slug: 'demo-blood-donation-drive',
        description: lexical(['[DEMO] A state-wide blood donation drive organized in partnership with local hospitals and blood banks.']),
        status: 'completed',
        location: '[DEMO] State Capital',
        startDate: new Date('2026-01-15').toISOString(),
        endDate: new Date('2026-01-15').toISOString(),
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo health campaign.')
  } else {
    payload.logger.info('Skipped health campaigns — already populated.')
  }

  // ── Demo membership categories ───────────────────────────────────
  const { totalDocs: membershipCategoryCount } = await payload.count({ collection: 'membership-categories' })
  if (membershipCategoryCount === 0) {
    const categories = [
      { name: '[DEMO] Life Member', code: 'LIFE', displayOrder: 1 },
      { name: '[DEMO] Annual Member', code: 'ANNUAL', displayOrder: 2 },
      { name: '[DEMO] Associate Member', code: 'ASSOCIATE', displayOrder: 3 },
    ] as const
    for (const category of categories) {
      await payload.create({
        collection: 'membership-categories',
        data: { ...category, description: '[DEMO] Configurable membership category.', isActive: true },
        overrideAccess: true,
      })
    }
    payload.logger.info(`Seeded ${categories.length} demo membership categories.`)
  } else {
    payload.logger.info('Skipped membership categories — already populated.')
  }

  // ── Demo event category, speaker, and event ──────────────────────
  const { totalDocs: eventCategoryCount } = await payload.count({ collection: 'event-categories' })
  let cmeCategoryId: string | undefined
  if (eventCategoryCount === 0) {
    const cme = await payload.create({
      collection: 'event-categories',
      data: { name: '[DEMO] CME', color: '#167D91' },
      overrideAccess: true,
    })
    cmeCategoryId = String(cme.id)
    await payload.create({ collection: 'event-categories', data: { name: '[DEMO] Conference', color: '#12345B' }, overrideAccess: true })
    payload.logger.info('Seeded demo event categories.')
  } else {
    payload.logger.info('Skipped event categories — already populated.')
  }

  const { totalDocs: speakerCount } = await payload.count({ collection: 'event-speakers' })
  let speakerId: string | undefined
  if (speakerCount === 0) {
    const speaker = await payload.create({
      collection: 'event-speakers',
      data: { name: '[DEMO] Dr. L. Chandran', designation: 'Senior Consultant', organization: '[DEMO] City General Hospital' },
      overrideAccess: true,
    })
    speakerId = String(speaker.id)
    payload.logger.info('Seeded demo event speaker.')
  } else {
    payload.logger.info('Skipped event speakers — already populated.')
  }

  const { totalDocs: eventCount } = await payload.count({ collection: 'events' })
  if (eventCount === 0) {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() + 21)
    const deadline = new Date()
    deadline.setDate(deadline.getDate() + 14)

    await payload.create({
      collection: 'events',
      data: {
        title: '[DEMO] Annual CME Conference 2026',
        slug: 'demo-annual-cme-conference-2026',
        category: cmeCategoryId,
        description: lexical(['[DEMO] A full-day continuing medical education conference covering recent advances in clinical practice, open to all registered medical practitioners.']),
        startDateTime: startDate.toISOString(),
        isVirtual: false,
        venue: '[DEMO] State Convention Centre',
        speakers: speakerId ? [speakerId] : undefined,
        schedule: [
          { time: '09:00 AM', title: 'Registration & Welcome' },
          { time: '10:00 AM', title: 'Keynote Session', speaker: speakerId },
          { time: '01:00 PM', title: 'Lunch Break' },
        ],
        capacity: 50,
        registrationDeadline: deadline.toISOString(),
        isRegistrationOpen: true,
        cmeCreditPoints: 4,
        status: 'published',
      },
      overrideAccess: true,
    })
    payload.logger.info('Seeded demo event.')
  } else {
    payload.logger.info('Skipped events — already populated.')
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
