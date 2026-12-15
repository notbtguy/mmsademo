import type { CollectionConfig } from 'payload'
import { isEventCoordinator, denyAll } from '../access/roles'
import { createAuditAfterChangeHook } from '../hooks/auditLog'
import { assignRegistrationStatus, enforceRegistrationWindow, promoteWaitlistOnCancellation } from '../hooks/eventCapacity'

export const EventRegistrations: CollectionConfig = {
  slug: 'event-registrations',
  admin: {
    useAsTitle: 'referenceNumber',
    defaultColumns: ['referenceNumber', 'fullName', 'event', 'status'],
    group: 'Events',
  },
  access: {
    read: isEventCoordinator,
    // Public submissions go through app/api/public/events/[id]/register
    // only — the raw collection endpoint never accepts anonymous creates.
    create: denyAll,
    update: isEventCoordinator,
    delete: denyAll,
  },
  fields: [
    {
      name: 'referenceNumber',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true },
    },
    { name: 'event', type: 'relationship', relationTo: 'events', required: true, index: true },
    { name: 'fullName', type: 'text', required: true },
    { name: 'mobile', type: 'text', required: true },
    { name: 'email', type: 'email', required: true, index: true },
    { name: 'qualification', type: 'text' },
    { name: 'medicalRegistrationNumber', type: 'text' },
    { name: 'institution', type: 'text' },
    { name: 'city', type: 'text' },
    { name: 'district', type: 'text' },
    { name: 'additionalInformation', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'confirmed',
      options: [
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Waitlisted', value: 'waitlisted' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Checked In', value: 'checked_in' },
      ],
    },
    { name: 'waitlistPosition', type: 'number' },
  ],
  hooks: {
    beforeValidate: [enforceRegistrationWindow],
    beforeChange: [assignRegistrationStatus],
    afterChange: [promoteWaitlistOnCancellation, createAuditAfterChangeHook('event-registrations')],
  },
  timestamps: true,
}
