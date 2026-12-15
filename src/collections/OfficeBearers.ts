import type { CollectionConfig } from 'payload'
import { isContentAdmin, activeOrAdmin } from '../access/roles'

export const OfficeBearers: CollectionConfig = {
  slug: 'office-bearers',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'designation', 'displayGroup', 'isActive'],
    group: 'Association',
  },
  access: {
    read: activeOrAdmin,
    create: isContentAdmin,
    update: isContentAdmin,
    delete: isContentAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'designation',
      type: 'text',
      required: true,
      admin: { description: 'e.g. President, Vice President, Secretary — configurable per association structure.' },
    },
    {
      name: 'displayGroup',
      type: 'select',
      required: true,
      defaultValue: 'current',
      options: [
        { label: 'Current Office Bearers', value: 'current' },
        { label: 'Executive Committee', value: 'executive_committee' },
        { label: 'Past President', value: 'past_president' },
        { label: 'Other', value: 'other' },
      ],
      admin: { description: 'Controls which section of the Leadership page this person appears in.' },
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'bio', type: 'richText' },
    { name: 'termStart', type: 'date' },
    { name: 'termEnd', type: 'date' },
    { name: 'order', type: 'number', defaultValue: 0 },
    { name: 'isActive', type: 'checkbox', defaultValue: true },
  ],
  timestamps: true,
}
