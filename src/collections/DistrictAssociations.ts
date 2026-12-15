import type { CollectionConfig } from 'payload'
import { isContentAdmin, activeOrAdmin } from '../access/roles'

export const DistrictAssociations: CollectionConfig = {
  slug: 'district-associations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'district', 'contactPerson', 'isActive'],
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
    { name: 'district', type: 'text', required: true },
    { name: 'contactPerson', type: 'text' },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'address', type: 'textarea' },
    {
      name: 'officeBearers',
      type: 'relationship',
      relationTo: 'office-bearers',
      hasMany: true,
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true },
  ],
  timestamps: true,
}
