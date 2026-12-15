import type { CollectionConfig } from 'payload'
import path from 'path'
import { isContentAdmin, isEventCoordinator, publicRead } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Website',
  },
  access: {
    // Public image/document assets referenced by Pages, News, Events, etc.
    // Never used for membership documents — those live in the private
    // MembershipDocuments collection instead.
    read: publicRead,
    create: ({ req }) => isContentAdmin({ req }) || isEventCoordinator({ req }),
    update: ({ req }) => isContentAdmin({ req }) || isEventCoordinator({ req }),
    delete: isContentAdmin,
  },
  upload: {
    staticDir: path.resolve(process.env.STORAGE_LOCAL_ROOT || './storage', 'public/media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf'],
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 800, height: 600, position: 'centre' },
      { name: 'hero', width: 1920, height: 1080, position: 'centre' },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: { description: 'Accessible description of the image (required for WCAG compliance).' },
    },
    { name: 'caption', type: 'text' },
  ],
}
