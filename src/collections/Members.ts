import type { CollectionConfig } from 'payload'
import { isMembershipAdmin, denyAll } from '../access/roles'

export const Members: CollectionConfig = {
  slug: 'members',
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['membershipNumber', 'fullName', 'membershipCategory', 'status'],
    group: 'Membership',
  },
  access: {
    // No public read, no self-service of any kind — this collection
    // deliberately has no relation to `users` and is managed entirely
    // by Membership Admin / Super Admin. Members never log in.
    read: isMembershipAdmin,
    create: isMembershipAdmin,
    update: isMembershipAdmin,
    delete: denyAll,
  },
  fields: [
    { name: 'membershipNumber', type: 'text', unique: true, index: true, admin: { readOnly: true } },
    { name: 'fullName', type: 'text', required: true },
    { name: 'email', type: 'email' },
    { name: 'mobileNumber', type: 'text' },
    { name: 'medicalRegistrationNumber', type: 'text', index: true },
    { name: 'membershipCategory', type: 'relationship', relationTo: 'membership-categories' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Lapsed', value: 'lapsed' },
        { label: 'Suspended', value: 'suspended' },
        { label: 'Resigned', value: 'resigned' },
        { label: 'Deceased', value: 'deceased' },
      ],
    },
    { name: 'joinedDate', type: 'date' },
    {
      name: 'sourceApplication',
      type: 'relationship',
      relationTo: 'membership-applications',
      admin: { readOnly: true, description: 'The application this member record was created from, if any.' },
    },
    { name: 'notes', type: 'textarea', admin: { description: 'Internal notes.' } },
  ],
  timestamps: true,
}
