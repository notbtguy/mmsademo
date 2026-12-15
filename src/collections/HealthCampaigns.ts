import type { CollectionConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const HealthCampaigns: CollectionConfig = {
  slug: 'health-campaigns',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'startDate'],
    group: 'Website',
  },
  access: {
    read: publicRead,
    create: isContentAdmin,
    update: isContentAdmin,
    delete: isContentAdmin,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'description', type: 'richText' },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'gallery', type: 'array', fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }] },
    { name: 'startDate', type: 'date' },
    { name: 'endDate', type: 'date' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'upcoming',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Ongoing', value: 'ongoing' },
        { label: 'Completed', value: 'completed' },
      ],
    },
    { name: 'location', type: 'text' },
  ],
  timestamps: true,
}
