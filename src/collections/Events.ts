import type { CollectionConfig } from 'payload'
import { isEventCoordinator, publicRead } from '../access/roles'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'startDateTime', 'status'],
    group: 'Events',
  },
  access: {
    // Public read is further filtered to `status: published` in the
    // frontend's query `where` clause (admins use the Payload admin UI,
    // which is unaffected since it reads with a logged-in user via the
    // Local API's overrideAccess during SSR).
    read: publicRead,
    create: isEventCoordinator,
    update: isEventCoordinator,
    delete: isEventCoordinator,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'category', type: 'relationship', relationTo: 'event-categories' },
    { name: 'bannerImage', type: 'upload', relationTo: 'media' },
    { name: 'description', type: 'richText' },
    { name: 'startDateTime', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'endDateTime', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'isVirtual', type: 'checkbox', defaultValue: false },
    { name: 'venue', type: 'text' },
    {
      name: 'virtualLink',
      type: 'text',
      admin: { description: 'Shown only to confirmed registrants, never on the public event page.' },
    },
    { name: 'speakers', type: 'relationship', relationTo: 'event-speakers', hasMany: true },
    {
      name: 'schedule',
      type: 'array',
      fields: [
        { name: 'time', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'speaker', type: 'relationship', relationTo: 'event-speakers' },
        { name: 'description', type: 'textarea' },
      ],
    },
    { name: 'brochure', type: 'upload', relationTo: 'media' },
    {
      name: 'capacity',
      type: 'number',
      admin: { description: 'Leave blank for unlimited capacity.' },
    },
    { name: 'registrationDeadline', type: 'date' },
    { name: 'isRegistrationOpen', type: 'checkbox', defaultValue: true },
    {
      name: 'cmeCreditPoints',
      type: 'number',
      admin: { description: 'Only publish CME credit values supplied and approved by the association.' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Completed', value: 'completed' },
      ],
    },
  ],
  timestamps: true,
}
