import type { CollectionConfig } from 'payload'
import { isContentAdmin, activeOrAdmin } from '../access/roles'

export const Resources: CollectionConfig = {
  slug: 'resources',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'category', 'isActive'],
    group: 'Website',
  },
  access: {
    read: activeOrAdmin,
    create: isContentAdmin,
    update: isContentAdmin,
    delete: isContentAdmin,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'publication',
      options: [
        { label: 'Publication', value: 'publication' },
        { label: 'Annual Report', value: 'annual_report' },
        { label: 'Guideline', value: 'guideline' },
        { label: 'Downloadable Document', value: 'document' },
        { label: 'Useful Link', value: 'link' },
      ],
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Used for Publication / Annual Report / Guideline / Document types.' },
    },
    {
      name: 'externalUrl',
      type: 'text',
      admin: { description: 'Used for the "Useful Link" type instead of an uploaded file.' },
    },
    { name: 'category', type: 'relationship', relationTo: 'resource-categories' },
    { name: 'publishedDate', type: 'date' },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Uncheck to hide from the public Resources page without deleting.' },
    },
  ],
  timestamps: true,
}
