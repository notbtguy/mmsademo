import type { CollectionConfig } from 'payload'
import { isMembershipAdmin, activeOrAdmin } from '../access/roles'

export const MembershipCategories: CollectionConfig = {
  slug: 'membership-categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'code', 'isActive', 'displayOrder'],
    group: 'Membership',
  },
  access: {
    read: activeOrAdmin,
    create: isMembershipAdmin,
    update: isMembershipAdmin,
    delete: isMembershipAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'e.g. "Life Member", "Annual Member" — fully configurable.' } },
    { name: 'code', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea' },
    { name: 'eligibilityCriteria', type: 'richText' },
    {
      name: 'feeAmount',
      type: 'number',
      admin: { description: 'Informational only — no payment processing is performed by this application.' },
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true },
    { name: 'displayOrder', type: 'number', defaultValue: 0 },
  ],
  timestamps: true,
}
