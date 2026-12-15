import type { CollectionConfig } from 'payload'
import { isContentAdmin, publishedOrAdmin } from '../access/roles'

export const News: CollectionConfig = {
  slug: 'news',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'publishedDate', '_status'],
    group: 'Website',
  },
  access: {
    read: publishedOrAdmin,
    create: isContentAdmin,
    update: isContentAdmin,
    delete: isContentAdmin,
  },
  versions: {
    drafts: true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'news',
      options: [
        { label: 'News', value: 'news' },
        { label: 'Official Announcement', value: 'announcement' },
        { label: 'Circular', value: 'circular' },
        { label: 'Press Release', value: 'press_release' },
        { label: 'Official Statement', value: 'official_statement' },
      ],
    },
    { name: 'summary', type: 'textarea' },
    { name: 'body', type: 'richText' },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'publishedDate', type: 'date', required: true, defaultValue: () => new Date().toISOString() },
    {
      name: 'isFeaturedOnHomepage',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show in the homepage "News & Announcements" section.' },
    },
  ],
  timestamps: true,
}
