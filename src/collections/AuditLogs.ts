import type { CollectionConfig } from 'payload'
import { isSuperAdmin, denyAll } from '../access/roles'

export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  admin: {
    useAsTitle: 'collectionSlug',
    defaultColumns: ['collectionSlug', 'action', 'documentId', 'performedByEmail', 'createdAt'],
    group: 'Administration',
    description: 'Immutable system-generated record of sensitive changes. Cannot be edited.',
  },
  access: {
    read: isSuperAdmin,
    // Rows are written only by the shared auditLog hook (via overrideAccess),
    // never directly by a user through the API.
    create: denyAll,
    update: denyAll,
    delete: denyAll,
  },
  fields: [
    { name: 'collectionSlug', type: 'text', required: true, index: true },
    { name: 'documentId', type: 'text', required: true, index: true },
    {
      name: 'action',
      type: 'select',
      required: true,
      options: ['create', 'update', 'delete', 'login', 'login_failed'],
    },
    {
      name: 'performedBy',
      type: 'relationship',
      relationTo: 'users',
      hasMany: false,
    },
    {
      name: 'performedByEmail',
      type: 'text',
      admin: {
        description: 'Denormalized snapshot in case the user account is later deleted.',
      },
    },
    { name: 'ipAddress', type: 'text' },
    {
      name: 'changes',
      type: 'json',
      admin: {
        description: 'Diff snapshot of changed fields (before/after), where applicable.',
      },
    },
  ],
  timestamps: true,
}
