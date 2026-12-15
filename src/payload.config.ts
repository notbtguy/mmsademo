import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { buildConfig, type Plugin } from 'payload'

import { AuditLogs } from './collections/AuditLogs'
import { Committees } from './collections/Committees'
import { ContactEnquiries } from './collections/ContactEnquiries'
import { Counters } from './collections/Counters'
import { DistrictAssociations } from './collections/DistrictAssociations'
import { EventCategories } from './collections/EventCategories'
import { EventRegistrations } from './collections/EventRegistrations'
import { EventSpeakers } from './collections/EventSpeakers'
import { Events } from './collections/Events'
import { HealthCampaigns } from './collections/HealthCampaigns'
import { Media } from './collections/Media'
import { Members } from './collections/Members'
import { MembershipApplications } from './collections/MembershipApplications'
import { MembershipCategories } from './collections/MembershipCategories'
import { MembershipDocuments } from './collections/MembershipDocuments'
import { News } from './collections/News'
import { OfficeBearers } from './collections/OfficeBearers'
import { Pages } from './collections/Pages'
import { ResourceCategories } from './collections/ResourceCategories'
import { Resources } from './collections/Resources'
import { Users } from './collections/Users'
import { AboutPageContent } from './globals/AboutPageContent'
import { AssociationSettings } from './globals/AssociationSettings'
import { HomepageContent } from './globals/HomepageContent'
import { NavigationSettings } from './globals/NavigationSettings'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// "local" (default) writes to STORAGE_LOCAL_ROOT — fine for the Docker
// Compose setup, where it's a named volume. "s3" is for serverless hosts
// (Vercel) with no writable persistent disk, backed by two SEPARATE
// S3-compatible buckets — any S3-compatible provider works unchanged
// (Cloudflare R2, Neon Object Storage, etc.), only the env vars differ.
// Deliberately two buckets, not one shared bucket: public/private-read
// is a bucket-wide setting on these providers, so sharing a bucket would
// expose membership documents (certificates, photographs) at a guessable
// public URL alongside public media.
// - media: public bucket, served directly via its public URL (so image
//   requests don't cost a function invocation).
// - membership-documents: private bucket, no public access enabled at
//   the provider; Payload's access control keeps proxying the read via
//   its own authenticated server-side fetch, exactly as the local
//   driver does, since that collection must never be publicly reachable.
const s3Credentials = {
  region: process.env.STORAGE_S3_REGION || 'auto',
  endpoint: process.env.STORAGE_S3_ENDPOINT,
  forcePathStyle: process.env.STORAGE_S3_FORCE_PATH_STYLE === 'true',
  credentials: {
    accessKeyId: process.env.STORAGE_S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.STORAGE_S3_SECRET_ACCESS_KEY || '',
  },
}

const storagePlugins: Plugin[] =
  process.env.STORAGE_DRIVER === 's3'
    ? [
        s3Storage({
          collections: {
            media: {
              disableLocalStorage: true,
              disablePayloadAccessControl: true,
              generateFileURL: ({ filename, prefix }) => {
                const base = (process.env.STORAGE_S3_PUBLIC_URL || '').replace(/\/$/, '')
                return `${base}/${prefix ? `${prefix}/` : ''}${filename}`
              },
            },
          },
          bucket: process.env.STORAGE_S3_BUCKET || '',
          config: s3Credentials,
        }),
        s3Storage({
          collections: {
            'membership-documents': { disableLocalStorage: true },
          },
          bucket: process.env.STORAGE_S3_PRIVATE_BUCKET || '',
          config: s3Credentials,
        }),
      ]
    : []

export default buildConfig({
  plugins: storagePlugins,
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- Admin',
    },
  },
  collections: [
    Users,
    Media,
    AuditLogs,
    Counters,
    Pages,
    News,
    OfficeBearers,
    Committees,
    DistrictAssociations,
    ResourceCategories,
    Resources,
    HealthCampaigns,
    ContactEnquiries,
    MembershipCategories,
    MembershipApplications,
    MembershipDocuments,
    Members,
    EventCategories,
    EventSpeakers,
    Events,
    EventRegistrations,
  ],
  globals: [AssociationSettings, NavigationSettings, SiteSettings, HomepageContent, AboutPageContent],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, '../payload-types.ts'),
  },
  db: postgresAdapter({
    idType: 'uuid',
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  sharp,
})
