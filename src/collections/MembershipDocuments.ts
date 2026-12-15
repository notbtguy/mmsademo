import type { CollectionConfig } from 'payload'
import path from 'path'
import { isMembershipAdmin, denyAll } from '../access/roles'

export const MembershipDocuments: CollectionConfig = {
  slug: 'membership-documents',
  admin: {
    useAsTitle: 'documentType',
    defaultColumns: ['application', 'documentType', 'createdAt'],
    group: 'Membership',
  },
  access: {
    // Private documents: only Membership Admin / Super Admin may ever read
    // or list these — never public, and never served from a static path.
    // Created only by the membership application API route via the Local
    // API (overrideAccess), after server-side file-type validation.
    read: isMembershipAdmin,
    create: denyAll,
    update: isMembershipAdmin,
    delete: isMembershipAdmin,
  },
  upload: {
    staticDir: path.resolve(process.env.STORAGE_LOCAL_ROOT || './storage', 'private/membership-documents'),
    mimeTypes: ['application/pdf', 'image/jpeg', 'image/png'],
    // This collection intentionally has no public static route mounted for
    // it — Payload only exposes a file URL to API callers who already pass
    // this collection's `read` access control (Membership Admin / Super
    // Admin), so there is no separate "private download route" needed.
  },
  fields: [
    {
      name: 'application',
      type: 'relationship',
      relationTo: 'membership-applications',
      required: true,
      index: true,
    },
    {
      name: 'documentType',
      type: 'select',
      required: true,
      options: [
        { label: 'Medical Registration Certificate', value: 'medical_registration_certificate' },
        { label: 'Qualification Certificate', value: 'qualification_certificate' },
        { label: 'Photograph', value: 'photograph' },
        { label: 'Other Supporting Document', value: 'other' },
      ],
    },
  ],
  timestamps: true,
}
