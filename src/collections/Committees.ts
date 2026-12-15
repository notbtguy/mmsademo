import type { CollectionConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const Committees: CollectionConfig = {
  slug: 'committees',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'year', 'order'],
    group: 'Association',
  },
  access: {
    read: publicRead,
    create: isContentAdmin,
    update: isContentAdmin,
    delete: isContentAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'year', type: 'number' },
    { name: 'order', type: 'number', defaultValue: 0 },
    {
      name: 'members',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'designation', type: 'text' },
        { name: 'officeBearer', type: 'relationship', relationTo: 'office-bearers' },
      ],
    },
  ],
  timestamps: true,
}
