import type { CollectionConfig } from 'payload'
import { isContentAdmin, denyAll } from '../access/roles'
import { createAuditAfterChangeHook } from '../hooks/auditLog'

export const ContactEnquiries: CollectionConfig = {
  slug: 'contact-enquiries',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['name', 'subject', 'status', 'createdAt'],
    group: 'Website',
  },
  access: {
    read: isContentAdmin,
    // Never created through the public REST API directly — only via
    // app/api/public/contact, which runs zod validation, rate limiting,
    // and CAPTCHA verification first using the Local API with
    // overrideAccess, so this stays locked down even if the custom
    // route is bypassed and the raw collection endpoint is hit instead.
    create: denyAll,
    update: isContentAdmin,
    delete: denyAll,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'subject', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Read', value: 'read' },
        { label: 'Responded', value: 'responded' },
        { label: 'Archived', value: 'archived' },
      ],
    },
    { name: 'respondedBy', type: 'relationship', relationTo: 'users' },
    { name: 'internalNotes', type: 'textarea' },
    { name: 'ipAddress', type: 'text', admin: { readOnly: true } },
  ],
  hooks: {
    afterChange: [createAuditAfterChangeHook('contact-enquiries')],
  },
  timestamps: true,
}
